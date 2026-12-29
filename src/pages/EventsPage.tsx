import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';
import { ApiEvent, fetchEvents, isBackendApiEnabled } from '../services/api';
import { SafeImage } from '../components/ui/SafeImage';

export function EventsPage() {
  const { language } = useLanguage();
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).eventsPage;
  const apiEnabled = isBackendApiEnabled();

  const [apiEvents, setApiEvents] = useState<ApiEvent[] | null>(null);
  const [loading, setLoading] = useState(apiEnabled);

  useEffect(() => {
    if (!apiEnabled) return;
    let cancelled = false;
    setLoading(true);
    fetchEvents(language)
      .then((res) => {
        if (!cancelled) setApiEvents(res);
      })
      .catch(() => {
        if (!cancelled) setApiEvents([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [apiEnabled, language]);

  const events =
    apiEnabled && apiEvents
      ? apiEvents
      : copy.items.map((ev, idx) => ({
          slug: `ev-${idx}`,
          event_year: ev.year,
          image_url: '',
          title: ev.title,
          summary: ev.summary,
        }));

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-14">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="max-w-2xl">
            <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
              {copy.title}
            </h1>
            <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85]">
              {copy.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 text-start">
          {loading ? (
            <div className="surface-panel rounded-lg p-12 text-center text-[#c2bbb0]">
              {language === 'fa' ? 'در حال دریافت رویدادهای واقعی...' : 'Loading events...'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((ev) => (
                <article
                  key={ev.slug}
                  className="surface-panel panel-kinetic rounded-lg overflow-hidden flex flex-col"
                >
                  {ev.image_url && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#0c0b0a]">
                      <SafeImage
                        src={ev.image_url}
                        alt={ev.title}
                        fallbackTitle={ev.title}
                        width={800}
                        height={450}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8 space-y-3">
                    <span className="inline-block text-sm font-bold text-[#ff7a80] tabular-nums">
                      {ev.event_year}
                    </span>
                    <h2 className="text-lg font-semibold text-[#f5f2eb] leading-snug">
                      {ev.title}
                    </h2>
                    <p className="text-sm text-[#c2bbb0] leading-[1.85] line-clamp-3">
                      {ev.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
