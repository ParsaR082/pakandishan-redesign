import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';

export function EventsPage() {
  const { language } = useLanguage();
  const copy = PAGES_COPY[language].eventsPage;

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copy.items.map((ev) => (
              <article
                key={ev.title}
                className="surface-panel panel-kinetic rounded-lg p-6 sm:p-8 space-y-3"
              >
                <span className="inline-block text-sm font-bold text-[#ff7a80] tabular-nums">
                  {ev.year}
                </span>
                <h2 className="text-lg font-semibold text-[#f5f2eb] leading-snug">
                  {ev.title}
                </h2>
                <p className="text-sm text-[#c2bbb0] leading-[1.85]">
                  {ev.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
