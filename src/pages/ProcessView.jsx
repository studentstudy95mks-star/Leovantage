import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useScrollReveal } from '../utils/motion';

const FULL_STEPS = [
  {
    num: '01.',
    title: 'Discovery & Planning',
    desc: 'We discuss your goals, outline the features needed, identify your audience, and plan the technical structure of your website or app.',
    timeline: 'Week 1',
    deliverables: 'Project scope document, site map or architecture plan, and project timeline.'
  },
  {
    num: '02.',
    title: 'Design & Prototyping',
    desc: 'We build clear wireframes and interactive Figma prototypes so you can click through the screens and confirm the layout before we start writing code.',
    timeline: 'Weeks 2–3',
    deliverables: 'Clickable Figma prototype, mobile and desktop layouts, and design components.'
  },
  {
    num: '03.',
    title: 'Frontend & Backend Development',
    desc: 'We write clean, reliable code for both user interfaces and backend systems. You receive access to a private preview link to test the progress firsthand.',
    timeline: 'Weeks 4–6',
    deliverables: 'Private preview links, organized code repository, and connected backend integrations.'
  },
  {
    num: '04.',
    title: 'Security Hardening & Access Control',
    desc: 'Before QA wraps up and anything goes live, we add full security across your website, admin panel, web app, or mobile app — enforcing database rules, role-based access, HTTPS/CSP headers, XSS sanitization, anti-spam guards, and isolated server secrets.',
    timeline: 'Week 7',
    deliverables: 'Database security rules, RBAC admin lockdown, CSP/HTTPS headers, secret isolation, and Play Store privacy checks.',
    securityLink: true
  },
  {
    num: '05.',
    title: 'Testing & Quality Assurance',
    desc: 'After security hardening, we run real-device, cross-browser, role-permission, and speed tests — verifying forms, flows, and edge cases so everything is verified bug-free before production.',
    timeline: 'Week 8',
    deliverables: 'Cross-browser and mobile test checklist, security & speed audit, and bug resolution.'
  },
  {
    num: '06.',
    title: 'Production Launch & Handover',
    desc: 'Once testing passes, we deploy to production, connect your custom domain and SSL certificates, publish signed Android apps to Google Play where applicable, and transfer full account ownership to you.',
    timeline: 'Launch Day',
    deliverables: 'Live production website or app, full source code and design files, and administrative credentials.'
  },
  {
    num: '07.',
    title: 'Post-Launch Support',
    desc: 'Every project includes 30 days of post-launch support for bug fixes, performance monitoring, security updates, and team walkthroughs. Ongoing care plans are also available.',
    timeline: 'Ongoing',
    deliverables: '30 days bug-fixing support, system walkthrough, and optional maintenance plans.'
  }
];

