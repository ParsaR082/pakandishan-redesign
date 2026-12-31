from typing import Any
from ninja import Schema


class AdminMessageOut(Schema):
    detail: str


class AdminStatsOut(Schema):
    role_scope: list[str]
    counts: dict[str, int]
    leads_by_status: dict[str, int]
    applications_by_status: dict[str, int]
    recent_leads: list[dict[str, Any]]
    recent_applications: list[dict[str, Any]]
    recent_products: list[dict[str, Any]]
    recent_articles: list[dict[str, Any]]


# --- Categories ---
class CategoryIn(Schema):
    slug: str
    sort_order: int = 0
    image_url: str = ""
    title: dict[str, Any] = {}
    subtitle: dict[str, Any] = {}
    description: dict[str, Any] = {}


class CategoryAdminOut(Schema):
    id: int
    slug: str
    sort_order: int
    image_url: str
    title: dict[str, Any]
    subtitle: dict[str, Any]
    description: dict[str, Any]
    product_count: int
    updated_at: str


# --- Products & Specs ---
class ProductSpecIn(Schema):
    sort_order: int = 0
    unit: str = ""
    label: dict[str, Any] = {}
    value: dict[str, Any] = {}


class ProductSpecAdminOut(Schema):
    id: int
    sort_order: int
    unit: str
    label: dict[str, Any]
    value: dict[str, Any]


class ProductIn(Schema):
    slug: str
    category_id: int
    featured: bool = False
    is_used: bool = False
    is_spare_part: bool = False
    status: str = "published"
    sort_order: int = 0
    image_url: str = ""
    gallery_urls: list[str] = []
    related_slugs: list[str] = []
    name: dict[str, Any] = {}
    tagline: dict[str, Any] = {}
    short_description: dict[str, Any] = {}
    full_description: dict[str, Any] = {}
    highlights: dict[str, Any] = {}
    seo_title: dict[str, Any] = {}
    seo_description: dict[str, Any] = {}


class ProductPatchIn(Schema):
    slug: str | None = None
    category_id: int | None = None
    featured: bool | None = None
    is_used: bool | None = None
    is_spare_part: bool | None = None
    status: str | None = None
    sort_order: int | None = None
    image_url: str | None = None
    gallery_urls: list[str] | None = None
    related_slugs: list[str] | None = None
    name: dict[str, Any] | None = None
    tagline: dict[str, Any] | None = None
    short_description: dict[str, Any] | None = None
    full_description: dict[str, Any] | None = None
    highlights: dict[str, Any] | None = None
    seo_title: dict[str, Any] | None = None
    seo_description: dict[str, Any] | None = None


class ProductAdminOut(Schema):
    id: int
    slug: str
    category_id: int
    category_slug: str
    category_title_fa: str
    featured: bool
    is_used: bool
    is_spare_part: bool
    status: str
    sort_order: int
    image_url: str
    gallery_urls: list[str]
    related_slugs: list[str]
    name: dict[str, Any]
    tagline: dict[str, Any]
    short_description: dict[str, Any]
    full_description: dict[str, Any]
    highlights: dict[str, Any]
    seo_title: dict[str, Any]
    seo_description: dict[str, Any]
    specs_count: int
    specs: list[ProductSpecAdminOut] = []
    updated_at: str


class PaginatedProductsOut(Schema):
    items: list[ProductAdminOut]
    total: int


# --- Certifications ---
class CertificationIn(Schema):
    slug: str
    code: str
    sort_order: int = 0
    scan_image_url: str = ""
    year: dict[str, Any] = {}
    title: dict[str, Any] = {}
    description: dict[str, Any] = {}


class CertificationAdminOut(Schema):
    id: int
    slug: str
    code: str
    sort_order: int
    scan_image_url: str
    year: dict[str, Any]
    title: dict[str, Any]
    description: dict[str, Any]
    updated_at: str


