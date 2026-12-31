from ninja import NinjaAPI
from apps.core.api import router as core_router
from apps.accounts.api import router as auth_router
from apps.accounts.admin_api import router as admin_router
from apps.catalog.api import router as catalog_router
from apps.content.api import router as content_router
from apps.leads.api import router as leads_router

api = NinjaAPI(
    title="Pak Andishan Enterprise API",
    version="1.0.0",
    description="Official REST API for Pak Andishan Machinery Co. (pakandishan.com)",
    docs_url="/docs",
)

api.add_router("/", core_router)
api.add_router("/auth", auth_router)
api.add_router("/admin", admin_router)
api.add_router("/", catalog_router)
api.add_router("/", content_router)
api.add_router("/", leads_router)
