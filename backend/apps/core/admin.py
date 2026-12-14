from django.contrib import admin
from .models import SeoMetadata, TranslationOverride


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
