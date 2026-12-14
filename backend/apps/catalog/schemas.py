from ninja import Schema


class CategoryOut(Schema):
    slug: str
    image_url: str
    title: str
    subtitle: str
    description: str
    product_count: int


class ProductSpecOut(Schema):
    label: str
    value: str
    unit: str


class ProductSummaryOut(Schema):
    slug: str
    category: str
    featured: bool
    is_used: bool
    image_url: str
    name: str
    tagline: str
    short_description: str


class ProductDetailOut(ProductSummaryOut):
    full_description: str
    highlights: list[str]
    specs: list[ProductSpecOut]
    gallery_urls: list[str]
    related: list[ProductSummaryOut]


class ProductListOut(Schema):
    items: list[ProductSummaryOut]
    total: int


class CertificationOut(Schema):
    slug: str
    code: str
    year: str
    title: str
    description: str
    scan_image_url: str
