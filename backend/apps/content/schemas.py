from ninja import Schema


class ArticleSummaryOut(Schema):
    slug: str
    published_at: str
    date_fa: str
    read_time_min: int
    image_url: str
    category: str
    title: str
    excerpt: str


class ArticleDetailOut(ArticleSummaryOut):
    paragraphs: list[str]
    related: list[ArticleSummaryOut]


class ArticleListOut(Schema):
    items: list[ArticleSummaryOut]
    total: int


class EventOut(Schema):
    slug: str
    event_year: str
    image_url: str
    title: str
    summary: str


class FaqOut(Schema):
    id: int
    category: str
    question: str
    answer: str


class StaffContactOut(Schema):
    department: str
    full_name: str
    phone: str
    extension: str


class OfficeOut(Schema):
    slug: str
    phone: str
    landline: str
    postal_code: str
    working_hours: str
    city: str
    role: str
    address: str
    extension: str


class RepresentativeOut(Schema):
    province_code: str
    province_name: str
    agent_name: str
    phone: str
    address: str
