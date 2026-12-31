from django.contrib import admin
from .models import AdminAuditLog, RedirectRule, SeoMetadata, SiteSetting, TranslationOverride


@admin.register(TranslationOverride)
class TranslationOverrideAdmin(admin.ModelAdmin):
    list_display = ("locale", "key", "updated_at")
    list_filter = ("locale",)
    search_fields = ("key", "value")


@admin.register(SeoMetadata)
class SeoMetadataAdmin(admin.ModelAdmin):
    list_display = ("route_path", "noindex", "updated_at")
    list_filter = ("noindex",)
    search_fields = ("route_path",)


@admin.register(RedirectRule)
class RedirectRuleAdmin(admin.ModelAdmin):
    list_display = ("source_path", "target_url", "status_code", "is_active", "hit_count", "updated_at")
    list_filter = ("status_code", "is_active")
    search_fields = ("source_path", "target_url", "note")


@admin.register(SiteSetting)
class SiteSettingAdmin(admin.ModelAdmin):
    list_display = ("key", "updated_at")


@admin.register(AdminAuditLog)
class AdminAuditLogAdmin(admin.ModelAdmin):
    list_display = ("created_at", "username", "action", "model_name", "object_id", "summary")
    list_filter = ("action", "model_name")
    search_fields = ("username", "summary", "object_id")
    readonly_fields = ("user", "username", "action", "model_name", "object_id", "summary", "created_at")
