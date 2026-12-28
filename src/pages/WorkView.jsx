import React, { useState, useEffect } from 'react';
import { PROJECTS as defaultProjects, PROJECT_IMAGES, PROJECT_FILTERS } from '../data/projects';
import { DEFAULT_WORK_SECTION } from '../data/workSection';
import {
  subscribePublishedProjects,
  subscribeWorkSectionConfig,
  filterStandardProjects,
  filterPrototypeProjects
} from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';
import { STUDIO_CONTACT, buildWhatsAppUrl } from '../data/studioConfig';

function getCardKindMeta(project) {
  const tone =
    project.projectType === 'product'
      ? 'product'
      : project.projectType === 'rd'
        ? 'rd'
        : 'client';

  if (project.cardKindLabel && project.cardKindLabel.trim()) {
    return { label: project.cardKindLabel.trim(), tone };
  }
  if (project.projectType === 'product') {
    return {
      label: project.testingNotice ? 'Closed Beta · Android' : 'Google Play Product',
      tone: 'product'
    };
  }
  if (project.projectType === 'rd') {
    return { label: 'In-House R&D', tone: 'rd' };
  }
  if (project.parentProjectId) {
    return { label: 'Client Mobile App', tone: 'client' };
  }
  return { label: 'Client Project', tone: 'client' };
}

function getCardMetaLeft(project) {
  if (project.cardLeftMetaLabel || project.cardLeftMetaValue) {
    return {
      label: project.cardLeftMetaLabel || 'Client',
      value: project.cardLeftMetaValue || project.client || 'LeoVantage'
    };
  }
  if ((project.projectType || 'client') === 'client') {
    const founder = (project.clientFounder || '')
      .replace(/\s*\([^)]*\)\s*/g, '')
      .replace(/\s+Management$/i, '')
      .trim();
    return {
      label: founder && founder !== project.client ? 'Founder / Client' : 'Client',
      value: founder || project.client || 'Verified Client'
    };
  }
  if (project.projectType === 'product') {
    return {
      label: 'Platform',
      value: 'Native Android'
    };
  }
  return {
    label: 'Platforms',
    value: 'Web · Desktop · App'
  };
}

function getCardValueMeta(project) {
  if (project.cardRightMetaLabel || project.cardRightMetaValue) {
    return {
      label: project.cardRightMetaLabel || 'Project Value',
      value: project.cardRightMetaValue || project.pricingGuide?.startingRange || 'Custom'
    };
  }
  const raw = project.pricingGuide?.startingRange || 'Custom';
  if (project.parentProjectId && /^Included in\s+/i.test(raw)) {
    return {
      label: 'In Full Suite',
      value: raw.replace(/^Included in\s+/i, '')
    };
  }
  return {
    label: (project.projectType || 'client') === 'client' ? 'Project Value' : 'Similar Build',
    value: raw
  };
}

function getShortPlayLabel(playLink, totalCount) {
  if (totalCount === 1) return 'Play Store';
  return playLink.label
    .replace(/^Google Play\s*[—–-]\s*/i, '')
    .replace(/^PID\s+/i, '')
    .replace(/\s+App$/i, '');
}

function getInitialWorkTab() {
  if (typeof window === 'undefined') return 'all';
  try {
    const params = new URLSearchParams(window.location.search);
    const tab = (params.get('tab') || '').toLowerCase().trim();
    if (tab === 'prototypes' || tab === 'prototype') return 'prototypes';
  } catch {
    // Ignore malformed query string
  }
  return 'all';
}

