import csv
import io
import mimetypes
import os
import re
import shutil
import uuid
from datetime import date
from pathlib import Path
from urllib.parse import quote, unquote

from django.conf import settings
from django.contrib.auth.models import Group, User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.db.models import Count, Q
from django.db.models.deletion import ProtectedError
from django.http import FileResponse, HttpRequest, HttpResponse
from django.shortcuts import get_object_or_404
from ninja import File, Form, Router, Status, UploadedFile

from apps.catalog.models import Category, Certification, Product, ProductSpec
from apps.content.models import (
    Article,
    Event,
    FaqItem,
    MediaAsset,
    Office,
    Representative,
    StaffContact,
)
from apps.core.middleware import (
    invalidate_redirect_cache,
    normalize_redirect_path,
    resolve_redirect_target,
)
from apps.core.models import (
    AdminAuditLog,
    RedirectRule,
    SeoMetadata,
    SiteSetting,
    TranslationOverride,
)
from apps.leads.models import CareerApplication, ConsultationLead
from .admin_schemas import (
    AdminMessageOut,
    AdminStatsOut,
    ApplicationAdminOut,
    ApplicationPatchIn,
    ArticleAdminOut,
    ArticleIn,
    ArticlePatchIn,
    AuditLogOut,
    CategoryAdminOut,
    CategoryIn,
    CertificationAdminOut,
    CertificationIn,
    EventAdminOut,
    EventIn,
    FaqAdminOut,
    FaqIn,
    LeadAdminOut,
    LeadPatchIn,
    MediaAdminOut,
    MediaPatchIn,
    OfficeAdminOut,
    OfficeIn,
    PaginatedArticlesOut,
    PaginatedProductsOut,
    ProductAdminOut,
    ProductIn,
    ProductPatchIn,
    ProductSpecAdminOut,
    ProductSpecIn,
    RedirectAdminOut,
    RedirectImportResultOut,
    RedirectIn,
    RepresentativeAdminOut,
    RepresentativeIn,
    SeoAdminOut,
    SeoIn,
    SiteSettingOut,
    SiteSettingPayload,
    StaffAdminOut,
    StaffIn,
    SystemHealthOut,
    TranslationBatchIn,
    TranslationCompletenessRow,
    TranslationItemOut,
    UserAdminOut,
    UserCreateIn,
    UserPatchIn,
)
from .permissions import ROLE_GROUPS, ensure_rbac_groups

router = Router(tags=["Admin Panel"])

SUPER_ADMIN = "Super Admin"
CONTENT_EDITOR = "Content Editor"
SALES_MANAGER = "Sales Manager"
HR_MANAGER = "HR Manager"

SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
ALLOWED_MEDIA_EXTS = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".pdf": "application/pdf",
    ".mp4": "video/mp4",
}
IMAGE_MAX_BYTES = 2 * 1024 * 1024
PDF_MAX_BYTES = 10 * 1024 * 1024
VIDEO_MAX_BYTES = 50 * 1024 * 1024
ALLOWED_LOCALES = {"fa", "en", "ar", "tr", "ru", "ku"}


def _log_action(request: HttpRequest, action: str, model_name: str, object_id: object, summary: str) -> None:
    try:
        user = getattr(request, "user", None)
        AdminAuditLog.objects.create(
            user=user if user and user.is_authenticated else None,
            username=user.username if user and user.is_authenticated else "",
            action=action,
            model_name=model_name,
            object_id=str(object_id),
            summary=summary[:300],
        )
    except Exception:
        pass


def _user_roles(user: User) -> list[str]:
    if not user or not user.is_authenticated:
        return []
    roles = list(user.groups.values_list("name", flat=True))
    if user.is_superuser and SUPER_ADMIN not in roles:
        roles.append(SUPER_ADMIN)
    return roles


def _check_role(request: HttpRequest, allowed: set[str]):
    user = getattr(request, "user", None)
    if not user or not user.is_authenticated:
        return Status(401, {"detail": "احراز هویت الزامی است."})
    if not user.is_active:
        return Status(403, {"detail": "حساب کاربری غیرفعال است."})
    if user.is_superuser:
        return None
    roles = set(user.groups.values_list("name", flat=True))
    if SUPER_ADMIN in roles or (roles & allowed):
        return None
    return Status(403, {"detail": "شما دسترسی لازم به این بخش را ندارید."})


def _serialize_category(c: Category) -> CategoryAdminOut:
    count = getattr(c, "prod_count", None)
    if count is None:
        count = c.products.count()
    return CategoryAdminOut(
        id=c.id,
        slug=c.slug,
        sort_order=c.sort_order,
        image_url=c.image_url,
        title=c.title or {},
        subtitle=c.subtitle or {},
        description=c.description or {},
        product_count=count,
        updated_at=c.updated_at.isoformat(),
    )


def _serialize_product(p: Product, include_specs: bool = False) -> ProductAdminOut:
    specs_list: list[ProductSpecAdminOut] = []
    if include_specs:
        specs_list = [
            ProductSpecAdminOut(
                id=s.id,
                sort_order=s.sort_order,
                unit=s.unit,
                label=s.label or {},
                value=s.value or {},
            )
            for s in p.specs.all()
        ]
    specs_count = getattr(p, "specs_count", None)
    if specs_count is None:
        specs_count = len(specs_list) if include_specs else p.specs.count()
    return ProductAdminOut(
        id=p.id,
        slug=p.slug,
        category_id=p.category_id,
        category_slug=p.category.slug,
        category_title_fa=(p.category.title or {}).get("fa") or p.category.slug,
        featured=p.featured,
        is_used=p.is_used,
        is_spare_part=p.is_spare_part,
        status=p.status,
        sort_order=p.sort_order,
        image_url=p.image_url,
        gallery_urls=p.gallery_urls or [],
        related_slugs=p.related_slugs or [],
        name=p.name or {},
        tagline=p.tagline or {},
        short_description=p.short_description or {},
        full_description=p.full_description or {},
        highlights=p.highlights or {},
        seo_title=p.seo_title or {},
        seo_description=p.seo_description or {},
        specs_count=specs_count,
        specs=specs_list,
        updated_at=p.updated_at.isoformat(),
    )


def _serialize_cert(c: Certification) -> CertificationAdminOut:
    return CertificationAdminOut(
        id=c.id,
        slug=c.slug,
        code=c.code,
        sort_order=c.sort_order,
        scan_image_url=c.scan_image_url,
        year=c.year or {},
        title=c.title or {},
        description=c.description or {},
        updated_at=c.updated_at.isoformat(),
    )


def _serialize_article(a: Article) -> ArticleAdminOut:
    return ArticleAdminOut(
        id=a.id,
        slug=a.slug,
        published_at=a.published_at.isoformat(),
        date_fa=a.date_fa,
        read_time_min=a.read_time_min,
        image_url=a.image_url,
        status=a.status,
        category=a.category or {},
        title=a.title or {},
        excerpt=a.excerpt or {},
        paragraphs=a.paragraphs or {},
        seo_title=a.seo_title or {},
        seo_description=a.seo_description or {},
        updated_at=a.updated_at.isoformat(),
    )


def _serialize_event(e: Event) -> EventAdminOut:
    return EventAdminOut(
        id=e.id,
        slug=e.slug,
        event_year=e.event_year,
        event_date=e.event_date.isoformat() if e.event_date else None,
        image_url=e.image_url,
        status=e.status,
        sort_order=e.sort_order,
        title=e.title or {},
        summary=e.summary or {},
        body=e.body or {},
        updated_at=e.updated_at.isoformat(),
    )


def _serialize_faq(f: FaqItem) -> FaqAdminOut:
    return FaqAdminOut(
        id=f.id,
        category=f.category,
        sort_order=f.sort_order,
        is_published=f.is_published,
        question=f.question or {},
        answer=f.answer or {},
        updated_at=f.updated_at.isoformat(),
    )


def _serialize_office(o: Office) -> OfficeAdminOut:
    return OfficeAdminOut(
        id=o.id,
        slug=o.slug,
        sort_order=o.sort_order,
        phone=o.phone,
        landline=o.landline,
        postal_code=o.postal_code,
        working_hours=o.working_hours or {},
        city=o.city or {},
        role=o.role or {},
        address=o.address or {},
        extension=o.extension or {},
        updated_at=o.updated_at.isoformat(),
    )


def _serialize_staff(s: StaffContact) -> StaffAdminOut:
    return StaffAdminOut(
        id=s.id,
        department=s.department,
        full_name=s.full_name or {},
        phone=s.phone,
        extension=s.extension,
        sort_order=s.sort_order,
        is_active=s.is_active,
        updated_at=s.updated_at.isoformat(),
    )


