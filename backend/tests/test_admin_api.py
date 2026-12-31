import json
import pytest
from django.contrib.auth.models import Group, User
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client

from apps.accounts.permissions import ensure_rbac_groups
from apps.catalog.models import Category, Product
from apps.leads.models import CareerApplication, ConsultationLead


@pytest.mark.django_db
def test_admin_api_requires_auth():
    client = Client()
    assert client.get("/api/admin/stats").status_code == 401
    assert client.get("/api/admin/products").status_code == 401
    assert client.get("/api/admin/leads").status_code == 401
    assert client.get("/api/admin/users").status_code == 401


@pytest.mark.django_db
def test_admin_rbac_isolation():
    ensure_rbac_groups()

    editor = User.objects.create_user(username="editor1", password="StrongPassword123!")
    editor.groups.add(Group.objects.get(name="Content Editor"))

    sales = User.objects.create_user(username="sales1", password="StrongPassword123!")
    sales.groups.add(Group.objects.get(name="Sales Manager"))

    hr = User.objects.create_user(username="hr1", password="StrongPassword123!")
    hr.groups.add(Group.objects.get(name="HR Manager"))

    # Content Editor
    c = Client()
    c.force_login(editor)
    assert c.get("/api/admin/stats").status_code == 200
    assert c.get("/api/admin/products").status_code == 200
    assert c.get("/api/admin/translations/fa").status_code == 200
    assert c.get("/api/admin/seo").status_code == 200
    assert c.get("/api/admin/leads").status_code == 403
    assert c.get("/api/admin/applications").status_code == 403
    assert c.get("/api/admin/users").status_code == 403

    # Sales Manager
    c = Client()
    c.force_login(sales)
    assert c.get("/api/admin/stats").status_code == 200
    assert c.get("/api/admin/leads").status_code == 200
    assert c.get("/api/admin/leads/export").status_code == 200
    assert c.get("/api/admin/products").status_code == 200
    assert c.post(
        "/api/admin/categories",
        data=json.dumps({"slug": "nope", "title": {"fa": "نه"}}),
        content_type="application/json",
    ).status_code == 403
    assert c.get("/api/admin/applications").status_code == 403
    assert c.get("/api/admin/users").status_code == 403

    # HR Manager
    c = Client()
    c.force_login(hr)
    assert c.get("/api/admin/stats").status_code == 200
    assert c.get("/api/admin/applications").status_code == 200
    assert c.get("/api/admin/leads").status_code == 403
    assert c.get("/api/admin/products").status_code == 403
    assert c.get("/api/admin/users").status_code == 403


