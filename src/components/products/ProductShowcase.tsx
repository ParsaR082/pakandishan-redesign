import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  CATALOG_CATEGORIES,
  PAKANDISHAN_PRODUCTS,
  pickLocale,
} from '../../data/pakandishanCatalog';
import {
  ApiCategory,
  ApiProductSummary,
  fetchCategories,
  fetchProducts,
  isBackendApiEnabled,
} from '../../services/api';
import { KineticButton } from '../ui/KineticButton';
import { SafeImage } from '../ui/SafeImage';
import { buildLocalizedPath } from '../../lib/routes';

interface ProductShowcaseProps {
  onNavigate: (href: string) => void;
}

export function ProductShowcase({ onNavigate }: ProductShowcaseProps) {
  const { language, t, formatNumber } = useLanguage();
  const apiEnabled = isBackendApiEnabled();

  const [apiProducts, setApiProducts] = useState<ApiProductSummary[] | null>(null);
  const [apiCategories, setApiCategories] = useState<ApiCategory[] | null>(null);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    Promise.all([fetchProducts(language), fetchCategories(language)])
      .then(([prods, cats]) => {
        if (cancelled) return;
        if (prods.items.length > 0) setApiProducts(prods.items);
        if (cats.length > 0) setApiCategories(cats);
      })
      .catch(() => {
        // Fallback gracefully to static catalog when backend is unreachable
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, language]);

  const staticFallback = useMemo<ApiProductSummary[]>(
    () =>
      PAKANDISHAN_PRODUCTS.filter((p) => p.featured).map((p) => ({
        slug: p.slug,
        category: p.category,
        featured: Boolean(p.featured),
        is_used: false,
        image_url: p.image,
        name: pickLocale(p.name, language),
        tagline: pickLocale(p.tagline, language),
        short_description: pickLocale(p.shortDescription, language),
      })),
    [language]
  );

  const featured = useMemo(() => {
    if (apiProducts && apiProducts.length > 0) {
      const onlyFeatured = apiProducts.filter((p) => p.featured);
      return (onlyFeatured.length > 0 ? onlyFeatured : apiProducts).slice(0, 6);
    }
    return staticFallback.slice(0, 6);
  }, [apiProducts, staticFallback]);

  const totalCount =
    apiProducts && apiProducts.length > 0
      ? apiProducts.length
      : PAKANDISHAN_PRODUCTS.length;

  const getCategoryTitle = (catSlug: string) => {
    if (apiCategories) {
      const foundApi = apiCategories.find((c) => c.slug === catSlug);
      if (foundApi?.title) return foundApi.title;
    }
    const found = CATALOG_CATEGORIES.find((c) => c.id === catSlug);
    return found ? pickLocale(found.title, language) : catSlug;
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative scroll-mt-24 py-28 sm:py-32 lg:py-40 section-base"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16 reveal-section text-start">
          <div className="max-w-2xl">
            <h2
              id="products-heading"
              className="text-2xl sm:text-[28px] lg:text-[32px] font-bold text-[#f5f2eb] leading-[1.3]"
            >
              {t.products.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#c2bbb0] mt-3 leading-[1.85] max-w-[54ch]">
              {t.products.subtitle}
            </p>
          </div>

          <KineticButton
            variant="primary"
            size="md"
            showArrow
            onClick={() => onNavigate('/products')}
            className="self-start md:self-end"
          >
            {language === 'fa'
              ? `مشاهده هر ${formatNumber(totalCount)} محصول`
              : `View All ${totalCount} Machines`}
          </KineticButton>
        </div>

        {/* 6 Featured Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 reveal-stagger-grid">
          {featured.map((product, index) => {
            const href = `/products/${product.slug}`;
            const catTitle = getCategoryTitle(product.category);
            return (
              <article
                key={product.slug}
                className="reveal-card group relative rounded-lg bg-transparent flex flex-col justify-between transition-colors duration-200 hover:bg-white/[0.035] text-start p-4 -m-4"
              >
                <div className="floating-stage relative aspect-[4/3] w-full bg-transparent mb-5">
                  <SafeImage
                    src={product.image_url}
                    alt={product.name}
                    fallbackTitle={product.name}
                    width={800}
                    height={600}
                    className="floating-machine-img w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between gap-5 px-1">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <p className="text-sm font-medium text-[#ff7a80] truncate">
                        {catTitle}
                      </p>
                      <span className="text-sm font-medium text-[#c2bbb0] tabular-nums shrink-0">
                        {formatNumber(String(index + 1).padStart(2, '0'))}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#f5f2eb] mb-3 leading-snug group-hover:text-[#ff6b70] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.8] line-clamp-3">
                      {product.short_description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href={buildLocalizedPath(href, language)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(href);
                      }}
                      className="link-kinetic inline-flex items-center min-h-[44px] text-sm font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors py-1 after:absolute after:inset-0"
                    >
                      <span>{t.products.viewSpecs}</span>
                      <span className="kinetic-arrow-box" aria-hidden="true">
                        <ArrowLeft className="kinetic-arrow kinetic-arrow--main rtl:rotate-0 ltr:rotate-180" />
                        <ArrowLeft className="kinetic-arrow kinetic-arrow--trail rtl:rotate-0 ltr:rotate-180" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
