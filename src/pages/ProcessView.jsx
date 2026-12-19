import React, { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../utils/motion';

export default function ProcessView({ navigate }) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const userInteractedRef = useRef(false);
  const { ref: containerRef, isRevealed } = useScrollReveal();

  const fullSteps = [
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
      timeline: 'Weeks 4–7',
      deliverables: 'Private preview links, organized code repository, and secure backend integrations.'
    },
    {
      num: '04.',
      title: 'Testing & Quality Assurance',
      desc: 'We test your website or app across popular browsers and mobile devices, verify form submissions, optimize loading speeds, and fix any functional bugs.',
      timeline: 'Week 8',
      deliverables: 'Cross-browser and mobile test checklist, speed audit, and bug resolution.'
    },
    {
      num: '05.',
      title: 'Launch & Handover',
      desc: 'We connect your custom domain, set up secure hosting and SSL certificates, publish mobile apps where applicable, and hand over all account access to you.',
      timeline: 'Launch Day',
      deliverables: 'Live website or app, full source code and design files, and administrative credentials.'
    },
    {
      num: '06.',
      title: 'Post-Launch Support',
      desc: 'Every project includes 30 days of post-launch support for bug fixes, performance monitoring, and team walkthroughs. Ongoing maintenance plans are also available.',
      timeline: 'Ongoing',
      deliverables: '30 days bug-fixing support, system walkthrough, and optional maintenance plans.'
    }
  ];

  useEffect(() => {
    let ticking = false;

    const updateActiveStep = () => {
      if (userInteractedRef.current) {
        ticking = false;
        return;
      }
      const readingLine = window.innerHeight * 0.45;

      let closestIdx = 0;
      let minDistance = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - readingLine);
        if (dist < minDistance && rect.bottom > 80 && rect.top < window.innerHeight - 80) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
      ticking = false;
    };

    const handleScroll = () => {
      if (userInteractedRef.current) return;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveStep);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleManualSelect = (idx) => {
    userInteractedRef.current = true;
    setActiveStep(idx);
    setTimeout(() => {
      userInteractedRef.current = false;
    }, 1200);
  };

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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '960px', margin: '0 auto' }}>
          {fullSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={step.num}
                ref={(el) => (stepRefs.current[idx] = el)}
                className={`process-page-card ${isActive ? 'active' : ''}`}
                tabIndex={0}
                onMouseEnter={() => handleManualSelect(idx)}
                onFocus={() => handleManualSelect(idx)}
                onClick={() => handleManualSelect(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleManualSelect(idx);
                  }
                }}
              >
                {/* Subtle active indicator bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: '4px',
                    background: isActive ? 'var(--brand-lime)' : 'transparent',
                    transition: 'background 0.3s ease'
                  }}
                  aria-hidden="true"
                />

                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: '2.2rem',
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                    color: isActive ? 'var(--brand-navy)' : 'var(--text-dark-secondary)',
                    marginBottom: '12px',
                    transition: 'color 0.3s ease'
                  }}
                >
                  {step.num}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '1.35rem',
                    color: 'var(--text-dark)',
                    marginBottom: '10px'
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.94rem',
                    color: 'var(--text-dark-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '16px'
                  }}
                >
                  {step.desc}
                </p>
                <div
                  style={{
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-light-subtle)',
                    fontSize: '0.88rem',
                    color: 'var(--text-dark-secondary)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <span>
                    <strong style={{ color: 'var(--brand-navy)' }}>TIMELINE: </strong>
                    {step.timeline}
                  </span>
                  <span>•</span>
                  <span>
                    <strong style={{ color: 'var(--brand-navy)' }}>DELIVERABLES: </strong>
                    {step.deliverables}
                  </span>
                </div>
              </div>
            );
          })}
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
