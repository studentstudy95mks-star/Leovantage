import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function FounderDetailModal({ founder, onClose }) {
  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    if (!founder) return;

    // Lock background page scroll on both <html> and <body> without horizontal layout shift
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Reset inner scroll position when switching/opening founder
    if (rightColRef.current) rightColRef.current.scrollTop = 0;
    if (cardRef.current) cardRef.current.scrollTop = 0;

    // Close on Escape key press
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Route wheel scrolls from the side backdrop or fixed left panel directly into the inner info scroll container
    const backdropEl = backdropRef.current;
    const handleBackdropWheel = (e) => {
      const rightEl = rightColRef.current;
      const cardEl = cardRef.current;

      const rightScrollable = Boolean(rightEl && rightEl.scrollHeight > rightEl.clientHeight + 2);
      const cardScrollable = Boolean(cardEl && cardEl.scrollHeight > cardEl.clientHeight + 2);
      const scrollTarget = rightScrollable ? rightEl : cardScrollable ? cardEl : null;

      if (!scrollTarget) {
        e.preventDefault();
        return;
      }

      // If cursor is already inside the scrollable pane, let native momentum scroll handle it
      if (scrollTarget.contains(e.target)) {
        return;
      }

      // Cursor is on the dark side backdrop or fixed left column -> scroll inner content instead of page!
      e.preventDefault();
      scrollTarget.scrollTop += e.deltaY;
    };

    window.addEventListener('keydown', handleKeyDown);
    if (backdropEl) {
      backdropEl.addEventListener('wheel', handleBackdropWheel, { passive: false });
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
      if (backdropEl) {
        backdropEl.removeEventListener('wheel', handleBackdropWheel);
      }
    };
  }, [founder, onClose]);

  if (!founder || typeof document === 'undefined') return null;

  const safeLinkedInUrl = /^https?:\/\//i.test(founder.social?.linkedin || '')
    ? founder.social.linkedin
    : 'https://linkedin.com';

  const safeInstagramUrl = /^https?:\/\//i.test(founder.social?.instagram || '')
    ? founder.social.instagram
    : null;

  const whatsappDigits = (founder.social?.whatsapp || '').replace(/\D/g, '');
  const ctaHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        founder.social?.whatsappMessage ||
          `Hi ${founder.name}! I visited LeoVantage Web Studio and would love to connect regarding a project.`
      )}`
    : `mailto:${founder.social?.email || 'info@leovantagewebstudio.com'}?subject=Inquiry%20via%20LeoVantage%20Website`;

  return createPortal(
    <div
      ref={backdropRef}
      className="founder-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="founderModalName"
    >
      <div
        ref={cardRef}
        className="founder-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          type="button"
          className="founder-modal-close"
          onClick={onClose}
          aria-label="Close detail modal"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="founder-modal-grid">
          {/* Left Column: Fixed Portrait & Quick Meta */}
          <div className="founder-modal-left">
            <div className="founder-modal-photo-wrap">
              <img
                src={founder.image}
                alt={founder.name}
                className="founder-modal-img"
              />
              <div className="founder-photo-pill-badge">
                <span className="live-dot" />
                <span>{founder.badge || 'LEADERSHIP'}</span>
              </div>
            </div>

            <div className="founder-quick-metrics">
              <div className="quick-metric-item">
                <span className="metric-label">FOCUS AREA</span>
                <span className="metric-val">{founder.focus || 'Web & Digital'}</span>
              </div>
              <div className="quick-metric-item">
                <span className="metric-label">LOCATION</span>
                <span className="metric-val">{founder.location || 'Durg, Chhattisgarh, India'}</span>
              </div>
            </div>

            {/* Social / Direct Connect Buttons */}
            <div className="founder-connect-row">
              <a
                href={safeLinkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="founder-social-btn"
                title="LinkedIn Profile"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 1 0 0 3.32 1.66 1.66 0 0 0 0-3.32z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              {safeInstagramUrl && (
                <a
                  href={safeInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-social-btn"
                  title="Instagram Profile"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              )}
              <a
                href={`mailto:${founder.social?.email || 'info@leovantagewebstudio.com'}`}
                className="founder-social-btn primary"
                title="Send Email"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7l-10 7L2 7" />
                </svg>
                <span>Direct Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Independently Scrollable Full Story, Milestones & Skills */}
          <div className="founder-modal-right" ref={rightColRef}>
            <div className="sub-title">LEADERSHIP</div>
            <h2 id="founderModalName" className="founder-modal-name">
              {founder.name}
            </h2>
            <div className="founder-modal-role">{founder.role}</div>

            {founder.quote && (
              <blockquote className="founder-modal-quote">
                "{founder.quote}"
              </blockquote>
            )}

            <div className="founder-modal-bio-block">
              <h4 className="founder-block-title">BACKGROUND &amp; ROLE</h4>
              <p className="founder-modal-bio-text">
                {founder.extendedBio || founder.bio}
              </p>
            </div>

            {founder.highlights && founder.highlights.length > 0 && (
              <div className="founder-highlights-block">
                <h4 className="founder-block-title">KEY FOCUS</h4>
                <ul className="founder-highlights-list">
                  {founder.highlights.map((h, i) => (
                    <li key={i}>
                      <span className="check-icon">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="founder-skills-block">
              <h4 className="founder-block-title">CORE SKILLS &amp; EXPERTISE</h4>
              <div className="founder-skills-pills">
                {founder.skills.map((skill) => (
                  <span key={skill} className="founder-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="founder-modal-cta-row">
              <a
                href={ctaHref}
                target={whatsappDigits ? '_blank' : undefined}
                rel={whatsappDigits ? 'noopener noreferrer' : undefined}
                className="btn-pill-dark"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>GET IN TOUCH WITH {founder.name.toUpperCase()}</span>
                <span className="btn-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
