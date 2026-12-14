from datetime import datetime, timezone
from django.db import connection
from django.core.cache import cache
from ninja import Router, Schema

router = Router(tags=["Core"])


class HealthOut(Schema):
    status: str
    database: str
    cache: str
    timestamp: str


@router.get("/health", response=HealthOut)
def health_check(request):
    db_status = "ok"
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
    except Exception:
        db_status = "error"

    cache_status = "ok"
    try:
        cache.set("health_ping", "1", timeout=5)
        if cache.get("health_ping") != "1":
            cache_status = "error"
    except Exception:
        cache_status = "error"

    overall = "ok" if db_status == "ok" and cache_status == "ok" else "degraded"
    return {
        "status": overall,
        "database": db_status,
        "cache": cache_status,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