def _serialize_rep(r: Representative) -> RepresentativeAdminOut:
    return RepresentativeAdminOut(
        id=r.id,
        province_code=r.province_code,
        province_name=r.province_name or {},
        agent_name=r.agent_name,
        phone=r.phone,
        address=r.address or {},
        is_active=r.is_active,
        sort_order=r.sort_order,
        updated_at=r.updated_at.isoformat(),
    )


def _serialize_media(m: MediaAsset) -> MediaAdminOut:
    return MediaAdminOut(
        id=m.id,
        title=m.title,
        url=m.file.url if m.file else "",
        alt_text=m.alt_text or {},
        mime_type=m.mime_type,
        size_bytes=m.size_bytes,
        created_at=m.created_at.isoformat(),
    )


def _serialize_lead(l: ConsultationLead) -> LeadAdminOut:
    return LeadAdminOut(
        id=l.id,
        reference_code=l.reference_code,
        full_name=l.full_name,
        phone_normalized=l.phone_normalized,
        machine_type=l.machine_type,
        description=l.description,
        locale=l.locale,
        source_url=l.source_url,
        department=l.department,
        assigned_to=l.assigned_to,
        status=l.status,
        internal_notes=l.internal_notes,
        created_at=l.created_at.isoformat(),
        updated_at=l.updated_at.isoformat(),
    )


def _serialize_application(a: CareerApplication) -> ApplicationAdminOut:
    has_cv = bool(a.cv_file)
    return ApplicationAdminOut(
        id=a.id,
        reference_code=a.reference_code,
        full_name=a.full_name,
        phone_normalized=a.phone_normalized,
        role_category=a.role_category,
        gender=a.gender,
        marital_status=a.marital_status,
        housing_status=a.housing_status,
        military_exemption=a.military_exemption,
        experience_summary=a.experience_summary,
        status=a.status,
        internal_notes=a.internal_notes,
        has_cv=has_cv,
        cv_url=f"/api/admin/applications/{a.id}/cv" if has_cv else "",
        created_at=a.created_at.isoformat(),
        updated_at=a.updated_at.isoformat(),
    )


def _serialize_user(u: User) -> UserAdminOut:
    return UserAdminOut(
        id=u.id,
        username=u.username,
        email=u.email,
        first_name=u.first_name,
        last_name=u.last_name,
        is_active=u.is_active,
        is_superuser=u.is_superuser,
        is_staff=u.is_staff,
        roles=list(u.groups.values_list("name", flat=True)),
        last_login=u.last_login.isoformat() if u.last_login else None,
        date_joined=u.date_joined.isoformat(),
    )


def _validate_slug(slug: str) -> str | None:
    s = (slug or "").strip().lower()
    if not s or not SLUG_RE.match(s):
        return None
    return s


# ============================================================================
# 1. Dashboard Stats
# ============================================================================
@router.get("/stats", response={200: AdminStatsOut, 401: AdminMessageOut, 403: AdminMessageOut})
def admin_stats(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER, HR_MANAGER})
    if err:
        return err

    roles = _user_roles(request.user)
    is_super = request.user.is_superuser or SUPER_ADMIN in roles
    can_content = is_super or CONTENT_EDITOR in roles
    can_sales = is_super or SALES_MANAGER in roles
    can_hr = is_super or HR_MANAGER in roles

    counts: dict[str, int] = {}
    if can_content or can_sales:
        counts.update(
            {
                "products_total": Product.objects.count(),
                "products_published": Product.objects.filter(status="published").count(),
                "products_draft": Product.objects.filter(status="draft").count(),
                "products_used": Product.objects.filter(is_used=True).count(),
                "products_spare_parts": Product.objects.filter(is_spare_part=True).count(),
                "categories": Category.objects.count(),
                "redirects": RedirectRule.objects.filter(is_active=True).count(),
                "certifications": Certification.objects.count(),
                "articles_total": Article.objects.count(),
                "articles_published": Article.objects.filter(status="published").count(),
                "events": Event.objects.count(),
                "faqs": FaqItem.objects.count(),
                "offices": Office.objects.count(),
                "staff": StaffContact.objects.count(),
                "representatives": Representative.objects.count(),
                "media": MediaAsset.objects.count(),
                "translations": TranslationOverride.objects.count(),
                "seo": SeoMetadata.objects.count(),
            }
        )

    leads_by_status: dict[str, int] = {}
    recent_leads: list[dict] = []
    if can_sales:
        lead_qs = ConsultationLead.objects.all()
        counts["leads_total"] = lead_qs.count()
        counts["leads_new"] = lead_qs.filter(status="new").count()
        for st, _ in ConsultationLead.STATUS_CHOICES:
            leads_by_status[st] = lead_qs.filter(status=st).count()
        recent_leads = [
            {
                "id": l.id,
                "reference_code": l.reference_code,
                "full_name": l.full_name,
                "phone_normalized": l.phone_normalized,
                "machine_type": l.machine_type,
                "status": l.status,
                "created_at": l.created_at.isoformat(),
            }
            for l in lead_qs[:6]
        ]

    apps_by_status: dict[str, int] = {}
    recent_apps: list[dict] = []
    if can_hr:
        app_qs = CareerApplication.objects.all()
        counts["applications_total"] = app_qs.count()
        counts["applications_new"] = app_qs.filter(status="new").count()
        for st, _ in CareerApplication.STATUS_CHOICES:
            apps_by_status[st] = app_qs.filter(status=st).count()
        recent_apps = [
            {
                "id": a.id,
                "reference_code": a.reference_code,
                "full_name": a.full_name,
                "role_category": a.role_category,
                "status": a.status,
                "created_at": a.created_at.isoformat(),
            }
            for a in app_qs[:6]
        ]

    recent_products: list[dict] = []
    recent_articles: list[dict] = []
    if can_content or can_sales:
        recent_products = [
            {
                "id": p.id,
                "slug": p.slug,
                "name_fa": (p.name or {}).get("fa") or p.slug,
                "status": p.status,
                "updated_at": p.updated_at.isoformat(),
            }
            for p in Product.objects.order_by("-updated_at")[:5]
        ]
        recent_articles = [
            {
                "id": a.id,
                "slug": a.slug,
                "title_fa": (a.title or {}).get("fa") or a.slug,
                "status": a.status,
                "published_at": a.published_at.isoformat(),
            }
            for a in Article.objects.order_by("-published_at", "-id")[:5]
        ]

    if is_super:
        counts["users"] = User.objects.count()

    return AdminStatsOut(
        role_scope=roles,
        counts=counts,
        leads_by_status=leads_by_status,
        applications_by_status=apps_by_status,
        recent_leads=recent_leads,
        recent_applications=recent_apps,
        recent_products=recent_products,
        recent_articles=recent_articles,
    )


