import React, { useState, useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../utils/motion';

const STUDIO_HIGHLIGHTS = [
  {
    id: 'custom',
    isCount: true,
    value: '100%',
    title: 'Custom-Built Code',
    desc: 'Tailored to your workflow with clean code and no bloated templates.',
    ariaLabel: '100% Custom-Built Code',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    id: 'founder',
    value: '1:1',
    title: 'Founder Collaboration',
    desc: 'Work directly with Gulesh and Nitin from planning to launch.',
    ariaLabel: '1:1 Founder Collaboration',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="3.5" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
      </svg>
    )
  },
  {
    id: 'response',
    value: '<24h',
    title: 'Direct Response',
    desc: 'Prompt replies and clear progress updates throughout your build.',
    ariaLabel: 'Under 24 Hours Direct Response',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    )
  },
  {
    id: 'support',
    value: '30d',
    title: 'Post-Launch Support',
    desc: 'Included bug fixes, checks, and team walkthrough after go-live.',
    ariaLabel: '30 Days Post-Launch Support',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    )
  }
];

export default function IntroStats() {
  const [customCount, setCustomCount] = useState(100);
  const [isRevealed, setIsRevealed] = useState(false);
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    let timer = null;

    const startCount = () => {
      const duration = 900;
      const steps = 24;
      const intervalTime = duration / steps;
      let step = 0;
      setCustomCount(0);

      timer = setInterval(() => {
        step++;
        const progress = Math.min(step / steps, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCustomCount(Math.round(100 * eased));
        if (progress >= 1) clearInterval(timer);
      }, intervalTime);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          setIsRevealed(true);
          if (!prefersReduced) {
            startCount();
          }
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [prefersReduced]);

  return (
    <section className={`section-intro ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="intro-grid">
          <div className="intro-lead-col">
            <div className="sub-title">WHO WE ARE</div>
            <h2 className="intro-statement">
              We build websites and apps that help businesses{' '}
              <span className="highlight-word">serve their customers better</span>.
            </h2>
            <p className="intro-body-copy">
              LeoVantage Web Studio helps businesses plan, design, and build websites and apps. We focus on clear design, reliable performance, and an easy experience for the people who rely on them.
            </p>
          </div>

          <div className="intro-details-col">
            <div className="stats-counters-grid">
              {STUDIO_HIGHLIGHTS.map((item, idx) => (
                <article
                  key={item.id}
                  className="stat-counter-card"
                  style={{ '--stat-idx': idx }}
                  aria-label={item.ariaLabel}
                >
                  <div className="stat-card-top">
                    <div className="stat-number" aria-hidden="true">
                      {item.isCount ? `${customCount}%` : item.value}
                    </div>
                    <div className="stat-icon-badge" aria-hidden="true">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="stat-label">{item.title}</h3>
                  <p className="stat-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
