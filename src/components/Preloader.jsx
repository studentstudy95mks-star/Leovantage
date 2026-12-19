import React, { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '../utils/motion';

const SLAT_COUNT = 5;
const WORDS = ['PLAN.', 'BUILD.', 'LAUNCH.'];

/**
 * Editorial Agency Entry Motion Transition
 * Phase 1 (0–520ms): Piece-by-piece official LeoVantage SVG mark assembly + masked Sora wordmark reveal
 * Phase 2 (520–1120ms): Kinetic PLAN. -> BUILD. -> LAUNCH. cadence + eased 00->100 tabular counter
 * Phase 3 (1140–1880ms): Staggered 5-column architectural curtain lift unveiling the Hero stage
 */
export default function Preloader() {
  const prefersReduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState('enter'); // 'enter' | 'exit-content' | 'curtain' | 'done'
  const [wordIndex, setWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = null;
    const startTime = performance.now();
    const countDuration = 1040;

    const tickCounter = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / countDuration);
      // Cubic ease-out for tactile, physical deceleration into 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tickCounter);
      }
    };
    rafId = requestAnimationFrame(tickCounter);

    const tWord1 = setTimeout(() => setWordIndex(1), 560);
    const tWord2 = setTimeout(() => setWordIndex(2), 840);
    const tExitContent = setTimeout(() => setPhase('exit-content'), 1160);
    const tCurtain = setTimeout(() => {
      setPhase('curtain');
      document.body.style.overflow = prevOverflow;
    }, 1260);
    const tDone = setTimeout(() => setPhase('done'), 2060);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(tWord1);
      clearTimeout(tWord2);
      clearTimeout(tExitContent);
      clearTimeout(tCurtain);
      clearTimeout(tDone);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced]);

  if (prefersReduced || phase === 'done') {
    return null;
  }

  const isExitingContent = phase === 'exit-content' || phase === 'curtain';
  const isCurtainOpen = phase === 'curtain';

  return (
    <div
      id="preloader"
      className={`lv-preloader ${isExitingContent ? 'is-content-out' : ''} ${isCurtainOpen ? 'is-curtain-open' : ''}`}
      aria-hidden={isCurtainOpen}
      role="presentation"
    >
      {/* 5 Staggered Architectural Matte Paper Curtain Panels */}
      <div className="lv-curtain-grid" aria-hidden="true">
        {Array.from({ length: SLAT_COUNT }).map((_, i) => (
          <div
            key={i}
            className="lv-curtain-slat"
            style={{ '--slat-idx': i }}
          >
            <div className="lv-curtain-trim" />
          </div>
        ))}
      </div>

      {/* Editorial Corner Registration Frame */}
      <div className="lv-pre-chrome">
        <div className="lv-pre-corner lv-pre-tl">
          <span className="lv-pre-dot" />
          <span>LEOVANTAGE WEB STUDIO</span>
        </div>

        <div className="lv-pre-corner lv-pre-tr">
          <span className="lv-pre-counter">
            {String(progress).padStart(2, '0')}
          </span>
          <span className="lv-pre-counter-unit">%</span>
        </div>

        <div className="lv-pre-corner lv-pre-bl">
          <span>DIGITAL PRODUCT STUDIO</span>
        </div>

        <div className="lv-pre-corner lv-pre-br">
          <span>PLAN · BUILD · LAUNCH</span>
        </div>
      </div>

      {/* Center Kinetic Brand Lockup */}
      <div className="lv-pre-stage">
        <div className="lv-pre-lockup">
          {/* Animated Official LeoVantage Icon Mark (exact SVG paths) */}
          <div className="lv-pre-mark-wrap">
            <svg
              viewBox="0 0 512 512"
              className="lv-pre-mark-svg"
              aria-hidden="true"
            >
              {/* L-Frame Browser Ribbon */}
              <path
                className="lv-mark-frame"
                d="M80 405 V175 C80 120 120 80 175 80 H395 C417 80 435 98 435 120 C435 142 417 160 395 160 H185 C171 160 160 171 160 185 V405 C160 411 155 416 149 416 H91 C85 416 80 411 80 405 Z"
                fill="#0A0A0A"
              />
              {/* Header Dot 1 */}
              <circle className="lv-mark-dot-1" cx="330" cy="120" r="17" fill="#FFFFFF" />
              {/* Header Dot 2 (Electric Lime) */}
              <circle className="lv-mark-dot-2" cx="384" cy="120" r="17" fill="#C7F36B" />
              {/* Growth Shield (Electric Lime) */}
              <path
                className="lv-mark-shield"
                d="M232 200 C221 200 220 209 220 220 V252 L342 333 C348 337 356 333 356 325 V385 L412 352 C417 349 420 344 420 338 V220 C420 209 411 200 400 200 Z"
                fill="#C7F36B"
              />
              {/* Center Cursor Arrow */}
              <path
                className="lv-mark-cursor"
                d="M208 285 L318 358 L262 368 L286 428 L256 440 L232 380 L208 424 Z"
                fill="#0A0A0A"
              />
            </svg>
          </div>

          {/* Masked Editorial Wordmark */}
          <div className="lv-pre-wordmark">
            <div className="lv-pre-mask">
              <span className="lv-pre-title">LeoVantage</span>
            </div>
            <div className="lv-pre-mask">
              <span className="lv-pre-sub">WEB STUDIO</span>
            </div>
          </div>
        </div>

        {/* Hairline Architectural Divider */}
        <div className="lv-pre-rule" />

        {/* Kinetic 3-Word Cadence Ticker (PLAN. -> BUILD. -> LAUNCH.) */}
        <div className="lv-pre-cadence-slot">
          <div
            className="lv-pre-cadence-track"
            style={{ transform: `translate3d(0, -${wordIndex * 44}px, 0)` }}
          >
            {WORDS.map((word, idx) => (
              <div key={word} className="lv-pre-cadence-item">
                <span className={idx === 2 ? 'lv-cadence-pill' : 'lv-cadence-word'}>
                  {word}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
