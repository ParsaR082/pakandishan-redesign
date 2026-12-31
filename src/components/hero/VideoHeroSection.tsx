import { CSSProperties, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { KineticButton } from '../ui/KineticButton';

interface VideoHeroSectionProps {
  onNavigate: (href: string) => void;
  reducedMotion: boolean;
}

type HeroStageState = 'pre' | 'entered' | 'exited';

const heroDelay = (ms: number): CSSProperties =>
  ({ '--hero-delay': `${ms}ms` } as CSSProperties);

export function VideoHeroSection({
  onNavigate,
  reducedMotion,
}: VideoHeroSectionProps) {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [heroState, setHeroState] = useState<HeroStageState>(
    reducedMotion ? 'entered' : 'pre'
  );

  useEffect(() => {
    if (reducedMotion) {
      setHeroState('entered');
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    let rafId = window.requestAnimationFrame(() => {
      if (window.scrollY < window.innerHeight * 0.55) {
        setHeroState('entered');
      } else {
        setHeroState('exited');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setHeroState(entry.intersectionRatio >= 0.42 ? 'entered' : 'exited');
      },
      { threshold: [0, 0.42, 0.7] }
    );

    observer.observe(section);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-hero-state={heroState}
      aria-label={t.common.brandName}
      className="relative z-10 min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[92px] md:pt-[112px] pb-8"
    >
      {/* Dedicated Hero factory background photo */}
      <picture
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      >
        <source
          media="(max-width: 767px)"
          srcSet="/assets/pakandishan/hero-bg-mobile.webp"
        />
        <img
          src="/assets/pakandishan/hero-bg-desktop.webp"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center brightness-[0.88] contrast-[1.05]"
        />
      </picture>

      {/* Directional faded scrim: on mobile, soft dark band behind centered copy keeping top/bottom photo visible; on desktop, mirrored LTR/RTL fade */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isRTL
            ? 'bg-[linear-gradient(180deg,rgba(6,6,6,0.52)_0%,rgba(6,6,6,0.84)_34%,rgba(6,6,6,0.86)_66%,rgba(6,6,6,0.60)_100%)] lg:bg-[linear-gradient(270deg,rgba(6,6,6,0.92)_0%,rgba(6,6,6,0.82)_30%,rgba(6,6,6,0.42)_54%,rgba(6,6,6,0.08)_78%,rgba(6,6,6,0.04)_100%)]'
            : 'bg-[linear-gradient(180deg,rgba(6,6,6,0.52)_0%,rgba(6,6,6,0.84)_34%,rgba(6,6,6,0.86)_66%,rgba(6,6,6,0.60)_100%)] lg:bg-[linear-gradient(90deg,rgba(6,6,6,0.92)_0%,rgba(6,6,6,0.82)_30%,rgba(6,6,6,0.42)_54%,rgba(6,6,6,0.08)_78%,rgba(6,6,6,0.04)_100%)]'
        }`}
      />

      {/* Main Hero Content — Space-between desktop stage: copy pinned to start, transparent machine pinned to far end */}
      <div className="relative z-20 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-14 flex-1 flex items-center py-8">
        <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-16">
          <div className="w-full lg:max-w-[520px] xl:max-w-[560px] shrink-0 bg-transparent border-0 p-0 text-start">
            <p
              style={heroDelay(0)}
              className="hero-item text-xs sm:text-[13px] font-semibold text-[#ff7a80] tracking-wide mb-2.5 sm:mb-3 hero-text-shadow-sm"
            >
              {t.hero.kicker}
            </p>

            <h1
              style={heroDelay(50)}
              className="hero-item text-[clamp(1.9rem,4.2vw,3.5rem)] font-bold text-[#f5f2eb] leading-[1.2] mb-2.5 sm:mb-4 hero-text-shadow"
            >
              {t.hero.headline}
            </h1>

            <p
              style={heroDelay(100)}
              className="hero-item text-lg sm:text-2xl font-medium text-[#ff6b70] leading-snug mb-3 sm:mb-5 hero-text-shadow"
            >
              {t.common.brandTagline}
            </p>

            <p
              style={heroDelay(150)}
              className="hero-item text-sm sm:text-base text-[#d2ccc2] leading-[1.85] max-w-[54ch] mb-6 sm:mb-8 hero-text-shadow-sm"
            >
              {t.hero.subtitle}
            </p>

            <div
              style={heroDelay(200)}
              className="hero-item flex flex-wrap items-center gap-3"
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

            <div
              style={heroDelay(245)}
              className="hero-item mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-[#e01b22]/25 w-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-x-4 text-xs sm:text-[13px] text-[#c2bbb0] hero-text-shadow-sm">
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#e01b22] shrink-0 sm:hidden" />
                  <span>{t.hero.featureTag1}</span>
                </div>
                <span aria-hidden="true" className="hidden sm:inline text-[#ff7a80]/50">
                  ·
                </span>
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#e01b22] shrink-0 sm:hidden" />
                  <span>{t.hero.featureTag2}</span>
                </div>
                <span aria-hidden="true" className="hidden sm:inline text-[#ff7a80]/50">
                  ·
                </span>
                <div className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#e01b22] shrink-0 sm:hidden" />
                  <span>{t.hero.featureTag3}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop-only transparent floating machine cutout pinned to far end — zero background */}
          <div
            style={heroDelay(110)}
            className="hero-machine hidden lg:flex items-center justify-end lg:w-[440px] xl:w-[500px] shrink-0 bg-transparent"
          >
            <img
              src="/assets/pakandishan/hero-machine.webp"
              alt={t.common.brandName}
              width={582}
              height={495}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto object-contain bg-transparent pointer-events-none select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div
        style={heroDelay(280)}
        className="hero-item relative z-20 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-14 flex items-center justify-between gap-4"
      >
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
