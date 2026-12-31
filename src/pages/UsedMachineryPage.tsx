import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGES_COPY } from '../i18n/pagesCopy';
import { OFFICIAL_CONTACT } from '../data/pakandishanCatalog';
import { KineticButton } from '../components/ui/KineticButton';

interface UsedMachineryPageProps {
  onNavigate: (href: string) => void;
}

export function UsedMachineryPage({ onNavigate }: UsedMachineryPageProps) {
  const { language, formatNumber } = useLanguage();
  const copy = (PAGES_COPY[language] ?? PAGES_COPY.fa).usedMachineryPage;
  const landline =
    language === 'fa'
      ? formatNumber(OFFICIAL_CONTACT.factoryLandline)
      : OFFICIAL_CONTACT.factoryLandlineIntl;

  return (
    <div className="page-enter">
      <section className="section-base pt-32 sm:pt-36 pb-14">
        <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-8 lg:px-10 text-start">
          <h1 className="heading-enter text-3xl sm:text-4xl font-bold text-[#f5f2eb] leading-[1.25] mb-4">
            {copy.title}
          </h1>
          <p className="subtitle-enter text-[15px] sm:text-base text-[#c2bbb0] leading-[1.9] max-w-[62ch]">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <section className="section-alt py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-8 lg:px-10 text-start">
          <div className="surface-panel rounded-lg p-6 sm:p-10 space-y-6">
            <h2 className="text-xl font-semibold text-[#f5f2eb]">
              {copy.benefitsTitle}
            </h2>
            <ul className="space-y-3.5">
              {copy.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#c2bbb0] leading-[1.85]"
                >
                  <Check
                    className="w-4 h-4 text-[#ff7a80] shrink-0 mt-1.5"
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#ff6b70] tabular-nums">
              {copy.landlineNote(landline)}
            </p>
            <div className="pt-2">
              <KineticButton
                variant="primary"
                size="lg"
                showArrow
                onClick={() => onNavigate('/contact')}
              >
                {copy.ctaBtn}
              </KineticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