export default function ProcessView({ navigate }) {
  const [activeStep, setActiveStep] = useState(0);
  const [dotOffsets, setDotOffsets] = useState([]);
  const stepRefs = useRef([]);
  const listRef = useRef(null);
  const railRef = useRef(null);
  const railFillRef = useRef(null);
  const railMarkerRef = useRef(null);
  const cachedAnchorsRef = useRef([]);
  const railBoundsRef = useRef({ start: 0, end: 1 });
  const userInteractedRef = useRef(false);
  const manualTimerRef = useRef(null);
  const { ref: containerRef, isRevealed } = useScrollReveal({ threshold: 0.04, rootMargin: '0px 0px -20px 0px' });

  const applyProgressVisuals = useCallback((progress) => {
    const clamped = Math.max(0, Math.min(1, progress));
    if (railFillRef.current) {
      railFillRef.current.style.transform = `scaleY(${clamped})`;
    }
    if (railMarkerRef.current) {
      const { start, end } = railBoundsRef.current;
      railMarkerRef.current.style.top = `${(start + (end - start) * clamped) * 100}%`;
    }
  }, []);

  const measureDots = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl || listEl.offsetHeight === 0) return;

    const totalHeight = listEl.offsetHeight;
    const anchors = [];
    const offsets = stepRefs.current.map((el) => {
      if (!el) return 0;
      const anchor = el.offsetTop + Math.min(el.offsetHeight * 0.34, 64);
      anchors.push(anchor);
      return Math.max(0, Math.min(1, anchor / totalHeight));
    });
    cachedAnchorsRef.current = anchors;
    railBoundsRef.current = {
      start: offsets.length > 0 ? offsets[0] : 0,
      end: offsets.length > 1 ? offsets[offsets.length - 1] : 1
    };
    setDotOffsets(offsets);
  }, []);

  const syncScrollTimeline = useCallback(() => {
    const listEl = listRef.current;
    const anchors = cachedAnchorsRef.current;
    if (!listEl || anchors.length === 0) return;

    const readingLine = window.innerHeight * 0.44;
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
    syncScrollTimeline();

    let ticking = false;
    const handleScroll = () => {
      if (userInteractedRef.current) return;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          syncScrollTimeline();
          ticking = false;
        });
      }
    };

    const handleResize = () => {
      measureDots();
      if (!userInteractedRef.current) {
        syncScrollTimeline();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (manualTimerRef.current) {
        clearTimeout(manualTimerRef.current);
      }
    };
  }, [measureDots, syncScrollTimeline]);

  const handleManualSelect = (idx) => {
    userInteractedRef.current = true;
    setActiveStep(idx);
    if (dotOffsets[idx] !== undefined && dotOffsets.length > 1) {
      const start = dotOffsets[0];
      const end = dotOffsets[dotOffsets.length - 1];
      const ratio = (dotOffsets[idx] - start) / Math.max(0.0001, end - start);
      applyProgressVisuals(ratio);
    }
    if (manualTimerRef.current) {
      clearTimeout(manualTimerRef.current);
    }
    manualTimerRef.current = setTimeout(() => {
      userInteractedRef.current = false;
    }, 1100);
  };

  const railStart = dotOffsets.length > 0 ? dotOffsets[0] : 0;
  const railEnd = dotOffsets.length > 1 ? dotOffsets[dotOffsets.length - 1] : 1;

  return (
    <div className="page-view">
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">OUR WORKFLOW</div>
          <h1 className="headline-mega dark">OUR PROCESS.</h1>
          <p className="hero-subcopy">
            A transparent, step-by-step workflow designed to deliver your project on time and within scope.
          </p>
        </div>
      </div>

      <div
        className={`container page-content-container ${isRevealed ? 'is-revealed' : ''}`}
        ref={containerRef}
      >
        <div className="process-page-timeline-wrap">
          {/* Left scroll-driven vertical progress rail */}
          <div className="process-page-rail" ref={railRef} aria-hidden="true">
            <div
              className="process-page-rail-segment"
              style={{
                top: `${railStart * 100}%`,
                height: `${Math.max(0, (railEnd - railStart) * 100)}%`
              }}
            >
              <div
                ref={railFillRef}
                className="process-page-rail-fill"
                style={{
                  transform: 'scaleY(0)'
                }}
              />
            </div>

            {dotOffsets.map((offset, idx) => {
              const isCompleted = idx < activeStep;
              const isCurrent = idx === activeStep;
              return (
                <span
                  key={FULL_STEPS[idx].num}
                  className={`process-page-step-dot ${isCompleted ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`}
                  style={{ top: `${offset * 100}%` }}
                />
              );
            })}

            <span
              ref={railMarkerRef}
              className="process-page-rail-marker"
              style={{ top: `${railStart * 100}%` }}
            />
          </div>

          <div className="process-page-list" ref={listRef} role="list">
            {FULL_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              const isCompleted = idx < activeStep;
              return (
                <article
                  key={step.num}
                  ref={(el) => (stepRefs.current[idx] = el)}
                  className={`process-page-card ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                  style={{ '--step-delay': `${Math.min(idx * 55, 280)}ms` }}
                  role="listitem"
                  aria-current={isActive ? 'step' : undefined}
                  tabIndex={0}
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
                  <div className="process-page-card-head">
                    <div className="process-page-num-wrap">
                      <span className="process-page-num">{step.num}</span>
                      <span className="process-page-num-underline" aria-hidden="true" />
                    </div>
                    <span className="process-page-timeline-pill">{step.timeline}</span>
                  </div>

                  <h3 className="process-page-title">{step.title}</h3>
                  <p className="process-page-desc">{step.desc}</p>

                  <div className="process-page-meta">
                    <span className="process-page-meta-item">
                      <strong>DELIVERABLES:</strong> {step.deliverables}
                    </span>
                    {step.securityLink && (
                      <a
                        href="/security"
                        className="process-security-link"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          navigate('security');
                        }}
                      >
                        <span>Explore Security Standards</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div style={{ textAlign: 'center', marginTop: '70px' }}>
          <a
            href="/contact"
            className="btn-pill-dark"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate('contact');
            }}
          >
            <span>START YOUR PROJECT</span>
            <span className="btn-arrow">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
