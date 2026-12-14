from django.core.cache import cache
from django.http import HttpRequest


def get_client_ip(request: HttpRequest) -> str:
    xff = request.META.get("HTTP_X_FORWARDED_FOR")
    if xff:
        return xff.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR", "unknown")


def is_rate_limited(
    request: HttpRequest,
    scope: str,
    limit: int = 10,
    window_seconds: int = 60,
) -> bool:
    ip = get_client_ip(request)
    key = f"rl:{scope}:{ip}"
    current = cache.get(key)
    if current is None:
        cache.set(key, 1, timeout=window_seconds)
        return False
    if int(current) >= limit:
        return True
    try:
        cache.incr(key)
    except ValueError:
        cache.set(key, int(current) + 1, timeout=window_seconds)
    return False
