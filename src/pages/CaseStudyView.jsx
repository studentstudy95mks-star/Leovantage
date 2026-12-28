import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { PROJECTS, PROJECT_IMAGES } from '../data/projects';
import { DEFAULT_WORK_SECTION } from '../data/workSection';
import {
  subscribeProjectBySlug,
  subscribePublishedProjects,
  subscribeWorkSectionConfig,
  getReviewForProject,
  isPrototypeProject,
  filterStandardProjects
} from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';
import { applyRouteSeo } from '../utils/seo';
import {
  STUDIO_CONTACT,
  buildWhatsAppUrl,
  buildProjectWhatsAppUrl
} from '../data/studioConfig';
import { sanitizeTelDigits } from '../utils/security';

function getTypeBadge(project) {
  if (project.badgeText) return project.badgeText;
  if (project.projectType === 'product') return 'GOOGLE PLAY PRODUCT • ANDROID';
  if (project.projectType === 'rd') return 'IN-HOUSE R&D • PERSONAL SHOWCASE';
  return 'CLIENT ECOSYSTEM • LIVE';
}

export default function CaseStudyView({ slug, navigate }) {
  return <CaseStudyContent key={slug} slug={slug} navigate={navigate} />;
}

function CaseStudyContent({ slug, navigate }) {
  const staticMatch = PROJECTS.find((p) => p.id === slug) || null;
  const [loadedProject, setLoadedProject] = useState(staticMatch);
  const [allProjects, setAllProjects] = useState(PROJECTS);
  const [workConfig, setWorkConfig] = useState(DEFAULT_WORK_SECTION);
  const [linkedReview, setLinkedReview] = useState(null);
  const [loading, setLoading] = useState(!staticMatch);
  const [notFound, setNotFound] = useState(false);

  // Gallery Lightbox state
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = notFound ? null : loadedProject?.id === slug ? loadedProject : staticMatch;

  useEffect(() => {
    let isMounted = true;
    applyRouteSeo(`work/${slug}`, staticMatch);

    const unsubProject = subscribeProjectBySlug(slug, (proj) => {
      if (!isMounted) return;
      if (proj && !isPrototypeProject(proj)) {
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

    const unsubAll = subscribePublishedProjects((projs) => {
      if (isMounted && Array.isArray(projs)) {
        const standard = filterStandardProjects(projs);
        if (standard.length > 0) setAllProjects(standard);
      }
    });

    const unsubConfig = subscribeWorkSectionConfig((cfg) => {
      if (isMounted && cfg) setWorkConfig(cfg);
    });

    return () => {
      isMounted = false;
      unsubProject();
      unsubAll();
      unsubConfig();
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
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
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
              >
                WHATSAPP {STUDIO_CONTACT.primaryPhoneDisplay} ↗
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
  const testingNotice = project.testingNotice || staticMatch?.testingNotice || '';
  const securityInfo = project.security || staticMatch?.security || null;
  const securityControls = Array.isArray(securityInfo?.controls) ? securityInfo.controls : [];
  const pricingGuide = project.pricingGuide;
  const relatedIds = Array.isArray(project.relatedProjects) ? project.relatedProjects : [];
  const relatedList = relatedIds
    .map((rid) => allProjects.find((p) => p.id === rid) || PROJECTS.find((p) => p.id === rid))
    .filter(Boolean);
  const hasClientDetails =
    project.projectType === 'client' &&
    Boolean(project.clientFounder || project.clientPhone || project.clientAddress);
  const whatsAppUrl = buildProjectWhatsAppUrl(project);
  const contactPreFill = `contact?project=${encodeURIComponent(project.id)}&service=${encodeURIComponent(
    project.projectType === 'product'
      ? 'Mobile App (Android / Cross-Platform)'
      : project.category?.includes('education')
        ? 'Education / School Platform'
        : 'Custom Web Development'
  )}`;

  // Prefer live verified review from Firestore; fall back to project-level or verified canonical founder quote
  const displayQuote = linkedReview?.quote || project.quote || staticMatch?.quote || '';
  const displayAuthor = linkedReview?.name || project.author || staticMatch?.author || '';
  const displayRole = linkedReview?.role || project.authorRole || staticMatch?.authorRole || '';
  const displayStars = linkedReview?.stars || project.rating || staticMatch?.rating || 5;
  const isVerifiedReview =
    Boolean(linkedReview) || Boolean(project.verifiedClient) || Boolean(staticMatch?.verifiedClient);
  const authorInitials =
    linkedReview?.initials ||
    displayAuthor
      .replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.|Ar\.)\s+/i, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase() ||
    'CL';

  return (
    <div className="page-view">
      {/* 1. COMPACT HERO PROOF HEADER */}
      <div className="case-study-hero" id="caseStudyHero">
        <div className="container">
          <div className="cs-hero-topbar">
            <a
              href="/work"
              className="btn-link-subtle cs-back-link"
              onClick={(e) => handleInternalNav(e, 'work')}
            >
              ← ALL PROJECTS ({allProjects.length})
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
          </div>

          <h1 className="headline-mega">{project.title.toUpperCase()}.</h1>
          <p className="hero-subcopy">{project.tagline}</p>

          {/* Compact Single-Row Live Proof + WhatsApp Actions */}
          <div className="cs-hero-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-mint cs-hero-btn"
              >
                <span>LIVE WEBSITE</span>
                <span className="btn-arrow">↗</span>
              </a>
            )}
            {playStoreUrls.map((item) => {
              const shortLabel = item.label.replace(/^Google Play\s*[—–-]\s*/i, '');
              const btnLabel = project.liveUrl
                ? shortLabel
                : `GOOGLE PLAY · ${shortLabel}`;
              return (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${project.liveUrl ? 'btn-pill-outline' : 'btn-pill-mint'} cs-hero-btn`}
                >
                  <span>{btnLabel}</span>
                  <span className="btn-arrow">↗</span>
                </a>
              );
            })}
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-outline cs-hero-btn"
            >
              <span>WHATSAPP {STUDIO_CONTACT.primaryPhoneDisplay} ↗</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className={`case-study-content ${isRevealed ? 'is-revealed' : ''}`}
        ref={contentRef}
      >
        <div className="container">
          {testingNotice && (
            <div className="cs-beta-notice" role="status" aria-live="polite">
              <div className="cs-beta-notice-head">
                <span className="cs-beta-pill">
                  <span className="cs-beta-dot" aria-hidden="true" />
                  GOOGLE PLAY CLOSED TESTING (BETA)
                </span>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-beta-access-link"
                >
                  Request Early Beta Access ↗
                </a>
              </div>
              <p className="cs-beta-notice-text">{testingNotice}</p>
            </div>
          )}

          {/* 2. COMPACT SIDE-BY-SIDE SHOWCASE BENTO (RIGHT-SIZED THUMBNAIL + PROJECT SNAPSHOT) */}
          <section className="cs-showcase-bento" aria-label="Project overview and visual preview">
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
                  <span className="cs-zoom-hint">Expand Preview ⤢</span>
                </button>
              </div>
            )}

            <aside className="cs-snapshot-card">
              <div className="cs-snapshot-head">
                <div>
                  <span className="cs-verified-badge">
                    {project.projectType === 'client'
                      ? '✓ VERIFIED CLIENT PROJECT'
                      : testingNotice
                        ? '● CLOSED TESTING · BETA'
                        : project.projectType === 'product'
                          ? '● GOOGLE PLAY PRODUCT'
                          : '◆ IN-HOUSE R&D'}
                  </span>
                  <h2 className="cs-snapshot-title">{project.client}</h2>
                </div>
                {pricingGuide?.startingRange && (
                  <div className="cs-client-price-pill">
                    <span>{project.projectType === 'client' ? 'Project Value' : 'Similar Build'}</span>
                    <strong>{pricingGuide.startingRange}</strong>
                  </div>
                )}
              </div>

              <div className="cs-snapshot-meta-grid">
                <div className="cs-meta-item">
                  <strong>INDUSTRY</strong>
                  <span>{project.industry}</span>
                </div>
                <div className="cs-meta-item">
                  <strong>TIMELINE</strong>
                  <span>{project.timeline || 'Custom Scope'}</span>
                </div>
                <div className="cs-meta-item">
                  <strong>YEAR / LOCATION</strong>
                  <span>
                    {project.year}
                    {project.location ? ` • ${project.location}` : ''}
                  </span>
                </div>
                <div className="cs-meta-item">
                  <strong>OUR ROLE</strong>
                  <span>{project.role}</span>
                </div>
              </div>

              {hasClientDetails && (
                <div className="cs-snapshot-client-box">
                  {project.clientFounder && (
                    <div className="cs-client-verify-item">
                      <strong>FOUNDER / DIRECTOR</strong>
                      <span>{project.clientFounder}</span>
                    </div>
                  )}
                  {project.clientPhone && (
                    <div className="cs-client-verify-item">
                      <strong>OFFICIAL CLIENT CONTACT</strong>
                      <a
                        href={`tel:${sanitizeTelDigits(project.clientPhone)}`}
                        className="cs-client-verify-link"
                      >
                        {project.clientPhone}
                      </a>
                    </div>
                  )}
                  {project.clientAddress && (
                    <div className="cs-client-verify-item cs-span-full">
                      <strong>OFFICE / CAMPUS ADDRESS</strong>
                      <span>{project.clientAddress}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="cs-snapshot-footer">
                <a
                  href={`/${contactPreFill}`}
                  className="cs-snapshot-cta"
                  onClick={(e) => handleInternalNav(e, contactPreFill)}
                >
                  <span>Build something similar</span>
                  <span>→</span>
                </a>
                {gallery.length > 1 && (
                  <button
                    type="button"
                    className="cs-snapshot-gallery-btn"
                    onClick={() => {
                      setActiveSlide(0);
                      setLightboxOpen(true);
                    }}
                  >
                    View {gallery.length} Screens ⤢
                  </button>
                )}
              </div>
            </aside>
          </section>

          {/* 3. CONNECTED ECOSYSTEM APPS / PARENT PROJECT LINKS */}
          {relatedList.length > 0 && (
            <section className="cs-section-block" aria-labelledby="csRelatedHeading">
              <div className="cs-block-head">
                <div className="sub-title">CONNECTED IN THIS ECOSYSTEM</div>
                <h2 id="csRelatedHeading" className="cs-section-heading">
                  {project.parentProjectId ? 'Full Platform & Companion Apps' : 'Standalone App Case Studies'}
                </h2>
              </div>
              <div className="cs-related-grid">
                {relatedList.map((rel) => (
                  <a
                    key={rel.id}
                    href={`/work/${rel.id}`}
                    className="cs-related-card"
                    onClick={(e) => handleInternalNav(e, `work/${rel.id}`)}
                  >
                    <div className="cs-related-thumb">
                      <img
                        src={rel.coverImage || rel.image || PROJECT_IMAGES[rel.id]}
                        alt={rel.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="cs-related-body">
                      <span className="cs-related-tag">{rel.categoryLabel || rel.badgeText}</span>
                      <h3>{rel.title}</h3>
                      <p>{rel.tagline}</p>
                      <span className="cs-related-cta">Open Case Study ↗</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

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

          {/* 9B. COMPACT PROJECT-SPECIFIC SECURITY ARCHITECTURE CARD */}
          {securityInfo && securityControls.length > 0 && (
            <section className="cs-section-block" aria-labelledby="csSecurityHeading">
              <div className="cs-security-card">
                <div className="cs-security-header">
                  <div className="cs-security-title-wrap">
                    <span className="cs-security-shield" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </span>
                    <div className="cs-security-title-copy">
                      <div className="cs-security-title-row">
                        <h2 id="csSecurityHeading" className="cs-security-title">
                          Security &amp; Data Protection
                        </h2>
                        {securityInfo.badge && (
                          <span className="cs-security-badge">{securityInfo.badge}</span>
                        )}
                      </div>
                      {securityInfo.summary && (
                        <p className="cs-security-summary">{securityInfo.summary}</p>
                      )}
                    </div>
                  </div>

                  <a
                    href="/security"
                    className="cs-security-all-link"
                    onClick={(e) => handleInternalNav(e, 'security')}
                  >
                    <span>Our Security Standards</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <div className="cs-security-grid">
                  {securityControls.slice(0, 4).map((ctrl) => (
                    <div key={ctrl.label} className="cs-security-item">
                      <span className="cs-security-check" aria-hidden="true">✓</span>
                      <div>
                        <strong>{ctrl.label}</strong>
                        <span>{ctrl.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 10 & 11. COMPACT INVESTMENT + VERIFIED CLIENT REVIEW ROW */}
          {(pricingGuide?.startingRange || displayQuote) && (
            <section
              className={`cs-proof-bento-row ${pricingGuide?.startingRange && displayQuote ? 'has-both' : 'is-single'}`}
              aria-label="Project investment and verified client feedback"
            >
              {pricingGuide && pricingGuide.startingRange && (
                <div className="cs-pricing-guide-card" aria-labelledby="csPricingHeading">
                  <div className="cs-pricing-header-row">
                    <div className="cs-pricing-pill-row">
                      <span className="project-pill is-lime-dark">
                        {project.projectType === 'client' ? 'PROJECT INVESTMENT' : 'SIMILAR BUILD GUIDE'}
                      </span>
                      {pricingGuide.isPrototype && (
                        <span className="cs-prototype-pill">Estimate</span>
                      )}
                    </div>
                    <div className="cs-pricing-amount">{pricingGuide.startingRange}</div>
                  </div>

                  <div className="cs-pricing-copy">
                    <h2 id="csPricingHeading" className="cs-pricing-title">
                      {project.projectType === 'client'
                        ? pricingGuide.tierLabel
                        : `Want Something Similar? — ${pricingGuide.tierLabel}`}
                    </h2>
                    <p className="cs-pricing-note">{pricingGuide.note}</p>
                  </div>

                  <div className="cs-pricing-footer-row">
                    {pricingGuide.timelineEstimate && (
                      <div className="cs-pricing-timeline">
                        <span>Delivery:</span> <strong>{pricingGuide.timelineEstimate}</strong>
                      </div>
                    )}
                    <a
                      href={`/${contactPreFill}`}
                      className="btn-pill-dark cs-pricing-cta"
                      onClick={(e) => handleInternalNav(e, contactPreFill)}
                    >
                      <span>BUILD SIMILAR</span>
                      <span className="btn-arrow">↗</span>
                    </a>
                  </div>
                </div>
              )}

              {displayQuote && (
                <div className={`cs-quote-card ${!isVerifiedReview ? 'is-pending-review' : ''}`}>
                  <div className="cs-quote-top-row">
                    <div className="cs-quote-stars" aria-label={`${displayStars} out of 5 stars`}>
                      {isVerifiedReview
                        ? '★'.repeat(Math.min(5, Math.max(1, displayStars))) +
                          '☆'.repeat(5 - Math.min(5, Math.max(1, displayStars)))
                        : '☆☆☆☆☆'}
                    </div>
                    {isVerifiedReview ? (
                      <span className="cs-verified-badge">✓ Verified Client</span>
                    ) : (
                      <span className="cs-prototype-pill">Pending Client Quote</span>
                    )}
                  </div>

                  <p className="cs-quote-text">{displayQuote}</p>

                  <div className="cs-quote-author-row">
                    <div className="cs-quote-author-group">
                      <span className="cs-quote-avatar" aria-hidden="true">
                        {authorInitials}
                      </span>
                      <div>
                        <div className="cs-quote-author">{displayAuthor}</div>
                        {displayRole && <div className="cs-quote-role">{displayRole}</div>}
                      </div>
                    </div>
                    <a
                      href="/reviews"
                      className="cs-reviews-link"
                      onClick={(e) => handleInternalNav(e, 'reviews')}
                    >
                      All Reviews ↗
                    </a>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 12. DIRECT FOUNDER CONVERSION CARD (WHATSAPP ONLY + PROJECT BRIEF) */}
          <section className="cs-conversion-card" aria-labelledby="csCallHeading">
            <div>
              <div className="sub-title light">{workConfig.founderCardEyebrow}</div>
              <h2 id="csCallHeading" className="cs-conversion-title">
                {workConfig.founderCardTitle}
              </h2>
              <p className="cs-conversion-desc">{workConfig.founderCardDesc}</p>
            </div>
            <div className="cs-conversion-actions">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-mint"
              >
                <span>WHATSAPP {STUDIO_CONTACT.primaryPhoneDisplay} ↗</span>
              </a>
              <a
                href={`/${contactPreFill}`}
                className="btn-pill-outline"
                onClick={(e) => handleInternalNav(e, contactPreFill)}
              >
                <span>SEND PROJECT BRIEF ↗</span>
              </a>
              {STUDIO_CONTACT.showSecondaryWhatsAppOption && (
                <a
                  href={buildWhatsAppUrl(
                    project.whatsappPrompt || `Hi Nitin! I saw the "${project.title}" case study on LeoVantage Web Studio and want to discuss a similar project.`,
                    STUDIO_CONTACT.secondaryWhatsAppDigits
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-alt-call-link"
                >
                  WhatsApp Only — or message {STUDIO_CONTACT.secondaryContactLabel}: {STUDIO_CONTACT.secondaryPhoneDisplay} ↗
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

      {/* FULLSCREEN STUDIO LIGHTBOX MODAL (PORTALED ABOVE NAVBAR) */}
      {lightboxOpen &&
        gallery[activeSlide] &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="cs-lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Project screenshot preview"
            onClick={handleCloseLightbox}
          >
            <div className="cs-lightbox-shell" onClick={(e) => e.stopPropagation()}>
              {/* Top Viewer Header (Always above navbar, zero overlap) */}
              <div className="cs-lightbox-top">
                <div className="cs-lightbox-title-group">
                  <span className="cs-lightbox-type-chip">
                    {gallery[activeSlide].type === 'mobile' ? 'MOBILE' : 'DESKTOP'}
                  </span>
                  <span className="cs-lightbox-project-name">{project.title}</span>
                  <span className="cs-lightbox-counter">
                    {activeSlide + 1} / {gallery.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="cs-lightbox-close-btn"
                  onClick={handleCloseLightbox}
                  aria-label="Close preview"
                >
                  <span className="cs-lightbox-esc-hint">ESC</span>
                  <span aria-hidden="true">✕</span>
                </button>
              </div>

              {/* Main Media Stage */}
              <div className="cs-lightbox-stage">
                {gallery.length > 1 && (
                  <button
                    type="button"
                    className="cs-lightbox-arrow is-prev"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                    }
                    aria-label="Previous screenshot"
                  >
                    ←
                  </button>
                )}

                <img
                  src={gallery[activeSlide].url}
                  alt={gallery[activeSlide].caption || project.title}
                  className="cs-lightbox-img"
                />

                {gallery.length > 1 && (
                  <button
                    type="button"
                    className="cs-lightbox-arrow is-next"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                    aria-label="Next screenshot"
                  >
                    →
                  </button>
                )}
              </div>

              {/* Bottom Caption & Clickable Thumbnails */}
              <div className="cs-lightbox-footer">
                <p className="cs-lightbox-caption">
                  {gallery[activeSlide].caption || `${project.title} — Screen ${activeSlide + 1}`}
                </p>

                {gallery.length > 1 && (
                  <div className="cs-lightbox-thumbs" role="tablist" aria-label="Select screenshot">
                    {gallery.map((item, idx) => (
                      <button
                        key={`${item.url}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlide}
                        className={`cs-lightbox-thumb-btn ${idx === activeSlide ? 'is-active' : ''}`}
                        onClick={() => setActiveSlide(idx)}
                        title={item.caption || `Screen ${idx + 1}`}
                      >
                        <img src={item.url} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
