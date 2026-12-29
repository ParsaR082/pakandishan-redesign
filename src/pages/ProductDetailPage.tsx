import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getBrandInfo } from '../data/navigation';
import {
  CATALOG_CATEGORIES,
  getProductBySlug,
  PAKANDISHAN_PRODUCTS,
  pickList,
  pickLocale,
} from '../data/pakandishanCatalog';
import {
  ApiProductDetail,
  fetchProductDetail,
  isBackendApiEnabled,
} from '../services/api';
import { KineticButton } from '../components/ui/KineticButton';
import { SafeImage } from '../components/ui/SafeImage';
import { buildLocalizedPath } from '../lib/routes';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (href: string) => void;
}

export function ProductDetailPage({ slug, onNavigate }: ProductDetailPageProps) {
  const { language } = useLanguage();
  const brandInfo = getBrandInfo(language);
  const apiEnabled = isBackendApiEnabled();

  const [apiProduct, setApiProduct] = useState<ApiProductDetail | null>(null);
  const [loading, setLoading] = useState(apiEnabled);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    setLoading(true);
    fetchProductDetail(slug, language)
      .then((res) => {
        if (!cancelled) setApiProduct(res);
      })
      .catch(() => {
        if (!cancelled) setApiProduct(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, slug, language]);

  const staticProd = !apiEnabled ? getProductBySlug(slug) : null;

  const product: ApiProductDetail | null = apiEnabled
    ? apiProduct
    : staticProd
    ? {
        slug: staticProd.slug,
        category: staticProd.category,
        featured: Boolean(staticProd.featured),
        is_used: false,
        image_url: staticProd.image,
        name: pickLocale(staticProd.name, language),
        tagline: pickLocale(staticProd.tagline, language),
        short_description: pickLocale(staticProd.shortDescription, language),
        full_description: pickLocale(staticProd.fullDescription, language),
        highlights: pickList(staticProd.highlights, language),
        specs: staticProd.specs.map((s) => ({
          label: pickLocale(s.label, language),
          value: pickLocale(s.value, language),
          unit: '',
        })),
        gallery_urls: [],
        related: PAKANDISHAN_PRODUCTS.filter((p) => p.slug !== staticProd.slug)
          .slice(0, 3)
          .map((p) => ({
            slug: p.slug,
            category: p.category,
            featured: Boolean(p.featured),
            is_used: false,
            image_url: p.image,
            name: pickLocale(p.name, language),
            tagline: pickLocale(p.tagline, language),
            short_description: pickLocale(p.shortDescription, language),
          })),
      }
    : null;

  if (loading) {
    return (
      <section className="page-enter section-base pt-36 pb-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start text-[#c2bbb0]">
          {language === 'fa' ? 'در حال دریافت مشخصات دستگاه...' : 'Loading product details...'}
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page-enter section-base pt-36 pb-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start space-y-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f2eb]">
            {language === 'fa' ? 'دستگاه مورد نظر یافت نشد' : 'Machine Not Found'}
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="min-h-[44px] px-6 rounded-md bg-[#e01b22] text-white text-sm font-semibold hover:bg-[#ef3b42] transition-colors cursor-pointer"
          >
            {language === 'fa' ? 'بازگشت به کاتالوگ محصولات' : 'Back to Catalog'}
          </button>
        </div>
      </section>
    );
  }

  const catObj = CATALOG_CATEGORIES.find((c) => c.id === product.category);
  const categoryTitle = catObj ? pickLocale(catObj.title, language) : product.category;
  const inquiryHref = `/contact?machine=${encodeURIComponent(product.name)}`;

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-20 sm:pb-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-[#c2bbb0] mb-8"
          >
            <a
              href={buildLocalizedPath('/products', language)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products');
              }}
              className="inline-flex items-center min-h-[44px] gap-1.5 text-[#ff7a80] hover:text-[#ff6b70] transition-colors"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
              <span>{language === 'fa' ? 'کاتالوگ محصولات' : 'All Machines'}</span>
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={buildLocalizedPath(`/products?category=${encodeURIComponent(product.category)}`, language)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/products?category=${encodeURIComponent(product.category)}`);
              }}
              className="inline-flex items-center min-h-[44px] hover:text-[#f5f2eb] transition-colors"
            >
              {categoryTitle}
            </a>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="floating-stage bg-transparent aspect-[4/3]">
                <SafeImage
                  src={product.image_url}
                  alt={product.name}
                  fallbackTitle={product.name}
                  width={800}
                  height={600}
                  className="floating-machine-img w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-sm font-medium text-[#ff7a80] mb-2">{categoryTitle}</p>
                <h1 className="heading-enter text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#f5f2eb] leading-[1.35] mb-3">
                  {product.name}
                </h1>
                {product.tagline && (
                  <p className="subtitle-enter text-base sm:text-lg text-[#ff6b70] font-medium leading-relaxed">
                    {product.tagline}
                  </p>
                )}
              </div>

              <p className="text-[15px] sm:text-base text-[#c2bbb0] leading-[1.9]">
                {product.full_description || product.short_description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <KineticButton
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => onNavigate(inquiryHref)}
                >
                  {language === 'fa' ? 'استعلام قیمت و مشاوره خرید' : 'Request Price & Quote'}
                </KineticButton>
                <KineticButton
                  as="a"
                  href={brandInfo.phoneHref}
                  variant="ghost"
                  size="md"
                  className="tabular-nums"
                >
                  {language === 'fa'
                    ? 'تماس مستقیم: ۰۹۹۶۰۷۸۶۶۱۷'
                    : `Call ${brandInfo.phonePlaceholder}`}
                </KineticButton>
              </div>

              {product.highlights.length > 0 && (
                <div className="pt-6 border-t border-white/10">
                  <h2 className="text-base font-semibold text-[#f5f2eb] mb-4">
                    {language === 'fa' ? 'مزایا و ویژگی‌های کلیدی' : 'Key Engineering Highlights'}
                  </h2>
                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#c2bbb0]">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#ff7a80] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {product.specs.length > 0 && (
        <section className="section-alt py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
            <h2 className="text-2xl font-bold text-[#f5f2eb] mb-8">
              {language === 'fa' ? 'مشخصات فنی دستگاه' : 'Technical Specifications'}
            </h2>
            <div className="surface-panel rounded-lg overflow-hidden">
              <dl className="divide-y divide-white/10">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6 px-6 py-4 text-sm sm:text-[15px]"
                  >
                    <dt className="font-medium text-[#c2bbb0]">{spec.label}</dt>
                    <dd className="sm:col-span-2 text-[#f5f2eb] font-medium">
                      {spec.value} {spec.unit}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {product.related.length > 0 && (
        <section className="section-base py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
            <h2 className="text-2xl font-bold text-[#f5f2eb] mb-10">
              {language === 'fa' ? 'دستگاه‌های مرتبط' : 'Related Machines'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {product.related.map((rel) => {
                const relHref = `/products/${rel.slug}`;
                return (
                  <article
                    key={rel.slug}
                    className="group relative rounded-lg bg-transparent flex flex-col justify-between transition-colors duration-200 hover:bg-white/[0.035] p-4 -m-4"
                  >
                    <div className="floating-stage aspect-[4/3] w-full bg-transparent mb-5">
                      <SafeImage
                        src={rel.image_url}
                        alt={rel.name}
                        fallbackTitle={rel.name}
                        width={800}
                        height={600}
                        className="floating-machine-img w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between gap-4 px-1">
                      <div>
                        <h3 className="text-lg font-semibold text-[#f5f2eb] mb-2 group-hover:text-[#ff6b70] transition-colors">
                          {rel.name}
                        </h3>
                        <p className="text-sm text-[#c2bbb0] leading-[1.75] line-clamp-2">
                          {rel.short_description}
                        </p>
                      </div>
                      <a
                        href={buildLocalizedPath(relHref, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(relHref);
                        }}
                        className="link-kinetic inline-flex items-center min-h-[44px] text-sm font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors self-start py-1 after:absolute after:inset-0"
                      >
                        <span>{language === 'fa' ? 'مشاهده جزئیات' : 'View Machine'}</span>
                        <span className="kinetic-arrow-box" aria-hidden="true">
                          <ArrowLeft className="kinetic-arrow kinetic-arrow--main rtl:rotate-0 ltr:rotate-180" />
                          <ArrowLeft className="kinetic-arrow kinetic-arrow--trail rtl:rotate-0 ltr:rotate-180" />
                        </span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
