from django.db import models
from apps.core.models import TimeStampedModel


class Category(TimeStampedModel):
    slug = models.SlugField(max_length=64, unique=True)
    sort_order = models.PositiveIntegerField(default=0)
    image_url = models.CharField(max_length=500, blank=True, default="")
    title = models.JSONField(default=dict)
    subtitle = models.JSONField(default=dict)
    description = models.JSONField(default=dict)

    class Meta:
        ordering = ["sort_order", "id"]
        verbose_name_plural = "Categories"

    def __str__(self) -> str:
        return self.title.get("fa") or self.slug


class Product(TimeStampedModel):
    STATUS_CHOICES = [("draft", "Draft"), ("published", "Published")]

    slug = models.SlugField(max_length=120, unique=True)
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")
    featured = models.BooleanField(default=False)
    is_used = models.BooleanField(default=False)
    is_spare_part = models.BooleanField(default=False)
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="published")
    sort_order = models.PositiveIntegerField(default=0)
    image_url = models.CharField(max_length=500, blank=True, default="")
    gallery_urls = models.JSONField(default=list, blank=True)
    related_slugs = models.JSONField(default=list, blank=True)
    name = models.JSONField(default=dict)
    tagline = models.JSONField(default=dict)
    short_description = models.JSONField(default=dict)
    full_description = models.JSONField(default=dict)
    highlights = models.JSONField(default=dict)
    seo_title = models.JSONField(default=dict, blank=True)
    seo_description = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self) -> str:
        return self.name.get("fa") or self.slug


class ProductSpec(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="specs")
    sort_order = models.PositiveIntegerField(default=0)
    unit = models.CharField(max_length=32, blank=True, default="")
    label = models.JSONField(default=dict)
    value = models.JSONField(default=dict)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self) -> str:
        return f"{self.product.slug} — {self.label.get('en') or self.label.get('fa')}"


class Certification(TimeStampedModel):
    slug = models.SlugField(max_length=64, unique=True)
    code = models.CharField(max_length=32)
    sort_order = models.PositiveIntegerField(default=0)
    scan_image_url = models.CharField(max_length=500, blank=True, default="")
    year = models.JSONField(default=dict)
    title = models.JSONField(default=dict)
    description = models.JSONField(default=dict)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self) -> str:
        return f"{self.code} — {self.title.get('fa') or self.slug}"
