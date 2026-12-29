import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  BLOG_ARTICLES,
  getBlogBySlug,
  pickList,
  pickLocale,
} from '../data/pakandishanCatalog';
import {
  ApiArticleDetail,
  fetchArticleDetail,
  isBackendApiEnabled,
} from '../services/api';
import { KineticButton } from '../components/ui/KineticButton';
import { SafeImage } from '../components/ui/SafeImage';
import { buildLocalizedPath } from '../lib/routes';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (href: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const { language, formatNumber } = useLanguage();
  const apiEnabled = isBackendApiEnabled();

  const [apiArticle, setApiArticle] = useState<ApiArticleDetail | null>(null);
  const [loading, setLoading] = useState(apiEnabled);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    setLoading(true);
    fetchArticleDetail(slug, language)
      .then((res) => {
        if (!cancelled) setApiArticle(res);
      })
      .catch(() => {
        if (!cancelled) setApiArticle(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, slug, language]);

  const staticArt = !apiEnabled ? getBlogBySlug(slug) : null;
  const article: ApiArticleDetail | null = apiEnabled
    ? apiArticle
    : staticArt
    ? {
        slug: staticArt.slug,
        published_at: staticArt.date,
        date_fa: staticArt.date,
        read_time_min: staticArt.readTimeMin,
        image_url: staticArt.image,
        category: pickLocale(staticArt.category, language),
        title: pickLocale(staticArt.title, language),
        excerpt: pickLocale(staticArt.excerpt, language),
        paragraphs: pickList(staticArt.paragraphs, language),
        related: BLOG_ARTICLES.filter((a) => a.slug !== staticArt.slug)
          .slice(0, 3)
          .map((a) => ({
            slug: a.slug,
            published_at: a.date,
            date_fa: a.date,
            read_time_min: a.readTimeMin,
            image_url: a.image,
            category: pickLocale(a.category, language),
            title: pickLocale(a.title, language),
            excerpt: pickLocale(a.excerpt, language),
          })),
      }
    : null;

  if (loading) {
    return (
      <section className="page-enter section-base pt-36 pb-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start text-[#c2bbb0]">
          {language === 'fa' ? 'در حال دریافت مقاله...' : 'Loading article...'}
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="page-enter section-base pt-36 pb-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start space-y-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f2eb]">
            {language === 'fa' ? 'مقاله مورد نظر یافت نشد' : 'Article Not Found'}
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="min-h-[44px] px-6 rounded-md bg-[#e01b22] text-white text-sm font-semibold hover:bg-[#ef3b42] transition-colors cursor-pointer"
          >
            {language === 'fa' ? 'بازگشت به لیست مقالات' : 'Back to Blog'}
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="page-enter">
      <article className="section-base pt-32 sm:pt-36 pb-20 sm:pb-28">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="max-w-[780px]">
            <a
              href={buildLocalizedPath('/blog', language)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="inline-flex items-center min-h-[44px] gap-1.5 text-sm font-medium text-[#ff7a80] hover:text-[#ff6b70] transition-colors mb-8"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
              <span>{language === 'fa' ? 'بازگشت به بلاگ پاک‌اندیشان' : 'Back to Blog'}</span>
            </a>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[#c2bbb0] mb-4">
              <span className="font-semibold text-[#ff7a80]">
                {article.category || (language === 'fa' ? 'مقاله تخصصی' : 'Article')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.date_fa || article.published_at}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {language === 'fa'
                  ? `زمان مطالعه: ${formatNumber(article.read_time_min)} دقیقه`
                  : `${article.read_time_min} min read`}
              </span>
            </div>

            <h1 className="heading-enter text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f5f2eb] leading-[1.3] mb-6">
              {article.title}
            </h1>

            <p className="subtitle-enter text-base sm:text-lg text-[#ff6b70] leading-[1.85] mb-8">
              {article.excerpt}
            </p>

            {article.image_url && (
              <div className="rounded-lg overflow-hidden border border-white/10 bg-[#0c0b0a] aspect-[16/9] mb-10">
                <SafeImage
                  src={article.image_url}
                  alt={article.title}
                  fallbackTitle={article.title}
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-6 text-[15px] sm:text-base text-[#f5f2eb]/90 leading-[2]">
              {article.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="surface-panel rounded-lg p-6 sm:p-8 mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-lg font-semibold text-[#f5f2eb] mb-1.5">
                  {language === 'fa'
                    ? 'برای انتخاب دستگاه مناسب نانوایی خود راهنمایی می‌خواهید؟'
                    : 'Need engineering advice on selecting the right bakery line?'}
                </h2>
                <p className="text-sm text-[#c2bbb0]">
                  {language === 'fa'
                    ? 'با کارشناسان فروش پاک‌اندیشان برای مشاوره رایگان و طراحی چیدمان فضا صحبت کنید.'
                    : 'Speak with Pakandishan engineers for free floor-plan and capacity guidance.'}
                </p>
              </div>
              <KineticButton
                variant="primary"
                size="md"
                showArrow
                onClick={() => onNavigate('/contact')}
                className="shrink-0"
              >
                {language === 'fa' ? 'درخواست مشاوره رایگان' : 'Request Free Consultation'}
              </KineticButton>
            </div>
          </div>
        </div>
      </article>

      {article.related.length > 0 && (
        <section className="section-alt py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
            <h2 className="text-2xl font-bold text-[#f5f2eb] mb-10">
              {language === 'fa' ? 'سایر مقالات تخصصی' : 'More Engineering Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {article.related.map((item) => {
                const itemHref = `/blog/${item.slug}`;
                return (
                  <article
                    key={item.slug}
                    className="group relative surface-panel panel-kinetic rounded-lg overflow-hidden flex flex-col justify-between"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0c0b0a]">
                      <SafeImage
                        src={item.image_url}
                        alt={item.title}
                        fallbackTitle={item.title}
                        width={800}
                        height={450}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <h3 className="text-base font-semibold text-[#f5f2eb] leading-snug group-hover:text-[#ff6b70] transition-colors">
                        {item.title}
                      </h3>
                      <a
                        href={buildLocalizedPath(itemHref, language)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(itemHref);
                        }}
                        className="link-kinetic inline-flex items-center min-h-[44px] text-sm font-semibold text-[#ff7a80] group-hover:text-[#f5f2eb] transition-colors self-start py-1 after:absolute after:inset-0"
                      >
                        <span>{language === 'fa' ? 'مطالعه مقاله' : 'Read Article'}</span>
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
