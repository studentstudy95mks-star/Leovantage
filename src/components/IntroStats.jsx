import React, { useState, useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../utils/motion';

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
          <div>
            <div className="sub-title">WHO WE ARE</div>
            <h2 className="intro-statement">
              We build websites and apps that help businesses <span className="highlight-word">serve their customers better</span>.
            </h2>
          </div>
          <div className="intro-details-col">
            <p className="intro-body-copy">
              LeoVantage Web Studio helps businesses plan, design, and build websites and apps. We focus on clear design,
              reliable performance, and an easy experience for the people who use them.
            </p>
            {/* Genuine Studio Commitments */}
            <div className="stats-counters-grid">
              <div
                className="stat-counter-card"
                role="group"
                aria-label="100% Custom-Built Code"
              >
                <div className="stat-number" aria-hidden="true">{customCount}%</div>
                <div className="stat-label">Custom-Built Code</div>
                <span className="sr-only">100% Custom-Built Code</span>
              </div>
              <div
                className="stat-counter-card"
                role="group"
                aria-label="1:1 Founder Collaboration"
              >
                <div className="stat-number" aria-hidden="true">1:1</div>
                <div className="stat-label">Founder Collaboration</div>
                <span className="sr-only">1:1 Founder Collaboration</span>
              </div>
              <div
                className="stat-counter-card"
                role="group"
                aria-label="Under 24 Hours Direct Response"
              >
                <div className="stat-number" aria-hidden="true">&lt;24h</div>
                <div className="stat-label">Direct Response</div>
                <span className="sr-only">Under 24 Hours Direct Response</span>
              </div>
              <div
                className="stat-counter-card"
                role="group"
                aria-label="360 Degree Design to Launch"
              >
                <div className="stat-number" aria-hidden="true">360°</div>
                <div className="stat-label">Design to Launch</div>
                <span className="sr-only">360 Degree Design to Launch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
