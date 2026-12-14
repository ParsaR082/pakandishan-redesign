import json
from pathlib import Path
from django.core.management.base import BaseCommand
from django.db import transaction
from apps.accounts.permissions import ensure_rbac_groups
from apps.catalog.models import Category, Certification, Product, ProductSpec
from apps.content.models import Article, Event, FaqItem, Office, Representative, StaffContact

PROVINCES = [
    ("east-azerbaijan", "آذربایجان شرقی", "East Azerbaijan", "أذربيجان الشرقية", "Doğu Azerbaycan", "Восточный Азербайджан"),
    ("west-azerbaijan", "آذربایجان غربی", "West Azerbaijan", "أذربيجان الغربية", "Batı Azerbaycan", "Западный Азербайджан"),
    ("ardabil", "اردبیل", "Ardabil", "أردبيل", "Erdebil", "Ардебиль"),
    ("isfahan", "اصفهان", "Isfahan", "أصفهان", "İsfahan", "Исфахан"),
    ("alborz", "البرز", "Alborz", "ألبرز", "Elburz", "Альборз"),
    ("ilam", "ایلام", "Ilam", "إيلام", "İlam", "Илам"),
    ("bushehr", "بوشهر", "Bushehr", "بوشهر", "Buşehr", "Бушер"),
    ("tehran", "تهران", "Tehran", "طهران", "Tahran", "Тегеран"),
    ("chaharmahal", "چهارمحال و بختیاری", "Chaharmahal & Bakhtiari", "جهارمحال وبختياري", "Çaharmahal ve Bahtiyari", "Чехармехаль и Бахтиария"),
    ("south-khorasan", "خراسان جنوبی", "South Khorasan", "خراسان الجنوبية", "Güney Horasan", "Южный Хорасан"),
    ("razavi-khorasan", "خراسان رضوی", "Razavi Khorasan", "خراسان الرضوية", "Razavi Horasan", "Хорасан-Резави"),
    ("north-khorasan", "خراسان شمالی", "North Khorasan", "خراسان الشمالية", "Kuzey Horasan", "Северный Хорасан"),
    ("khuzestan", "خوزستان", "Khuzestan", "خوزستان", "Huzistan", "Хузестан"),
    ("zanjan", "زنجان", "Zanjan", "زنجان", "Zencan", "Зенджан"),
    ("semnan", "سمنان", "Semnan", "سمنان", "Simnan", "Семнан"),
    ("sistan", "سیستان و بلوچستان", "Sistan & Baluchestan", "سيستان وبلوشستان", "Sistan ve Beluçistan", "Систан и Белуджистан"),
    ("fars", "فارس", "Fars", "فارس", "Fars", "Фарс"),
    ("qazvin", "قزوین", "Qazvin", "قزوين", "Kazvin", "Казвин"),
    ("qom", "قم", "Qom", "قم", "Kum", "Кум"),
    ("kurdistan", "کردستان", "Kurdistan", "كردستان", "Kürdistan", "Курдистан"),
    ("kerman", "کرمان", "Kerman", "كرمان", "Kirman", "Керман"),
    ("kermanshah", "کرمانشاه", "Kermanshah", "كرمانشاه", "Kirmanşah", "Керманшах"),
    ("kohgiluyeh", "کهگیلویه و بویراحمد", "Kohgiluyeh & Boyer-Ahmad", "كهكيلويه وبوير أحمد", "Kohgiluye ve Buyer-Ahmed", "Кохгилуйе и Бойерахмед"),
    ("golestan", "گلستان", "Golestan", "غلستان", "Gülistan", "Голестан"),
    ("gilan", "گیلان", "Gilan", "غيلان", "Gilan", "Гилян"),
    ("lorestan", "لرستان", "Lorestan", "لرستان", "Luristan", "Лурестан"),
    ("mazandaran", "مازندران", "Mazandaran", "مازندران", "Mazenderan", "Мазендеран"),
    ("markazi", "مرکزی", "Markazi", "مركزي", "Merkezi", "Меркези"),
    ("hormozgan", "هرمزگان", "Hormozgan", "هرمزغان", "Hürmüzgan", "Хормозган"),
    ("hamedan", "همدان", "Hamadan", "همدان", "Hemedan", "Хамадан"),
    ("yazd", "یزد", "Yazd", "يزد", "Yezd", "Йезд"),
]

# Verified staff contacts from https://pakandishan.com/تماس-با-ما/
STAFF_CONTACTS = [
    ("sales", {"fa": "آقای قزلباش", "en": "Mr. Ghezalbash"}, "09145750892", "15", 1),
    ("sales", {"fa": "خانم حیدری", "en": "Ms. Heydari"}, "09145750691", "12", 2),
    ("sales", {"fa": "خانم منصورفر", "en": "Ms. Mansourfar"}, "09144459972", "17", 3),
    ("sales", {"fa": "خانم گودرزی", "en": "Ms. Goodarzi"}, "09937605035", "11", 4),
    ("sales", {"fa": "خانم کاظمی", "en": "Ms. Kazemi"}, "09145759322", "14", 5),
    ("after_sales", {"fa": "آقای عباسی", "en": "Mr. Abbasi"}, "09142110199", "33", 1),
    ("after_sales", {"fa": "آقای غفاری", "en": "Mr. Ghaffari"}, "09146259907", "39", 2),
    ("after_sales", {"fa": "آقای صمدزاده", "en": "Mr. Samadzadeh"}, "09146259904", "32", 3),
]


