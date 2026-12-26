import React, { useState } from 'react';
import {
  SECURITY_HERO_LAYERS,
  SECURITY_SURFACES,
  SECURITY_CHECKLIST_MATRIX,
  SECURITY_OWNERSHIP_PILLARS,
  SECURITY_FAQS
} from '../data/securityContent';
import { STUDIO_CONTACT, buildWhatsAppUrl } from '../data/studioConfig';
import { useScrollReveal } from '../utils/motion';

function SurfaceIcon({ id }) {
  if (id === 'websites') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <circle cx="7" cy="6.5" r="0.8" fill="currentColor" />
        <circle cx="10" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'admin-panels') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'web-apps') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
    </svg>
  );
}

const SECURITY_WHATSAPP_URL = buildWhatsAppUrl(
  'Hi LeoVantage Web Studio! I reviewed your Security Architecture page and would like to discuss secure development or a security audit for my project.'
);

export default function SecurityView({ navigate }) {
  const [activeSurfaceId, setActiveSurfaceId] = useState(SECURITY_SURFACES[0].id);
  const [openChecklistIdx, setOpenChecklistIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const { ref: surfacesRef, isRevealed: surfacesRevealed } = useScrollReveal({ threshold: 0.06 });
  const { ref: checklistRef, isRevealed: checklistRevealed } = useScrollReveal({ threshold: 0.06 });
  const { ref: ownershipRef, isRevealed: ownershipRevealed } = useScrollReveal({ threshold: 0.08 });

  const activeSurface =
    SECURITY_SURFACES.find((s) => s.id === activeSurfaceId) || SECURITY_SURFACES[0];

  const handleInternalNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = SECURITY_SURFACES[(idx + 1) % SECURITY_SURFACES.length];
      setActiveSurfaceId(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = SECURITY_SURFACES[(idx - 1 + SECURITY_SURFACES.length) % SECURITY_SURFACES.length];
      setActiveSurfaceId(prev.id);
    }
  };

  return (
    <div className="page-view security-page-view">
      {/* 1. DARK ARCHITECTURAL HERO BANNER */}
      <div className="page-hero-banner">
        <div className="container">
          <div className="sec-hero-split">
            <div className="sec-hero-copy">
              <div className="sub-title light">SECURITY ARCHITECTURE</div>
              <h1 className="headline-mega">SECURITY BY DESIGN.</h1>
              <p className="hero-subcopy">
                Practical, database-enforced protection built into every client website, admin panel,
                web application, and Android app — from day one, not patched on after launch.
              </p>

              <div className="sec-hero-actions">
                <a
                  href="/contact?service=Security%20Audit%20%26%20Hardening"
                  className="btn-pill-mint"
                  onClick={(e) => handleInternalNav(e, 'contact?service=Security%20Audit%20%26%20Hardening')}
                >
                  <span>DISCUSS SECURITY</span>
                  <span className="btn-arrow">↗</span>
                </a>
                <a
                  href="/work"
                  className="btn-pill-outline"
                  onClick={(e) => handleInternalNav(e, 'work')}
                >
                  <span>SEE LIVE PROJECTS</span>
                </a>
              </div>
            </div>

            {/* 6-Layer Defense Stack Schematic */}
            <aside className="sec-stack-panel" aria-label="Six-layer defense architecture">
              <div className="sec-stack-panel-head">
                <span className="sec-stack-title">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                  6-LAYER DEFENSE STACK
                </span>
                <span className="sec-stack-badge">Every Production Build</span>
              </div>

              <ol className="sec-stack-list">
                {SECURITY_HERO_LAYERS.map((layer) => (
                  <li key={layer.code} className="sec-stack-row">
                    <span className="sec-stack-code">{layer.code}</span>
                    <div className="sec-stack-body">
                      <strong>{layer.title}</strong>
                      <span>{layer.detail}</span>
                    </div>
                    <span className="sec-stack-pill">{layer.status}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </div>

      <div className="container sec-main-container">
        {/* 2. INTERACTIVE 4-SURFACE PROTECTION EXPLORER */}
        <section
          ref={surfacesRef}
          className={`sec-section ${surfacesRevealed ? 'is-revealed' : ''}`}
          aria-labelledby="secSurfacesHeading"
        >
          <div className="sec-section-head">
            <div>
              <div className="sub-title">PROTECTION BY PLATFORM</div>
              <h2 id="secSurfacesHeading" className="headline-section">
                HOW WE SECURE EVERY SURFACE.
              </h2>
            </div>
            <p className="sec-section-lead">
              Select a product layer below to inspect the exact security safeguards we build for
              public websites, admin consoles, cloud backends, and Google Play mobile apps.
            </p>
          </div>

          {/* Segmented Platform Switcher */}
          <div
            className="sec-tabs-bar"
            role="tablist"
            aria-label="Security safeguards by platform"
          >
            {SECURITY_SURFACES.map((surface, idx) => {
              const isSelected = surface.id === activeSurface.id;
              return (
                <button
                  key={surface.id}
                  type="button"
                  role="tab"
                  id={`sec-tab-${surface.id}`}
                  aria-selected={isSelected}
                  aria-controls={`sec-panel-${surface.id}`}
                  className={`sec-tab-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveSurfaceId(surface.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <SurfaceIcon id={surface.id} />
                  <span>{surface.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Platform Panel */}
          <div
            role="tabpanel"
            id={`sec-panel-${activeSurface.id}`}
            aria-labelledby={`sec-tab-${activeSurface.id}`}
            className="sec-surface-panel"
          >
            <div className="sec-surface-overview">
              <div className="sec-surface-intro">
                <span className="sec-surface-eyebrow">{activeSurface.eyebrow}</span>
                <h3 className="sec-surface-title">{activeSurface.title}</h3>
                <p className="sec-surface-summary">{activeSurface.summary}</p>
              </div>

              <div className="sec-threat-box">
                <span className="sec-threat-label">RISK PREVENTED</span>
                <p>{activeSurface.threatPrevented}</p>
              </div>
            </div>

            <div className="sec-controls-grid">
              {activeSurface.controls.map((ctrl) => (
                <article key={ctrl.title} className="sec-control-card">
                  <div className="sec-control-head">
                    <span className="sec-control-dot" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="2.2 6.2 4.8 8.8 9.8 3.4" />
                      </svg>
                    </span>
                    <h4>{ctrl.title}</h4>
                  </div>
                  <p>{ctrl.desc}</p>
                </article>
              ))}
            </div>

            {activeSurface.proofProjects && activeSurface.proofProjects.length > 0 && (
              <div className="sec-proof-bar">
                <span className="sec-proof-label">Implemented in Live Portfolio:</span>
                <div className="sec-proof-pills">
                  {activeSurface.proofProjects.map((proj) => (
                    <a
                      key={proj.id}
                      href={`/work/${proj.id}`}
                      className="sec-proof-link"
                      onClick={(e) => handleInternalNav(e, `work/${proj.id}`)}
                    >
                      <span>{proj.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. PRE-LAUNCH 6-DOMAIN ENGINEERING CHECKLIST */}
        <section
          ref={checklistRef}
          className={`sec-section ${checklistRevealed ? 'is-revealed' : ''}`}
          aria-labelledby="secChecklistHeading"
        >
          <div className="sec-section-head">
            <div>
              <div className="sub-title">PRE-LAUNCH VERIFICATION</div>
              <h2 id="secChecklistHeading" className="headline-section">
                WHAT WE AUDIT BEFORE HANDOVER.
              </h2>
            </div>
            <p className="sec-section-lead">
              Every website, admin panel, and app passes a concrete six-domain technical checklist
              before going live on your custom domain or Google Play Console.
            </p>
          </div>

          <div className="sec-checklist-grid">
            {SECURITY_CHECKLIST_MATRIX.map((group, idx) => {
              const isOpenMobile = openChecklistIdx === idx;
              return (
                <article
                  key={group.id}
                  className={`sec-checklist-card ${isOpenMobile ? 'is-mobile-open' : ''}`}
                >
                  <button
                    type="button"
                    className="sec-checklist-toggle"
                    aria-expanded={isOpenMobile}
                    onClick={() => setOpenChecklistIdx(isOpenMobile ? -1 : idx)}
                  >
                    <h3 className="sec-checklist-title">{group.category}</h3>
                    <span className="sec-checklist-mobile-meta" aria-hidden="true">
                      <span className="sec-checklist-count">{group.items.length} checks</span>
                      <span className="sec-checklist-chevron">{isOpenMobile ? '−' : '+'}</span>
                    </span>
                  </button>
                  <ul className="sec-checklist-items">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="sec-check-mark" aria-hidden="true">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. CLIENT OWNERSHIP & TRANSPARENCY COMMITMENT */}
        <section
          ref={ownershipRef}
          className={`sec-section ${ownershipRevealed ? 'is-revealed' : ''}`}
          aria-labelledby="secOwnershipHeading"
        >
          <div className="sec-ownership-banner" data-nav-theme="dark">
            <div className="sec-ownership-head">
              <div className="sub-title light">TRANSPARENCY &amp; CONTROL</div>
              <h2 id="secOwnershipHeading" className="sec-ownership-title">
                Your Infrastructure. Zero Lock-In.
              </h2>
            </div>

            <div className="sec-ownership-grid">
              {SECURITY_OWNERSHIP_PILLARS.map((pillar) => (
                <div key={pillar.title} className="sec-ownership-item">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SECURITY FAQ ACCORDION */}
        <section className="sec-section sec-faq-section" aria-labelledby="secFaqHeading">
          <div className="sec-section-head">
            <div>
              <div className="sub-title">COMMON QUESTIONS</div>
              <h2 id="secFaqHeading" className="headline-section">
                SECURITY QUESTIONS ANSWERED.
              </h2>
            </div>
          </div>

          <div className="sec-faq-list">
            {SECURITY_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.question} className={`sec-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="sec-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="sec-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="sec-faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. DIRECT SECURITY CONSULTATION CTA */}
        <section className="cs-conversion-card sec-cta-card" aria-labelledby="secCtaHeading">
          <div>
            <div className="sub-title light">BUILD SECURE FROM DAY ONE</div>
            <h2 id="secCtaHeading" className="cs-conversion-title">
              Need a secure website, admin panel, or app — or an audit of your current system?
            </h2>
            <p className="cs-conversion-desc">
              Talk directly with our founding engineers about access control, database rules,
              Play Store security compliance, or hardening your live project.
            </p>
          </div>
          <div className="cs-conversion-actions">
            <a
              href="/contact?service=Security%20Audit%20%26%20Hardening"
              className="btn-pill-mint"
              onClick={(e) => handleInternalNav(e, 'contact?service=Security%20Audit%20%26%20Hardening')}
            >
              <span>REQUEST SECURITY CONSULTATION</span>
              <span className="btn-arrow">↗</span>
            </a>
            <a
              href={SECURITY_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline"
            >
              <span>WHATSAPP {STUDIO_CONTACT.primaryPhoneDisplay} ↗</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hi Nitin! I reviewed LeoVantage Web Studio’s Security Architecture page and would like to discuss a secure project or audit.',
                STUDIO_CONTACT.secondaryWhatsAppDigits
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-alt-call-link"
            >
              WhatsApp Only — or message {STUDIO_CONTACT.secondaryContactLabel}: {STUDIO_CONTACT.secondaryPhoneDisplay} ↗
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
