from django.contrib import admin
from .models import Article, Event, FaqItem, MediaAsset, Office, Representative, StaffContact


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("slug", "get_title_fa", "published_at", "read_time_min", "status")
    list_filter = ("status", "published_at")
    search_fields = ("slug", "title", "excerpt")

    @admin.display(description="Title (FA)")
    def get_title_fa(self, obj: Article) -> str:
        return obj.title.get("fa", obj.slug)


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("slug", "event_year", "get_title_fa", "status", "sort_order")
    list_filter = ("status", "event_year")

    @admin.display(description="Title (FA)")
    def get_title_fa(self, obj: Event) -> str:
        return obj.title.get("fa", obj.slug)


@admin.register(FaqItem)
class FaqItemAdmin(admin.ModelAdmin):
    list_display = ("id", "category", "get_q_fa", "is_published", "sort_order")
    list_filter = ("is_published", "category")
    ordering = ("sort_order",)

    @admin.display(description="Question (FA)")
    def get_q_fa(self, obj: FaqItem) -> str:
        return obj.question.get("fa", f"#{obj.id}")


@admin.register(Office)
class OfficeAdmin(admin.ModelAdmin):
    list_display = ("slug", "get_city_fa", "phone", "landline", "postal_code")

    @admin.display(description="City (FA)")
    def get_city_fa(self, obj: Office) -> str:
        return obj.city.get("fa", obj.slug)


@admin.register(StaffContact)
class StaffContactAdmin(admin.ModelAdmin):
    list_display = ("department", "get_name_fa", "phone", "extension", "is_active")
    list_filter = ("department", "is_active")

    @admin.display(description="Name (FA)")
    def get_name_fa(self, obj: StaffContact) -> str:
        return obj.full_name.get("fa", "")


@admin.register(Representative)
class RepresentativeAdmin(admin.ModelAdmin):
    list_display = ("province_code", "get_prov_fa", "agent_name", "phone", "is_active")
    list_filter = ("is_active",)
    search_fields = ("province_code", "province_name", "agent_name")

    @admin.display(description="Province (FA)")
    def get_prov_fa(self, obj: Representative) -> str:
        return obj.province_name.get("fa", obj.province_code)


@admin.register(MediaAsset)
class MediaAssetAdmin(admin.ModelAdmin):
    list_display = ("title", "mime_type", "size_bytes", "created_at")
    search_fields = ("title",)
