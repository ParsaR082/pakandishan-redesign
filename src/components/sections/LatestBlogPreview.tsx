import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BLOG_ARTICLES, pickLocale } from '../../data/pakandishanCatalog';
import {
  ApiArticleSummary,
  fetchArticles,
  isBackendApiEnabled,
} from '../../services/api';
import { KineticButton } from '../ui/KineticButton';
import { SafeImage } from '../ui/SafeImage';
import { buildLocalizedPath } from '../../lib/routes';

interface LatestBlogPreviewProps {
  onNavigate: (href: string) => void;
}

export function LatestBlogPreview({ onNavigate }: LatestBlogPreviewProps) {
  const { language, formatNumber } = useLanguage();
  const apiEnabled = isBackendApiEnabled();
  const [apiArticles, setApiArticles] = useState<ApiArticleSummary[] | null>(null);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    fetchArticles(language)
      .then((res) => {
        if (!cancelled && res.items.length > 0) setApiArticles(res.items);
      })
      .catch(() => {
        // Fallback gracefully to static articles
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, language]);

  const latest = useMemo<ApiArticleSummary[]>(() => {
    if (apiArticles && apiArticles.length > 0) {
      return apiArticles.slice(0, 3);
    }
    return BLOG_ARTICLES.slice(0, 3).map((a) => ({
      slug: a.slug,
      published_at: a.date,
      date_fa: a.date,
      read_time_min: a.readTimeMin,
      image_url: a.image,
      category: pickLocale(a.category, language),
      title: pickLocale(a.title, language),
      excerpt: pickLocale(a.excerpt, language),
    }));
  }, [apiArticles, language]);

  return (
    <section
      id="blog-preview"
      aria-labelledby="blog-preview-heading"
      className="relative scroll-mt-24 py-28 sm:py-32 lg:py-40 section-alt"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16 reveal-section text-start">
          <div className="max-w-2xl">
            <h2
              id="blog-preview-heading"
              className="text-2xl sm:text-[28px] lg:text-[32px] font-bold text-[#f5f2eb] leading-[1.3]"
            >
              {language === 'fa'
                ? 'مقالات تخصصی و راهنمای خرید ماشین‌آلات نانوایی'
                : 'Bakery Engineering Guides & Industry Articles'}
            </h2>
            <p className="text-[15px] sm:text-base text-[#c2bbb0] mt-3 leading-[1.85] max-w-[56ch]">
              {language === 'fa'
                ? 'مطالب کاربردی کارشناسان پاک‌اندیشان درباره انتخاب خط پخت، کاهش ضایعات و مکانیزاسیون نان سنتی.'
                : 'Practical insights from Pakandishan engineers on selecting ovens, reducing dough waste, and automating traditional bakeries.'}
            </p>
          </div>

          <KineticButton
            variant="ghost"
            size="md"
            showArrow
            onClick={() => onNavigate('/blog')}
            className="self-start md:self-end"
          >
            {language === 'fa' ? 'مشاهده همه مقالات' : 'View All Articles'}
          </KineticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-stagger-grid">
          {latest.map((article) => {
            const href = `/blog/${article.slug}`;
            return (
              <article
                key={article.slug}
                className="reveal-card group relative rounded-lg surface-panel panel-kinetic overflow-hidden flex flex-col justify-between text-start"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0c0b0a]">
                  <SafeImage
                    src={article.image_url}
                    alt={article.title}
                    fallbackTitle={article.title}
                    width={800}
                    height={450}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-sm mb-2.5">
                      <span className="font-medium text-[#ff7a80]">
                        {article.category || (language === 'fa' ? 'مقاله تخصصی' : 'Article')}
                      </span>
                      <span className="text-[#c2bbb0] tabular-nums">
                        {language === 'fa'
                          ? `${formatNumber(article.read_time_min)} دقیقه`
                          : `${article.read_time_min} min read`}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#f5f2eb] mb-2.5 leading-snug group-hover:text-[#ff6b70] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#c2bbb0] leading-[1.8] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/8">
                    <a
                      href={buildLocalizedPath(href, language)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(href);
                      }}
                      className="link-kinetic inline-flex items-center min-h-[44px] text-sm font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors py-1 after:absolute after:inset-0"
                    >
                      <span>
                        {language === 'fa' ? 'مطالعه مقاله' : 'Read Article'}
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
      </div>
    </section>
  );
}
