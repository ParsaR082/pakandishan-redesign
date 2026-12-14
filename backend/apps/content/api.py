from django.shortcuts import get_object_or_404
from ninja import Router
from apps.core.localization import normalize_locale, pick_list, pick_locale
from .models import Article, Event, FaqItem, Office, Representative, StaffContact
from .schemas import (
    ArticleDetailOut,
    ArticleListOut,
    ArticleSummaryOut,
    EventOut,
    FaqOut,
    OfficeOut,
    RepresentativeOut,
    StaffContactOut,
)

router = Router(tags=["Content"])


def _article_summary(a: Article, lang: str) -> ArticleSummaryOut:
    return ArticleSummaryOut(
        slug=a.slug,
        published_at=a.published_at.isoformat(),
        date_fa=a.date_fa,
        read_time_min=a.read_time_min,
        image_url=a.image_url,
        category=pick_locale(a.category, lang),
        title=pick_locale(a.title, lang),
        excerpt=pick_locale(a.excerpt, lang),
    )


@router.get("/articles", response=ArticleListOut)
def list_articles(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    qs = Article.objects.filter(status="published")
    items = [_article_summary(a, lang) for a in qs]
    return ArticleListOut(items=items, total=len(items))


@router.get("/articles/{slug}", response=ArticleDetailOut)
def get_article_detail(request, slug: str, locale: str = "fa"):
    lang = normalize_locale(locale)
    a = get_object_or_404(Article, slug=slug, status="published")
    others = Article.objects.filter(status="published").exclude(slug=a.slug)[:3]
    return ArticleDetailOut(
        slug=a.slug,
        published_at=a.published_at.isoformat(),
        date_fa=a.date_fa,
        read_time_min=a.read_time_min,
        image_url=a.image_url,
        category=pick_locale(a.category, lang),
        title=pick_locale(a.title, lang),
        excerpt=pick_locale(a.excerpt, lang),
        paragraphs=pick_list(a.paragraphs, lang),
        related=[_article_summary(o, lang) for o in others],
    )


@router.get("/events", response=list[EventOut])
def list_events(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    return [
        EventOut(
            slug=e.slug,
            event_year=e.event_year,
            image_url=e.image_url,
            title=pick_locale(e.title, lang),
            summary=pick_locale(e.summary, lang),
        )
        for e in Event.objects.filter(status="published")
    ]


@router.get("/faqs", response=list[FaqOut])
def list_faqs(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    return [
        FaqOut(
            id=f.id,
            category=f.category,
            question=pick_locale(f.question, lang),
            answer=pick_locale(f.answer, lang),
        )
        for f in FaqItem.objects.filter(is_published=True)
    ]


@router.get("/offices", response=list[OfficeOut])
def list_offices(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    return [
        OfficeOut(
            slug=o.slug,
            phone=o.phone,
            landline=o.landline,
            postal_code=o.postal_code,
            working_hours=pick_locale(o.working_hours, lang),
            city=pick_locale(o.city, lang),
            role=pick_locale(o.role, lang),
            address=pick_locale(o.address, lang),
            extension=pick_locale(o.extension, lang),
        )
        for o in Office.objects.all()
    ]


@router.get("/staff", response=list[StaffContactOut])
def list_staff(request, locale: str = "fa"):
    lang = normalize_locale(locale)
    return [
        StaffContactOut(
            department=s.department,
            full_name=pick_locale(s.full_name, lang),
            phone=s.phone,
            extension=s.extension,
        )
        for s in StaffContact.objects.filter(is_active=True)
    ]


@router.get("/representatives", response=list[RepresentativeOut])
def list_representatives(request, locale: str = "fa", province: str | None = None):
    lang = normalize_locale(locale)
    qs = Representative.objects.filter(is_active=True)
    if province:
        qs = qs.filter(province_code=province)
    return [
        RepresentativeOut(
            province_code=r.province_code,
            province_name=pick_locale(r.province_name, lang),
            agent_name=r.agent_name,
            phone=r.phone,
            address=pick_locale(r.address, lang),
        )
        for r in qs
    ]
