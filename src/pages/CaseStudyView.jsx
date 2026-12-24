import React, { useState, useEffect, useCallback } from 'react';
import { PROJECTS, PROJECT_IMAGES } from '../data/projects';
import {
  getProjectBySlug,
  getPublishedProjects,
  getReviewForProject
} from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';
import { applyRouteSeo } from '../utils/seo';
import {
  STUDIO_CONTACT,
  buildTelUrl,
  buildProjectWhatsAppUrl
} from '../data/studioConfig';

function getTypeBadge(project) {
  if (project.badgeText) return project.badgeText;
  if (project.projectType === 'product') return 'GOOGLE PLAY PRODUCT • ANDROID';
  if (project.projectType === 'rd') return 'IN-HOUSE R&D • PERSONAL SHOWCASE';
  return 'CLIENT ECOSYSTEM • LIVE';
}

export default function CaseStudyView({ slug, navigate }) {
  const staticMatch = PROJECTS.find((p) => p.id === slug) || null;
  const [loadedProject, setLoadedProject] = useState(staticMatch);
  const [allProjects, setAllProjects] = useState(PROJECTS);
  const [linkedReview, setLinkedReview] = useState(null);
  const [loading, setLoading] = useState(!staticMatch);
  const [notFound, setNotFound] = useState(false);

  // Gallery Lightbox state
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = loadedProject?.id === slug ? loadedProject : staticMatch;

  useEffect(() => {
    let isMounted = true;
    setActiveSlide(0);
    setLightboxOpen(false);
    setLinkedReview(null);
    setNotFound(false);

    if (staticMatch) {
      setLoadedProject(staticMatch);
      setLoading(false);
      applyRouteSeo(`work/${slug}`, staticMatch);
    } else {
      setLoading(true);
    }

    getProjectBySlug(slug).then((proj) => {
      if (!isMounted) return;
      if (proj) {
        setLoadedProject(proj);
        setLoading(false);
        setNotFound(false);
        applyRouteSeo(`work/${slug}`, proj);
        getReviewForProject(proj).then((rev) => {
          if (isMounted && rev) setLinkedReview(rev);
        });
      } else {
        setLoadedProject(null);
        setLoading(false);
        setNotFound(true);
        applyRouteSeo(`work/${slug}`, null);
      }
    });

    getPublishedProjects().then((projs) => {
      if (isMounted && projs && projs.length > 0) {
        setAllProjects(projs);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [slug, staticMatch]);

  const gallery =
    project && Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : project && (project.coverImage || project.image || PROJECT_IMAGES[project.id])
        ? [
            {
              url: project.coverImage || project.image || PROJECT_IMAGES[project.id],
              caption: `${project.title} Preview`,
              type: 'desktop'
            }
          ]
        : [];

  const handleCloseLightbox = useCallback(() => setLightboxOpen(false), []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setActiveSlide((prev) => (prev + 1) % gallery.length);
      }
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, gallery.length, handleCloseLightbox]);

  const { ref: contentRef, isRevealed } = useScrollReveal({ threshold: 0.04 });

  const handleInternalNav = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  if (loading) {
    return (
      <div className="page-view">
        <div className="case-study-hero">
          <div className="container">
            <div className="sub-title light">LOADING CASE STUDY</div>
            <h1 className="headline-mega">PLEASE WAIT...</h1>
            <p className="hero-subcopy">Fetching project architecture, visuals, and outcomes.</p>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !project) {
    return (
      <div className="page-view">
        <div className="case-study-hero">
          <div className="container">
            <div className="sub-title light">404 — CASE STUDY NOT FOUND</div>
            <h1 className="headline-mega">PROJECT NOT FOUND.</h1>
            <p className="hero-subcopy">
              This case study link may have moved or been updated. Explore all shipped LeoVantage projects below.
            </p>
            <div className="cs-hero-actions">
              <a href="/work" className="btn-pill-mint" onClick={(e) => handleInternalNav(e, 'work')}>
                <span>VIEW ALL PROJECTS ({allProjects.length})</span>
                <span className="btn-arrow">↗</span>
              </a>
              <a href={buildTelUrl()} className="btn-pill-outline">
                CALL {STUDIO_CONTACT.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects.length > 1
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    allProjects.length > 1 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  const coverUrl = project.coverImage || project.image || PROJECT_IMAGES[project.id];
  const playStoreUrls = Array.isArray(project.playStoreUrls) ? project.playStoreUrls : [];
  const platforms = Array.isArray(project.platforms) ? project.platforms : [];
  const challenges = Array.isArray(project.challenges) ? project.challenges : [];
  const deliverables = Array.isArray(project.deliverables) ? project.deliverables : [];
  const stats = Array.isArray(project.stats) ? project.stats : [];
  const pricingGuide = project.pricingGuide;
  const whatsAppUrl = buildProjectWhatsAppUrl(project);
  const contactPreFill = `contact?project=${encodeURIComponent(project.id)}&service=${encodeURIComponent(
    project.projectType === 'product'
      ? 'Mobile App (Android / Cross-Platform)'
      : project.category?.includes('education')
        ? 'Education / School Platform'
        : 'Custom Web Development'
  )}`;

  // Prefer live verified review from Firestore; fall back to project-level quote/prototype slot
  const displayQuote = linkedReview?.quote || project.quote;
  const displayAuthor = linkedReview?.name || project.author;
  const displayRole = linkedReview?.role || project.authorRole;
  const displayStars = linkedReview?.stars || 5;
  const isVerifiedReview = Boolean(linkedReview) || Boolean(project.verifiedClient);

  return (
    <div className="page-view">
      {/* 1. HERO PROOF HEADER */}
      <div className="case-study-hero" id="caseStudyHero">
        <div className="container">
          <a
            href="/work"
            className="btn-link-subtle"
            style={{ marginBottom: '22px' }}
            onClick={(e) => handleInternalNav(e, 'work')}
          >
            ← BACK TO ALL PROJECTS ({allProjects.length})
          </a>

          <div className="cs-hero-badge-row">
            <span className={`project-pill is-type-${project.projectType || 'client'}`}>
              {getTypeBadge(project)}
            </span>
            {project.verificationStatus && (
              <span className="cs-status-chip">
                <span className="cs-status-dot" aria-hidden="true" />
                {project.verificationStatus}
              </span>
            )}
          </div>

          <h1 className="headline-mega">{project.title.toUpperCase()}.</h1>
          <p className="hero-subcopy">{project.tagline}</p>

          {/* Direct Live Proof + Call / WhatsApp Actions above the fold */}
          <div className="cs-hero-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-mint"
              >
                <span>VISIT LIVE WEBSITE</span>
                <span className="btn-arrow">↗</span>
              </a>
            )}
            {playStoreUrls.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={project.liveUrl ? 'btn-pill-outline' : 'btn-pill-mint'}
              >
                <span>{item.label}</span>
                <span className="btn-arrow">↗</span>
              </a>
            ))}
            <a href={buildTelUrl()} className="btn-pill-outline">
              <span>CALL {STUDIO_CONTACT.primaryPhoneDisplay}</span>
            </a>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline"
            >
              <span>WHATSAPP US ↗</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className={`case-study-content ${isRevealed ? 'is-revealed' : ''}`}
        ref={contentRef}
      >
        <div className="container">
          {/* 2. HERO COVER VISUAL */}
          {coverUrl && (
            <div className="cs-cover-showcase">
              <button
                type="button"
                className="cs-cover-btn"
                onClick={() => {
                  setActiveSlide(0);
                  setLightboxOpen(true);
                }}
                aria-label={`Open fullscreen preview of ${project.title}`}
              >
                <img
                  src={coverUrl}
                  alt={`${project.title} — ${project.client}`}
                  className="cs-cover-img"
                  loading="eager"
                  decoding="async"
                />
                <span className="cs-zoom-hint">Click to Expand Preview ⤢</span>
              </button>
            </div>
          )}

          {/* 3. QUICK TRUST META STRIP */}
          <div className="cs-meta-grid cs-meta-grid-5">
            <div className="cs-meta-item">
              <strong>CLIENT / OWNER</strong>
              <span>{project.client}</span>
            </div>
            <div className="cs-meta-item">
              <strong>INDUSTRY</strong>
              <span>{project.industry}</span>
            </div>
            <div className="cs-meta-item">
              <strong>TIMELINE</strong>
              <span>{project.timeline || 'Custom Scope'}</span>
            </div>
            <div className="cs-meta-item">
              <strong>ROLE</strong>
              <span>{project.role}</span>
            </div>
            <div className="cs-meta-item">
              <strong>YEAR / LOCATION</strong>
              <span>
                {project.year}
                {project.location ? ` • ${project.location}` : ''}
              </span>
            </div>
          </div>

          {/* 4. ECOSYSTEM PLATFORMS BUILT */}
          {platforms.length > 0 && (
            <section className="cs-section-block" aria-labelledby="csPlatformsHeading">
              <div className="cs-block-head">
                <div className="sub-title">ECOSYSTEM ARCHITECTURE</div>
                <h2 id="csPlatformsHeading" className="cs-section-heading">
                  What We Built Together
                </h2>
              </div>
              <div className="cs-platforms-grid">
                {platforms.map((plat, idx) => (
                  <div key={plat} className="cs-platform-card">
                    <span className="cs-platform-index">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="cs-platform-name">{plat}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. PROBLEM VS SOLUTION */}
          <div className="cs-split-story">
            <div className="cs-story-card">
              <div className="sub-title">THE PROBLEM</div>
              <h3 className="cs-story-title">Challenge Before Our Build</h3>
              <p className="cs-story-text">{project.problem}</p>
            </div>
            <div className="cs-story-card is-solution">
              <div className="sub-title">THE SOLUTION</div>
              <h3 className="cs-story-title">System We Engineered</h3>
              <p className="cs-story-text">{project.solution}</p>
            </div>
          </div>

          {/* 6. VERIFIED DELIVERY OUTCOMES */}
          {stats.length > 0 && (
            <div
              className="cs-stats-banner"
              style={{
                gridTemplateColumns: `repeat(${Math.min(4, Math.max(2, stats.length))}, 1fr)`
              }}
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="cs-stat-cell">
                  <div className="cs-stat-num">{stat.value}</div>
                  <div className="cs-stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* 7. REAL VISUAL GALLERY (DESKTOP + MOBILE + LIGHTBOX) */}
          {gallery.length > 0 && (
            <section className="cs-section-block" aria-labelledby="csGalleryHeading">
              <div className="cs-block-head-row">
                <div>
                  <div className="sub-title">VISUAL PROOF</div>
                  <h2 id="csGalleryHeading" className="cs-section-heading">
                    Real Screens &amp; Interface Gallery
                  </h2>
                </div>
                <span className="cs-gallery-count">
                  {gallery.length} {gallery.length === 1 ? 'Visual' : 'Visuals'} • Click any screen to zoom
                </span>
              </div>

              <div className="cs-gallery-grid">
                {gallery.map((item, idx) => (
                  <button
                    key={`${item.url}-${idx}`}
                    type="button"
                    className={`cs-gallery-card ${item.type === 'mobile' ? 'is-mobile-shot' : 'is-desktop-shot'}`}
                    onClick={() => {
                      setActiveSlide(idx);
                      setLightboxOpen(true);
                    }}
                  >
                    <div className="cs-gallery-frame">
                      <img
                        src={item.url}
                        alt={item.caption || `${project.title} screen ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="cs-gallery-caption">
                      <span className="cs-gallery-type-pill">
                        {item.type === 'mobile' ? 'MOBILE' : 'DESKTOP'}
                      </span>
                      <span>{item.caption}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* OPTIONAL VIDEO DEMO */}
          {project.videoUrl && (
            <section className="cs-section-block">
              <div className="sub-title">PRODUCT DEMO</div>
              <h2 className="cs-section-heading" style={{ marginBottom: '20px' }}>
                Walkthrough Video
              </h2>
              <div className="cs-video-frame">
                <video src={project.videoUrl} controls playsInline preload="metadata" />
              </div>
            </section>
          )}

          {/* 8. ENGINEERING CHALLENGES -> SOLUTIONS -> IMPACT */}
          {challenges.length > 0 && (
            <section className="cs-section-block" aria-labelledby="csChallengesHeading">
              <div className="cs-block-head">
                <div className="sub-title">ENGINEERING DEEP DIVE</div>
                <h2 id="csChallengesHeading" className="cs-section-heading">
                  Key Challenges &amp; How We Solved Them
                </h2>
              </div>

              <div className="cs-challenges-grid">
                {challenges.map((ch, idx) => (
                  <article key={idx} className="cs-challenge-card">
                    <div className="cs-challenge-num">0{idx + 1}</div>
                    <h3 className="cs-challenge-title">{ch.title}</h3>
                    <div className="cs-challenge-row">
                      <strong>Challenge:</strong>
                      <p>{ch.challenge}</p>
                    </div>
                    <div className="cs-challenge-row">
                      <strong>Solution:</strong>
                      <p>{ch.solution}</p>
                    </div>
                    {ch.impact && (
                      <div className="cs-challenge-impact">
                        <span>Impact:</span> {ch.impact}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* 9. DELIVERABLES & TECH STACK */}
          <section className="cs-section-block cs-deliverables-tech-grid">
            {deliverables.length > 0 && (
              <div className="cs-info-panel">
                <div className="sub-title">SCOPE &amp; DELIVERABLES</div>
                <h3 className="cs-panel-title">Included in This Build</h3>
                <ul className="cs-deliverables-list">
                  {deliverables.map((d) => (
                    <li key={d}>
                      <span className="cs-check-dot" aria-hidden="true">✓</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="cs-info-panel">
              <div className="sub-title">TECHNOLOGY STACK</div>
              <h3 className="cs-panel-title">Tools &amp; Architecture</h3>
              <div className="cs-tech-chips-wrap">
                {(project.tech || []).map((t) => (
                  <span key={t} className="cs-tech-chip">
                    {t}
                  </span>
                ))}
              </div>
              {playStoreUrls.length > 0 && (
                <div className="cs-package-list">
                  <div className="cs-package-head">Android Package IDs</div>
                  {playStoreUrls.map((p) => (
                    <div key={p.packageId || p.url} className="cs-package-item">
                      <span>{p.label}:</span>
                      <code>{p.packageId || p.url}</code>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 10. SMART INVESTMENT / PRICING GUIDE */}
          {pricingGuide && pricingGuide.startingRange && (
            <section className="cs-pricing-guide-card" aria-labelledby="csPricingHeading">
              <div className="cs-pricing-copy">
                <div className="cs-pricing-pill-row">
                  <span className="project-pill is-lime-dark">TYPICAL INVESTMENT GUIDE</span>
                  {pricingGuide.isPrototype && (
                    <span className="cs-prototype-pill">Indicative Estimate</span>
                  )}
                </div>
                <h2 id="csPricingHeading" className="cs-pricing-title">
                  Want Something Similar? — {pricingGuide.tierLabel}
                </h2>
                <p className="cs-pricing-note">{pricingGuide.note}</p>
              </div>
              <div className="cs-pricing-right">
                <div className="cs-pricing-amount">{pricingGuide.startingRange}</div>
                {pricingGuide.timelineEstimate && (
                  <div className="cs-pricing-timeline">
                    Est. Delivery: {pricingGuide.timelineEstimate}
                  </div>
                )}
                <a
                  href={`/${contactPreFill}`}
                  className="btn-pill-mint"
                  onClick={(e) => handleInternalNav(e, contactPreFill)}
                >
                  <span>REQUEST EXACT QUOTE</span>
                  <span className="btn-arrow">↗</span>
                </a>
              </div>
            </section>
          )}

          {/* 11. VERIFIED CLIENT REVIEW / PROTOTYPE SLOT */}
          {displayQuote && (
            <div className={`cs-quote-card ${!isVerifiedReview ? 'is-pending-review' : ''}`}>
              <div className="cs-quote-top-row">
                <div className="cs-quote-stars" aria-label={`${displayStars} out of 5 stars`}>
                  {isVerifiedReview ? '★'.repeat(Math.min(5, Math.max(1, displayStars))) : '☆☆☆☆☆'}
                </div>
                {isVerifiedReview ? (
                  <span className="cs-verified-badge">✓ Verified Client Feedback</span>
                ) : (
                  <span className="cs-prototype-pill">Prototype Slot — Pending Client Quote</span>
                )}
              </div>
              <p className="cs-quote-text">{displayQuote}</p>
              <div className="cs-quote-author-row">
                <div>
                  <div className="cs-quote-author">{displayAuthor}</div>
                  {displayRole && <div className="cs-quote-role">{displayRole}</div>}
                </div>
                <a
                  href="/reviews"
                  className="cs-reviews-link"
                  onClick={(e) => handleInternalNav(e, 'reviews')}
                >
                  All Client Reviews ↗
                </a>
              </div>
            </div>
          )}

          {/* 12. DIRECT FOUNDER CONVERSION CARD (CALL + WHATSAPP + BRIEF) */}
          <section className="cs-conversion-card" aria-labelledby="csCallHeading">
            <div>
              <div className="sub-title light">DIRECT FOUNDER ACCESS</div>
              <h2 id="csCallHeading" className="cs-conversion-title">
                Talk Directly with Gulesh &amp; Nitin About Your Project.
              </h2>
              <p className="cs-conversion-desc">
                No sales intermediaries. Share your website, app, admin panel, or ERP requirements — we reply within 24 hours with a clear plan and estimate.
              </p>
            </div>
            <div className="cs-conversion-actions">
              <a href={buildTelUrl()} className="btn-pill-mint">
                <span>CALL {STUDIO_CONTACT.primaryPhoneDisplay}</span>
              </a>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
              >
                <span>WHATSAPP PROJECT BRIEF ↗</span>
              </a>
              {STUDIO_CONTACT.showSecondaryCallOption && (
                <a href={buildTelUrl(STUDIO_CONTACT.secondaryPhoneE164)} className="cs-alt-call-link">
                  Or call {STUDIO_CONTACT.secondaryContactLabel}: {STUDIO_CONTACT.secondaryPhoneDisplay}
                </a>
              )}
            </div>
          </section>

          {/* 13. PREV / NEXT CASE STUDY NAVIGATION */}
          <div className="cs-bottom-nav cs-prev-next-grid">
            {prevProject ? (
              <a
                href={`/work/${prevProject.id}`}
                className="cs-nav-card"
                onClick={(e) => handleInternalNav(e, `work/${prevProject.id}`)}
              >
                <span className="cs-nav-label">← PREVIOUS PROJECT</span>
                <strong className="cs-nav-title">{prevProject.title}</strong>
              </a>
            ) : (
              <div />
            )}

            <a
              href="/work"
              className="btn-pill-dark cs-nav-all-btn"
              onClick={(e) => handleInternalNav(e, 'work')}
            >
              ALL PROJECTS ({allProjects.length})
            </a>

            {nextProject ? (
              <a
                href={`/work/${nextProject.id}`}
                className="cs-nav-card is-next"
                onClick={(e) => handleInternalNav(e, `work/${nextProject.id}`)}
              >
                <span className="cs-nav-label">NEXT PROJECT →</span>
                <strong className="cs-nav-title">{nextProject.title}</strong>
              </a>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxOpen && gallery[activeSlide] && (
        <div
          className="cs-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Project screenshot preview"
          onClick={handleCloseLightbox}
        >
          <div className="cs-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cs-lightbox-close"
              onClick={handleCloseLightbox}
              aria-label="Close preview"
            >
              ✕
            </button>
            <img
              src={gallery[activeSlide].url}
              alt={gallery[activeSlide].caption || project.title}
              className="cs-lightbox-img"
            />
            <div className="cs-lightbox-bar">
              <span>{gallery[activeSlide].caption}</span>
              {gallery.length > 1 && (
                <div className="cs-lightbox-nav">
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)}
                  >
                    ← Prev
                  </button>
                  <span>
                    {activeSlide + 1} / {gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
