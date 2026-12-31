import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';

export function UnitsPage() {
  const { language } = useLanguage();
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).unitsPage;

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
            {copy.units.map((unit) => (
              <article
                key={unit.code}
                className="surface-panel panel-kinetic rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-5"
              >
                <span className="text-2xl font-bold text-[#ff7a80] tabular-nums">
                  {unit.code}
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#f5f2eb] mb-3">
                    {unit.name}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.85]">
                    {unit.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
