import React, { useState, useEffect } from 'react';
import { PROJECTS as defaultProjects, PROJECT_IMAGES, PROJECT_FILTERS } from '../data/projects';
import { getPublishedProjects } from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';
import { STUDIO_CONTACT, buildTelUrl, buildWhatsAppUrl } from '../data/studioConfig';

function getTypeLabel(project) {
  if (project.projectType === 'product') return 'GOOGLE PLAY';
  if (project.projectType === 'rd') return 'R&D LABS';
  return 'CLIENT WORK';
}

function ProjectCardVisual({ project }) {
  const imageSrc = project.coverImage || project.image || PROJECT_IMAGES[project.id];

  return (
    <a
      href={`/work/${project.id}`}
      className="project-archive-visual has-photo"
      tabIndex={-1}
      aria-hidden="true"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt=""
          className="project-archive-photo"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="project-archive-fallback">
          <span>{project.mockTitle || project.title}</span>
        </div>
      )}
      <span className={`project-type-corner is-${project.projectType || 'client'}`}>
        {getTypeLabel(project)}
      </span>
      {project.verificationStatus && (
        <span className="project-thumb-badge">{project.verificationStatus}</span>
      )}
    </a>
  );
}

export default function WorkView({ navigate }) {
  const [filter, setFilter] = useState('all');
  const [allProjects, setAllProjects] = useState(defaultProjects);
  const { ref: containerRef, isRevealed } = useScrollReveal();
  const { ref: playRef, isRevealed: playRevealed } = useScrollReveal({ threshold: 0.08 });

  useEffect(() => {
    let isMounted = true;
    getPublishedProjects().then((projs) => {
      if (isMounted && projs && projs.length > 0) {
        setAllProjects(projs);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const matchesFilter = (project, val) => {
    if (val === 'all') return true;
    if (val === 'client' || val === 'product' || val === 'rd') {
      return (project.projectType || 'client') === val || (project.category || '').includes(val);
    }
    return (project.category || '').toLowerCase().includes(val);
  };

  const filteredProjects = allProjects.filter((p) => matchesFilter(p, filter));
  const playStoreProducts = allProjects.filter((p) => p.projectType === 'product');

  const handleOpenProject = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(`work/${id}`);
  };

  return (
    <div className="page-view">
      <div className="page-hero-banner" id="projectHeroBanner">
        <div className="container">
          <div className="sub-title light">REAL PRODUCTION WORK</div>
          <h1 className="headline-mega">PROJECTS &amp; CASE STUDIES.</h1>
          <p className="hero-subcopy">
            Client web &amp; ERP ecosystems, live Google Play Android apps, and in-house cross-platform R&amp;D — built end-to-end by LeoVantage Web Studio.
          </p>
          <div className="work-hero-stats-strip">
            <div className="work-hero-chip">
              <strong>{allProjects.filter((p) => (p.projectType || 'client') === 'client').length}</strong>
              <span>Client Ecosystems</span>
            </div>
            <div className="work-hero-chip">
              <strong>{playStoreProducts.length}</strong>
              <span>Google Play Products</span>
            </div>
            <div className="work-hero-chip">
              <strong>{allProjects.length}</strong>
              <span>Detailed Case Studies</span>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`container work-archive-container ${isRevealed ? 'is-revealed' : ''}`}
        ref={containerRef}
      >
        {/* Filter Tabs */}
        <div className="filter-tabs-row" role="tablist" aria-label="Project Category Filter">
          {PROJECT_FILTERS.map((tab) => {
            const isSelected = filter === tab.val;
            const count = allProjects.filter((p) => matchesFilter(p, tab.val)).length;
            if (count === 0 && tab.val !== 'all') return null;
            return (
              <button
                key={tab.val}
                type="button"
                role="tab"
                id={`work-tab-${tab.val}`}
                aria-selected={isSelected}
                aria-controls="projectsArchiveGrid"
                className={`filter-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setFilter(tab.val)}
              >
                {tab.label} <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          id="projectsArchiveGrid"
          key={filter}
          className="projects-archive-grid tech-filter-fade"
          role="tabpanel"
          aria-labelledby={`work-tab-${filter}`}
        >
          {filteredProjects.map((project, idx) => {
            const hasPlayStore = Array.isArray(project.playStoreUrls) && project.playStoreUrls.length > 0;
            const pricingRange = project.pricingGuide?.startingRange;

            return (
              <article
                key={project.id}
                className="service-card work-archive-card"
                style={{ padding: '26px', '--card-idx': idx % 6 }}
              >
                <div onClick={(e) => handleOpenProject(e, project.id)}>
                  <ProjectCardVisual project={project} />
                </div>

                <div className="work-card-meta-row">
                  <span className="project-pill" style={{ width: 'fit-content' }}>
                    {project.categoryLabel || project.category}
                  </span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h2 className="service-title">
                  <a
                    href={`/work/${project.id}`}
                    className="work-card-title-link"
                    onClick={(e) => handleOpenProject(e, project.id)}
                  >
                    {project.title}
                  </a>
                </h2>

                <p className="service-desc">{project.tagline}</p>

                {Array.isArray(project.platforms) && project.platforms.length > 0 && (
                  <div className="work-card-platforms">
                    {project.platforms.slice(0, 4).map((plat) => (
                      <span key={plat} className="work-platform-chip">
                        {plat}
                      </span>
                    ))}
                  </div>
                )}

                {pricingRange && (
                  <div className="work-card-pricing-hint">
                    <span>Similar build:</span> <strong>{pricingRange}</strong>
                  </div>
                )}

                <div className="service-card-footer work-card-footer-stack">
                  <div className="work-card-proof-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-proof-mini-link"
                      >
                        Live Site ↗
                      </a>
                    )}
                    {hasPlayStore && (
                      <a
                        href={project.playStoreUrls[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-proof-mini-link"
                      >
                        Play Store ↗
                      </a>
                    )}
                    {!project.liveUrl && !hasPlayStore && (
                      <span className="project-year">
                        {(project.tech || []).slice(0, 2).join(' / ')}
                      </span>
                    )}
                  </div>

                  <a
                    href={`/work/${project.id}`}
                    className="btn-pill-dark"
                    style={{ padding: '9px 18px', fontSize: '0.72rem' }}
                    onClick={(e) => handleOpenProject(e, project.id)}
                    aria-label={`View Case Study for ${project.title}`}
                  >
                    VIEW CASE STUDY ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Google Play Products Trust Strip */}
        {playStoreProducts.length > 0 && (
          <section
            ref={playRef}
            className={`playstore-proof-band ${playRevealed ? 'is-revealed' : ''}`}
            aria-labelledby="playStoreBandHeading"
          >
            <div className="playstore-band-head">
              <div>
                <div className="sub-title light">LIVE ENGINEERING PROOF</div>
                <h2 id="playStoreBandHeading" className="playstore-band-title">
                  Built &amp; Published by Us on Google Play.
                </h2>
                <p className="playstore-band-desc">
                  Beyond client work, we design, engineer, and publish our own native Kotlin &amp; Jetpack Compose Android apps — passing strict Play Store privacy and policy reviews.
                </p>
              </div>
              <div className="playstore-band-cta-group">
                <a href={buildTelUrl()} className="btn-pill-mint">
                  <span>CALL {STUDIO_CONTACT.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl('Hi LeoVantage! I saw your published Google Play apps and want to discuss an Android app project.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-outline"
                >
                  WHATSAPP ↗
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
                    <span className="playstore-mini-badge">GOOGLE PLAY • ANDROID</span>
                    <h3>{app.title}</h3>
                    <p>{(app.tech || []).slice(0, 3).join(' • ')}</p>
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
