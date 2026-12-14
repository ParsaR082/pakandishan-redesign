from django.db.models import Count, Q
from django.shortcuts import get_object_or_404
from ninja import Router
from apps.core.localization import normalize_locale, pick_list, pick_locale
from .models import Category, Certification, Product
from .schemas import (
    CategoryOut,
    CertificationOut,
    ProductDetailOut,
    ProductListOut,
    ProductSummaryOut,
)

router = Router(tags=["Catalog"])


def _serialize_summary(p: Product, lang: str) -> ProductSummaryOut:
    return ProductSummaryOut(
        slug=p.slug,
        category=p.category.slug,
        featured=p.featured,
        is_used=p.is_used,
        image_url=p.image_url,
        name=pick_locale(p.name, lang),
        tagline=pick_locale(p.tagline, lang),
        short_description=pick_locale(p.short_description, lang),
    )


@router.get("/categories", response=list[CategoryOut])
def list_categories(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    qs = Category.objects.annotate(
        published_count=Count("products", filter=Q(products__status="published"))
    ).order_by("sort_order", "id")
    return [
        CategoryOut(
            slug=c.slug,
            image_url=c.image_url,
            title=pick_locale(c.title, lang),
            subtitle=pick_locale(c.subtitle, lang),
            description=pick_locale(c.description, lang),
            product_count=c.published_count,
        )
        for c in qs
    ]


@router.get("/products", response=ProductListOut)
def list_products(
    request,
    locale: str = "fa",
    category: str | None = None,
    q: str | None = None,
    featured: bool | None = None,
    is_used: bool | None = None,
):
    lang = normalize_locale(locale)
    qs = Product.objects.select_related("category").filter(status="published")

    if category and category != "all":
        if category == "robotics":
            qs = qs.filter(category__slug__in=["robotics", "accessories"])
        else:
            qs = qs.filter(category__slug=category)

    if featured is not None:
        qs = qs.filter(featured=featured)
    if is_used is not None:
        qs = qs.filter(is_used=is_used)

    items = list(qs)
    if q and q.strip():
        needle = q.strip().lower()
        filtered = []
        for p in items:
            haystack = " ".join(
                [
                    pick_locale(p.name, lang),
                    pick_locale(p.name, "fa"),
                    pick_locale(p.name, "en"),
                    pick_locale(p.tagline, lang),
                    pick_locale(p.short_description, lang),
                ]
            ).lower()
            if needle in haystack:
                filtered.append(p)
        items = filtered

    serialized = [_serialize_summary(p, lang) for p in items]
    return ProductListOut(items=serialized, total=len(serialized))


@router.get("/products/{slug}", response=ProductDetailOut)
def get_product_detail(request, slug: str, locale: str = "fa"):
    lang = normalize_locale(locale)
    p = get_object_or_404(
        Product.objects.select_related("category").prefetch_related("specs"),
        slug=slug,
        status="published",
    )
    related_qs = Product.objects.select_related("category").filter(
        slug__in=p.related_slugs or [], status="published"
    )
    related = [_serialize_summary(r, lang) for r in related_qs]
    if not related:
        fallback_qs = (
            Product.objects.select_related("category")
            .filter(status="published")
            .exclude(slug=p.slug)[:3]
        )
        related = [_serialize_summary(r, lang) for r in fallback_qs]

    return ProductDetailOut(
        slug=p.slug,
        category=p.category.slug,
        featured=p.featured,
        is_used=p.is_used,
        image_url=p.image_url,
        name=pick_locale(p.name, lang),
        tagline=pick_locale(p.tagline, lang),
        short_description=pick_locale(p.short_description, lang),
        full_description=pick_locale(p.full_description, lang),
        highlights=pick_list(p.highlights, lang),
        specs=[
            {
                "label": pick_locale(s.label, lang),
                "value": pick_locale(s.value, lang),
                "unit": s.unit,
            }
            for s in p.specs.all()
        ],
        gallery_urls=p.gallery_urls or [],
        related=related,
    )


@router.get("/certifications", response=list[CertificationOut])
def list_certifications(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    return [
        CertificationOut(
            slug=c.slug,
            code=c.code,
            year=pick_locale(c.year, lang),
            title=pick_locale(c.title, lang),
            description=pick_locale(c.description, lang),
            scan_image_url=c.scan_image_url,
        )
        for c in Certification.objects.all()
    ]
