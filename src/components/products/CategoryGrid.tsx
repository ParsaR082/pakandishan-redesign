import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  CATALOG_CATEGORIES,
  getProductsByCategory,
  pickLocale,
} from '../../data/pakandishanCatalog';
import {
  ApiCategory,
  fetchCategories,
  isBackendApiEnabled,
} from '../../services/api';
import { SafeImage } from '../ui/SafeImage';
import { buildLocalizedPath } from '../../lib/routes';

interface CategoryGridProps {
  onNavigate: (href: string) => void;
}

export function CategoryGrid({ onNavigate }: CategoryGridProps) {
  const { language, t, formatNumber } = useLanguage();
  const apiEnabled = isBackendApiEnabled();
  const [apiCategories, setApiCategories] = useState<ApiCategory[] | null>(null);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    fetchCategories(language)
      .then((cats) => {
        if (cancelled) return;
        const nonEmpty = cats.filter((c) => c.product_count > 0);
        if (nonEmpty.length > 0) setApiCategories(nonEmpty);
      })
      .catch(() => {
        // Fallback gracefully to static categories
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, language]);

  const categories = useMemo(() => {
    if (apiCategories && apiCategories.length > 0) {
      return apiCategories.map((c, idx) => {
        const staticImg =
          CATALOG_CATEGORIES[idx % CATALOG_CATEGORIES.length]?.image ||
          '/assets/pakandishan/products/lavash-rotary-automatic-set.webp';
        return {
          id: c.slug,
          image: c.image_url || staticImg,
          title: c.title,
          subtitle: c.subtitle || c.title,
          description: c.description,
          count: c.product_count,
        };
      });
    }
    return CATALOG_CATEGORIES.map((c) => ({
      id: c.id,
      image: c.image,
      title: pickLocale(c.title, language),
      subtitle: pickLocale(c.subtitle, language),
      description: pickLocale(c.description, language),
      count: getProductsByCategory(c.id).length,
    }));
  }, [apiCategories, language]);

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="relative scroll-mt-24 py-28 sm:py-32 lg:py-40 section-alt"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-14 lg:mb-16 reveal-section text-start">
          <h2
            id="categories-heading"
            className="text-2xl sm:text-[28px] lg:text-[32px] font-bold text-[#f5f2eb] leading-[1.3]"
          >
            {t.categories.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12 reveal-stagger-grid">
          {categories.map((category) => {
            const targetUrl = `/products?category=${encodeURIComponent(category.id)}`;
            return (
              <article
                key={category.id}
                className="reveal-card group relative rounded-lg bg-transparent flex flex-col justify-between transition-colors duration-200 hover:bg-white/[0.04] text-start p-3 sm:p-4 -m-3 sm:-m-4"
              >
                <div className="floating-stage aspect-[4/3] w-full bg-transparent mb-4 sm:mb-5">
                  <SafeImage
                    src={category.image}
                    alt={category.title}
                    fallbackTitle={category.title}
                    width={800}
                    height={600}
                    className="floating-machine-img w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between gap-4 sm:gap-5 px-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                      <p className="text-xs sm:text-sm font-medium text-[#ff7a80] truncate">
                        {category.subtitle}
                      </p>
                      <span className="text-xs sm:text-sm text-[#c2bbb0] tabular-nums shrink-0">
                        {language === 'fa'
                          ? `${formatNumber(category.count)} مدل`
                          : `${category.count}`}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#f5f2eb] mb-2 leading-snug group-hover:text-[#ff6b70] transition-colors">
                      {category.title}
                    </h3>
                    {category.description && (
                      <p className="text-sm text-[#c2bbb0] leading-[1.75]">
                        {category.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-white/10">
                    <a
                      href={buildLocalizedPath(targetUrl, language)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(targetUrl);
                      }}
                      className="link-kinetic inline-flex items-center min-h-[44px] text-sm font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors py-1 after:absolute after:inset-0"
                    >
                      <span>{t.categories.explorePrefix}</span>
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
