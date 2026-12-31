import csv
from pathlib import Path
from urllib.parse import unquote, urlparse

from django.conf import settings
from django.core.cache import cache
from django.db.models import F
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver
from django.http import (
    HttpResponseGone,
    HttpResponsePermanentRedirect,
    HttpResponseRedirect,
)

from .models import RedirectRule

REDIRECT_CACHE_KEY = "pa:active_redirects_map:v1"
REDIRECT_CACHE_TTL = 300

_WPA_TARGET_MAP_CACHE: dict[str, str] | None = None

# Known legacy WordPress Persian/multilingual paths -> new SPA routes
STATIC_LEGACY_MAP: dict[str, str] = {
    "/": "/",
    "/بلاگ": "/blog",
    "/fa/بلاگ": "/blog",
    "/fa/بلاگ-ما": "/blog",
    "/دفاتر-شرکت": "/contact",
    "/تماس-با-ما": "/contact",
    "/en/تماس-با-ما": "/en/contact",
    "/نمایندگان-مجاز": "/representatives",
    "/نمایندگان": "/representatives",
    "/درباره-ما": "/about",
    "/محصولات": "/products",
    "/فروشگاه": "/products",
    "/دستگاه-نانوایی": "/products",
    "/دستگاه-نانوایی-نان-بربری": "/products?category=barbari",
    "/دستگاه-نانوایی-نان-تافتون": "/products?category=tafton",
    "/دستگاه-نانوایی-نان-لواش": "/products?category=lavash",
    "/دستگاه-نانوایی-نان-سنگک": "/products?category=sangak",
    "/خمیر-پهن-کن-نانوایی": "/products?category=sheeters",
    "/پهن-کن-گردبر-اتوماتیک": "/products?category=sheeters",
    "/پهن-کن-مستطیل-بر-اتوماتیک": "/products?category=sheeters",
    "/سوالات-متداول": "/faq",
    "/خدمات-پس-از-فروش": "/services",
    "/صادرات": "/export",
    "/استخدام": "/careers",
    "/رویدادها": "/events",
    "/اخبار": "/events",
    "/گواهینامه-ها": "/certificates",
    "/دستگاه-کارکرده": "/used-machinery",
    "/واحدهای-شرکت": "/units",
    "/مشکلات-و-روش-های-رفع-آن-ها-در-نان": "/blog/article-3330",
    "/اصول-و-نکات-مهم-ورزدهی-خمیر": "/blog/article-2212",
    "/انواع-آرد": "/blog/article-2146",
    "/fa/دستگاه-تونلی-گردان-روتاری": "/products/product-1712",
    "/fa/فر-گردان": "/products/product-1712",
    "/fa": "/",
    "/en": "/en",
    "/ar": "/ar",
    "/tr": "/tr",
    "/ru": "/ru",
    "/ku": "/ku",
}


def normalize_redirect_path(raw: str) -> str:
    """Normalize a URL path (with optional query string) consistently."""
    decoded = unquote((raw or "").strip())
    if not decoded:
        return ""
    if decoded.startswith(("http://", "https://")):
        parsed = urlparse(decoded)
        path_part = parsed.path or "/"
        query_part = parsed.query
    elif "?" in decoded:
        path_part, query_part = decoded.split("?", 1)
    else:
        path_part, query_part = decoded, ""

    if not path_part.startswith("/"):
        path_part = "/" + path_part
    while "//" in path_part:
        path_part = path_part.replace("//", "/")
    if len(path_part) > 1 and path_part.endswith("/"):
        path_part = path_part.rstrip("/")

    return f"{path_part}?{query_part}" if query_part else path_part


def _load_wp_target_map() -> dict[str, str]:
    global _WPA_TARGET_MAP_CACHE
    if _WPA_TARGET_MAP_CACHE is not None:
        return _WPA_TARGET_MAP_CACHE

    mapping: dict[str, str] = dict(STATIC_LEGACY_MAP)
    csv_path = Path(settings.BASE_DIR).parent / "docs" / "URL_REDIRECT_MAP.csv"
    if csv_path.exists():
        try:
            with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
                for row in csv.DictReader(f):
                    orig = (row.get("original_url") or "").strip()
                    tgt = (row.get("target_path") or "").strip()
                    if orig and tgt and tgt.startswith("/"):
                        norm = normalize_redirect_path(orig)
                        if norm:
                            mapping[norm] = tgt
        except Exception:
            pass
    _WPA_TARGET_MAP_CACHE = mapping
    return mapping


def resolve_redirect_target(raw_target: str) -> str:
    """Convert absolute pakandishan.com WP URLs to clean relative SPA routes."""
    tgt = (raw_target or "").strip()
    if not tgt:
        return ""
    if tgt.startswith(("http://pakandishan.com", "https://pakandishan.com", "http://www.pakandishan.com", "https://www.pakandishan.com")):
        norm = normalize_redirect_path(tgt)
        wp_map = _load_wp_target_map()
        if norm in wp_map:
            return wp_map[norm]
        # Prefix-based heuristics for legacy WP sections
        path_only = norm.split("?", 1)[0]
        if path_only.startswith("/product/") or path_only.startswith("/fa/product/"):
            return "/products"
        if path_only.startswith("/category/") or path_only.startswith("/fa/category/") or path_only.startswith("/fa/بلاگ-ما"):
            return "/blog"
        if "نمایشگاه" in path_only:
            return "/events"
        if "واحد-نمونه" in path_only:
            return "/units"
        return norm
    return tgt


def get_active_redirect_map() -> dict[str, tuple[int, str, int]]:
    cached = cache.get(REDIRECT_CACHE_KEY)
    if isinstance(cached, dict):
        return cached
    rules: dict[str, tuple[int, str, int]] = {}
    for r in RedirectRule.objects.filter(is_active=True).only(
        "id", "source_path", "target_url", "status_code"
    ):
        norm = normalize_redirect_path(r.source_path)
        if norm:
            rules[norm] = (r.id, r.target_url, r.status_code)
    cache.set(REDIRECT_CACHE_KEY, rules, REDIRECT_CACHE_TTL)
    return rules


def invalidate_redirect_cache() -> None:
    cache.delete(REDIRECT_CACHE_KEY)


@receiver(post_save, sender=RedirectRule)
@receiver(post_delete, sender=RedirectRule)
def _on_redirect_rule_change(sender, **kwargs):
    invalidate_redirect_cache()


class RedirectRuleMiddleware:
    """Enforces active RedirectRule entries (including query strings) via cached lookup."""

    SKIP_PREFIXES = ("/admin/", "/api/", "/static/", "/media/")

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.method in ("GET", "HEAD"):
            raw_path = request.path
            if not raw_path.startswith(self.SKIP_PREFIXES) and raw_path != "/admin":
                rules = get_active_redirect_map()
                if rules:
                    full_norm = normalize_redirect_path(request.get_full_path())
                    path_norm = normalize_redirect_path(raw_path)
                    match = rules.get(full_norm) or rules.get(path_norm)
                    if match:
                        rule_id, target_url, status_code = match
                        RedirectRule.objects.filter(pk=rule_id).update(
                            hit_count=F("hit_count") + 1
                        )
                        if status_code == 410:
                            return HttpResponseGone()
                        target = target_url or "/"
                        if status_code == 302:
                            return HttpResponseRedirect(target)
                        return HttpResponsePermanentRedirect(target)

        return self.get_response(request)
