import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PROCESS_STEPS } from '../data/faq';
import { useScrollReveal } from '../utils/motion';

const STEP_ICONS = [
  // 01 Discovery & Planning
  (
    <svg key="discovery" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7.5" />
      <line x1="20.5" y1="20.5" x2="16.4" y2="16.4" />
    </svg>
  ),
  // 02 Design & Prototyping
  (
    <svg key="design" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="11" height="11" rx="2" />
      <rect x="10" y="9" width="11" height="11" rx="2" />
    </svg>
  ),
  // 03 Development
  (
    <svg key="development" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  // 04 Testing & Launch
  (
    <svg key="launch" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  )
];

export default function ProcessTimeline({ navigate }) {
  const [activeStep, setActiveStep] = useState(0);
  const [dotOffsets, setDotOffsets] = useState([]);

  const stepRefs = useRef([]);
  const listRef = useRef(null);
  const trackerBarFillRef = useRef(null);
  const railTrackRef = useRef(null);
  const railMarkerRef = useRef(null);
  const cachedAnchorsRef = useRef([]);
  const railBoundsRef = useRef({ start: 0.08, end: 0.92 });
  const isSectionVisibleRef = useRef(false);
  const userInteractedRef = useRef(false);
  const manualTimerRef = useRef(null);
  const { ref: sectionRef, isRevealed } = useScrollReveal({ threshold: 0.04 });

  const applyProgressVisuals = useCallback((progress) => {
    const clamped = Math.max(0, Math.min(1, progress));
    if (trackerBarFillRef.current) {
      trackerBarFillRef.current.style.transform = `scaleX(${Math.max(0.08, clamped)})`;
    }
    if (railTrackRef.current) {
      railTrackRef.current.style.transform = `scaleY(${clamped})`;
    }
    if (railMarkerRef.current) {
      const { start, end } = railBoundsRef.current;
      const pct = (start + (end - start) * clamped) * 100;
      railMarkerRef.current.style.top = `${pct}%`;
    }
  }, []);

  const measureDots = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl || listEl.offsetHeight === 0) return;
    const totalHeight = listEl.offsetHeight;

    const anchors = [];
    const offsets = stepRefs.current.map((el) => {
      if (!el) return 0;
      const anchor = el.offsetTop + Math.min(el.offsetHeight * 0.34, 58);
      anchors.push(anchor);
      return Math.max(0, Math.min(1, anchor / totalHeight));
    });
    cachedAnchorsRef.current = anchors;
    railBoundsRef.current = {
      start: offsets.length > 0 ? offsets[0] : 0.08,
      end: offsets.length > 1 ? offsets[offsets.length - 1] : 0.92
    };
    setDotOffsets(offsets);
  }, []);

  const syncScrollState = useCallback(() => {
    const listEl = listRef.current;
    const anchors = cachedAnchorsRef.current;
    if (!listEl || anchors.length === 0) return;

    const readingLine = window.innerHeight * 0.45;
    const listTop = listEl.getBoundingClientRect().top;
    const firstAnchor = listTop + anchors[0];
    const lastAnchor = listTop + anchors[anchors.length - 1];
    const span = Math.max(1, lastAnchor - firstAnchor);
    const rawProgress = (readingLine - firstAnchor) / span;
    applyProgressVisuals(rawProgress);

    let closestIdx = 0;
    let minDistance = Infinity;
    for (let idx = 0; idx < anchors.length; idx++) {
      const dist = Math.abs(listTop + anchors[idx] - readingLine);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    }

    setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
  }, [applyProgressVisuals]);

  useEffect(() => {
    measureDots();
    syncScrollState();

    const sectionEl = sectionRef.current;
    let visObserver = null;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      visObserver = new IntersectionObserver(
        ([entry]) => {
          isSectionVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting && !userInteractedRef.current) {
            syncScrollState();
          }
        },
        { rootMargin: '240px 0px' }
      );
      visObserver.observe(sectionEl);
    } else {
      isSectionVisibleRef.current = true;
    }

    let ticking = false;
    const handleScroll = () => {
      if (userInteractedRef.current || !isSectionVisibleRef.current) return;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          syncScrollState();
          ticking = false;
        });
      }
    };

    const handleResize = () => {
      measureDots();
      if (!userInteractedRef.current && isSectionVisibleRef.current) {
        syncScrollState();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (visObserver) visObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (manualTimerRef.current) {
        clearTimeout(manualTimerRef.current);
      }
    };
  }, [measureDots, syncScrollState, sectionRef]);

  const handleManualSelect = (idx, shouldScroll = false) => {
    userInteractedRef.current = true;
    setActiveStep(idx);

    if (dotOffsets[idx] !== undefined && dotOffsets.length > 1) {
      const start = dotOffsets[0];
      const end = dotOffsets[dotOffsets.length - 1];
      const ratio = (dotOffsets[idx] - start) / Math.max(0.0001, end - start);
      applyProgressVisuals(ratio);
    } else if (PROCESS_STEPS.length > 1) {
      applyProgressVisuals(idx / (PROCESS_STEPS.length - 1));
    }

    if (shouldScroll && stepRefs.current[idx]) {
      stepRefs.current[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (manualTimerRef.current) {
      clearTimeout(manualTimerRef.current);
    }
    manualTimerRef.current = setTimeout(() => {
      userInteractedRef.current = false;
    }, shouldScroll ? 900 : 1100);
  };

  const railStart = dotOffsets.length > 0 ? dotOffsets[0] : 0.08;
  const railEnd = dotOffsets.length > 1 ? dotOffsets[dotOffsets.length - 1] : 0.92;
  const currentStep = PROCESS_STEPS[activeStep] || PROCESS_STEPS[0];

  return (
    <section className={`section-process ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      {/* Clipped Architectural Background Graphics (preserves sticky on left column) */}
      <div className="process-bg-layer" aria-hidden="true">
        <div className="process-bg-grid" />
        <div className="process-bg-glow-a" />
        <div className="process-bg-glow-b" />
        <svg
          className="process-bg-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Swiss diagonal architectural drafting bands */}
          <polygon points="980,0 1440,0 1440,900 760,900" fill="rgba(255,255,255,0.018)" />
          <polygon points="1160,0 1440,0 1440,900 940,900" fill="rgba(255,255,255,0.016)" />
          <line x1="980" y1="0" x2="760" y2="900" stroke="rgba(245,247,242,0.06)" strokeWidth="1" />
          <line x1="1160" y1="0" x2="940" y2="900" stroke="rgba(245,247,242,0.05)" strokeWidth="1" />
          <line x1="1080" y1="0" x2="860" y2="900" stroke="rgba(199,243,107,0.10)" strokeWidth="1.2" />

          {/* Subtle registration arcs & crosshair */}
          <circle cx="140" cy="180" r="140" stroke="rgba(245,247,242,0.045)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="140" cy="180" r="88" stroke="rgba(199,243,107,0.07)" strokeWidth="1" />
          <line x1="126" y1="180" x2="154" y2="180" stroke="rgba(199,243,107,0.22)" strokeWidth="1" />
          <line x1="140" y1="166" x2="140" y2="194" stroke="rgba(199,243,107,0.22)" strokeWidth="1" />

          {/* Subtle dot matrix top-right */}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={1260 + col * 24}
                cy={96 + row * 24}
                r="1.6"
                fill="rgba(245,247,242,0.12)"
              />
            ))
          )}
        </svg>
      </div>

      <div className="container process-container">
        <div className="process-grid">
          <div className="process-sticky-left">
            <div className="sub-title light">OUR WORKFLOW</div>
            <h2 className="headline-section light">HOW WE WORK.</h2>
            <p className="process-intro-copy">
              Every project follows a clear, step-by-step plan from discovery to launch. You always know what is being built, what comes next, and when it will be ready.
            </p>

            {/* Live Step Progress Tracker */}
            <div className="process-live-tracker" aria-live="polite">
              <div className="process-tracker-meta">
                <span className="process-tracker-count">
                  STEP {String(activeStep + 1).padStart(2, '0')} / {String(PROCESS_STEPS.length).padStart(2, '0')}
                </span>
                <span className="process-tracker-duration">{currentStep.duration}</span>
              </div>
              <div className="process-tracker-title">{currentStep.title}</div>
              <div className="process-tracker-bar" aria-hidden="true">
                <div
                  ref={trackerBarFillRef}
                  className="process-tracker-bar-fill"
                  style={{ transform: 'scaleX(0.08)' }}
                />
              </div>
              <div className="process-tracker-steps" role="tablist" aria-label="Jump to workflow step">
                {PROCESS_STEPS.map((step, idx) => (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={activeStep === idx}
                    className={`process-tracker-chip ${activeStep === idx ? 'is-active' : ''} ${idx < activeStep ? 'is-done' : ''}`}
                    onClick={() => handleManualSelect(idx, true)}
                  >
                    {step.number.replace('.', '')}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="/process"
              className="btn-pill-mint process-cta-btn"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('process');
              }}
            >
              <span>VIEW FULL PROCESS</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="process-timeline-wrap">
            {/* Scroll-driven vertical progress rail */}
            <div className="process-progress-rail" aria-hidden="true">
              <div
                className="process-rail-segment"
                style={{
                  top: `${railStart * 100}%`,
                  height: `${Math.max(0, (railEnd - railStart) * 100)}%`
                }}
              >
                <div
                  ref={railTrackRef}
                  className="process-rail-track"
                  style={{ transform: 'scaleY(0)' }}
                />
              </div>

              {dotOffsets.map((offset, idx) => (
                <span
                  key={PROCESS_STEPS[idx].number}
                  className={`process-rail-node ${idx < activeStep ? 'is-done' : ''} ${idx === activeStep ? 'is-current' : ''}`}
                  style={{ top: `${offset * 100}%` }}
                />
              ))}

              <div
                ref={railMarkerRef}
                className="process-rail-marker"
                style={{ top: `${railStart * 100}%` }}
              />
            </div>

            <div className="process-timeline-list" ref={listRef} role="list">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                const isCompleted = idx < activeStep;
                return (
                  <div
                    key={step.number}
                    ref={(el) => (stepRefs.current[idx] = el)}
                    className={`process-step-card ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                    style={{ '--step-idx': idx }}
                    tabIndex={0}
                    role="listitem"
                    aria-current={isActive ? 'step' : undefined}
                    onMouseEnter={() => handleManualSelect(idx)}
                    onFocus={() => handleManualSelect(idx)}
                    onClick={() => handleManualSelect(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleManualSelect(idx);
                      }
                    }}
                  >
                    <div className="process-card-top">
                      <div className="process-card-num-group">
                        <div className="process-num">{step.number}</div>
                        <span className="process-duration-pill">{step.duration}</span>
                      </div>
                      <div className="process-step-icon" aria-hidden="true">
                        {STEP_ICONS[idx]}
                      </div>
                    </div>

                    <h3 className="process-step-title">{step.title}</h3>
                    <p className="process-step-desc">{step.desc}</p>
                    <div className="process-deliverables-pill-group">
                      {step.pills.map((pill) => (
                        <span key={pill} className="process-pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
