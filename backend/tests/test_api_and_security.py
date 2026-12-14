import io
import json
import pytest
from django.contrib.auth.models import Group, User
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from apps.accounts.permissions import ensure_rbac_groups
from apps.leads.models import CareerApplication, ConsultationLead


@pytest.fixture(autouse=True)
def clear_cache():
    cache.clear()
    yield
    cache.clear()


@pytest.fixture
def seeded_db(db):
    call_command("seed_pakandishan")


def test_health_and_catalog_endpoints(client, seeded_db):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"

    for lang in ("fa", "en", "ar", "tr", "ru"):
        prods = client.get(f"/api/products?locale={lang}")
        assert prods.status_code == 200
        data = prods.json()
        assert data["total"] == 20

        detail = client.get(f"/api/products/lavash-rotary-automatic-set?locale={lang}")
        assert detail.status_code == 200
        assert len(detail.json()["highlights"]) >= 3

    filtered = client.get("/api/products?locale=fa&category=sangak")
    assert filtered.status_code == 200
    assert filtered.json()["total"] == 1

    searched = client.get("/api/products?locale=fa&q=شاطریار")
    assert searched.status_code == 200
    assert searched.json()["total"] >= 2


def test_content_endpoints(client, seeded_db):
    assert client.get("/api/articles?locale=ru").json()["total"] == 6
    assert client.get("/api/articles/article-10772?locale=ar").status_code == 200
    assert len(client.get("/api/faqs?locale=en").json()) == 5
    assert len(client.get("/api/offices?locale=fa").json()) == 3
    assert len(client.get("/api/staff?locale=fa").json()) == 8
    assert len(client.get("/api/representatives?locale=tr").json()) == 31
    assert len(client.get("/api/certifications?locale=ar").json()) == 4
    assert len(client.get("/api/events?locale=en").json()) == 6


def test_consultation_validation_persistence_honeypot_and_ratelimit(client, seeded_db):
    # Invalid phone
    bad = client.post(
        "/api/consultations",
        data=json.dumps({
            "full_name": "علی رضایی",
            "phone": "123",
            "machine_type": "ست لواش",
        }),
        content_type="application/json",
    )
    assert bad.status_code == 400
    assert "phone" in bad.json()["errors"]

    # Honeypot trap
    bot = client.post(
        "/api/consultations",
        data=json.dumps({
            "full_name": "Bot User",
            "phone": "09123456789",
            "machine_type": "Lavash",
            "website": "http://spam.example.com",
        }),
        content_type="application/json",
    )
    assert bot.status_code == 201
    assert ConsultationLead.objects.count() == 0

    # Valid submission with Persian digits
    ok = client.post(
        "/api/consultations",
        data=json.dumps({
            "full_name": "محمد کریمی",
            "phone": "۰۹۹۶۰۷۸۶۶۱۷",
            "machine_type": "ست اتوماتیک نان لواش",
            "description": "درخواست مشاوره برای راه‌اندازی خط جدید",
            "locale": "fa",
        }),
        content_type="application/json",
    )
    assert ok.status_code == 201
    assert ok.json()["reference_code"].startswith("PA-")
    assert ConsultationLead.objects.filter(phone_normalized="09960786617").count() == 1

    # Rate limit after 10 requests
    for _ in range(9):
        client.post(
            "/api/consultations",
            data=json.dumps({
                "full_name": "محمد کریمی",
                "phone": "09123456789",
                "machine_type": "Lavash",
            }),
            content_type="application/json",
        )
    limited = client.post(
        "/api/consultations",
        data=json.dumps({
            "full_name": "محمد کریمی",
            "phone": "09123456789",
            "machine_type": "Lavash",
        }),
        content_type="application/json",
    )
    assert limited.status_code == 429


def test_careers_cv_magic_byte_security_and_persistence(client, seeded_db, tmp_path, settings):
    settings.PRIVATE_MEDIA_ROOT = tmp_path
    settings.STORAGES = {
        **settings.STORAGES,
        "private_cvs": {
            "BACKEND": "django.core.files.storage.FileSystemStorage",
            "OPTIONS": {"location": str(tmp_path)},
        },
    }

    # Fake PDF (plain text pretending to be .pdf)
    fake_pdf = SimpleUploadedFile("resume.pdf", b"not-a-real-pdf-payload", content_type="application/pdf")
    bad = client.post(
        "/api/careers",
        data={
            "full_name": "رضا احمدی",
            "phone": "09141234567",
            "role_category": "QC",
            "cv_file": fake_pdf,
        },
    )
    assert bad.status_code == 400
    assert "cvFile" in bad.json()["errors"]

    # Oversized (>5MB)
    big_pdf = SimpleUploadedFile("big.pdf", b"%PDF-1.4\n" + (b"0" * (5 * 1024 * 1024 + 10)))
    too_big = client.post(
        "/api/careers",
        data={
            "full_name": "رضا احمدی",
            "phone": "09141234567",
            "role_category": "QC",
            "cv_file": big_pdf,
        },
    )
    assert too_big.status_code == 400

    # Valid PDF
    valid_pdf = SimpleUploadedFile("cv.pdf", b"%PDF-1.4\n%Valid CV content\n", content_type="application/pdf")
    ok = client.post(
        "/api/careers",
        data={
            "full_name": "رضا احمدی",
            "phone": "09141234567",
            "role_category": "فنی و مهندسی",
            "cv_file": valid_pdf,
        },
    )
    assert ok.status_code == 201
    assert ok.json()["reference_code"].startswith("HR-")
    assert CareerApplication.objects.count() == 1


def test_rbac_groups_and_auth_endpoints(client, seeded_db):
    ensure_rbac_groups()
    hr_user = User.objects.create_user(username="hr_staff", password="StrongPassword123!", is_staff=True)
    hr_user.groups.add(Group.objects.get(name="HR Manager"))

    sales_user = User.objects.create_user(username="sales_staff", password="StrongPassword123!", is_staff=True)
    sales_user.groups.add(Group.objects.get(name="Sales Manager"))

    assert hr_user.has_perm("leads.view_careerapplication")
    assert not hr_user.has_perm("leads.view_consultationlead")
    assert sales_user.has_perm("leads.view_consultationlead")
    assert not sales_user.has_perm("leads.view_careerapplication")

    # Auth endpoints
    assert client.get("/api/auth/me").status_code == 401
    login_res = client.post(
        "/api/auth/login",
        data=json.dumps({"username": "hr_staff", "password": "StrongPassword123!"}),
        content_type="application/json",
    )
    assert login_res.status_code == 200
    assert "HR Manager" in login_res.json()["roles"]
    assert client.get("/api/auth/me").status_code == 200
    assert client.post("/api/auth/logout").status_code == 200
