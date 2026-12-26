import React, { useState } from 'react';
import {
  SEO_HERO_LAYERS,
  SEO_CATEGORIES,
  SEO_CHECKLIST_MATRIX,
  SEO_OWNERSHIP_PILLARS,
  SEO_FAQS
} from '../data/seoContent';
import { STUDIO_CONTACT, buildWhatsAppUrl } from '../data/studioConfig';
import { useScrollReveal } from '../utils/motion';

function SeoCategoryIcon({ id }) {
  if (id === 'technical-seo') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (id === 'on-page-schema') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    );
  }
  if (id === 'local-seo') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

const SEO_WHATSAPP_URL = buildWhatsAppUrl(
  'Hi LeoVantage Web Studio! I checked your SEO Architecture page and want to discuss SEO or speed optimization for my website/app.'
);

export default function SeoView({ navigate }) {
  const [activeCategoryId, setActiveCategoryId] = useState(SEO_CATEGORIES[0].id);
  const [openChecklistIdx, setOpenChecklistIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const { ref: categoriesRef, isRevealed: categoriesRevealed } = useScrollReveal({ threshold: 0.06 });
  const { ref: checklistRef, isRevealed: checklistRevealed } = useScrollReveal({ threshold: 0.06 });
  const { ref: ownershipRef, isRevealed: ownershipRevealed } = useScrollReveal({ threshold: 0.08 });

  const activeCategory =
    SEO_CATEGORIES.find((c) => c.id === activeCategoryId) || SEO_CATEGORIES[0];

  const handleInternalNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = SEO_CATEGORIES[(idx + 1) % SEO_CATEGORIES.length];
      setActiveCategoryId(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = SEO_CATEGORIES[(idx - 1 + SEO_CATEGORIES.length) % SEO_CATEGORIES.length];
      setActiveCategoryId(prev.id);
    }
  };

  return (
    <div className="page-view seo-page-view">
      {/* 1. DARK ARCHITECTURAL HERO BANNER */}
      <div className="page-hero-banner">
        <div className="container">
          <div className="sec-hero-split">
            <div className="sec-hero-copy">
              <div className="sub-title light">SEARCH &amp; PERFORMANCE ENGINEERING</div>
              <h1 className="headline-mega">SEO BUILT TO RANK.</h1>
              <p className="hero-subcopy">
                Technical SEO, Schema.org structured data, local Google discovery, Core Web Vitals
                speed tuning, and Play Store ASO — engineered cleanly into every product we build.
              </p>

              <div className="sec-hero-actions">
                <a
                  href="/contact?service=SEO%20%26%20Speed%20Audit"
                  className="btn-pill-mint"
                  onClick={(e) => handleInternalNav(e, 'contact?service=SEO%20%26%20Speed%20Audit')}
                >
                  <span>REQUEST SEO AUDIT</span>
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

            {/* 6-Pillar SEO Engine Stack Schematic */}
            <aside className="sec-stack-panel" aria-label="Six-pillar SEO architecture">
              <div className="sec-stack-panel-head">
                <span className="sec-stack-title">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  6-PILLAR SEO ENGINE
                </span>
                <span className="sec-stack-badge">Every Website &amp; App</span>
              </div>

              <ol className="sec-stack-list">
                {SEO_HERO_LAYERS.map((layer) => (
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
        {/* 2. INTERACTIVE 4-CATEGORY SEO EXPLORER */}
        <section
          ref={categoriesRef}
          className={`sec-section ${categoriesRevealed ? 'is-revealed' : ''}`}
          aria-labelledby="seoCategoriesHeading"
        >
          <div className="sec-section-head">
            <div>
              <div className="sub-title">TYPES OF SEO WE PROVIDE</div>
              <h2 id="seoCategoriesHeading" className="headline-section">
                EVERY LAYER OF SEARCH VISIBILITY.
              </h2>
            </div>
            <p className="sec-section-lead">
              Explore the four SEO disciplines we engineer across client websites, regional
              business portals, web applications, and Google Play apps.
            </p>
          </div>

          {/* Segmented SEO Switcher */}
          <div
            className="sec-tabs-bar"
            role="tablist"
            aria-label="SEO capabilities by discipline"
          >
            {SEO_CATEGORIES.map((category, idx) => {
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`seo-tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`seo-panel-${category.id}`}
                  className={`sec-tab-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveCategoryId(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <SeoCategoryIcon id={category.id} />
                  <span>{category.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active SEO Category Panel */}
          <div
            role="tabpanel"
            id={`seo-panel-${activeCategory.id}`}
            aria-labelledby={`seo-tab-${activeCategory.id}`}
            className="sec-surface-panel"
          >
            <div className="sec-surface-overview">
              <div className="sec-surface-intro">
                <span className="sec-surface-eyebrow">{activeCategory.eyebrow}</span>
                <h3 className="sec-surface-title">{activeCategory.title}</h3>
                <p className="sec-surface-summary">{activeCategory.summary}</p>
              </div>

              <div className="sec-threat-box">
                <span className="sec-threat-label">RANKING BLOCKER PREVENTED</span>
                <p>{activeCategory.blockerPrevented}</p>
              </div>
            </div>

            <div className="sec-controls-grid">
              {activeCategory.controls.map((ctrl) => (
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

            {activeCategory.proofProjects && activeCategory.proofProjects.length > 0 && (
              <div className="sec-proof-bar">
                <span className="sec-proof-label">Implemented in Live Portfolio:</span>
                <div className="sec-proof-pills">
                  {activeCategory.proofProjects.map((proj) => (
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

        {/* 3. PRE-LAUNCH 6-DOMAIN SEO AUDIT CHECKLIST (Mobile Collapsible) */}
        <section
          ref={checklistRef}
          className={`sec-section ${checklistRevealed ? 'is-revealed' : ''}`}
          aria-labelledby="seoChecklistHeading"
        >
          <div className="sec-section-head">
            <div>
              <div className="sub-title">PRE-LAUNCH SEO AUDIT</div>
              <h2 id="seoChecklistHeading" className="headline-section">
                WHAT WE VERIFY BEFORE LAUNCH.
              </h2>
            </div>
            <p className="sec-section-lead">
              Every project passes a six-domain technical, content, schema, speed, and analytics
              verification before going live on your domain or Google Play Console.
            </p>
          </div>

          <div className="sec-checklist-grid">
            {SEO_CHECKLIST_MATRIX.map((group, idx) => {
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

        {/* 4. HONEST SEO & ANALYTICS OWNERSHIP BANNER */}
        <section
          ref={ownershipRef}
          className={`sec-section ${ownershipRevealed ? 'is-revealed' : ''}`}
          aria-labelledby="seoOwnershipHeading"
        >
          <div className="sec-ownership-banner" data-nav-theme="dark">
            <div className="sec-ownership-head">
              <div className="sub-title light">WHITE-HAT STANDARDS</div>
              <h2 id="seoOwnershipHeading" className="sec-ownership-title">
                Clean Engineering. Full Search Ownership.
              </h2>
            </div>

            <div className="sec-ownership-grid">
              {SEO_OWNERSHIP_PILLARS.map((pillar) => (
                <div key={pillar.title} className="sec-ownership-item">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SEO FAQ ACCORDION */}
        <section className="sec-section sec-faq-section" aria-labelledby="seoFaqHeading">
          <div className="sec-section-head">
            <div>
              <div className="sub-title">COMMON QUESTIONS</div>
              <h2 id="seoFaqHeading" className="headline-section">
                SEO QUESTIONS ANSWERED.
              </h2>
            </div>
          </div>

          <div className="sec-faq-list">
            {SEO_FAQS.map((item, idx) => {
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

        {/* 6. DIRECT SEO CONSULTATION CTA */}
        <section className="cs-conversion-card sec-cta-card" aria-labelledby="seoCtaHeading">
          <div>
            <div className="sub-title light">RANK FASTER &amp; CONVERT BETTER</div>
            <h2 id="seoCtaHeading" className="cs-conversion-title">
              Want a search-ready website — or an SEO &amp; speed audit of your live site?
            </h2>
            <p className="cs-conversion-desc">
              Talk directly with our team about technical SEO, Google Business local visibility,
              Schema.org structured data, Core Web Vitals speed tuning, or Play Store ASO.
            </p>
          </div>
          <div className="cs-conversion-actions">
            <a
              href="/contact?service=SEO%20%26%20Speed%20Audit"
              className="btn-pill-mint"
              onClick={(e) => handleInternalNav(e, 'contact?service=SEO%20%26%20Speed%20Audit')}
            >
              <span>REQUEST SEO &amp; SPEED AUDIT</span>
              <span className="btn-arrow">↗</span>
            </a>
            <a
              href={SEO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline"
            >
              <span>WHATSAPP {STUDIO_CONTACT.primaryPhoneDisplay} ↗</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hi Nitin! I checked LeoVantage Web Studio’s SEO Architecture page and want to discuss SEO or speed optimization.',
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