export default function WorkView({ navigate }) {
  const [filter, setFilter] = useState(getInitialWorkTab);
  const [allProjects, setAllProjects] = useState(defaultProjects);
  const [workConfig, setWorkConfig] = useState(DEFAULT_WORK_SECTION);
  const { ref: containerRef, isRevealed } = useScrollReveal();
  const { ref: playRef, isRevealed: playRevealed } = useScrollReveal({ threshold: 0.08 });

  useEffect(() => {
    const unsubProjects = subscribePublishedProjects((projs) => {
      if (Array.isArray(projs)) {
        setAllProjects(projs);
      }
    });
    const unsubConfig = subscribeWorkSectionConfig((cfg) => {
      if (cfg) setWorkConfig(cfg);
    });
    return () => {
      unsubProjects();
      unsubConfig();
    };
  }, []);

  // Strictly isolate Prototype Tab items from All Work and every other standard tab
  const standardProjects = filterStandardProjects(allProjects);
  const prototypeProjects = filterPrototypeProjects(allProjects);
  const showPrototypeTab = workConfig.prototypeTabVisible !== false;
  const effectiveFilter = filter === 'prototypes' && !showPrototypeTab ? 'all' : filter;
  const isPrototypesTab = effectiveFilter === 'prototypes';

  const matchesFilter = (project, val) => {
    if (val === 'all') return true;
    const tokens = String(project.category || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (val === 'product') {
      return (
        project.projectType === 'product' ||
        (Boolean(project.parentProjectId) &&
          Array.isArray(project.playStoreUrls) &&
          project.playStoreUrls.length > 0)
      );
    }
    if (val === 'client' || val === 'rd') {
      return (project.projectType || 'client') === val || tokens.includes(val);
    }
    return tokens.includes(val);
  };

  const filteredProjects = isPrototypesTab
    ? prototypeProjects
    : standardProjects.filter((p) => matchesFilter(p, effectiveFilter));
  const playStoreProducts = standardProjects.filter((p) => p.projectType === 'product');
  const clientCount = standardProjects.filter((p) => (p.projectType || 'client') === 'client').length;
  const livePlayStoreAppsCount = standardProjects.filter(
    (p) =>
      (p.projectType === 'product' || (p.projectType === 'client' && p.parentProjectId)) &&
      Array.isArray(p.playStoreUrls) &&
      p.playStoreUrls.length > 0
  ).length;

  const handleOpenProject = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(`work/${id}`);
  };

  return (
    <div className="page-view">
      {/* Compact Editorial Page Banner */}
      <div className="page-hero-banner work-hero-compact" id="projectHeroBanner">
        <div className="container">
          <div className="work-hero-split">
            <div>
              <div className="sub-title light">{workConfig.heroEyebrow}</div>
              <h1 className="headline-mega">{workConfig.heroTitle}</h1>
              <p className="hero-subcopy">{workConfig.heroSubtitle}</p>
            </div>
            <div className="work-hero-metrics" aria-label="Portfolio summary">
              <div className="work-metric-cell">
                <strong>{clientCount}</strong>
                <span>{workConfig.metric1Label}</span>
              </div>
              <div className="work-metric-cell">
                <strong>{livePlayStoreAppsCount}</strong>
                <span>{workConfig.metric2Label}</span>
              </div>
              <div className="work-metric-cell">
                <strong>{standardProjects.length}</strong>
                <span>{workConfig.metric3Label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`container work-archive-container ${isRevealed ? 'is-revealed' : ''}`}
        ref={containerRef}
      >
        {/* Single-Row Organized Filter Bar */}
        <div className="work-toolbar">
          <div className="work-filter-rail" role="tablist" aria-label="Filter projects by type">
            {PROJECT_FILTERS.map((tab) => {
              const isSelected = effectiveFilter === tab.val;
              const count = standardProjects.filter((p) => matchesFilter(p, tab.val)).length;
              if (count === 0 && tab.val !== 'all') return null;
              return (
                <button
                  key={tab.val}
                  type="button"
                  role="tab"
                  id={`work-tab-${tab.val}`}
                  aria-selected={isSelected}
                  aria-controls="projectsArchiveGrid"
                  className={`work-filter-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.val)}
                >
                  <span>{tab.label}</span>
                  <span className="work-filter-num">{count}</span>
                </button>
              );
            })}

            {showPrototypeTab && (
              <>
                <span className="work-filter-divider" aria-hidden="true" />
                <button
                  type="button"
                  role="tab"
                  id="work-tab-prototypes"
                  aria-selected={isPrototypesTab}
                  aria-controls="projectsArchiveGrid"
                  className={`work-filter-pill is-prototype-tab ${isPrototypesTab ? 'is-active' : ''}`}
                  onClick={() => setFilter('prototypes')}
                >
                  <span>{workConfig.prototypeTabLabel || 'Prototypes'}</span>
                  <span className="work-filter-num">{prototypeProjects.length}</span>
                </button>
              </>
            )}
          </div>
          <div className="work-results-meta">
            {isPrototypesTab ? (
              <>
                Showing <strong>{prototypeProjects.length}</strong>{' '}
                {prototypeProjects.length === 1 ? 'prototype' : 'prototypes'}
              </>
            ) : (
              <>
                Showing <strong>{filteredProjects.length}</strong> of {standardProjects.length}
              </>
            )}
          </div>
        </div>

        {/* Dedicated Prototypes Tab Intro Note */}
        {isPrototypesTab && workConfig.prototypeTabIntro && (
          <div className="work-proto-intro">
            <span className="work-proto-intro-dot" aria-hidden="true" />
            <p>{workConfig.prototypeTabIntro}</p>
          </div>
        )}

        {/* Dedicated Prototypes Single-Card Grid OR Standard Case Studies Grid */}
        {isPrototypesTab ? (
          <div
            id="projectsArchiveGrid"
            key="prototypes"
            className={prototypeProjects.length > 0 ? 'work-cards-grid work-proto-grid' : 'work-proto-empty-wrap'}
            role="tabpanel"
            aria-labelledby="work-tab-prototypes"
          >
            {prototypeProjects.length === 0 ? (
              <div className="work-proto-empty">
                <span className="work-proto-empty-pill">
                  {workConfig.prototypeTabLabel || 'Prototypes'}
                </span>
                <h2>Interactive Prototypes Coming Soon</h2>
                <p>
                  {workConfig.prototypeEmptyText ||
                    'New interactive prototypes are being prepared. Check back shortly or explore our shipped production work.'}
                </p>
                <button
                  type="button"
                  className="work-proto-btn"
                  onClick={() => setFilter('all')}
                >
                  <span>Browse All Work</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              prototypeProjects.map((proto, idx) => {
                const thumbSrc = proto.coverImage || proto.image || '';
                const desc = proto.description || proto.tagline || '';
                const viewUrl = proto.liveUrl || '';
                const btnLabel = proto.ctaLabel || workConfig.prototypeCtaLabel || 'View Prototype';

                return (
                  <article key={proto.id} className="work-proto-card">
                    {viewUrl ? (
                      <a
                        href={viewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-proto-media"
                        aria-label={`View ${proto.title} live prototype`}
                      >
                        {thumbSrc ? (
                          <img
                            src={thumbSrc}
                            alt={proto.title}
                            width="640"
                            height="400"
                            loading={idx < 3 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        ) : (
                          <div className="project-archive-fallback">
                            <span>{proto.title}</span>
                          </div>
                        )}
                      </a>
                    ) : (
                      <div className="work-proto-media">
                        {thumbSrc ? (
                          <img
                            src={thumbSrc}
                            alt={proto.title}
                            width="640"
                            height="400"
                            loading={idx < 3 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        ) : (
                          <div className="project-archive-fallback">
                            <span>{proto.title}</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="work-proto-body">
                      <h2 className="work-proto-title">{proto.title}</h2>
                      {desc && <p className="work-proto-desc">{desc}</p>}

                      <div className="work-proto-action">
                        {viewUrl ? (
                          <a
                            href={viewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="work-proto-btn"
                          >
                            <span>{btnLabel}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span className="work-proto-btn is-disabled">
                            <span>Preview Link Coming Soon</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        ) : (
        <div
          id="projectsArchiveGrid"
          key={effectiveFilter}
          className="work-cards-grid"
          role="tabpanel"
          aria-labelledby={`work-tab-${effectiveFilter}`}
        >
          {filteredProjects.map((project, idx) => {
            const imageSrc = project.coverImage || project.image || PROJECT_IMAGES[project.id];
            const kind = getCardKindMeta(project);
            const leftMeta = getCardMetaLeft(project);
            const valueMeta = getCardValueMeta(project);
            const playLinks = Array.isArray(project.playStoreUrls) ? project.playStoreUrls : [];

            return (
              <article key={project.id} className="work-card">
                {/* Zone 1: Edge-to-Edge 16:10 Poster Preview */}
                <a
                  href={`/work/${project.id}`}
                  className="work-card-media"
                  onClick={(e) => handleOpenProject(e, project.id)}
                  aria-label={`Inspect ${project.title} case study`}
                >
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={`${project.title} — ${project.client || 'LeoVantage Web Studio'}`}
                      width="640"
                      height="400"
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  ) : (
                    <div className="project-archive-fallback">
                      <span>{project.mockTitle || project.title}</span>
                    </div>
                  )}
                </a>

                {/* Zone 2: Clean Header & 2-Line Summary */}
                <div className="work-card-body">
                  <div className="work-card-eyebrow">
                    <span className={`work-kind-tag is-${kind.tone}`}>
                      <span className="work-kind-dot" aria-hidden="true" />
                      {kind.label}
                    </span>
                    <span className="work-card-year">{project.year}</span>
                  </div>

                  <h2 className="work-card-title">
                    <a
                      href={`/work/${project.id}`}
                      onClick={(e) => handleOpenProject(e, project.id)}
                    >
                      {project.title}
                    </a>
                  </h2>

                  <p className="work-card-summary">{project.tagline}</p>

                  {/* Zone 3: Structured 2-Column Hairline Spec Strip */}
                  <dl className="work-card-specs">
                    <div className="work-spec-item">
                      <dt>{leftMeta.label}</dt>
                      <dd title={leftMeta.value}>{leftMeta.value}</dd>
                    </div>
                    <div className="work-spec-item is-value">
                      <dt>{valueMeta.label}</dt>
                      <dd>{valueMeta.value}</dd>
                    </div>
                  </dl>
                </div>

                {/* Zone 4: Anchored Proof Links + Case Study CTA */}
                <div className="work-card-footer">
                  <div className="work-card-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-ext-link"
                      >
                        Live Site ↗
                      </a>
                    )}
                    {playLinks.map((pl) => (
                      <a
                        key={pl.url}
                        href={pl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-ext-link"
                      >
                        {getShortPlayLabel(pl, playLinks.length)} ↗
                      </a>
                    ))}
                    {!project.liveUrl && playLinks.length === 0 && (
                      <span className="work-status-muted">
                        {project.verificationStatus || 'Internal R&D'}
                      </span>
                    )}
                  </div>

                  <a
                    href={`/work/${project.id}`}
                    className="work-card-cta"
                    onClick={(e) => handleOpenProject(e, project.id)}
                  >
                    <span>{workConfig.cardCtaLabel || 'Case Study'}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        )}

        {/* Dedicated Google Play Products Trust Strip */}
        {workConfig.playBandVisible !== false && playStoreProducts.length > 0 && (
          <section
            ref={playRef}
            className={`playstore-proof-band ${playRevealed ? 'is-revealed' : ''}`}
            aria-labelledby="playStoreBandHeading"
          >
            <div className="playstore-band-head">
              <div>
                <div className="sub-title light">{workConfig.playBandEyebrow}</div>
                <h2 id="playStoreBandHeading" className="playstore-band-title">
                  {workConfig.playBandTitle}
                </h2>
                <p className="playstore-band-desc">{workConfig.playBandDesc}</p>
              </div>
              <div className="playstore-band-cta-group">
                <a
                  href={buildWhatsAppUrl(workConfig.playBandWhatsAppMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-mint"
                >
                  <span>WHATSAPP {STUDIO_CONTACT.primaryPhoneDisplay} ↗</span>
                </a>
                <a
                  href="/contact"
                  className="btn-pill-outline"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate('contact');
                  }}
                >
                  START PROJECT ↗
                </a>
              </div>
            </div>

            <div className="playstore-mini-grid">
              {playStoreProducts.map((app) => (
                <a
                  key={app.id}
                  href={`/work/${app.id}`}
                  className="playstore-mini-card"
                  onClick={(e) => handleOpenProject(e, app.id)}
                >
                  <div className="playstore-mini-thumb">
                    <img
                      src={app.coverImage || app.image || PROJECT_IMAGES[app.id]}
                      alt={`${app.title} Google Play Preview`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="playstore-mini-body">
                    <span className="playstore-mini-badge">
                      {app.testingNotice ? 'Closed Testing · Beta' : 'Google Play · Android'}
                    </span>
                    <h3>{app.title}</h3>
                    <p>{(app.tech || []).slice(0, 3).join(' · ')}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
