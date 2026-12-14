from django.contrib import admin
from .models import Category, Certification, Product, ProductSpec


class ProductSpecInline(admin.TabularInline):
    model = ProductSpec
    extra = 1
    fields = ("sort_order", "unit", "label", "value")


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("slug", "get_title_fa", "sort_order", "updated_at")
    ordering = ("sort_order",)
    search_fields = ("slug", "title")

    @admin.display(description="Title (FA)")
    def get_title_fa(self, obj: Category) -> str:
        return obj.title.get("fa", obj.slug)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("slug", "get_name_fa", "category", "featured", "is_used", "status", "sort_order")
    list_filter = ("status", "featured", "is_used", "category")
    search_fields = ("slug", "name", "tagline")
    inlines = [ProductSpecInline]
    actions = ["mark_published", "mark_draft"]

    @admin.display(description="Name (FA)")
    def get_name_fa(self, obj: Product) -> str:
        return obj.name.get("fa", obj.slug)

    @admin.action(description="Publish selected products")
    def mark_published(self, request, queryset):
        queryset.update(status="published")

    @admin.action(description="Set selected products to draft")
    def mark_draft(self, request, queryset):
        queryset.update(status="draft")


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ("code", "slug", "sort_order", "updated_at")
    ordering = ("sort_order",)
