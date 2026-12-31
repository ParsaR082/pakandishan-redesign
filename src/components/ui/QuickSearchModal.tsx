import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  BLOG_ARTICLES,
  CATALOG_CATEGORIES,
  PAKANDISHAN_PRODUCTS,
  pickLocale,
} from '../../data/pakandishanCatalog';
import {
  ApiArticleSummary,
  ApiCategory,
  ApiProductSummary,
  fetchArticles,
  fetchCategories,
  fetchProducts,
  isBackendApiEnabled,
} from '../../services/api';
import { buildLocalizedPath } from '../../lib/routes';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onNavigate,
}: QuickSearchModalProps) {
  const { language } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const apiEnabled = isBackendApiEnabled();
  const [apiData, setApiData] = useState<{
    products: ApiProductSummary[];
    categories: ApiCategory[];
    articles: ApiArticleSummary[];
  } | null>(null);

  useEffect(() => {
    if (!isOpen || !apiEnabled) return;
    let cancelled = false;
    Promise.all([
      fetchProducts(language),
      fetchCategories(language),
      fetchArticles(language),
    ])
      .then(([p, c, a]) => {
        if (!cancelled) {
          setApiData({ products: p.items, categories: c, articles: a.items });
        }
      })
      .catch(() => {
        // Keep static fallback if backend is unreachable
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, apiEnabled, language]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (apiData) {
      const productMatches = apiData.products
        .filter((p) => {
          if (!q) return true;
          return `${p.name} ${p.short_description} ${p.tagline}`
            .toLowerCase()
            .includes(q);
        })
        .slice(0, 6)
        .map((p) => ({ slug: p.slug, name: p.name }));

      const categoryMatches = apiData.categories
        .filter((c) => {
          if (!q || c.product_count === 0) return false;
          return `${c.title} ${c.subtitle}`.toLowerCase().includes(q);
        })
        .slice(0, 3)
        .map((c) => ({ id: c.slug, title: c.title }));

      const blogMatches = apiData.articles
        .filter((a) => {
          if (!q) return false;
          return `${a.title} ${a.excerpt}`.toLowerCase().includes(q);
        })
        .slice(0, 3)
        .map((a) => ({ slug: a.slug, title: a.title }));

      return { productMatches, categoryMatches, blogMatches };
    }

    const productMatches = PAKANDISHAN_PRODUCTS.filter((p) => {
      if (!q) return Boolean(p.featured);
      return (
        pickLocale(p.name, language).toLowerCase().includes(q) ||
        pickLocale(p.shortDescription, language).toLowerCase().includes(q) ||
        p.name.fa.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q)
      );
    })
      .slice(0, 6)
      .map((p) => ({ slug: p.slug, name: pickLocale(p.name, language) }));

    const categoryMatches = CATALOG_CATEGORIES.filter((c) => {
      if (!q) return false;
      return (
        pickLocale(c.title, language).toLowerCase().includes(q) ||
        c.title.fa.toLowerCase().includes(q) ||
        c.title.en.toLowerCase().includes(q)
      );
    })
      .slice(0, 3)
      .map((c) => ({ id: c.id, title: pickLocale(c.title, language) }));

    const blogMatches = BLOG_ARTICLES.filter((a) => {
      if (!q) return false;
      return (
        pickLocale(a.title, language).toLowerCase().includes(q) ||
        a.title.fa.toLowerCase().includes(q) ||
        a.title.en.toLowerCase().includes(q)
      );
    })
      .slice(0, 3)
      .map((a) => ({ slug: a.slug, title: pickLocale(a.title, language) }));

    return { productMatches, categoryMatches, blogMatches };
  }, [query, language, apiData]);

  if (!isOpen) return null;

  const placeholder =
    language === 'fa'
      ? 'جستجوی دستگاه، دسته‌بندی یا مقاله...'
      : language === 'ar'
      ? 'ابحث عن آلة أو فئة أو مقال...'
      : language === 'ku'
      ? 'گەڕان بۆ ئامێر، پۆل یان بابەت...'
      : language === 'tr'
      ? 'Makine, kategori veya makale ara...'
      : language === 'ru'
      ? 'Поиск оборудования, категорий или статей...'
      : 'Search machines, categories, or articles...';

  const handleGo = (href: string) => {
    onClose();
    onNavigate(href);
  };

  const hasAny =
    results.productMatches.length > 0 ||
    results.categoryMatches.length > 0 ||
    results.blogMatches.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={placeholder}
      className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-24 px-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[640px] rounded-xl bg-[#121110] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden text-start">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-5 h-5 text-[#ff7a80] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="flex-1 bg-transparent text-sm sm:text-base text-[#f5f2eb] placeholder:text-[#c2bbb0]/65 focus:outline-none min-h-[44px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'fa' ? 'بستن جستجو' : 'Close search'}
            className="w-11 h-11 inline-flex items-center justify-center rounded-md text-[#c2bbb0] hover:text-[#f5f2eb] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {!hasAny && (
            <p className="text-sm text-[#c2bbb0] py-6 text-center">
              {language === 'fa'
                ? 'نتیجه‌ای با این عبارت یافت نشد.'
                : 'No matching results found.'}
            </p>
          )}

          {results.categoryMatches.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#ff7a80] mb-2">
                {language === 'fa' ? 'دسته‌بندی‌ها' : 'Categories'}
              </p>
              <ul className="space-y-1">
                {results.categoryMatches.map((cat) => {
                  const href = `/products?category=${cat.id}`;
                  return (
                    <li key={cat.id}>
                      <a
                        href={buildLocalizedPath(href, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleGo(href);
                        }}
                        className="flex items-center justify-between min-h-[44px] px-3 rounded-md text-sm text-[#f5f2eb] hover:bg-white/8 transition-colors"
                      >
                        <span>{cat.title}</span>
                        <ArrowLeft className="w-4 h-4 text-[#ff7a80] rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {results.productMatches.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#ff7a80] mb-2">
                {query.trim()
                  ? language === 'fa'
                    ? 'محصولات'
                    : 'Machinery'
                  : language === 'fa'
                  ? 'محصولات منتخب'
                  : 'Featured Machinery'}
              </p>
              <ul className="space-y-1">
                {results.productMatches.map((prod) => {
                  const href = `/products/${prod.slug}`;
                  return (
                    <li key={prod.slug}>
                      <a
                        href={buildLocalizedPath(href, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleGo(href);
                        }}
                        className="flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-md text-sm text-[#f5f2eb] hover:bg-white/8 transition-colors"
                      >
                        <span className="truncate">{prod.name}</span>
                        <ArrowLeft className="w-4 h-4 shrink-0 text-[#ff7a80] rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {results.blogMatches.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#ff7a80] mb-2">
                {language === 'fa' ? 'مقالات بلاگ' : 'Blog Articles'}
              </p>
              <ul className="space-y-1">
                {results.blogMatches.map((art) => {
                  const href = `/blog/${art.slug}`;
                  return (
                    <li key={art.slug}>
                      <a
                        href={buildLocalizedPath(href, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleGo(href);
                        }}
                        className="flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-md text-sm text-[#f5f2eb] hover:bg-white/8 transition-colors"
                      >
                        <span className="truncate">{art.title}</span>
                        <ArrowLeft className="w-4 h-4 shrink-0 text-[#ff7a80] rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