# --- Articles ---
class ArticleIn(Schema):
    slug: str
    published_at: str
    date_fa: str = ""
    read_time_min: int = 5
    image_url: str = ""
    status: str = "published"
    category: dict[str, Any] = {}
    title: dict[str, Any] = {}
    excerpt: dict[str, Any] = {}
    paragraphs: dict[str, Any] = {}
    seo_title: dict[str, Any] = {}
    seo_description: dict[str, Any] = {}


class ArticlePatchIn(Schema):
    slug: str | None = None
    published_at: str | None = None
    date_fa: str | None = None
    read_time_min: int | None = None
    image_url: str | None = None
    status: str | None = None
    category: dict[str, Any] | None = None
    title: dict[str, Any] | None = None
    excerpt: dict[str, Any] | None = None
    paragraphs: dict[str, Any] | None = None
    seo_title: dict[str, Any] | None = None
    seo_description: dict[str, Any] | None = None


class ArticleAdminOut(Schema):
    id: int
    slug: str
    published_at: str
    date_fa: str
    read_time_min: int
    image_url: str
    status: str
    category: dict[str, Any]
    title: dict[str, Any]
    excerpt: dict[str, Any]
    paragraphs: dict[str, Any]
    seo_title: dict[str, Any]
    seo_description: dict[str, Any]
    updated_at: str


class PaginatedArticlesOut(Schema):
    items: list[ArticleAdminOut]
    total: int


# --- Events ---
class EventIn(Schema):
    slug: str
    event_year: str
    event_date: str | None = None
    image_url: str = ""
    status: str = "published"
    sort_order: int = 0
    title: dict[str, Any] = {}
    summary: dict[str, Any] = {}
    body: dict[str, Any] = {}


class EventAdminOut(Schema):
    id: int
    slug: str
    event_year: str
    event_date: str | None
    image_url: str
    status: str
    sort_order: int
    title: dict[str, Any]
    summary: dict[str, Any]
    body: dict[str, Any]
    updated_at: str


# --- FAQs ---
class FaqIn(Schema):
    category: str = "general"
    sort_order: int = 0
    is_published: bool = True
    question: dict[str, Any] = {}
    answer: dict[str, Any] = {}


class FaqAdminOut(Schema):
    id: int
    category: str
    sort_order: int
    is_published: bool
    question: dict[str, Any]
    answer: dict[str, Any]
    updated_at: str


# --- Offices ---
class OfficeIn(Schema):
    slug: str
    sort_order: int = 0
    phone: str
    landline: str = ""
    postal_code: str = ""
    working_hours: dict[str, Any] = {}
    city: dict[str, Any] = {}
    role: dict[str, Any] = {}
    address: dict[str, Any] = {}
    extension: dict[str, Any] = {}


class OfficeAdminOut(Schema):
    id: int
    slug: str
    sort_order: int
    phone: str
    landline: str
    postal_code: str
    working_hours: dict[str, Any]
    city: dict[str, Any]
    role: dict[str, Any]
    address: dict[str, Any]
    extension: dict[str, Any]
    updated_at: str


# --- Staff Contacts ---
class StaffIn(Schema):
    department: str
    full_name: dict[str, Any] = {}
    phone: str
    extension: str = ""
    sort_order: int = 0
    is_active: bool = True


class StaffAdminOut(Schema):
    id: int
    department: str
    full_name: dict[str, Any]
    phone: str
    extension: str
    sort_order: int
    is_active: bool
    updated_at: str


# --- Representatives ---
class RepresentativeIn(Schema):
    province_code: str
    province_name: dict[str, Any] = {}
    agent_name: str = ""
    phone: str = ""
    address: dict[str, Any] = {}
    is_active: bool = True
    sort_order: int = 0


class RepresentativeAdminOut(Schema):
    id: int
    province_code: str
    province_name: dict[str, Any]
    agent_name: str
    phone: str
    address: dict[str, Any]
    is_active: bool
    sort_order: int
    updated_at: str


# --- Translations ---
class TranslationItemOut(Schema):
    id: int
    locale: str
    key: str
    value: str
    updated_at: str


class TranslationUpsertIn(Schema):
    key: str
    value: str


class TranslationBatchIn(Schema):
    items: list[TranslationUpsertIn]


