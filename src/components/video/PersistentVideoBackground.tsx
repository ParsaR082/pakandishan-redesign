import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from "react";

export interface PersistentVideoHandle {
  setProgress: (progress: number, immediate?: boolean) => void;
  setPostHeroMode: (isPostHero: boolean) => void;
}

const DESKTOP_BG_URL = "/assets/pakandishan/factory-bg-desktop.webp";
const MOBILE_BG_URL = "/assets/pakandishan/factory-bg-mobile.webp";

// Hero has a light black veil so the factory facade shines through; below Hero & sub-pages use a normal darker veil for crisp typography.
const HERO_VEIL_OPACITY = "0.42";
const POST_HERO_VEIL_OPACITY = "0.88";

export const PersistentVideoBackground = forwardRef<PersistentVideoHandle>(
  function PersistentVideoBackground(_, ref) {
    const veilRef = useRef<HTMLDivElement | null>(null);
    const isPostHeroRef = useRef<boolean>(false);

    const setPostHeroMode = useCallback((isPostHero: boolean) => {
      if (isPostHeroRef.current === isPostHero) return;
      isPostHeroRef.current = isPostHero;
      const veil = veilRef.current;
      if (veil) {
        veil.style.opacity = isPostHero
          ? POST_HERO_VEIL_OPACITY
          : HERO_VEIL_OPACITY;
      }
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        setProgress: () => {},
        setPostHeroMode,
      }),
      [setPostHeroMode]
    );

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060606]"
      >
        <picture className="block h-full w-full">
          <source media="(max-width: 767px)" srcSet={MOBILE_BG_URL} />
          <img
            src={DESKTOP_BG_URL}
            alt=""
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-center brightness-[0.86] contrast-[1.06]"
          />
        </picture>

        {/* Dynamic black dimming veil: subtle in Hero, normal dark below Hero and on sub-pages */}
        <div
          ref={veilRef}
          className="pointer-events-none absolute inset-0 bg-[#060606]/78 transition-opacity duration-500"
          style={{ opacity: HERO_VEIL_OPACITY }}
        />
      </div>
    );
  }
);