# ============================================================================
# 2. Categories
# ============================================================================
@router.get("/categories", response={200: list[CategoryAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_categories(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    qs = Category.objects.annotate(prod_count=Count("products")).order_by("sort_order", "id")
    return [_serialize_category(c) for c in qs]


@router.post("/categories", response={201: CategoryAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_category(request: HttpRequest, payload: CategoryIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ باید فقط شامل حروف کوچک انگلیسی، اعداد و خط تیره باشد."})
    if not (payload.title or {}).get("fa", "").strip():
        return Status(400, {"detail": "عنوان فارسی دسته‌بندی الزامی است."})
    if payload.sort_order < 0:
        return Status(400, {"detail": "ترتیب نمایش نمی‌تواند منفی باشد."})
    try:
        c = Category.objects.create(
            slug=slug,
            sort_order=payload.sort_order,
            image_url=payload.image_url.strip(),
            title=payload.title,
            subtitle=payload.subtitle,
            description=payload.description,
        )
    except IntegrityError:
        return Status(400, {"detail": "این اسلاگ قبلاً ثبت شده است."})
    _log_action(request, "create", "Category", c.id, f"ایجاد دسته‌بندی: {c.slug}")
    return Status(201, _serialize_category(c))


@router.patch("/categories/{cat_id}", response={200: CategoryAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_category(request: HttpRequest, cat_id: int, payload: CategoryIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    c = get_object_or_404(Category, pk=cat_id)
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ نامعتبر است."})
    if payload.sort_order < 0:
        return Status(400, {"detail": "ترتیب نمایش نمی‌تواند منفی باشد."})
    c.slug = slug
    c.sort_order = payload.sort_order
    c.image_url = payload.image_url.strip()
    c.title = payload.title
    c.subtitle = payload.subtitle
    c.description = payload.description
    try:
        c.save()
    except IntegrityError:
        return Status(400, {"detail": "این اسلاگ قبلاً ثبت شده است."})
    return _serialize_category(c)


@router.delete("/categories/{cat_id}", response={200: AdminMessageOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_category(request: HttpRequest, cat_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    c = get_object_or_404(Category, pk=cat_id)
    try:
        c.delete()
    except ProtectedError:
        return Status(400, {"detail": "این دسته‌بندی دارای محصول است و قابل حذف نیست. ابتدا محصولات آن را منتقل کنید."})
    _log_action(request, "delete", "Category", cat_id, f"حذف دسته‌بندی #{cat_id}")
    return {"detail": "دسته‌بندی حذف شد."}


# ============================================================================
# 3. Products & Specs
# ============================================================================
@router.get("/products", response={200: PaginatedProductsOut, 401: AdminMessageOut, 403: AdminMessageOut})
def list_products(
    request: HttpRequest,
    q: str | None = None,
    category: str | None = None,
    status: str | None = None,
    featured: bool | None = None,
    is_used: bool | None = None,
    is_spare_part: bool | None = None,
    limit: int = 25,
    offset: int = 0,
):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    qs = Product.objects.select_related("category").annotate(specs_count=Count("specs")).order_by("sort_order", "id")
    if category and category != "all":
        qs = qs.filter(category__slug=category)
    if status and status != "all":
        qs = qs.filter(status=status)
    if featured is not None:
        qs = qs.filter(featured=featured)
    if is_used is not None:
        qs = qs.filter(is_used=is_used)
    if is_spare_part is not None:
        qs = qs.filter(is_spare_part=is_spare_part)
    items = list(qs)
    if q and q.strip():
        needle = q.strip().lower()
        items = [
            p
            for p in items
            if needle in p.slug.lower()
            or needle in str((p.name or {}).get("fa", "")).lower()
            or needle in str((p.name or {}).get("en", "")).lower()
            or needle in str((p.tagline or {}).get("fa", "")).lower()
        ]
    total = len(items)
    safe_limit = max(1, min(limit, 200))
    safe_offset = max(0, offset)
    page = items[safe_offset : safe_offset + safe_limit]
    return PaginatedProductsOut(items=[_serialize_product(p) for p in page], total=total)


@router.get("/products/{product_id}", response={200: ProductAdminOut, 401: AdminMessageOut, 403: AdminMessageOut})
def get_product(request: HttpRequest, product_id: int):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    p = get_object_or_404(Product.objects.select_related("category").prefetch_related("specs"), pk=product_id)
    return _serialize_product(p, include_specs=True)


@router.post("/products", response={201: ProductAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_product(request: HttpRequest, payload: ProductIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ باید فقط شامل حروف کوچک انگلیسی، اعداد و خط تیره باشد."})
    if not (payload.name or {}).get("fa", "").strip():
        return Status(400, {"detail": "نام فارسی محصول الزامی است."})
    if payload.status not in ("draft", "published"):
        return Status(400, {"detail": "وضعیت محصول نامعتبر است."})
    cat = get_object_or_404(Category, pk=payload.category_id)
    try:
        p = Product.objects.create(
            slug=slug,
            category=cat,
            featured=payload.featured,
            is_used=payload.is_used,
            is_spare_part=payload.is_spare_part,
            status=payload.status,
            sort_order=max(0, payload.sort_order),
            image_url=payload.image_url.strip(),
            gallery_urls=payload.gallery_urls or [],
            related_slugs=payload.related_slugs or [],
            name=payload.name,
            tagline=payload.tagline,
            short_description=payload.short_description,
            full_description=payload.full_description,
            highlights=payload.highlights,
            seo_title=payload.seo_title,
            seo_description=payload.seo_description,
        )
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ محصول تکراری است."})
    _log_action(request, "create", "Product", p.id, f"ایجاد محصول: {p.slug}")
    return Status(201, _serialize_product(p, include_specs=True))


@router.patch("/products/{product_id}", response={200: ProductAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_product(request: HttpRequest, product_id: int, payload: ProductPatchIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    p = get_object_or_404(Product, pk=product_id)
    data = payload.dict(exclude_unset=True)
    if "slug" in data:
        slug = _validate_slug(data["slug"])
        if not slug:
            return Status(400, {"detail": "اسلاگ نامعتبر است."})
        p.slug = slug
    if "category_id" in data:
        p.category = get_object_or_404(Category, pk=data["category_id"])
    if "status" in data:
        if data["status"] not in ("draft", "published"):
            return Status(400, {"detail": "وضعیت محصول نامعتبر است."})
        p.status = data["status"]
    for field in (
        "featured",
        "is_used",
        "is_spare_part",
        "sort_order",
        "image_url",
        "gallery_urls",
        "related_slugs",
        "name",
        "tagline",
        "short_description",
        "full_description",
        "highlights",
        "seo_title",
        "seo_description",
    ):
        if field in data:
            setattr(p, field, data[field])
    try:
        p.save()
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ محصول تکراری است."})
    p.refresh_from_db()
    _log_action(request, "update", "Product", p.id, f"ویرایش محصول: {p.slug}")
    return _serialize_product(p, include_specs=True)


@router.delete("/products/{product_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_product(request: HttpRequest, product_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    p = get_object_or_404(Product, pk=product_id)
    _log_action(request, "delete", "Product", p.id, f"حذف محصول: {p.slug}")
    p.delete()
    return {"detail": "محصول حذف شد."}


@router.put("/products/{product_id}/specs", response={200: list[ProductSpecAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def replace_product_specs(request: HttpRequest, product_id: int, specs: list[ProductSpecIn]):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    p = get_object_or_404(Product, pk=product_id)
    with transaction.atomic():
        p.specs.all().delete()
        created = [
            ProductSpec.objects.create(
                product=p,
                sort_order=idx if s.sort_order is None else s.sort_order,
                unit=(s.unit or "").strip(),
                label=s.label or {},
                value=s.value or {},
            )
            for idx, s in enumerate(specs)
        ]
    _log_action(request, "update", "ProductSpec", p.id, f"بروزرسانی مشخصات فنی محصول: {p.slug} ({len(created)} ردیف)")
    return [
        ProductSpecAdminOut(
            id=s.id,
            sort_order=s.sort_order,
            unit=s.unit,
            label=s.label or {},
            value=s.value or {},
        )
        for s in created
    ]


# ============================================================================
# 4. Certifications
# ============================================================================
@router.get("/certifications", response={200: list[CertificationAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_certifications(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    return [_serialize_cert(c) for c in Certification.objects.order_by("sort_order", "id")]


@router.post("/certifications", response={201: CertificationAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_certification(request: HttpRequest, payload: CertificationIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ نامعتبر است."})
    try:
        c = Certification.objects.create(
            slug=slug,
            code=payload.code.strip(),
            sort_order=max(0, payload.sort_order),
            scan_image_url=payload.scan_image_url.strip(),
            year=payload.year,
            title=payload.title,
            description=payload.description,
        )
    except IntegrityError:
        return Status(400, {"detail": "این اسلاگ قبلاً ثبت شده است."})
    return Status(201, _serialize_cert(c))


@router.patch("/certifications/{cert_id}", response={200: CertificationAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_certification(request: HttpRequest, cert_id: int, payload: CertificationIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    c = get_object_or_404(Certification, pk=cert_id)
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ نامعتبر است."})
    c.slug = slug
    c.code = payload.code.strip()
    c.sort_order = max(0, payload.sort_order)
    c.scan_image_url = payload.scan_image_url.strip()
    c.year = payload.year
    c.title = payload.title
    c.description = payload.description
    try:
        c.save()
    except IntegrityError:
        return Status(400, {"detail": "این اسلاگ قبلاً ثبت شده است."})
    return _serialize_cert(c)


@router.delete("/certifications/{cert_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_certification(request: HttpRequest, cert_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(Certification, pk=cert_id).delete()
    return {"detail": "گواهینامه حذف شد."}


# ============================================================================
# 5. Articles (Blog)
# ============================================================================
@router.get("/articles", response={200: PaginatedArticlesOut, 401: AdminMessageOut, 403: AdminMessageOut})
def list_articles(
    request: HttpRequest,
    q: str | None = None,
    status: str | None = None,
    limit: int = 25,
    offset: int = 0,
):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    qs = Article.objects.order_by("-published_at", "-id")
    if status and status != "all":
        qs = qs.filter(status=status)
    items = list(qs)
    if q and q.strip():
        needle = q.strip().lower()
        items = [
            a
            for a in items
            if needle in a.slug.lower()
            or needle in str((a.title or {}).get("fa", "")).lower()
            or needle in str((a.title or {}).get("en", "")).lower()
        ]
    total = len(items)
    safe_limit = max(1, min(limit, 200))
    safe_offset = max(0, offset)
    return PaginatedArticlesOut(items=[_serialize_article(a) for a in items[safe_offset : safe_offset + safe_limit]], total=total)


@router.get("/articles/{article_id}", response={200: ArticleAdminOut, 401: AdminMessageOut, 403: AdminMessageOut})
def get_article(request: HttpRequest, article_id: int):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    return _serialize_article(get_object_or_404(Article, pk=article_id))


@router.post("/articles", response={201: ArticleAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_article(request: HttpRequest, payload: ArticleIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ مقاله نامعتبر است."})
    if payload.read_time_min < 1:
        return Status(400, {"detail": "زمان مطالعه باید حداقل ۱ دقیقه باشد."})
    try:
        pub_date = date.fromisoformat(payload.published_at)
    except ValueError:
        return Status(400, {"detail": "فرمت تاریخ انتشار باید YYYY-MM-DD باشد."})
    try:
        a = Article.objects.create(
            slug=slug,
            published_at=pub_date,
            date_fa=payload.date_fa.strip(),
            read_time_min=payload.read_time_min,
            image_url=payload.image_url.strip(),
            status=payload.status if payload.status in ("draft", "published") else "published",
            category=payload.category,
            title=payload.title,
            excerpt=payload.excerpt,
            paragraphs=payload.paragraphs,
            seo_title=payload.seo_title,
            seo_description=payload.seo_description,
        )
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ مقاله تکراری است."})
    _log_action(request, "create", "Article", a.id, f"ایجاد مقاله: {a.slug}")
    return Status(201, _serialize_article(a))


@router.patch("/articles/{article_id}", response={200: ArticleAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_article(request: HttpRequest, article_id: int, payload: ArticlePatchIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    a = get_object_or_404(Article, pk=article_id)
    data = payload.dict(exclude_unset=True)
    if "slug" in data:
        slug = _validate_slug(data["slug"])
        if not slug:
            return Status(400, {"detail": "اسلاگ مقاله نامعتبر است."})
        a.slug = slug
    if "published_at" in data:
        try:
            a.published_at = date.fromisoformat(data["published_at"])
        except ValueError:
            return Status(400, {"detail": "فرمت تاریخ انتشار نامعتبر است."})
    if "read_time_min" in data and data["read_time_min"] < 1:
        return Status(400, {"detail": "زمان مطالعه باید حداقل ۱ دقیقه باشد."})
    for field in ("date_fa", "read_time_min", "image_url", "status", "category", "title", "excerpt", "paragraphs", "seo_title", "seo_description"):
        if field in data:
            setattr(a, field, data[field])
    try:
        a.save()
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ مقاله تکراری است."})
    _log_action(request, "update", "Article", a.id, f"ویرایش مقاله: {a.slug}")
    return _serialize_article(a)


@router.delete("/articles/{article_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_article(request: HttpRequest, article_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    a = get_object_or_404(Article, pk=article_id)
    _log_action(request, "delete", "Article", a.id, f"حذف مقاله: {a.slug}")
    a.delete()
    return {"detail": "مقاله حذف شد."}


# ============================================================================
# 6. Events
# ============================================================================
@router.get("/events", response={200: list[EventAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_events(request: HttpRequest, q: str | None = None, status: str | None = None):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    qs = Event.objects.order_by("sort_order", "-id")
    if status and status != "all":
        qs = qs.filter(status=status)
    items = list(qs)
    if q and q.strip():
        needle = q.strip().lower()
        items = [e for e in items if needle in e.slug.lower() or needle in e.event_year.lower() or needle in str((e.title or {}).get("fa", "")).lower()]
    return [_serialize_event(e) for e in items]


@router.post("/events", response={201: EventAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_event(request: HttpRequest, payload: EventIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ رویداد نامعتبر است."})
    ev_date = None
    if payload.event_date:
        try:
            ev_date = date.fromisoformat(payload.event_date)
        except ValueError:
            return Status(400, {"detail": "فرمت تاریخ رویداد نامعتبر است."})
    try:
        e = Event.objects.create(
            slug=slug,
            event_year=payload.event_year.strip(),
            event_date=ev_date,
            image_url=payload.image_url.strip(),
            status=payload.status if payload.status in ("draft", "published") else "published",
            sort_order=max(0, payload.sort_order),
            title=payload.title,
            summary=payload.summary,
            body=payload.body,
        )
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ رویداد تکراری است."})
    return Status(201, _serialize_event(e))


@router.patch("/events/{event_id}", response={200: EventAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_event(request: HttpRequest, event_id: int, payload: EventIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    e = get_object_or_404(Event, pk=event_id)
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ رویداد نامعتبر است."})
    ev_date = None
    if payload.event_date:
        try:
            ev_date = date.fromisoformat(payload.event_date)
        except ValueError:
            return Status(400, {"detail": "فرمت تاریخ رویداد نامعتبر است."})
    e.slug = slug
    e.event_year = payload.event_year.strip()
    e.event_date = ev_date
    e.image_url = payload.image_url.strip()
    e.status = payload.status if payload.status in ("draft", "published") else "published"
    e.sort_order = max(0, payload.sort_order)
    e.title = payload.title
    e.summary = payload.summary
    e.body = payload.body
    try:
        e.save()
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ رویداد تکراری است."})
    return _serialize_event(e)


@router.delete("/events/{event_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_event(request: HttpRequest, event_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(Event, pk=event_id).delete()
    return {"detail": "رویداد حذف شد."}


# ============================================================================
# 7. FAQs
# ============================================================================
@router.get("/faqs", response={200: list[FaqAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_faqs(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    return [_serialize_faq(f) for f in FaqItem.objects.order_by("sort_order", "id")]


@router.post("/faqs", response={201: FaqAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_faq(request: HttpRequest, payload: FaqIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    if not (payload.question or {}).get("fa", "").strip():
        return Status(400, {"detail": "متن فارسی سوال الزامی است."})
    f = FaqItem.objects.create(
        category=payload.category.strip() or "general",
        sort_order=max(0, payload.sort_order),
        is_published=payload.is_published,
        question=payload.question,
        answer=payload.answer,
    )
    return Status(201, _serialize_faq(f))


@router.patch("/faqs/{faq_id}", response={200: FaqAdminOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_faq(request: HttpRequest, faq_id: int, payload: FaqIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    f = get_object_or_404(FaqItem, pk=faq_id)
    f.category = payload.category.strip() or "general"
    f.sort_order = max(0, payload.sort_order)
    f.is_published = payload.is_published
    f.question = payload.question
    f.answer = payload.answer
    f.save()
    return _serialize_faq(f)


@router.delete("/faqs/{faq_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_faq(request: HttpRequest, faq_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(FaqItem, pk=faq_id).delete()
    return {"detail": "سوال متداول حذف شد."}


# ============================================================================
# 8. Offices
# ============================================================================
@router.get("/offices", response={200: list[OfficeAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_offices(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    return [_serialize_office(o) for o in Office.objects.order_by("sort_order", "id")]


@router.post("/offices", response={201: OfficeAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_office(request: HttpRequest, payload: OfficeIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ دفتر نامعتبر است."})
    try:
        o = Office.objects.create(
            slug=slug,
            sort_order=max(0, payload.sort_order),
            phone=payload.phone.strip(),
            landline=payload.landline.strip(),
            postal_code=payload.postal_code.strip(),
            working_hours=payload.working_hours,
            city=payload.city,
            role=payload.role,
            address=payload.address,
            extension=payload.extension,
        )
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ دفتر تکراری است."})
    return Status(201, _serialize_office(o))


@router.patch("/offices/{office_id}", response={200: OfficeAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_office(request: HttpRequest, office_id: int, payload: OfficeIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    o = get_object_or_404(Office, pk=office_id)
    slug = _validate_slug(payload.slug)
    if not slug:
        return Status(400, {"detail": "اسلاگ دفتر نامعتبر است."})
    o.slug = slug
    o.sort_order = max(0, payload.sort_order)
    o.phone = payload.phone.strip()
    o.landline = payload.landline.strip()
    o.postal_code = payload.postal_code.strip()
    o.working_hours = payload.working_hours
    o.city = payload.city
    o.role = payload.role
    o.address = payload.address
    o.extension = payload.extension
    try:
        o.save()
    except IntegrityError:
        return Status(400, {"detail": "اسلاگ دفتر تکراری است."})
    return _serialize_office(o)


@router.delete("/offices/{office_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_office(request: HttpRequest, office_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(Office, pk=office_id).delete()
    return {"detail": "دفتر حذف شد."}


# ============================================================================
# 9. Staff Contacts
# ============================================================================
@router.get("/staff", response={200: list[StaffAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_staff(request: HttpRequest, department: str | None = None):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    qs = StaffContact.objects.order_by("department", "sort_order", "id")
    if department and department != "all":
        qs = qs.filter(department=department)
    return [_serialize_staff(s) for s in qs]


@router.post("/staff", response={201: StaffAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_staff(request: HttpRequest, payload: StaffIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    if payload.department not in ("sales", "after_sales"):
        return Status(400, {"detail": "دپارتمان نامعتبر است."})
    s = StaffContact.objects.create(
        department=payload.department,
        full_name=payload.full_name,
        phone=payload.phone.strip(),
        extension=payload.extension.strip(),
        sort_order=max(0, payload.sort_order),
        is_active=payload.is_active,
    )
    return Status(201, _serialize_staff(s))


@router.patch("/staff/{staff_id}", response={200: StaffAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_staff(request: HttpRequest, staff_id: int, payload: StaffIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    s = get_object_or_404(StaffContact, pk=staff_id)
    if payload.department not in ("sales", "after_sales"):
        return Status(400, {"detail": "دپارتمان نامعتبر است."})
    s.department = payload.department
    s.full_name = payload.full_name
    s.phone = payload.phone.strip()
    s.extension = payload.extension.strip()
    s.sort_order = max(0, payload.sort_order)
    s.is_active = payload.is_active
    s.save()
    return _serialize_staff(s)


@router.delete("/staff/{staff_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_staff(request: HttpRequest, staff_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(StaffContact, pk=staff_id).delete()
    return {"detail": "کارشناس حذف شد."}


# ============================================================================
# 10. Representatives
# ============================================================================
@router.get("/representatives", response={200: list[RepresentativeAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_representatives(request: HttpRequest, q: str | None = None):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    items = list(Representative.objects.order_by("sort_order", "province_code"))
    if q and q.strip():
        needle = q.strip().lower()
        items = [
            r
            for r in items
            if needle in r.province_code.lower()
            or needle in r.agent_name.lower()
            or needle in str((r.province_name or {}).get("fa", "")).lower()
            or needle in r.phone.lower()
        ]
    return [_serialize_rep(r) for r in items]


@router.post("/representatives", response={201: RepresentativeAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_representative(request: HttpRequest, payload: RepresentativeIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    code = payload.province_code.strip()
    if not code:
        return Status(400, {"detail": "کد استان الزامی است."})
    try:
        r = Representative.objects.create(
            province_code=code,
            province_name=payload.province_name,
            agent_name=payload.agent_name.strip(),
            phone=payload.phone.strip(),
            address=payload.address,
            is_active=payload.is_active,
            sort_order=max(0, payload.sort_order),
        )
    except IntegrityError:
        return Status(400, {"detail": "این کد استان قبلاً ثبت شده است."})
    return Status(201, _serialize_rep(r))


@router.patch("/representatives/{rep_id}", response={200: RepresentativeAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_representative(request: HttpRequest, rep_id: int, payload: RepresentativeIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    r = get_object_or_404(Representative, pk=rep_id)
    r.province_code = payload.province_code.strip()
    r.province_name = payload.province_name
    r.agent_name = payload.agent_name.strip()
    r.phone = payload.phone.strip()
    r.address = payload.address
    r.is_active = payload.is_active
    r.sort_order = max(0, payload.sort_order)
    try:
        r.save()
    except IntegrityError:
        return Status(400, {"detail": "این کد استان قبلاً ثبت شده است."})
    return _serialize_rep(r)


@router.delete("/representatives/{rep_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_representative(request: HttpRequest, rep_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(Representative, pk=rep_id).delete()
    return {"detail": "نماینده حذف شد."}


# ============================================================================
# 11. Translations
# ============================================================================
@router.get("/translations/{locale}", response={200: list[TranslationItemOut], 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def list_translations(request: HttpRequest, locale: str, q: str | None = None):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    loc = locale.strip().lower()
    if loc not in ALLOWED_LOCALES:
        return Status(400, {"detail": "زبان انتخاب‌شده معتبر نیست."})
    qs = TranslationOverride.objects.filter(locale=loc).order_by("key")
    if q and q.strip():
        needle = q.strip()
        qs = qs.filter(Q(key__icontains=needle) | Q(value__icontains=needle))
    return [
        TranslationItemOut(id=t.id, locale=t.locale, key=t.key, value=t.value, updated_at=t.updated_at.isoformat())
        for t in qs
    ]


@router.patch("/translations/{locale}", response={200: list[TranslationItemOut], 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def upsert_translations(request: HttpRequest, locale: str, payload: TranslationBatchIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    loc = locale.strip().lower()
    if loc not in ALLOWED_LOCALES:
        return Status(400, {"detail": "زبان انتخاب‌شده معتبر نیست."})
    updated = []
    with transaction.atomic():
        for item in payload.items:
            key = item.key.strip()
            if not key:
                continue
            obj, _ = TranslationOverride.objects.update_or_create(
                locale=loc,
                key=key,
                defaults={"value": item.value},
            )
            updated.append(obj)
    return [
        TranslationItemOut(id=t.id, locale=t.locale, key=t.key, value=t.value, updated_at=t.updated_at.isoformat())
        for t in updated
    ]


@router.delete("/translations/item/{item_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_translation(request: HttpRequest, item_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(TranslationOverride, pk=item_id).delete()
    return {"detail": "ترجمه حذف شد."}


# ============================================================================
# 12. SEO Metadata
# ============================================================================
@router.get("/seo", response={200: list[SeoAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_seo(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    return [
        SeoAdminOut(
            id=s.id,
            route_path=s.route_path,
            seo_title=s.seo_title or {},
            seo_description=s.seo_description or {},
            canonical_override=s.canonical_override,
            noindex=s.noindex,
            updated_at=s.updated_at.isoformat(),
        )
        for s in SeoMetadata.objects.order_by("route_path")
    ]


@router.put("/seo", response={200: SeoAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def upsert_seo(request: HttpRequest, payload: SeoIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    route = payload.route_path.strip()
    if not route.startswith("/"):
        return Status(400, {"detail": "مسیر صفحه باید با / شروع شود."})
    s, _ = SeoMetadata.objects.update_or_create(
        route_path=route,
        defaults={
            "seo_title": payload.seo_title,
            "seo_description": payload.seo_description,
            "canonical_override": payload.canonical_override.strip(),
            "noindex": payload.noindex,
        },
    )
    return SeoAdminOut(
        id=s.id,
        route_path=s.route_path,
        seo_title=s.seo_title or {},
        seo_description=s.seo_description or {},
        canonical_override=s.canonical_override,
        noindex=s.noindex,
        updated_at=s.updated_at.isoformat(),
    )


@router.delete("/seo/{seo_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_seo(request: HttpRequest, seo_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    get_object_or_404(SeoMetadata, pk=seo_id).delete()
    return {"detail": "رکورد سئو حذف شد."}


# ============================================================================
# 13. Media Library
# ============================================================================
@router.get("/media", response={200: list[MediaAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_media(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR, SALES_MANAGER})
    if err:
        return err
    return [_serialize_media(m) for m in MediaAsset.objects.order_by("-created_at")]


@router.post("/media", response={201: MediaAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def upload_media(
    request: HttpRequest,
    title: str = Form(...),
    alt_fa: str = Form(""),
    alt_en: str = Form(""),
    alt_ar: str = Form(""),
    alt_tr: str = Form(""),
    alt_ru: str = Form(""),
    alt_ku: str = Form(""),
    file: UploadedFile = File(...),
):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    ext = os.path.splitext(file.name or "")[1].lower()
    if ext not in ALLOWED_MEDIA_EXTS:
        return Status(400, {"detail": "فرمت فایل مجاز نیست. فرمت‌های مجاز: JPG, PNG, WebP, AVIF, PDF, MP4 (آپلود SVG به‌دلیل ریسک XSS مسدود است)"})
    if ext == ".mp4":
        max_size = VIDEO_MAX_BYTES
    elif ext == ".pdf":
        max_size = PDF_MAX_BYTES
    else:
        max_size = IMAGE_MAX_BYTES
    if file.size > max_size:
        return Status(400, {"detail": f"حجم فایل بیشتر از حد مجاز ({max_size // (1024 * 1024)} MB) است."})

    mime = ALLOWED_MEDIA_EXTS[ext] or mimetypes.guess_type(file.name)[0] or "application/octet-stream"
    file.name = f"{uuid.uuid4().hex}{ext}"
    alt = {}
    for code, val in (
        ("fa", alt_fa),
        ("en", alt_en),
        ("ar", alt_ar),
        ("tr", alt_tr),
        ("ru", alt_ru),
        ("ku", alt_ku),
    ):
        if val.strip():
            alt[code] = val.strip()

    asset = MediaAsset.objects.create(
        title=title.strip() or file.name,
        file=file,
        alt_text=alt,
        mime_type=mime,
        size_bytes=file.size,
    )
    _log_action(request, "create", "MediaAsset", asset.id, f"آپلود رسانه: {asset.title}")
    return Status(201, _serialize_media(asset))


@router.patch("/media/{media_id}", response={200: MediaAdminOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_media(request: HttpRequest, media_id: int, payload: MediaPatchIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    m = get_object_or_404(MediaAsset, pk=media_id)
    if payload.title is not None:
        m.title = payload.title.strip() or m.title
    if payload.alt_text is not None:
        m.alt_text = payload.alt_text
    m.save()
    return _serialize_media(m)


@router.delete("/media/{media_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_media(request: HttpRequest, media_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    m = get_object_or_404(MediaAsset, pk=media_id)
    _log_action(request, "delete", "MediaAsset", m.id, f"حذف رسانه: {m.title}")
    if m.file:
        m.file.delete(save=False)
    m.delete()
    return {"detail": "فایل رسانه حذف شد."}


# ============================================================================
# 14. Contact Requests / Consultation Leads
# ============================================================================
@router.get("/leads", response={200: list[LeadAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_leads(
    request: HttpRequest,
    status: str | None = None,
    locale: str | None = None,
    department: str | None = None,
    q: str | None = None,
):
    err = _check_role(request, {SALES_MANAGER})
    if err:
        return err
    qs = ConsultationLead.objects.order_by("-created_at")
    if status and status != "all":
        qs = qs.filter(status=status)
    if locale and locale != "all":
        qs = qs.filter(locale=locale)
    if department and department != "all":
        qs = qs.filter(department=department)
    if q and q.strip():
        needle = q.strip()
        qs = qs.filter(
            Q(reference_code__icontains=needle)
            | Q(full_name__icontains=needle)
            | Q(phone_normalized__icontains=needle)
            | Q(machine_type__icontains=needle)
            | Q(assigned_to__icontains=needle)
        )
    return [_serialize_lead(l) for l in qs]


@router.get("/leads/export")
def export_leads_csv(request: HttpRequest, status: str | None = None):
    err = _check_role(request, {SALES_MANAGER})
    if err:
        return HttpResponse(err.value["detail"], status=err.status_code)
    qs = ConsultationLead.objects.order_by("-created_at")
    if status and status != "all":
        qs = qs.filter(status=status)
    response = HttpResponse(content_type="text/csv; charset=utf-8-sig")
    response["Content-Disposition"] = 'attachment; filename="pakandishan-leads.csv"'
    writer = csv.writer(response)
    writer.writerow(["کد پیگیری", "نام و نام خانوادگی", "شماره تماس", "دپارتمان", "مسئول پیگیری", "دستگاه / موضوع", "زبان", "وضعیت", "تاریخ ثبت", "توضیحات", "یادداشت داخلی"])
    for l in qs:
        writer.writerow([l.reference_code, l.full_name, l.phone_normalized, l.department, l.assigned_to, l.machine_type, l.locale, l.status, l.created_at.isoformat(), l.description, l.internal_notes])
    return response


@router.patch("/leads/{lead_id}", response={200: LeadAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_lead(request: HttpRequest, lead_id: int, payload: LeadPatchIn):
    err = _check_role(request, {SALES_MANAGER})
    if err:
        return err
    l = get_object_or_404(ConsultationLead, pk=lead_id)
    if payload.status is not None:
        if payload.status not in dict(ConsultationLead.STATUS_CHOICES):
            return Status(400, {"detail": "وضعیت درخواست نامعتبر است."})
        l.status = payload.status
    if payload.department is not None:
        l.department = payload.department.strip() or "sales"
    if payload.assigned_to is not None:
        l.assigned_to = payload.assigned_to.strip()[:120]
    if payload.internal_notes is not None:
        l.internal_notes = payload.internal_notes
    l.save()
    _log_action(request, "update", "ConsultationLead", l.id, f"بروزرسانی لید {l.reference_code} -> {l.status}")
    return _serialize_lead(l)


# ============================================================================
# 15. Recruitment / Career Applications
# ============================================================================
@router.get("/applications", response={200: list[ApplicationAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_applications(request: HttpRequest, status: str | None = None, role_category: str | None = None, q: str | None = None):
    err = _check_role(request, {HR_MANAGER})
    if err:
        return err
    qs = CareerApplication.objects.order_by("-created_at")
    if status and status != "all":
        qs = qs.filter(status=status)
    if role_category and role_category != "all":
        qs = qs.filter(role_category=role_category)
    if q and q.strip():
        needle = q.strip()
        qs = qs.filter(
            Q(reference_code__icontains=needle)
            | Q(full_name__icontains=needle)
            | Q(phone_normalized__icontains=needle)
            | Q(role_category__icontains=needle)
        )
    return [_serialize_application(a) for a in qs]


@router.patch("/applications/{app_id}", response={200: ApplicationAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_application(request: HttpRequest, app_id: int, payload: ApplicationPatchIn):
    err = _check_role(request, {HR_MANAGER})
    if err:
        return err
    a = get_object_or_404(CareerApplication, pk=app_id)
    if payload.status is not None:
        if payload.status not in dict(CareerApplication.STATUS_CHOICES):
            return Status(400, {"detail": "وضعیت رزومه نامعتبر است."})
        a.status = payload.status
    if payload.internal_notes is not None:
        a.internal_notes = payload.internal_notes
    a.save()
    _log_action(request, "update", "CareerApplication", a.id, f"بروزرسانی رزومه {a.reference_code} -> {a.status}")
    return _serialize_application(a)


@router.get("/applications/{app_id}/cv")
def download_application_cv(request: HttpRequest, app_id: int):
    err = _check_role(request, {HR_MANAGER})
    if err:
        return HttpResponse(err.value["detail"], status=err.status_code)
    a = get_object_or_404(CareerApplication, pk=app_id)
    if not a.cv_file:
        return HttpResponse(status=404)
    ext = a.cv_file.name.split(".")[-1] if "." in a.cv_file.name else "pdf"
    return FileResponse(a.cv_file.open("rb"), as_attachment=True, filename=f"{a.reference_code}-cv.{ext}")


# ============================================================================
# 16. Users & Roles (Super Admin Only)
# ============================================================================
@router.get("/users", response={200: list[UserAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_users(request: HttpRequest):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    return [_serialize_user(u) for u in User.objects.prefetch_related("groups").order_by("username")]


@router.get("/roles", response={200: list[str], 401: AdminMessageOut, 403: AdminMessageOut})
def list_roles(request: HttpRequest):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    ensure_rbac_groups()
    return list(ROLE_GROUPS.keys())


@router.post("/users", response={201: UserAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_user(request: HttpRequest, payload: UserCreateIn):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    username = payload.username.strip()
    if len(username) < 3:
        return Status(400, {"detail": "نام کاربری باید حداقل ۳ کاراکتر باشد."})
    if User.objects.filter(username=username).exists():
        return Status(400, {"detail": "این نام کاربری قبلاً ثبت شده است."})
    try:
        validate_password(payload.password)
    except ValidationError as exc:
        return Status(400, {"detail": " ".join(exc.messages)})
    ensure_rbac_groups()
    u = User.objects.create_user(
        username=username,
        email=payload.email.strip(),
        password=payload.password,
        first_name=payload.first_name.strip(),
        last_name=payload.last_name.strip(),
        is_active=payload.is_active,
        is_superuser=payload.is_superuser,
        is_staff=True,
    )
    if payload.roles:
        groups = Group.objects.filter(name__in=payload.roles)
        u.groups.set(groups)
    _log_action(request, "create", "User", u.id, f"ایجاد کاربر: {u.username}")
    return Status(201, _serialize_user(u))


@router.patch("/users/{user_id}", response={200: UserAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_user(request: HttpRequest, user_id: int, payload: UserPatchIn):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    u = get_object_or_404(User, pk=user_id)
    data = payload.dict(exclude_unset=True)
    if "password" in data and data["password"]:
        try:
            validate_password(data["password"], user=u)
        except ValidationError as exc:
            return Status(400, {"detail": " ".join(exc.messages)})
        u.set_password(data["password"])
    for field in ("email", "first_name", "last_name", "is_active", "is_superuser"):
        if field in data:
            setattr(u, field, data[field])
    if "roles" in data and data["roles"] is not None:
        ensure_rbac_groups()
        u.groups.set(Group.objects.filter(name__in=data["roles"]))
    u.save()
    _log_action(request, "update", "User", u.id, f"ویرایش کاربر: {u.username}")
    return _serialize_user(u)


@router.delete("/users/{user_id}", response={200: AdminMessageOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_user(request: HttpRequest, user_id: int):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    if request.user.id == user_id:
        return Status(400, {"detail": "نمی‌توانید حساب کاربری خودتان را حذف کنید."})
    target = get_object_or_404(User, pk=user_id)
    _log_action(request, "delete", "User", target.id, f"حذف کاربر: {target.username}")
    target.delete()
    return {"detail": "کاربر حذف شد."}


# ============================================================================
# 17. Redirect Rules Manager (301/302/410 + CSV Import/Export)
# ============================================================================
def _serialize_redirect(r: RedirectRule) -> RedirectAdminOut:
    return RedirectAdminOut(
        id=r.id,
        source_path=r.source_path,
        target_url=r.target_url,
        status_code=r.status_code,
        is_active=r.is_active,
        hit_count=r.hit_count,
        note=r.note,
        updated_at=r.updated_at.isoformat(),
    )


def _normalize_redirect_source(raw: str) -> str:
    return normalize_redirect_path(raw)


def _mask_notifications(data: dict | None) -> dict:
    secret_tokens = ("pass", "secret", "token", "api_key", "apikey")
    out = {}
    for k, v in (data or {}).items():
        if any(tok in str(k).lower() for tok in secret_tokens) and v:
            out[k] = "••••••••"
        else:
            out[k] = v
    return out


def _sanitize_notifications_for_save(new_data: dict | None) -> dict:
    secret_tokens = ("pass", "secret", "token", "api_key", "apikey")
    cleaned = {}
    for k, v in (new_data or {}).items():
        if any(tok in str(k).lower() for tok in secret_tokens):
            # Refuse storing plaintext SMTP/SMS secrets in DB; keep them in server .env
            continue
        cleaned[k] = v
    return cleaned


@router.get("/redirects", response={200: list[RedirectAdminOut], 401: AdminMessageOut, 403: AdminMessageOut})
def list_redirects(request: HttpRequest, q: str | None = None, is_active: bool | None = None):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    qs = RedirectRule.objects.order_by("source_path")
    if is_active is not None:
        qs = qs.filter(is_active=is_active)
    if q and q.strip():
        needle = q.strip()
        qs = qs.filter(Q(source_path__icontains=needle) | Q(target_url__icontains=needle) | Q(note__icontains=needle))
    return [_serialize_redirect(r) for r in qs]


@router.get("/redirects/export")
def export_redirects_csv(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return HttpResponse(err.value["detail"], status=err.status_code)
    response = HttpResponse(content_type="text/csv; charset=utf-8-sig")
    response["Content-Disposition"] = 'attachment; filename="pakandishan-redirects.csv"'
    writer = csv.writer(response)
    writer.writerow(["source_path", "target_url", "status_code", "is_active", "note"])
    for r in RedirectRule.objects.order_by("source_path"):
        writer.writerow([r.source_path, r.target_url, r.status_code, "true" if r.is_active else "false", r.note])
    return response


def _nginx_escape(val: str) -> str:
    return val.replace("\r", "").replace("\n", "").replace("\x00", "").replace("\\", "\\\\").replace('"', '\\"')


def _encode_nginx_uri_variants(raw_uri: str) -> list[str]:
    """Return percent-encoded URI variants (uppercase + lowercase hex) for Nginx $request_uri matching."""
    decoded = unquote((raw_uri or "").strip().replace("\r", "").replace("\n", "").replace("\x00", ""))
    if not decoded:
        return []
    if "?" in decoded:
        path_part, query_part = decoded.split("?", 1)
        enc_path = quote(path_part, safe="/-_.~!$&'()*+,;=:@")
        enc_query = quote(query_part, safe="=&-_.~!$'()*+,;:@/?")
        enc_upper = f"{enc_path}?{enc_query}"
    else:
        enc_upper = quote(decoded, safe="/-_.~!$&'()*+,;=:@")

    # Lowercase only the %XX hex escapes (not the path/query letters)
    enc_lower = re.sub(r"%[0-9A-F]{2}", lambda m: m.group(0).lower(), enc_upper)
    if enc_lower != enc_upper:
        return [enc_upper, enc_lower]
    return [enc_upper]


def _encode_nginx_target(raw_target: str) -> str:
    tgt = (raw_target or "").strip().replace("\r", "").replace("\n", "").replace("\x00", "")
    if not tgt:
        return ""
    if tgt.startswith(("http://", "https://")):
        return tgt
    return _encode_nginx_uri_variants(tgt)[0]


@router.get("/redirects/export-nginx")
def export_redirects_nginx(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return HttpResponse(err.value["detail"], status=err.status_code)

    rules_301: list[tuple[str, str]] = []
    rules_302: list[tuple[str, str]] = []
    rules_410: list[str] = []

    for r in RedirectRule.objects.filter(is_active=True).order_by("source_path"):
        variants = _encode_nginx_uri_variants(r.source_path)
        if not variants:
            continue
        if r.status_code == 410:
            rules_410.extend(variants)
            continue
        if not r.target_url:
            continue
        tgt = _encode_nginx_target(r.target_url)
        if not tgt:
            continue
        bucket = rules_302 if r.status_code == 302 else rules_301
        for src in variants:
            bucket.append((src, tgt))

    lines = [
        "# Pak Andishan Redirect Rules (Generated from Admin Panel)",
        "# Include inside `http { ... }` block, then inside `server { ... }` add:",
        "#   if ($pa_gone_410) { return 410; }",
        "#   if ($pa_redirect) { return 301 $pa_redirect; }",
        "#   if ($pa_redirect_302) { return 302 $pa_redirect_302; }",
        "",
        "map $request_uri $pa_redirect {",
        '    default "";',
    ]
    seen_301: set[str] = set()
    for src, tgt in rules_301:
        if src in seen_301 or src.startswith("~"):
            continue
        seen_301.add(src)
        lines.append(f'    "{_nginx_escape(src)}" "{_nginx_escape(tgt)}";')
    lines.append("}")

    lines.extend([
        "",
        "map $request_uri $pa_redirect_302 {",
        '    default "";',
    ])
    seen_302: set[str] = set()
    for src, tgt in rules_302:
        if src in seen_302 or src.startswith("~"):
            continue
        seen_302.add(src)
        lines.append(f'    "{_nginx_escape(src)}" "{_nginx_escape(tgt)}";')
    lines.append("}")

    lines.extend([
        "",
        "map $request_uri $pa_gone_410 {",
        "    default 0;",
    ])
    seen_410: set[str] = set()
    for src in rules_410:
        if src in seen_410 or src.startswith("~"):
            continue
        seen_410.add(src)
        lines.append(f'    "{_nginx_escape(src)}" 1;')
    lines.append("}")

    body = "\n".join(lines) + "\n"
    response = HttpResponse(body, content_type="text/plain; charset=utf-8")
    response["Content-Disposition"] = 'attachment; filename="pakandishan-redirects.nginx.conf"'
    return response


@router.post("/redirects/import", response={200: RedirectImportResultOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def import_redirects_csv(request: HttpRequest, file: UploadedFile = File(...)):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    try:
        raw = file.read().decode("utf-8-sig")
    except Exception:
        return Status(400, {"detail": "فایل CSV باید با کدگذاری UTF-8 باشد."})

    reader = csv.DictReader(io.StringIO(raw))
    created = 0
    updated = 0
    skipped = 0
    errors: list[str] = []

    with transaction.atomic():
        for idx, row in enumerate(reader, start=2):
            src = _normalize_redirect_source(
                row.get("source_path") or row.get("source") or row.get("old_url") or row.get("from") or ""
            )
            tgt_raw = (
                row.get("target_url")
                or row.get("destination")
                or row.get("target")
                or row.get("new_url")
                or row.get("to")
                or ""
            ).strip()
            tgt = resolve_redirect_target(tgt_raw)
            code_raw = str(row.get("status_code") or row.get("type") or row.get("code") or "301").strip()
            status_raw = str(row.get("status") or row.get("is_active") or "active").strip().lower()
            is_active = status_raw not in ("inactive", "false", "0", "disabled", "off")
            note = (row.get("note") or row.get("category") or "").strip()[:255]
            if not src or src == "/":
                skipped += 1
                continue
            try:
                code = int(code_raw)
                if code not in (301, 302, 410):
                    code = 301
            except ValueError:
                code = 301
            if code != 410 and (not tgt or src == _normalize_redirect_source(tgt)):
                errors.append(f"ردیف {idx}: مسیر مبدا و مقصد نامعتبر یا حلقه ریدایرکت ({src})")
                skipped += 1
                continue
            _, is_new = RedirectRule.objects.update_or_create(
                source_path=src[:500],
                defaults={
                    "target_url": tgt[:500],
                    "status_code": code,
                    "is_active": is_active,
                    "note": note,
                },
            )
            if is_new:
                created += 1
            else:
                updated += 1

    invalidate_redirect_cache()
    _log_action(request, "import", "RedirectRule", "csv", f"ایمپورت CSV ریدایرکت‌ها: +{created} جدید، {updated} بروزرسانی")
    return RedirectImportResultOut(created=created, updated=updated, skipped=skipped, errors=errors[:20])


@router.post("/redirects", response={201: RedirectAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def create_redirect(request: HttpRequest, payload: RedirectIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    src = _normalize_redirect_source(payload.source_path)
    tgt = payload.target_url.strip()
    if not src:
        return Status(400, {"detail": "مسیر مبدا الزامی است."})
    if payload.status_code not in (301, 302, 410):
        return Status(400, {"detail": "کد وضعیت فقط می‌تواند 301، 302 یا 410 باشد."})
    if payload.status_code != 410 and not tgt:
        return Status(400, {"detail": "آدرس مقصد الزامی است."})
    if src == tgt:
        return Status(400, {"detail": "حلقه ریدایرکت مجاز نیست (مبدا و مقصد یکی هستند)."})
    try:
        r = RedirectRule.objects.create(
            source_path=src,
            target_url=tgt,
            status_code=payload.status_code,
            is_active=payload.is_active,
            note=payload.note.strip(),
        )
    except IntegrityError:
        return Status(400, {"detail": "این مسیر مبدا قبلاً ثبت شده است."})
    _log_action(request, "create", "RedirectRule", r.id, f"{r.source_path} -> {r.target_url}")
    return Status(201, _serialize_redirect(r))


@router.patch("/redirects/{redirect_id}", response={200: RedirectAdminOut, 400: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_redirect(request: HttpRequest, redirect_id: int, payload: RedirectIn):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    r = get_object_or_404(RedirectRule, pk=redirect_id)
    src = _normalize_redirect_source(payload.source_path)
    tgt = payload.target_url.strip()
    if not src or (payload.status_code != 410 and not tgt) or src == tgt:
        return Status(400, {"detail": "مسیر مبدا یا مقصد نامعتبر است."})
    r.source_path = src
    r.target_url = tgt
    r.status_code = payload.status_code if payload.status_code in (301, 302, 410) else 301
    r.is_active = payload.is_active
    r.note = payload.note.strip()
    try:
        r.save()
    except IntegrityError:
        return Status(400, {"detail": "این مسیر مبدا قبلاً ثبت شده است."})
    _log_action(request, "update", "RedirectRule", r.id, f"{r.source_path} -> {r.target_url}")
    return _serialize_redirect(r)


@router.delete("/redirects/{redirect_id}", response={200: AdminMessageOut, 401: AdminMessageOut, 403: AdminMessageOut})
def delete_redirect(request: HttpRequest, redirect_id: int):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    r = get_object_or_404(RedirectRule, pk=redirect_id)
    _log_action(request, "delete", "RedirectRule", r.id, f"حذف ریدایرکت {r.source_path}")
    r.delete()
    return {"detail": "قانون ریدایرکت حذف شد."}


# ============================================================================
# 18. Site Settings & Custom Scripts (Raychat / GTM / Social / KPIs / SMTP)
# ============================================================================
@router.get("/settings", response={200: SiteSettingOut, 401: AdminMessageOut, 403: AdminMessageOut})
def get_site_settings(request: HttpRequest):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    obj, _ = SiteSetting.objects.get_or_create(key="default")
    return SiteSettingOut(
        contact=obj.contact or {},
        social=obj.social or {},
        stats=obj.stats or {},
        scripts=obj.scripts or {},
        notifications=_mask_notifications(obj.notifications),
        updated_at=obj.updated_at.isoformat(),
    )


@router.put("/settings", response={200: SiteSettingOut, 401: AdminMessageOut, 403: AdminMessageOut})
def update_site_settings(request: HttpRequest, payload: SiteSettingPayload):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    obj, _ = SiteSetting.objects.get_or_create(key="default")
    obj.contact = payload.contact or {}
    obj.social = payload.social or {}
    obj.stats = payload.stats or {}
    obj.scripts = payload.scripts or {}
    obj.notifications = _sanitize_notifications_for_save(payload.notifications)
    obj.save()
    _log_action(request, "update", "SiteSetting", obj.id, "بروزرسانی تنظیمات سراسری سایت و اسکریپت‌ها")
    return SiteSettingOut(
        contact=obj.contact,
        social=obj.social,
        stats=obj.stats,
        scripts=obj.scripts,
        notifications=_mask_notifications(obj.notifications),
        updated_at=obj.updated_at.isoformat(),
    )


# ============================================================================
# 19. Translation Completeness Report (6 Locales)
# ============================================================================
@router.get("/translations-report", response={200: list[TranslationCompletenessRow], 401: AdminMessageOut, 403: AdminMessageOut})
def translation_completeness_report(request: HttpRequest):
    err = _check_role(request, {CONTENT_EDITOR})
    if err:
        return err
    prods = list(Product.objects.filter(status="published", is_spare_part=False).only("slug", "name"))
    cats = list(Category.objects.only("slug", "title"))
    arts = list(Article.objects.only("slug", "title"))
    evs = list(Event.objects.only("slug", "title"))

    rows: list[TranslationCompletenessRow] = []
    for loc in ("fa", "en", "ar", "tr", "ru", "ku"):
        missing_prods = [p.slug for p in prods if not str((p.name or {}).get(loc, "")).strip()]
        missing_arts = [a.slug for a in arts if not str((a.title or {}).get(loc, "")).strip()]
        cats_done = sum(1 for c in cats if str((c.title or {}).get(loc, "")).strip())
        evs_done = sum(1 for e in evs if str((e.title or {}).get(loc, "")).strip())
        rows.append(
            TranslationCompletenessRow(
                locale=loc,
                products_done=len(prods) - len(missing_prods),
                products_total=len(prods),
                categories_done=cats_done,
                categories_total=len(cats),
                articles_done=len(arts) - len(missing_arts),
                articles_total=len(arts),
                events_done=evs_done,
                events_total=len(evs),
                missing_product_slugs=missing_prods[:30],
                missing_article_slugs=missing_arts[:30],
            )
        )
    return rows


# ============================================================================
# 20. System Health, Disk Usage & Audit Log (Super Admin Only)
# ============================================================================
def _dir_size_bytes(path: Path) -> int:
    if not path.exists():
        return 0
    total = 0
    for root, _, files in os.walk(path):
        for f in files:
            try:
                total += os.path.getsize(os.path.join(root, f))
            except OSError:
                pass
    return total


@router.get("/system", response={200: SystemHealthOut, 401: AdminMessageOut, 403: AdminMessageOut})
def system_health(request: HttpRequest):
    err = _check_role(request, {SUPER_ADMIN})
    if err:
        return err
    usage = shutil.disk_usage(settings.BASE_DIR)
    used_pct = round((usage.used / usage.total) * 100, 1) if usage.total else 0.0
    db_path = Path(settings.BASE_DIR) / "db.sqlite3"
    db_bytes = db_path.stat().st_size if db_path.exists() else 0

    logs = [
        AuditLogOut(
            id=l.id,
            username=l.username,
            action=l.action,
            model_name=l.model_name,
            object_id=l.object_id,
            summary=l.summary,
            created_at=l.created_at.isoformat(),
        )
        for l in AdminAuditLog.objects.all()[:50]
    ]

    return SystemHealthOut(
        disk_total_bytes=usage.total,
        disk_used_bytes=usage.used,
        disk_free_bytes=usage.free,
        disk_used_percent=used_pct,
        media_bytes=_dir_size_bytes(Path(settings.MEDIA_ROOT)),
        private_media_bytes=_dir_size_bytes(Path(settings.PRIVATE_MEDIA_ROOT)),
        db_bytes=db_bytes,
        redirect_count=RedirectRule.objects.count(),
        audit_logs=logs,
    )
