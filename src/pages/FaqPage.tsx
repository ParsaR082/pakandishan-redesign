import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';
import { KineticButton } from '../components/ui/KineticButton';

interface FaqPageProps {
  onNavigate: (href: string) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const { language } = useLanguage();
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).faqPage;
  const [openIndex, setOpenIndex] = useState<number>(0);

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
        <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8 lg:px-10 text-start space-y-4">
          {copy.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="surface-panel rounded-lg overflow-hidden border border-white/10"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start cursor-pointer hover:bg-white/[0.03] transition-colors"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#f5f2eb]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#ff7a80] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.9] border-t border-white/8">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}

          <div className="surface-panel rounded-lg p-8 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <h2 className="text-lg font-semibold text-[#f5f2eb]">
              {copy.ctaTitle}
            </h2>
            <KineticButton
              variant="primary"
              size="md"
              showArrow
              className="shrink-0"
              onClick={() => onNavigate('/contact')}
            >
              {copy.ctaBtn}
            </KineticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
