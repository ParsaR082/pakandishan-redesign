import { useLanguage } from '../../context/LanguageContext';
import {
  CERTIFICATES_AND_AWARDS,
  EXPORT_REGIONS,
  pickList,
  pickLocale,
} from '../../data/pakandishanCatalog';
import { KineticButton } from '../ui/KineticButton';
import { SafeImage } from '../ui/SafeImage';

interface ShowcaseSectionProps {
  onNavigate: (href: string) => void;
  reducedMotion: boolean;
}

export function ShowcaseSection({ onNavigate }: ShowcaseSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative scroll-mt-24 py-28 sm:py-32 lg:py-40 section-alt"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetric Edge-Aligned Export Showcase with Floating Transparent Machine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6 reveal-section text-start">
            <h2
              id="showcase-heading"
              className="text-2xl sm:text-[28px] lg:text-[32px] font-bold text-[#f5f2eb] leading-[1.3]"
            >
              {t.showcase.title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#c2bbb0] leading-[1.85] max-w-[54ch]">
              {t.showcase.description}
            </p>

            {/* Concise regional export highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {EXPORT_REGIONS.map((region) => (
                <div
                  key={region.id}
                  className="surface-panel panel-kinetic rounded-lg p-4 space-y-1.5"
                >
                  <p className="text-sm font-semibold text-[#ff6b70]">
                    {pickLocale(region.regionName, language)}
                  </p>
                  <p className="text-sm text-[#c2bbb0] leading-relaxed">
                    {pickList(region.countries, language).slice(0, 4).join(language === 'fa' ? '، ' : ', ')}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <KineticButton
                variant="primary"
                size="lg"
                showArrow
                onClick={() => onNavigate('/export')}
              >
                {t.showcase.cta}
              </KineticButton>
            </div>
          </div>

          <div className="lg:col-span-6 reveal-section">
            <div className="floating-stage aspect-[4/3] w-full bg-transparent">
              <SafeImage
                src="/assets/pakandishan/products/tafton-rotary-automatic-set.webp"
                alt={t.showcase.title}
                fallbackTitle={t.showcase.title}
                width={800}
                height={600}
                className="floating-machine-img w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Verified Certificates & National Awards Strip */}
        <div className="mt-16 pt-12 border-t border-white/10 reveal-section text-start">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#f5f2eb]">
              {language === 'fa'
                ? 'گواهی‌نامه‌های استاندارد و تندیس‌های ملی'
                : 'Standard Certifications & National Awards'}
            </h3>
            <KineticButton
              variant="ghost"
              size="sm"
              showArrow
              onClick={() => onNavigate('/certificates')}
              className="min-h-[44px]"
            >
              {language === 'fa' ? 'مشاهده همه گواهی‌ها' : 'All Certificates'}
            </KineticButton>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATES_AND_AWARDS.slice(0, 4).map((cert) => (
              <div
                key={cert.id}
                className="surface-panel rounded-lg p-4 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#ff7a80]">{cert.code}</span>
                  <span className="text-[#c2bbb0] tabular-nums">
                    {pickLocale(cert.year, language)}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#f5f2eb] leading-snug">
                  {pickLocale(cert.title, language)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
