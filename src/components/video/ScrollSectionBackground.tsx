import { ReactNode, useEffect, useRef } from 'react';

interface ScrollSectionBackgroundProps {
  imageSrc: string;
  mobileImageSrc?: string;
  overlayOpacity?: number;
  children: ReactNode;
}

/**
 * Wraps a contiguous group of Home sections with a full-bleed, uncropped sticky
 * background image that smoothly scrolls from its top edge to its bottom edge
 * as the user scrolls from the start to the end of the wrapped sections.
 */
export function ScrollSectionBackground({
  imageSrc,
  mobileImageSrc,
  overlayOpacity = 0.34,
  children,
}: ScrollSectionBackgroundProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    const img = imgRef.current;
    if (!wrapper || !sticky || !img) return;

    let maxTravel = 0;
    let rafId = 0;

    const layoutImage = () => {
      const vw = sticky.clientWidth || window.innerWidth;
      const vh = sticky.clientHeight || window.innerHeight;
      const natW = img.naturalWidth || 1600;
      const natH = img.naturalHeight || 900;
      const naturalRatio = natW / natH;

      // Full-width natural height (zero horizontal cropping)
      const fullWidthHeight = vw / naturalRatio;

      if (fullWidthHeight > vh * 1.06) {
        img.style.width = `${vw}px`;
        img.style.height = `${Math.ceil(fullWidthHeight)}px`;
        img.style.left = '0px';
        maxTravel = fullWidthHeight - vh;
      } else {
        // Ensure full viewport coverage with gentle vertical travel even on ultra-wide or portrait screens
        const targetH = Math.ceil(vh * 1.16);
        const targetW = Math.max(vw, Math.ceil(targetH * naturalRatio));
        img.style.width = `${targetW}px`;
        img.style.height = `${targetH}px`;
        img.style.left = `${Math.round((vw - targetW) / 2)}px`;
        maxTravel = targetH - vh;
      }
    };

    const updateTransform = () => {
      rafId = 0;
      const vh = sticky.clientHeight || window.innerHeight;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - vh);
      const rawProgress = -rect.top / scrollable;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const y = -(maxTravel * progress);
      img.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransform);
      }
    };

    const handleResize = () => {
      layoutImage();
      updateTransform();
    };

    if (img.complete && img.naturalWidth > 0) {
      layoutImage();
      updateTransform();
    }
    img.addEventListener('load', handleResize);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(wrapper);
      ro.observe(sticky);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      img.removeEventListener('load', handleResize);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, [imageSrc, mobileImageSrc]);

  return (
    <div ref={wrapperRef} className="relative">
      {/* Full-section sticky background track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div
          ref={stickyRef}
          className="sticky top-0 h-screen w-full overflow-hidden bg-[#060606]"
        >
          <picture className="block h-full w-full">
            {mobileImageSrc && (
              <source media="(max-width: 767px)" srcSet={mobileImageSrc} />
            )}
            <img
              ref={imgRef}
              src={imageSrc}
              alt=""
              decoding="async"
              loading="eager"
              className="absolute top-0 max-w-none will-change-transform select-none"
            />
          </picture>
          {/* Very light black dimming layer so attention stays on foreground elements */}
          <div
            className="absolute inset-0 bg-[#060606]"
            style={{ opacity: overlayOpacity }}
          />
          {/* Soft top/bottom seam blend */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#060606]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060606]/45 to-transparent" />
        </div>
      </div>

      {/* Foreground sections */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
