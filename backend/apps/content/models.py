from django.db import models
from apps.core.models import TimeStampedModel


class Article(TimeStampedModel):
    STATUS_CHOICES = [("draft", "Draft"), ("published", "Published")]

    slug = models.SlugField(max_length=120, unique=True)
    published_at = models.DateField()
    date_fa = models.CharField(max_length=32, blank=True, default="")
    read_time_min = models.PositiveSmallIntegerField(default=5)
    image_url = models.CharField(max_length=500, blank=True, default="")
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="published")
    category = models.JSONField(default=dict)
    title = models.JSONField(default=dict)
    excerpt = models.JSONField(default=dict)
    paragraphs = models.JSONField(default=dict)
    seo_title = models.JSONField(default=dict, blank=True)
    seo_description = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ["-published_at", "-id"]

    def __str__(self) -> str:
        return self.title.get("fa") or self.slug


class Event(TimeStampedModel):
    STATUS_CHOICES = [("draft", "Draft"), ("published", "Published")]

    slug = models.SlugField(max_length=120, unique=True)
    event_year = models.CharField(max_length=24)
    event_date = models.DateField(null=True, blank=True)
    image_url = models.CharField(max_length=500, blank=True, default="")
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="published")
    sort_order = models.PositiveIntegerField(default=0)
    title = models.JSONField(default=dict)
    summary = models.JSONField(default=dict)
    body = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ["sort_order", "-id"]

    def __str__(self) -> str:
        return f"[{self.event_year}] {self.title.get('fa') or self.slug}"


class FaqItem(TimeStampedModel):
    category = models.CharField(max_length=64, default="general")
    sort_order = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)
    question = models.JSONField(default=dict)
    answer = models.JSONField(default=dict)

    class Meta:
        ordering = ["sort_order", "id"]
        verbose_name = "FAQ Item"
        verbose_name_plural = "FAQ Items"

    def __str__(self) -> str:
        return self.question.get("fa") or f"FAQ #{self.id}"


class Office(TimeStampedModel):
    slug = models.SlugField(max_length=64, unique=True)
    sort_order = models.PositiveIntegerField(default=0)
    phone = models.CharField(max_length=32)
    landline = models.CharField(max_length=32, blank=True, default="")
    postal_code = models.CharField(max_length=20, blank=True, default="")
    working_hours = models.JSONField(default=dict, blank=True)
    city = models.JSONField(default=dict)
    role = models.JSONField(default=dict)
    address = models.JSONField(default=dict)
    extension = models.JSONField(default=dict)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self) -> str:
        return self.city.get("fa") or self.slug


class StaffContact(TimeStampedModel):
    DEPT_CHOICES = [("sales", "Sales"), ("after_sales", "After-Sales")]

    department = models.CharField(max_length=20, choices=DEPT_CHOICES)
    full_name = models.JSONField(default=dict)
    phone = models.CharField(max_length=32)
    extension = models.CharField(max_length=16, blank=True, default="")
    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["department", "sort_order", "id"]

    def __str__(self) -> str:
        return f"{self.full_name.get('fa', '')} ({self.department} ext {self.extension})"


class Representative(TimeStampedModel):
    province_code = models.CharField(max_length=40, unique=True)
    province_name = models.JSONField(default=dict)
    agent_name = models.CharField(max_length=160, blank=True, default="")
    phone = models.CharField(max_length=32, blank=True, default="")
    address = models.JSONField(default=dict, blank=True)
    is_active = models.BooleanField(default=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "province_code"]

    def __str__(self) -> str:
        return self.province_name.get("fa") or self.province_code


class MediaAsset(TimeStampedModel):
    title = models.CharField(max_length=200)
    file = models.FileField(upload_to="cms_media/")
    alt_text = models.JSONField(default=dict, blank=True)
    mime_type = models.CharField(max_length=80, blank=True, default="")
    size_bytes = models.PositiveBigIntegerField(default=0)

    def save(self, *args, **kwargs):
        if self.file and not self.size_bytes:
            self.size_bytes = self.file.size
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return self.title
