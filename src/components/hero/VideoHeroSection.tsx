import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { KineticButton } from '../ui/KineticButton';

interface VideoHeroSectionProps {
  onNavigate: (href: string) => void;
  reducedMotion: boolean;
}

export function VideoHeroSection({
  onNavigate,
  reducedMotion,
}: VideoHeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      aria-label={t.common.brandName}
      className="relative z-10 min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[92px] md:pt-[112px] pb-8"
    >
      {/* Subtle reading scrim over live factory tour background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,6,0.52)_0%,rgba(6,6,6,0.34)_48%,rgba(6,6,6,0.68)_100%)]"
      />

      {/* Main Hero Content — Asymmetric 2-column desktop stage: copy on start (right in FA), transparent machine on left */}
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 flex-1 flex items-center py-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 bg-transparent border-0 p-0 text-start">
            <p className="text-xs sm:text-[13px] font-medium text-[#f2545b] tracking-wide mb-2.5 sm:mb-3 hero-text-shadow-sm">
              {t.hero.kicker}
            </p>

            <h1
              className={`${
                reducedMotion ? '' : 'heading-enter'
              } text-[clamp(1.9rem,4.2vw,3.5rem)] font-bold text-[#f5f2eb] leading-[1.2] mb-2.5 sm:mb-4 hero-text-shadow`}
            >
              {t.hero.headline}
            </h1>

            <p
              className={`${
                reducedMotion ? '' : 'subtitle-enter'
              } text-lg sm:text-2xl font-medium text-[#ff6b70] leading-snug mb-3 sm:mb-5 hero-text-shadow`}
            >
              {t.common.brandTagline}
            </p>

            <p
              className={`${
                reducedMotion ? '' : 'subtitle-enter'
              } text-sm sm:text-base text-[#d2ccc2] leading-[1.85] max-w-[54ch] mb-6 sm:mb-8 hero-text-shadow-sm`}
            >
              {t.hero.subtitle}
            </p>

            <div
              className={`${
                reducedMotion ? '' : 'cta-enter'
              } flex flex-wrap items-center gap-3`}
            >
              <KineticButton
                variant="primary"
                size="lg"
                showArrow
                onClick={() => onNavigate('/products')}
                className="text-xs sm:text-sm"
              >
                {t.hero.ctaPrimary}
              </KineticButton>

              <KineticButton
                variant="ghost"
                size="lg"
                onClick={() => onNavigate('/contact')}
                className="bg-[#090908]/65 md:bg-black/40 md:backdrop-blur-sm border-[#e01b22]/45 text-xs sm:text-sm"
              >
                {t.hero.ctaSecondary}
              </KineticButton>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-[#e01b22]/25 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-x-4 text-xs sm:text-[13px] text-[#c2bbb0] hero-text-shadow-sm">
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#e01b22] shrink-0 sm:hidden" />
                  <span>{t.hero.featureTag1}</span>
                </div>
                <span aria-hidden="true" className="hidden sm:inline text-[#f2545b]/50">
                  ·
                </span>
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#e01b22] shrink-0 sm:hidden" />
                  <span>{t.hero.featureTag2}</span>
                </div>
                <span aria-hidden="true" className="hidden sm:inline text-[#f2545b]/50">
                  ·
                </span>
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#e01b22] shrink-0 sm:hidden" />
                  <span>{t.hero.featureTag3}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop-only transparent floating machine cutout on the left side — zero background */}
          <div
            className={`hidden lg:flex lg:col-span-6 items-center justify-center bg-transparent ${
              reducedMotion ? '' : 'subtitle-enter'
            }`}
          >
            <img
              src="/assets/pakandishan/hero-machine.webp"
              alt={t.common.brandName}
              width={582}
              height={495}
              fetchPriority="high"
              decoding="async"
              className="w-full max-w-[540px] h-auto object-contain bg-transparent pointer-events-none select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('#dashboard')}
          className="group inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-2.5 rounded-full bg-[#110f0d]/90 border border-[#e01b22]/45 hover:border-[#ff5c62] transition-colors duration-200 cursor-pointer"
        >
          <span className="relative flex h-2 w-2">
            {!reducedMotion && (
              <span className="hidden md:inline-flex animate-ping absolute h-full w-full rounded-full bg-[#ff6b70] opacity-75"></span>
            )}
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e01b22]"></span>
          </span>
          <span className="text-xs sm:text-sm font-semibold text-[#f4f0e8] tracking-wide group-hover:text-[#ff6b70] transition-colors">
            {t.common.scrollCue}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#ff6b70] ${!reducedMotion ? 'md:animate-bounce' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
