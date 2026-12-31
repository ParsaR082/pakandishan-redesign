import uuid
from django.core.files.storage import storages
from django.db import models
from apps.core.models import TimeStampedModel


def get_private_cv_storage():
    return storages["private_cvs"]


def generate_reference(prefix: str) -> str:
    return f"{prefix}-{uuid.uuid4().hex[:8].upper()}"


class ConsultationLead(TimeStampedModel):
    STATUS_CHOICES = [
        ("new", "New"),
        ("contacted", "Contacted"),
        ("quoted", "Quoted"),
        ("closed", "Closed"),
    ]

    reference_code = models.CharField(max_length=24, unique=True, editable=False)
    full_name = models.CharField(max_length=160)
    phone_normalized = models.CharField(max_length=32, db_index=True)
    machine_type = models.CharField(max_length=200)
    description = models.TextField(blank=True, default="")
    locale = models.CharField(max_length=5, default="fa")
    source_url = models.CharField(max_length=500, blank=True, default="")
    department = models.CharField(max_length=32, default="sales")
    assigned_to = models.CharField(max_length=120, blank=True, default="")
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="new")
    internal_notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.reference_code:
            self.reference_code = generate_reference("PA")
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.reference_code} — {self.full_name} ({self.phone_normalized})"


class CareerApplication(TimeStampedModel):
    STATUS_CHOICES = [
        ("new", "New"),
        ("reviewed", "Reviewed"),
        ("interview", "Interview"),
        ("rejected", "Rejected"),
    ]

    reference_code = models.CharField(max_length=24, unique=True, editable=False)
    full_name = models.CharField(max_length=160)
    phone_normalized = models.CharField(max_length=32, db_index=True)
    role_category = models.CharField(max_length=120)
    gender = models.CharField(max_length=32, blank=True, default="")
    marital_status = models.CharField(max_length=32, blank=True, default="")
    housing_status = models.CharField(max_length=32, blank=True, default="")
    military_exemption = models.CharField(max_length=32, blank=True, default="")
    experience_summary = models.TextField(blank=True, default="")
    cv_file = models.FileField(storage=get_private_cv_storage, upload_to="cvs/")
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="new")
    internal_notes = models.TextField(blank=True, default="")

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.reference_code:
            self.reference_code = generate_reference("HR")
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.reference_code} — {self.full_name} ({self.role_category})"
