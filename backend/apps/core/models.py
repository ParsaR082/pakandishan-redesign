from django.conf import settings
from django.db import models


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class TranslationOverride(TimeStampedModel):
    locale = models.CharField(
        max_length=5,
        choices=[
            ("fa", "Persian"),
            ("en", "English"),
            ("ar", "Arabic"),
            ("tr", "Turkish"),
            ("ru", "Russian"),
            ("ku", "Kurdish"),
        ],
    )
    key = models.CharField(max_length=160)
    value = models.TextField()

    class Meta:
        unique_together = [("locale", "key")]
        ordering = ["locale", "key"]

    def __str__(self) -> str:
        return f"[{self.locale}] {self.key}"


class SeoMetadata(TimeStampedModel):
    route_path = models.CharField(max_length=255, unique=True)
    seo_title = models.JSONField(default=dict)
    seo_description = models.JSONField(default=dict)
    canonical_override = models.URLField(blank=True, default="")
    noindex = models.BooleanField(default=False)

    class Meta:
        verbose_name = "SEO Metadata"
        verbose_name_plural = "SEO Metadata"

    def __str__(self) -> str:
        return self.route_path


class RedirectRule(TimeStampedModel):
    STATUS_CHOICES = [
        (301, "301 Permanent"),
        (302, "302 Temporary"),
        (410, "410 Gone"),
    ]

    source_path = models.CharField(max_length=500, unique=True)
    target_url = models.CharField(max_length=500, blank=True, default="")
    status_code = models.PositiveSmallIntegerField(choices=STATUS_CHOICES, default=301)
    is_active = models.BooleanField(default=True)
    hit_count = models.PositiveIntegerField(default=0)
    note = models.CharField(max_length=255, blank=True, default="")

    class Meta:
        ordering = ["source_path"]
        verbose_name = "Redirect Rule"
        verbose_name_plural = "Redirect Rules"

    def __str__(self) -> str:
        return f"{self.source_path} -> {self.target_url} ({self.status_code})"


class SiteSetting(TimeStampedModel):
    key = models.CharField(max_length=64, unique=True, default="default")
    contact = models.JSONField(default=dict, blank=True)
    social = models.JSONField(default=dict, blank=True)
    stats = models.JSONField(default=dict, blank=True)
    scripts = models.JSONField(default=dict, blank=True)
    notifications = models.JSONField(default=dict, blank=True)

    class Meta:
        verbose_name = "Site Setting"
        verbose_name_plural = "Site Settings"

    def __str__(self) -> str:
        return f"Site Settings ({self.key})"


class AdminAuditLog(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="admin_audit_logs",
    )
    username = models.CharField(max_length=150, blank=True, default="")
    action = models.CharField(max_length=32)  # create / update / delete / import / login
    model_name = models.CharField(max_length=64)
    object_id = models.CharField(max_length=64, blank=True, default="")
    summary = models.CharField(max_length=300, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Admin Audit Log"
        verbose_name_plural = "Admin Audit Logs"

    def __str__(self) -> str:
        return f"[{self.action}] {self.model_name} #{self.object_id} by {self.username}"