class Command(BaseCommand):
    help = "Idempotently seed Pak Andishan catalog, content, offices, staff, provinces, and RBAC groups."

    @transaction.atomic
    def handle(self, *args, **options):
        seed_path = Path(__file__).resolve().parents[4] / "data" / "seed_data.json"
        data = json.loads(seed_path.read_text(encoding="utf-8"))

        cat_map = {}
        for c in data["categories"]:
            obj, _ = Category.objects.update_or_create(
                slug=c["slug"],
                defaults={
                    "sort_order": c["sort_order"],
                    "image_url": c["image_url"],
                    "title": c["title"],
                    "subtitle": c["subtitle"],
                    "description": c["description"],
                },
            )
            cat_map[obj.slug] = obj

        for p in data["products"]:
            prod, _ = Product.objects.update_or_create(
                slug=p["slug"],
                defaults={
                    "category": cat_map[p["category_slug"]],
                    "featured": p["featured"],
                    "is_used": p["is_used"],
                    "sort_order": p["sort_order"],
                    "image_url": p["image_url"],
                    "related_slugs": p["related_slugs"],
                    "name": p["name"],
                    "tagline": p["tagline"],
                    "short_description": p["short_description"],
                    "full_description": p["full_description"],
                    "highlights": p["highlights"],
                    "status": "published",
                },
            )
            prod.specs.all().delete()
            for spec in p["specs"]:
                ProductSpec.objects.create(
                    product=prod,
                    sort_order=spec["sort_order"],
                    unit=spec["unit"],
                    label=spec["label"],
                    value=spec["value"],
                )

        for a in data["articles"]:
            Article.objects.update_or_create(
                slug=a["slug"],
                defaults={
                    "published_at": a["published_at"],
                    "date_fa": a["date_fa"],
                    "read_time_min": a["read_time_min"],
                    "image_url": a["image_url"],
                    "category": a["category"],
                    "title": a["title"],
                    "excerpt": a["excerpt"],
                    "paragraphs": a["paragraphs"],
                    "status": "published",
                },
            )

        for cert in data["certifications"]:
            Certification.objects.update_or_create(
                slug=cert["slug"],
                defaults={
                    "code": cert["code"],
                    "sort_order": cert["sort_order"],
                    "year": cert["year"],
                    "title": cert["title"],
                    "description": cert["description"],
                },
            )

        for o in data["offices"]:
            Office.objects.update_or_create(
                slug=o["slug"],
                defaults={
                    "sort_order": o["sort_order"],
                    "phone": o["phone"],
                    "landline": o["landline"],
                    "postal_code": o["postal_code"],
                    "working_hours": o["working_hours"],
                    "city": o["city"],
                    "role": o["role"],
                    "address": o["address"],
                    "extension": o["extension"],
                },
            )

        for faq in data["faqs"]:
            FaqItem.objects.update_or_create(
                sort_order=faq["sort_order"],
                category=faq["category"],
                defaults={
                    "question": faq["question"],
                    "answer": faq["answer"],
                    "is_published": True,
                },
            )

        for ev in data["events"]:
            Event.objects.update_or_create(
                slug=ev["slug"],
                defaults={
                    "event_year": ev["event_year"],
                    "sort_order": ev["sort_order"],
                    "title": ev["title"],
                    "summary": ev["summary"],
                    "status": "published",
                },
            )

        for idx, (code, fa, en, ar, tr, ru) in enumerate(PROVINCES, start=1):
            Representative.objects.update_or_create(
                province_code=code,
                defaults={
                    "sort_order": idx,
                    "province_name": {"fa": fa, "en": en, "ar": ar, "tr": tr, "ru": ru},
                    "is_active": True,
                },
            )

        for dept, name_json, phone, ext, order in STAFF_CONTACTS:
            StaffContact.objects.update_or_create(
                department=dept,
                extension=ext,
                defaults={
                    "full_name": name_json,
                    "phone": phone,
                    "sort_order": order,
                    "is_active": True,
                },
            )

        ensure_rbac_groups()

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded {Product.objects.count()} products, {Category.objects.count()} categories, "
                f"{Article.objects.count()} articles, {Office.objects.count()} offices, "
                f"{StaffContact.objects.count()} staff contacts, {Representative.objects.count()} provinces, "
                f"{FaqItem.objects.count()} FAQs, {Event.objects.count()} events, and 4 RBAC groups."
            )
        )
