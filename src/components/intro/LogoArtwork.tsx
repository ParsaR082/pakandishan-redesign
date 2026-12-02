import { forwardRef, useImperativeHandle, useRef } from 'react';
import styles from './intro.module.css';

export interface LogoArtworkRefs {
  pakFramePath: SVGPathElement | null;
  pakLayer: HTMLDivElement | null;
  andishanLayer: HTMLDivElement | null;
  accentLayer: HTMLDivElement | null;
  persianLayer: HTMLDivElement | null;
  subtitleLayer: HTMLDivElement | null;
  metallicSweep: HTMLDivElement | null;
}

interface LogoArtworkProps {
  alt: string;
}

const OFFICIAL_LOGO_SRC = '/assets/pakandishan/logo-official.webp';

/**
 * Renders the authentic official PAKANDISHAN logo (700x203) split into
 * pixel-accurate clipped regions so every component animates independently
 * without redrawing, stretching, or altering a single letter.
 */
export const LogoArtwork = forwardRef<LogoArtworkRefs, LogoArtworkProps>(
  function LogoArtwork({ alt }, ref) {
    const pakFramePathRef = useRef<SVGPathElement | null>(null);
    const pakLayerRef = useRef<HTMLDivElement | null>(null);
    const andishanLayerRef = useRef<HTMLDivElement | null>(null);
    const accentLayerRef = useRef<HTMLDivElement | null>(null);
    const persianLayerRef = useRef<HTMLDivElement | null>(null);
    const subtitleLayerRef = useRef<HTMLDivElement | null>(null);
    const metallicSweepRef = useRef<HTMLDivElement | null>(null);

    useImperativeHandle(
      ref,
      () => ({
        get pakFramePath() {
          return pakFramePathRef.current;
        },
        get pakLayer() {
          return pakLayerRef.current;
        },
        get andishanLayer() {
          return andishanLayerRef.current;
        },
        get accentLayer() {
          return accentLayerRef.current;
        },
        get persianLayer() {
          return persianLayerRef.current;
        },
        get subtitleLayer() {
          return subtitleLayerRef.current;
        },
        get metallicSweep() {
          return metallicSweepRef.current;
        },
      }),
      []
    );

    return (
      <div className={styles.artworkContainer} role="img" aria-label={alt}>
        {/* Precision SVG mechanical frame for Scene 02 PAK block construction */}
        <svg
          viewBox="0 0 700 203"
          className={styles.pakFrameSvg}
          aria-hidden="true"
        >
          <path
            ref={pakFramePathRef}
            d="M 1 71 H 203 V 166 H 1 Z"
            fill="none"
            stroke="#e01b22"
            strokeWidth="1.75"
            strokeLinejoin="miter"
          />
        </svg>

        {/* Layer A: Red PAK geometric block & letters (x: 0..29.14%, y: 35.5%..82.8%) */}
        <div
          ref={pakLayerRef}
          className={styles.layerBase}
          style={{ clipPath: 'inset(35.5% 70.86% 17.2% 0%)' }}
        >
          <img
            src={OFFICIAL_LOGO_SRC}
            alt=""
            width={700}
            height={203}
            decoding="sync"
            loading="eager"
            className={styles.logoImg}
          />
        </div>

        {/* Layer B: White ANDISHAN lettering bar (x: 29.14%..100%, y: 35.5%..82.8%) */}
        <div
          ref={andishanLayerRef}
          className={styles.layerBase}
          style={{ clipPath: 'inset(35.5% 0% 17.2% 29.14%)' }}
        >
          <img
            src={OFFICIAL_LOGO_SRC}
            alt=""
            width={700}
            height={203}
            decoding="sync"
            loading="eager"
            className={styles.logoImg}
          />
        </div>

        {/* Layer C: Red upper accent above the letter I (x: 58.3%..61.2%, y: 27.5%..38%) */}
        <div
          ref={accentLayerRef}
          className={styles.layerBase}
          style={{ clipPath: 'inset(27.5% 38.8% 62% 58.2%)' }}
        >
          <img
            src={OFFICIAL_LOGO_SRC}
            alt=""
            width={700}
            height={203}
            decoding="sync"
            loading="eager"
            className={styles.logoImg}
          />
        </div>

        {/* Layer D: Persian company name (y: 0..27%) */}
        <div
          ref={persianLayerRef}
          className={styles.layerBase}
          style={{ clipPath: 'inset(0% 0% 72.9% 0%)' }}
        >
          <img
            src={OFFICIAL_LOGO_SRC}
            alt=""
            width={700}
            height={203}
            decoding="sync"
            loading="eager"
            className={styles.logoImg}
          />
        </div>

        {/* Layer E: BAKERY MACHINERY subtitle (y: 86.7%..100%, x: 51%..100%) */}
        <div
          ref={subtitleLayerRef}
          className={styles.layerBase}
          style={{ clipPath: 'inset(86.7% 0% 0% 51%)' }}
        >
          <img
            src={OFFICIAL_LOGO_SRC}
            alt=""
            width={700}
            height={203}
            decoding="sync"
            loading="eager"
            className={styles.logoImg}
          />
        </div>

        {/* Subtle metallic light sweep across the assembled mark */}
        <div
          ref={metallicSweepRef}
          className={styles.metallicSweep}
          aria-hidden="true"
        />
      </div>
    );
  }
);
