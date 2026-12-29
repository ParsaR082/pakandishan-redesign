import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import {
  CATALOG_CATEGORIES,
  PAKANDISHAN_PRODUCTS,
  pickLocale,
} from '../data/pakandishanCatalog';
import {
  ApiCategory,
  ApiProductSummary,
  fetchCategories,
  fetchProducts,
  isBackendApiEnabled,
} from '../services/api';
import { SafeImage } from '../components/ui/SafeImage';
import { buildLocalizedPath } from '../lib/routes';

interface ProductsPageProps {
  onNavigate: (href: string) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const { language, formatNumber } = useLanguage();
  const { query } = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const apiEnabled = isBackendApiEnabled();

  const [apiCategories, setApiCategories] = useState<ApiCategory[] | null>(null);
  const [apiProducts, setApiProducts] = useState<ApiProductSummary[] | null>(null);
  const [loading, setLoading] = useState(apiEnabled);
  const [error, setError] = useState('');

  const activeCategory = query.get('category') || 'all';

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    setLoading(true);
    setError('');
    Promise.all([fetchCategories(language), fetchProducts(language)])
      .then(([cats, prods]) => {
        if (cancelled) return;
        setApiCategories(cats.filter((c) => c.product_count > 0));
        setApiProducts(prods.items);
      })
      .catch(() => {
        if (!cancelled) setError('API load error');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, language]);

  const categoriesList = useMemo(() => {
    if (apiEnabled && apiCategories) {
      return apiCategories.map((c) => ({
        slug: c.slug,
        title: c.title,
        count: c.product_count,
      }));
    }
    return CATALOG_CATEGORIES.map((c) => ({
      slug: c.id,
      title: pickLocale(c.title, language),
      count: PAKANDISHAN_PRODUCTS.filter((p) =>
        c.id === 'robotics'
          ? p.category === 'robotics' || p.category === 'accessories'
          : p.category === c.id
      ).length,
    }));
  }, [apiEnabled, apiCategories, language]);

  const allProducts = useMemo<ApiProductSummary[]>(() => {
    if (apiEnabled && apiProducts) return apiProducts;
    return PAKANDISHAN_PRODUCTS.map((p) => ({
      slug: p.slug,
      category: p.category,
      featured: Boolean(p.featured),
      is_used: false,
      image_url: p.image,
      name: pickLocale(p.name, language),
      tagline: pickLocale(p.tagline, language),
      short_description: pickLocale(p.shortDescription, language),
    }));
  }, [apiEnabled, apiProducts, language]);

  const filteredProducts = useMemo(() => {
    let base = allProducts;
    if (activeCategory !== 'all') {
      base = base.filter((p) => p.category === activeCategory);
    }
    const q = searchTerm.trim().toLowerCase();
    if (!q) return base;
    return base.filter((p) =>
      `${p.name} ${p.tagline} ${p.short_description}`.toLowerCase().includes(q)
    );
  }, [allProducts, activeCategory, searchTerm]);

  const getCategoryTitle = (catSlug: string) =>
    categoriesList.find((c) => c.slug === catSlug)?.title || catSlug;

  const handleSelectCategory = (cat: string) => {
    if (cat === 'all') onNavigate('/products');
    else onNavigate(`/products?category=${encodeURIComponent(cat)}`);
  };

