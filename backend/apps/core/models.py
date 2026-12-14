from django.db import models


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class TranslationOverride(TimeStampedModel):
    locale = models.CharField(
        max_length=5,
        choices=[("fa", "Persian"), ("en", "English"), ("ar", "Arabic"), ("tr", "Turkish"), ("ru", "Russian")],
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
