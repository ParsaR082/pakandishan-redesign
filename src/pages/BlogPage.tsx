import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_ARTICLES, pickLocale } from '../data/pakandishanCatalog';
import {
  ApiArticleSummary,
  fetchArticles,
  isBackendApiEnabled,
} from '../services/api';
import { SafeImage } from '../components/ui/SafeImage';
import { buildLocalizedPath } from '../lib/routes';

interface BlogPageProps {
  onNavigate: (href: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const { language, formatNumber } = useLanguage();
  const apiEnabled = isBackendApiEnabled();

  const [apiArticles, setApiArticles] = useState<ApiArticleSummary[] | null>(null);
  const [loading, setLoading] = useState(apiEnabled);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    setLoading(true);
    fetchArticles(language)
      .then((res) => {
        if (!cancelled) setApiArticles(res.items);
      })
      .catch(() => {
        if (!cancelled) setApiArticles([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, language]);

  const articles: ApiArticleSummary[] =
    apiEnabled && apiArticles
      ? apiArticles
      : BLOG_ARTICLES.map((a) => ({
          slug: a.slug,
          published_at: a.date,
          date_fa: a.date,
          read_time_min: a.readTimeMin,
          image_url: a.image,
          category: pickLocale(a.category, language),
          title: pickLocale(a.title, language),
          excerpt: pickLocale(a.excerpt, language),
        }));

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-14">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="max-w-2xl">
            <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
              {language === 'fa'
                ? 'مجله تخصصی و بلاگ فنی پاک‌اندیشان'
                : 'Pakandishan Bakery Engineering Blog'}
            </h1>
            <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85]">
              {language === 'fa'
                ? `${formatNumber(articles.length)} مقاله تخصصی واقعی درباره عیب‌یابی پخت نان، کاهش ضایعات و راهنمای ماشین‌آلات استاندارد.`
                : `${articles.length} technical articles from the real Pakandishan archive.`}
            </p>
          </div>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          {loading ? (
            <div className="surface-panel rounded-lg p-12 text-center text-[#c2bbb0]">
              {language === 'fa' ? 'در حال دریافت مقالات واقعی...' : 'Loading articles...'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => {
                const href = `/blog/${article.slug}`;
                return (
                  <article
                    key={article.slug}
                    className="group relative rounded-lg surface-panel panel-kinetic overflow-hidden flex flex-col justify-between text-start"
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
                        <h2 className="text-lg font-semibold text-[#f5f2eb] mb-3 leading-snug group-hover:text-[#ff6b70] transition-colors">
                          {article.title}
                        </h2>
                        <p className="text-sm text-[#c2bbb0] leading-[1.8] line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/8 flex items-center justify-between text-sm">
                        <a
                          href={buildLocalizedPath(href, language)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(href);
                          }}
                          className="link-kinetic inline-flex items-center min-h-[44px] font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors py-1 after:absolute after:inset-0"
                        >
                          <span>
                            {language === 'fa' ? 'مطالعه کامل مقاله' : 'Read Article'}
                          </span>
                          <span className="kinetic-arrow-box" aria-hidden="true">
                            <ArrowLeft className="kinetic-arrow kinetic-arrow--main rtl:rotate-0 ltr:rotate-180" />
                            <ArrowLeft className="kinetic-arrow kinetic-arrow--trail rtl:rotate-0 ltr:rotate-180" />
                          </span>
                        </a>
                        <span className="text-[#c2bbb0] tabular-nums">
                          {article.date_fa || article.published_at}
                        </span>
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
