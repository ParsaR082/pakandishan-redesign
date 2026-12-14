from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path
from .api import api

admin.site.site_header = "مدیریت وب‌سایت پاک‌اندیشان | Pak Andishan Admin"
admin.site.site_title = "Pak Andishan Admin"
admin.site.index_title = "کنترل پنل محتوا، محصولات و درخواست‌ها"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", api.urls),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