  return (
    <div className="page-enter">
      {/* Header & Filter Band */}
      <section className="section-base pt-32 sm:pt-36 pb-14 sm:pb-16">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
                {language === 'fa'
                  ? 'کاتالوگ کامل ماشین‌آلات و خطوط پخت پاک‌اندیشان'
                  : 'Complete Pakandishan Bakery Machinery Catalog'}
              </h1>
              <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85] max-w-[58ch]">
                {language === 'fa'
                  ? `مجموعه ${formatNumber(allProducts.length)} دستگاه و خط کامل نان لواش، تافتون، بربری، سنگک، پهن‌کن‌های شاطریار و تجهیزات رباتیک ساخت کارخانه ارومیه.`
                  : `Explore all ${allProducts.length} real bakery lines, ovens, sheeters, and robotic systems from Pakandishan.`}
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#c2bbb0] absolute top-1/2 -translate-y-1/2 rtl:right-3.5 ltr:left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  language === 'fa'
                    ? 'جستجوی دستگاه (مثلاً لواش، تنور...)'
                    : 'Search machines...'
                }
                aria-label={language === 'fa' ? 'جستجوی محصول' : 'Search products'}
                className="w-full h-12 rtl:pr-10 rtl:pl-9 ltr:pl-10 ltr:pr-9 rounded-md bg-[#141311] border border-white/15 text-sm text-[#f5f2eb] placeholder:text-[#c2bbb0]/65 hover:border-white/30 focus:border-[#e01b22]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label={language === 'fa' ? 'پاک کردن جستجو' : 'Clear search'}
                  className="absolute top-1/2 -translate-y-1/2 rtl:left-1 ltr:right-1 w-11 h-11 inline-flex items-center justify-center text-[#c2bbb0] hover:text-[#f5f2eb] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={language === 'fa' ? 'فیلتر دسته‌بندی محصولات' : 'Product categories'}
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleSelectCategory('all')}
              className={`min-h-[44px] px-4 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                activeCategory === 'all'
                  ? 'bg-[#e01b22] border-[#e01b22] text-white font-semibold'
                  : 'bg-[#141311] border-white/12 text-[#c2bbb0] hover:text-[#f5f2eb] hover:border-[#e01b22]/50'
              }`}
            >
              {language === 'fa'
                ? `همه محصولات (${formatNumber(allProducts.length)})`
                : `All Machines (${allProducts.length})`}
            </button>

            {categoriesList.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`min-h-[44px] px-4 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#e01b22] border-[#e01b22] text-white font-semibold'
                      : 'bg-[#141311] border-white/12 text-[#c2bbb0] hover:text-[#f5f2eb] hover:border-[#e01b22]/50'
                  }`}
                >
                  {cat.title}{' '}
                  <span className="opacity-75 tabular-nums">
                    ({language === 'fa' ? formatNumber(cat.count) : cat.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          {loading ? (
            <div className="surface-panel rounded-lg p-12 text-center text-[#c2bbb0]">
              {language === 'fa' ? 'در حال دریافت اطلاعات واقعی از سرور محلی...' : 'Loading live catalog...'}
            </div>
          ) : error ? (
            <div className="surface-panel rounded-lg p-12 text-center text-[#ff7a80]">
              {language === 'fa'
                ? 'اتصال به سرور لوکال بک‌اند برقرار نشد.'
                : 'Could not connect to local backend API.'}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="surface-panel rounded-lg p-12 text-center">
              <p className="text-lg font-semibold text-[#f5f2eb] mb-2">
                {language === 'fa' ? 'دستگاهی با این فیلتر یافت نشد' : 'No matching machines found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  handleSelectCategory('all');
                }}
                className="min-h-[44px] px-6 rounded-md bg-[#e01b22] text-white text-sm font-semibold hover:bg-[#ef3b42] transition-colors cursor-pointer"
              >
                {language === 'fa' ? 'نمایش همه محصولات' : 'Show All Machines'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12">
              {filteredProducts.map((product) => {
                const href = `/products/${product.slug}`;
                return (
                  <article
                    key={product.slug}
                    className="group relative rounded-lg bg-transparent flex flex-col justify-between transition-colors duration-200 hover:bg-white/[0.035] text-start p-3 sm:p-4 -m-3 sm:-m-4"
                  >
                    <div className="floating-stage aspect-[4/3] w-full bg-transparent mb-4 sm:mb-5">
                      <SafeImage
                        src={product.image_url}
                        alt={product.name}
                        fallbackTitle={product.name}
                        width={800}
                        height={600}
                        className="floating-machine-img w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between gap-4 sm:gap-5 px-1">
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-[#ff7a80] mb-1.5 sm:mb-2 truncate">
                          {getCategoryTitle(product.category)}
                        </p>
                        <h2 className="text-sm sm:text-lg font-semibold text-[#f5f2eb] mb-2 leading-snug group-hover:text-[#ff6b70] transition-colors">
                          {product.name}
                        </h2>
                        <p className="text-sm text-[#c2bbb0] leading-[1.75] line-clamp-3">
                          {product.short_description}
                        </p>
                      </div>

                      <div className="pt-3 sm:pt-4 border-t border-white/10">
                        <a
                          href={buildLocalizedPath(href, language)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(href);
                          }}
                          className="link-kinetic inline-flex items-center min-h-[44px] text-sm font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors py-1 after:absolute after:inset-0"
                        >
                          <span>
                            {language === 'fa' ? 'مشخصات و استعلام' : 'Specs & Quote'}
                          </span>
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
          )}
        </div>
      </section>
    </div>
  );
}
