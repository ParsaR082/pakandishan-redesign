import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';

export function FounderPage() {
  const { language } = useLanguage();
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).founderPage;

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-16">
        <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-8 lg:px-10 text-start space-y-6">
          <p className="text-sm font-semibold text-[#ff7a80]">{copy.role}</p>
          <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25]">
            {copy.title}
          </h1>
          <p className="subtitle-enter text-base text-[#c2bbb0] leading-[1.9]">
            {copy.bio1}
          </p>
          <p className="subtitle-enter text-base text-[#c2bbb0] leading-[1.9]">
            {copy.bio2}
          </p>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-8 lg:px-10 text-start grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 surface-panel rounded-lg p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-semibold text-[#f5f2eb]">
              {copy.achievementsTitle}
            </h2>
            <ul className="space-y-3.5">
              {copy.achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.85]"
                >
                  <Check
                    className="w-4 h-4 text-[#ff7a80] shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 surface-panel rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-semibold text-[#ff6b70]">
              {copy.visionTitle}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#f5f2eb]/90 leading-[1.9]">
              {copy.vision}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