@pytest.mark.django_db
def test_admin_full_crud_superadmin():
    ensure_rbac_groups()
    admin = User.objects.create_superuser(
        username="superadmin_test", email="admin@example.com", password="StrongPassword123!"
    )
    c = Client()
    c.force_login(admin)

    # Stats
    r = c.get("/api/admin/stats")
    assert r.status_code == 200
    assert "counts" in r.json()

    # Category CRUD
    r = c.post(
        "/api/admin/categories",
        data=json.dumps({"slug": "test-ovens", "title": {"fa": "فرهای تست", "en": "Test Ovens"}, "sort_order": 1}),
        content_type="application/json",
    )
    assert r.status_code == 201
    cat_id = r.json()["id"]

    # Product CRUD + Specs replace
    r = c.post(
        "/api/admin/products",
        data=json.dumps({
            "slug": "test-rotary-oven",
            "category_id": cat_id,
            "name": {"fa": "فر گردان تست", "en": "Test Rotary Oven"},
            "status": "published",
            "featured": True,
        }),
        content_type="application/json",
    )
    assert r.status_code == 201
    prod_id = r.json()["id"]

    # Protected category delete fails while product exists
    assert c.delete(f"/api/admin/categories/{cat_id}").status_code == 400

    # Replace specs
    r = c.put(
        f"/api/admin/products/{prod_id}/specs",
        data=json.dumps([
            {"sort_order": 0, "unit": "kW", "label": {"fa": "توان"}, "value": {"fa": "45"}},
        ]),
        content_type="application/json",
    )
    assert r.status_code == 200
    assert len(r.json()) == 1

    # Delete product then category
    assert c.delete(f"/api/admin/products/{prod_id}").status_code == 200
    assert c.delete(f"/api/admin/categories/{cat_id}").status_code == 200

    # Articles CRUD
    r = c.post(
        "/api/admin/articles",
        data=json.dumps({
            "slug": "test-article",
            "published_at": "2026-12-31",
            "read_time_min": 4,
            "title": {"fa": "مقاله تست"},
            "paragraphs": {"fa": ["پاراگراف اول"]},
        }),
        content_type="application/json",
    )
    assert r.status_code == 201
    art_id = r.json()["id"]
    assert c.patch(
        f"/api/admin/articles/{art_id}",
        data=json.dumps({"read_time_min": 6}),
        content_type="application/json",
    ).status_code == 200
    assert c.delete(f"/api/admin/articles/{art_id}").status_code == 200

    # Events CRUD
    r = c.post(
        "/api/admin/events",
        data=json.dumps({"slug": "test-event", "event_year": "1405", "title": {"fa": "رویداد تست"}}),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/events/{r.json()['id']}").status_code == 200

    # FAQs CRUD
    r = c.post(
        "/api/admin/faqs",
        data=json.dumps({"category": "general", "question": {"fa": "سوال؟"}, "answer": {"fa": "پاسخ"}}),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/faqs/{r.json()['id']}").status_code == 200

    # Offices CRUD
    r = c.post(
        "/api/admin/offices",
        data=json.dumps({"slug": "test-office", "phone": "09120000000", "city": {"fa": "تهران"}}),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/offices/{r.json()['id']}").status_code == 200

    # Staff CRUD
    r = c.post(
        "/api/admin/staff",
        data=json.dumps({"department": "sales", "phone": "09120000001", "full_name": {"fa": "کارشناس تست"}}),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/staff/{r.json()['id']}").status_code == 200

    # Representative CRUD
    r = c.post(
        "/api/admin/representatives",
        data=json.dumps({"province_code": "99", "province_name": {"fa": "تست"}}),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/representatives/{r.json()['id']}").status_code == 200

    # Certification CRUD
    r = c.post(
        "/api/admin/certifications",
        data=json.dumps({"slug": "iso-test", "code": "ISO-9999", "title": {"fa": "تست"}}),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/certifications/{r.json()['id']}").status_code == 200

    # Translations upsert/list/delete
    r = c.patch(
        "/api/admin/translations/fa",
        data=json.dumps({"items": [{"key": "hero.title", "value": "عنوان تست"}]}),
        content_type="application/json",
    )
    assert r.status_code == 200
    tr_id = r.json()[0]["id"]
    assert c.delete(f"/api/admin/translations/item/{tr_id}").status_code == 200

    # SEO upsert/list/delete
    r = c.put(
        "/api/admin/seo",
        data=json.dumps({"route_path": "/products", "seo_title": {"fa": "محصولات پاک‌اندیشان"}}),
        content_type="application/json",
    )
    assert r.status_code == 200
    assert c.delete(f"/api/admin/seo/{r.json()['id']}").status_code == 200

    # Media upload & delete
    fake_png = SimpleUploadedFile("test.png", b"\x89PNG\r\n\x1a\n" + b"0" * 32, content_type="image/png")
    r = c.post("/api/admin/media", {"title": "Test PNG", "alt_fa": "تست", "file": fake_png})
    assert r.status_code == 201
    assert c.delete(f"/api/admin/media/{r.json()['id']}").status_code == 200

    # Leads update & CSV export
    lead = ConsultationLead.objects.create(
        full_name="مشتری تست", phone_normalized="09123456789", machine_type="فر گردان"
    )
    assert c.patch(
        f"/api/admin/leads/{lead.id}",
        data=json.dumps({"status": "quoted", "internal_notes": "پیش‌فاکتور ارسال شد"}),
        content_type="application/json",
    ).status_code == 200
    export_res = c.get("/api/admin/leads/export")
    assert export_res.status_code == 200
    assert "text/csv" in export_res["Content-Type"]

    # Career application update & CV download
    cv = SimpleUploadedFile("resume.pdf", b"%PDF-1.4\nhello", content_type="application/pdf")
    app = CareerApplication.objects.create(
        full_name="متقاضی تست", phone_normalized="09129876543", role_category="جوشکار", cv_file=cv
    )
    assert c.patch(
        f"/api/admin/applications/{app.id}",
        data=json.dumps({"status": "interview"}),
        content_type="application/json",
    ).status_code == 200
    assert c.get(f"/api/admin/applications/{app.id}/cv").status_code == 200

    # Users CRUD & prevent self-delete
    assert c.delete(f"/api/admin/users/{admin.id}").status_code == 400
    r = c.post(
        "/api/admin/users",
        data=json.dumps({
            "username": "new_editor",
            "email": "e@example.com",
            "password": "AnotherStrongPassword!1",
            "roles": ["Content Editor"],
        }),
        content_type="application/json",
    )
    assert r.status_code == 201
    assert c.delete(f"/api/admin/users/{r.json()['id']}").status_code == 200


@pytest.mark.django_db
def test_admin_new_wp_audit_features():
    ensure_rbac_groups()
    admin = User.objects.create_superuser(
        username="superadmin_audit", email="audit@example.com", password="StrongPassword123!"
    )
    editor = User.objects.create_user(username="editor_audit", password="StrongPassword123!")
    editor.groups.add(Group.objects.get(name="Content Editor"))

    c = Client()
    c.force_login(admin)

    # 1. Redirect CRUD + Loop check + CSV Import/Export
    assert c.post(
        "/api/admin/redirects",
        data=json.dumps({"source_path": "/same", "target_url": "/same", "status_code": 301}),
        content_type="application/json",
    ).status_code == 400

    r = c.post(
        "/api/admin/redirects",
        data=json.dumps({"source_path": "/old-oven", "target_url": "/products/rotary-oven", "status_code": 301}),
        content_type="application/json",
    )
    assert r.status_code == 201
    red_id = r.json()["id"]

    csv_data = "source_path,target_url,status_code,note\n/old-a,/new-a,301,test\n/old-b,/new-b,302,tmp\n"
    csv_file = SimpleUploadedFile("redirects.csv", csv_data.encode("utf-8"), content_type="text/csv")
    imp = c.post("/api/admin/redirects/import", {"file": csv_file})
    assert imp.status_code == 200
    assert imp.json()["created"] == 2
    assert c.get("/api/admin/redirects/export").status_code == 200
    assert c.delete(f"/api/admin/redirects/{red_id}").status_code == 200

    # 2. Site Settings (and public endpoint hides notifications!)
    r = c.put(
        "/api/admin/settings",
        data=json.dumps({
            "contact": {"phone": "044-32220000"},
            "social": {"instagram": "https://instagram.com/pakandishan"},
            "stats": {"staff_count": "150+"},
            "scripts": {"raychat_code": "demo-token"},
            "notifications": {"smtp_host": "mail.internal.local"},
        }),
        content_type="application/json",
    )
    assert r.status_code == 200
    pub = Client().get("/api/settings/public")
    assert pub.status_code == 200
    assert pub.json()["contact"]["phone"] == "044-32220000"
    assert "notifications" not in pub.json()

    # 3. Media SVG blocked (XSS) & MP4 allowed
    svg_file = SimpleUploadedFile("evil.svg", b"<svg onload='alert(1)'></svg>", content_type="image/svg+xml")
    assert c.post("/api/admin/media", {"title": "Bad SVG", "file": svg_file}).status_code == 400
    mp4_file = SimpleUploadedFile("intro.mp4", b"\x00\x00\x00\x18ftypmp42", content_type="video/mp4")
    mp4_res = c.post("/api/admin/media", {"title": "Intro Video", "alt_ku": "ڤیدیۆ", "file": mp4_file})
    assert mp4_res.status_code == 201
    assert mp4_res.json()["alt_text"]["ku"] == "ڤیدیۆ"
    assert c.delete(f"/api/admin/media/{mp4_res.json()['id']}").status_code == 200

    # 4. Product is_spare_part flag & filter
    cat = Category.objects.create(slug="spare-parts-cat", title={"fa": "قطعات یدکی"})
    sp = Product.objects.create(
        slug="plc-sensor-1", category=cat, name={"fa": "سنسور PLC"}, is_spare_part=True, status="draft"
    )
    res = c.get("/api/admin/products?is_spare_part=true")
    assert res.status_code == 200
    assert any(p["slug"] == sp.slug for p in res.json()["items"])

    # 5. Translation completeness report
    rep = c.get("/api/admin/translations-report")
    assert rep.status_code == 200
    assert len(rep.json()) == 6

    # 6. Lead department & assignee
    lead = ConsultationLead.objects.create(
        full_name="مشتری فروش", phone_normalized="09123456700", machine_type="خط نان", department="after_sales"
    )
    upd = c.patch(
        f"/api/admin/leads/{lead.id}",
        data=json.dumps({"department": "sales", "assigned_to": "مهندس رضایی"}),
        content_type="application/json",
    )
    assert upd.status_code == 200
    assert upd.json()["assigned_to"] == "مهندس رضایی"

    # 7. System health & Audit Log (Super Admin only)
    sys_res = c.get("/api/admin/system")
    assert sys_res.status_code == 200
    assert sys_res.json()["disk_total_bytes"] > 0
    assert len(sys_res.json()["audit_logs"]) >= 1

    ec = Client()
    ec.force_login(editor)
    assert ec.get("/api/admin/system").status_code == 403
    assert ec.get("/api/admin/settings").status_code == 403


@pytest.mark.django_db
def test_rank_math_csv_middleware_masking_and_audit():
    from apps.core.models import AdminAuditLog, RedirectRule, SiteSetting

    ensure_rbac_groups()
    admin = User.objects.create_superuser(
        username="superadmin_rm", email="rm@example.com", password="StrongPassword123!"
    )
    c = Client()
    c.force_login(admin)

    # 1. Rank Math real CSV headers
    rm_csv = (
        "id,source,matching,destination,type,category,status,ignore\n"
        '"1","fa/گردبر-اتوماتیک/","exact","https://pakandishan.com/products/sheeter","301","migrated","active",""\n'
        '"2","old-temp","exact","/products","302","temp","active",""\n'
        '"3","old-gone","exact","","410","gone","active",""\n'
        '"4","old-off","exact","/nope","301","off","inactive",""\n'
    )
    f = SimpleUploadedFile("rank-math.csv", rm_csv.encode("utf-8"), content_type="text/csv")
    imp = c.post("/api/admin/redirects/import", {"file": f})
    assert imp.status_code == 200
    assert imp.json()["created"] == 4

    # 2. Middleware executes active redirects and skips inactive
    pub = Client()
    res301 = pub.get("/fa/گردبر-اتوماتیک/")
    assert res301.status_code == 301
    assert res301["Location"] == "/products/sheeter"
    assert RedirectRule.objects.get(source_path="/fa/گردبر-اتوماتیک").hit_count == 1

    res302 = pub.get("/old-temp")
    assert res302.status_code == 302
    assert res302["Location"] == "/products"

    res410 = pub.get("/old-gone")
    assert res410.status_code == 410

    # Inactive rule is NOT intercepted by RedirectRuleMiddleware
    from django.http import HttpResponse
    from django.test import RequestFactory
    from apps.core.middleware import RedirectRuleMiddleware

    rf = RequestFactory()
    mw = RedirectRuleMiddleware(lambda req: HttpResponse("passthrough", status=200))
    res_off = mw(rf.get("/old-off"))
    assert res_off.status_code == 200
    assert res_off.content == b"passthrough"

    # 3. Secret stripping in SiteSetting.notifications
    c.put(
        "/api/admin/settings",
        data=json.dumps({
            "notifications": {
                "smtp_host": "mail.example.com",
                "smtp_password": "SUPER_SECRET_PASSWORD",
                "sms_api_key": "SUPER_SECRET_KEY",
            }
        }),
        content_type="application/json",
    )
    saved = SiteSetting.objects.get(key="default")
    assert "smtp_password" not in saved.notifications
    assert "sms_api_key" not in saved.notifications
    assert saved.notifications["smtp_host"] == "mail.example.com"

    # 4. Audit log covers Product & User mutations
    r_cat = c.post(
        "/api/admin/categories",
        data=json.dumps({"slug": "audit-cat", "title": {"fa": "تست"}}),
        content_type="application/json",
    )
    cat_id = r_cat.json()["id"]
    r_prod = c.post(
        "/api/admin/products",
        data=json.dumps({"slug": "audit-prod", "category_id": cat_id, "name": {"fa": "محصول تست"}}),
        content_type="application/json",
    )
    assert r_prod.status_code == 201
    assert AdminAuditLog.objects.filter(model_name="Category", action="create").exists()
    assert AdminAuditLog.objects.filter(model_name="Product", action="create").exists()


@pytest.mark.django_db
def test_redirect_query_string_cache_and_nginx_export():
    from django.core.cache import cache
    from django.http import HttpResponse
    from django.test import RequestFactory
    from apps.core.middleware import REDIRECT_CACHE_KEY, RedirectRuleMiddleware
    from apps.core.models import RedirectRule

    ensure_rbac_groups()
    admin = User.objects.create_superuser(
        username="superadmin_qs", email="qs@example.com", password="StrongPassword123!"
    )
    cache.delete(REDIRECT_CACHE_KEY)

    r = RedirectRule.objects.create(
        source_path="/?p=2037", target_url="/products", status_code=301, is_active=True
    )
    rf = RequestFactory()
    mw = RedirectRuleMiddleware(lambda req: HttpResponse("ok", status=200))

    res = mw(rf.get("/?p=2037"))
    assert res.status_code == 301
    assert res["Location"] == "/products"
    assert isinstance(cache.get(REDIRECT_CACHE_KEY), dict)

    # Updating/deleting invalidates cache immediately
    r.target_url = "/blog"
    r.save()
    assert cache.get(REDIRECT_CACHE_KEY) is None
    res2 = mw(rf.get("/?p=2037"))
    assert res2["Location"] == "/blog"

    # Add Persian UTF-8 + 302 + 410 rules and verify percent-encoded Nginx export maps
    RedirectRule.objects.create(source_path="/fa/بلاگ", target_url="/blog", status_code=301, is_active=True)
    RedirectRule.objects.create(source_path="/promo", target_url="/products", status_code=302, is_active=True)
    RedirectRule.objects.create(source_path="/old-deleted", target_url="", status_code=410, is_active=True)

    # Nginx export endpoint
    c = Client()
    c.force_login(admin)
    nx = c.get("/api/admin/redirects/export-nginx")
    assert nx.status_code == 200
    body = nx.content.decode("utf-8")
    assert "map $request_uri $pa_redirect" in body
    assert '"/?p=2037" "/blog";' in body
    assert '"/fa/%D8%A8%D9%84%D8%A7%DA%AF" "/blog";' in body
    assert '"/fa/%d8%a8%d9%84%d8%a7%da%af" "/blog";' in body
    assert "map $request_uri $pa_redirect_302" in body
    assert '"/promo" "/products";' in body
    assert "map $request_uri $pa_gone_410" in body
    assert '"/old-deleted" 1;' in body
