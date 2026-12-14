import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { LogoArtwork, LogoArtworkRefs } from './LogoArtwork';
import { useLanguage } from '../../context/LanguageContext';
import styles from './intro.module.css';

export const INTRO_STORAGE_KEY = 'pakandishan_logo_intro_seen_v1';
export const INTRO_ENABLED = true;

interface LogoIntroProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

export function LogoIntro({ reducedMotion, onComplete }: LogoIntroProps) {
  const { language } = useLanguage();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const signalLineRef = useRef<HTMLDivElement | null>(null);
  const signalSweepRef = useRef<HTMLDivElement | null>(null);
  const artworkRefs = useRef<LogoArtworkRefs | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);
  const startedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
    document.body.style.overflow = '';
    onCompleteRef.current();
  }, []);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    tlRef.current?.kill();
    const root = rootRef.current;
    if (!root) {
      finishIntro();
      return;
    }
    gsap.to(root, {
      opacity: 0,
      duration: 0.26,
      ease: 'power2.out',
      onComplete: finishIntro,
    });
  }, [finishIntro]);

  useEffect(() => {
    if (startedRef.current || completedRef.current) return;
    startedRef.current = true;

    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }

    const root = rootRef.current;
    const stage = stageRef.current;
    const art = artworkRefs.current;
    if (!root || !stage || !art) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      if (reducedMotionRef.current) {
        gsap.set(
          [
            art.pakLayer,
            art.andishanLayer,
            art.accentLayer,
            art.persianLayer,
            art.subtitleLayer,
          ],
          { opacity: 1 }
        );
        const tl = gsap.timeline({ onComplete: finishIntro });
        tlRef.current = tl;
        tl.fromTo(
          stage,
          { opacity: 0 },
          { opacity: 1, duration: 0.32, ease: 'power2.out' }
        )
          .to(stage, { opacity: 1, duration: 0.45 })
          .to(root, { opacity: 0, duration: 0.34, ease: 'power2.out' });
        return;
      }

      const pakPath = art.pakFramePath;
      const frameLen = pakPath ? pakPath.getTotalLength() : 600;

      // Selective GPU promotion only for actively animating layers
      const activeLayers = [
        signalLineRef.current,
        signalSweepRef.current,
        art.pakLayer,
        art.andishanLayer,
        art.accentLayer,
        art.persianLayer,
        art.subtitleLayer,
        art.metallicSweep,
        stage,
      ].filter(Boolean);

      gsap.set(activeLayers, { willChange: 'transform, opacity' });

      // Initial concealed mechanical states (consistent left-to-right flow)
      if (pakPath) {
        gsap.set(pakPath, {
          strokeDasharray: frameLen,
          strokeDashoffset: frameLen,
          opacity: 0.92,
        });
      }
      gsap.set(signalLineRef.current, { scaleX: 0, opacity: 0 });
      gsap.set(signalSweepRef.current, { xPercent: -130, opacity: 0 });
      gsap.set(art.pakLayer, {
        opacity: 0,
        xPercent: -1.4,
        clipPath: 'inset(35.5% 100% 17.2% 0%)',
      });
      gsap.set(art.andishanLayer, {
        opacity: 0,
        xPercent: -1.6,
        clipPath: 'inset(35.5% 70.86% 17.2% 29.14%)',
      });
      gsap.set(art.accentLayer, { opacity: 0, yPercent: -5, scale: 0.94 });
      gsap.set(art.persianLayer, {
        opacity: 0,
        yPercent: 4,
        clipPath: 'inset(27.1% 0% 72.9% 0%)',
      });
      gsap.set(art.subtitleLayer, {
        opacity: 0,
        xPercent: -1.2,
        clipPath: 'inset(86.7% 49% 0% 51%)',
      });
      gsap.set(art.metallicSweep, { xPercent: -110, opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.set(activeLayers, { clearProps: 'willChange' });
          finishIntro();
        },
      });
      tlRef.current = tl;

      // SCENE 01 — THE FIRST SIGNAL (0.00s -> 0.48s)
      tl.addLabel('signal', 0)
        .to(
          signalLineRef.current,
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.34,
            ease: 'power3.out',
          },
          'signal'
        )
        .to(
          signalSweepRef.current,
          {
            xPercent: 310,
            opacity: 0.9,
            duration: 0.42,
            ease: 'sine.inOut',
          },
          'signal+=0.05'
        )
        // Smooth ease-out spatial handoff toward PAK origin (never ease-in)
        .to(
          signalLineRef.current,
          {
            scaleX: 0.24,
            xPercent: -35,
            opacity: 0,
            duration: 0.26,
            ease: 'power3.out',
          },
          'signal+=0.30'
        );

      // SCENE 02 — GEOMETRIC CONSTRUCTION: Red PAK Block (0.32s -> 1.05s)
      tl.addLabel('construct', 'signal+=0.32');
      if (pakPath) {
        tl.to(
          pakPath,
          {
            strokeDashoffset: 0,
            duration: 0.54,
            ease: 'expo.out',
          },
          'construct'
        ).to(
          pakPath,
          {
            opacity: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          'construct+=0.52'
        );
      }

      tl.to(
        art.pakLayer,
        {
          opacity: 1,
          xPercent: 0,
          clipPath: 'inset(35.5% 70.86% 17.2% 0%)',
          duration: 0.58,
          ease: 'expo.out',
        },
        'construct+=0.16'
      );

      // SCENE 03 — TYPOGRAPHIC REVEAL: ANDISHAN + Red Upper Accent (0.82s -> 1.78s)
      tl.addLabel('typography', 'construct+=0.50')
        .to(
          art.andishanLayer,
          {
            opacity: 1,
            xPercent: 0,
            clipPath: 'inset(35.5% 0% 17.2% 29.14%)',
            duration: 0.78,
            ease: 'power3.out',
          },
          'typography'
        )
        .to(
          art.accentLayer,
          {
            opacity: 1,
            yPercent: 0,
            scale: 1,
            duration: 0.34,
            ease: 'power4.out',
          },
          'typography+=0.56'
        );

      // SCENE 04 — BRAND COMPLETION: Persian Title + BAKERY MACHINERY + Light Sweep (1.55s -> 2.52s)
      tl.addLabel('complete', 'typography+=0.72')
        .to(
          art.persianLayer,
          {
            opacity: 1,
            yPercent: 0,
            clipPath: 'inset(0% 0% 72.9% 0%)',
            duration: 0.58,
            ease: 'circ.out',
          },
          'complete'
        )
        .to(
          art.subtitleLayer,
          {
            opacity: 1,
            xPercent: 0,
            clipPath: 'inset(86.7% 0% 0% 51%)',
            duration: 0.52,
            ease: 'power2.out',
          },
          'complete+=0.18'
        )
        .to(
          art.metallicSweep,
          {
            xPercent: 115,
            opacity: 0.95,
            duration: 0.66,
            ease: 'sine.inOut',
          },
          'complete+=0.26'
        );

      // SCENE 05 — FINAL HOLD & SEAMLESS HOMEPAGE TRANSITION (2.52s -> 3.38s)
      tl.addLabel('handoff', 'complete+=1.32')
        .to(
          stage,
          {
            scale: 1.018,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.out',
          },
          'handoff'
        )
        .to(
          root,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power3.inOut',
          },
          'handoff+=0.06'
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [finishIntro]);

  const skipLabel =
    language === 'fa'
      ? 'رد کردن'
      : language === 'ar'
      ? 'تخطي'
      : language === 'tr'
      ? 'Geç'
      : language === 'ru'
      ? 'Пропустить'
      : 'Skip';

  return (
    <div
      ref={rootRef}
      className={styles.introRoot}
      role="dialog"
      aria-modal="true"
      aria-label="Pakandishan Brand Intro"
    >
      <div className={styles.ambientVignette} aria-hidden="true" />

      <div ref={stageRef} className={styles.stage}>
        {/* Scene 01 Signal Line */}
        <div className={styles.signalWrap} aria-hidden="true">
          <div ref={signalLineRef} className={styles.signalLine} />
          <div ref={signalSweepRef} className={styles.signalSweep} />
        </div>

        {/* Official Layered Logo Artwork */}
        <LogoArtwork
          ref={artworkRefs}
          alt="شرکت ماشین‌سازی پاک‌اندیشان | PAKANDISHAN Bakery Machinery"
        />
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className={styles.skipButton}
      >
        <span>{skipLabel}</span>
      </button>
    </div>
  );
}