# --- SEO Metadata ---
class SeoIn(Schema):
    route_path: str
    seo_title: dict[str, Any] = {}
    seo_description: dict[str, Any] = {}
    canonical_override: str = ""
    noindex: bool = False


class SeoAdminOut(Schema):
    id: int
    route_path: str
    seo_title: dict[str, Any]
    seo_description: dict[str, Any]
    canonical_override: str
    noindex: bool
    updated_at: str


# --- Media Assets ---
class MediaPatchIn(Schema):
    title: str | None = None
    alt_text: dict[str, Any] | None = None


class MediaAdminOut(Schema):
    id: int
    title: str
    url: str
    alt_text: dict[str, Any]
    mime_type: str
    size_bytes: int
    created_at: str


# --- Leads ---
class LeadPatchIn(Schema):
    status: str | None = None
    department: str | None = None
    assigned_to: str | None = None
    internal_notes: str | None = None


class LeadAdminOut(Schema):
    id: int
    reference_code: str
    full_name: str
    phone_normalized: str
    machine_type: str
    description: str
    locale: str
    source_url: str
    department: str
    assigned_to: str
    status: str
    internal_notes: str
    created_at: str
    updated_at: str


# --- Careers / Applications ---
class ApplicationPatchIn(Schema):
    status: str | None = None
    internal_notes: str | None = None


class ApplicationAdminOut(Schema):
    id: int
    reference_code: str
    full_name: str
    phone_normalized: str
    role_category: str
    gender: str
    marital_status: str
    housing_status: str
    military_exemption: str
    experience_summary: str
    status: str
    internal_notes: str
    has_cv: bool
    cv_url: str
    created_at: str
    updated_at: str


# --- Users & Roles ---
class UserCreateIn(Schema):
    username: str
    email: str = ""
    password: str
    first_name: str = ""
    last_name: str = ""
    is_active: bool = True
    is_superuser: bool = False
    roles: list[str] = []


class UserPatchIn(Schema):
    email: str | None = None
    first_name: str | None = None
    last_name: str | None = None
    password: str | None = None
    is_active: bool | None = None
    is_superuser: bool | None = None
    roles: list[str] | None = None


class UserAdminOut(Schema):
    id: int
    username: str
    email: str
    first_name: str
    last_name: str
    is_active: bool
    is_superuser: bool
    is_staff: bool
    roles: list[str]
    last_login: str | None
    date_joined: str


# --- Redirect Rules ---
class RedirectIn(Schema):
    source_path: str
    target_url: str = ""
    status_code: int = 301
    is_active: bool = True
    note: str = ""


class RedirectAdminOut(Schema):
    id: int
    source_path: str
    target_url: str
    status_code: int
    is_active: bool
    hit_count: int
    note: str
    updated_at: str


class RedirectImportResultOut(Schema):
    created: int
    updated: int
    skipped: int
    errors: list[str]


# --- Site Settings ---
class SiteSettingPayload(Schema):
    contact: dict[str, Any] = {}
    social: dict[str, Any] = {}
    stats: dict[str, Any] = {}
    scripts: dict[str, Any] = {}
    notifications: dict[str, Any] = {}


class SiteSettingOut(SiteSettingPayload):
    updated_at: str | None = None


# --- Translation Completeness Report ---
class TranslationCompletenessRow(Schema):
    locale: str
    products_done: int
    products_total: int
    categories_done: int
    categories_total: int
    articles_done: int
    articles_total: int
    events_done: int
    events_total: int
    missing_product_slugs: list[str]
    missing_article_slugs: list[str]


# --- System Health & Audit Log ---
class AuditLogOut(Schema):
    id: int
    username: str
    action: str
    model_name: str
    object_id: str
    summary: str
    created_at: str


class SystemHealthOut(Schema):
    disk_total_bytes: int
    disk_used_bytes: int
    disk_free_bytes: int
    disk_used_percent: float
    media_bytes: int
    private_media_bytes: int
    db_bytes: int
    redirect_count: int
    audit_logs: list[AuditLogOut]
