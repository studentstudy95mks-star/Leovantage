import React, { useState, useEffect } from 'react';
import { PROJECTS as defaultProjects, PROJECT_IMAGES } from '../data/projects';
import { DEFAULT_WORK_SECTION } from '../data/workSection';
import {
  subscribePublishedProjects,
  subscribeWorkSectionConfig,
  filterStandardProjects
} from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';

export default function FeaturedProjects({ navigate }) {
  const [allProjects, setAllProjects] = useState(defaultProjects);
  const [workConfig, setWorkConfig] = useState(DEFAULT_WORK_SECTION);

  useEffect(() => {
    const unsubProjects = subscribePublishedProjects((projs) => {
      if (Array.isArray(projs)) {
        setAllProjects(filterStandardProjects(projs));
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

  const maxFeatured = Math.min(8, Math.max(1, Number(workConfig.homeMaxFeatured) || 2));
  const featured = allProjects.filter((p) => p.featured).slice(0, maxFeatured);
  const { ref: sectionRef, isRevealed } = useScrollReveal();

  const handleOpen = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <section className={`section-work ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="sub-title">{workConfig.homeEyebrow}</div>
            <h2 className="headline-section">{workConfig.homeTitle}</h2>
          </div>
          <a
            href="/work"
            className="btn-pill-dark"
            onClick={(e) => handleOpen(e, 'work')}
          >
            <span>
              {workConfig.homeCtaLabel} ({allProjects.length})
            </span>
            <span className="btn-arrow">↗</span>
          </a>
        </div>

        <div className="work-cards-stack fp-recent-grid">
          {featured.map((project) => {
            const thumbSrc = project.coverImage || project.image || PROJECT_IMAGES[project.id];
            const playLinks = Array.isArray(project.playStoreUrls) ? project.playStoreUrls : [];
            const platforms = Array.isArray(project.platforms) ? project.platforms : [];
            const founderShort = (project.clientFounder || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
            const priceVal = project.cardRightMetaValue || project.pricingGuide?.startingRange;
            const kindTone =
              project.projectType === 'product'
                ? 'product'
                : project.projectType === 'rd'
                  ? 'rd'
                  : 'client';
            const kindLabel =
              project.cardKindLabel ||
              (project.projectType === 'product'
                ? 'Google Play · Live'
                : project.projectType === 'rd'
                  ? 'In-House R&D'
                  : 'Client Ecosystem · Live');

            return (
              <article key={project.id} className="project-card-large is-editorial-compact">
                <div className="project-info-side">
                  <div className="fp-content-top">
                    <div className="fp-top-row">
                      <span className={`work-kind-tag is-${kindTone}`}>
                        <span className="work-kind-dot" aria-hidden="true" />
                        {kindLabel}
                      </span>
                      <span className="project-year">{project.year}</span>
                    </div>

                    <h3 className="project-title">
                      <a
                        href={`/work/${project.id}`}
                        className="work-card-title-link"
                        onClick={(e) => handleOpen(e, `work/${project.id}`)}
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="project-tagline">{project.tagline}</p>

                    <div className="fp-spec-box">
                      <dl className="fp-spec-top">
                        <div className="fp-spec-cell">
                          <dt>{project.cardLeftMetaLabel || 'Client Lead'}</dt>
                          <dd title={project.cardLeftMetaValue || founderShort || project.client}>
                            {project.cardLeftMetaValue || founderShort || project.client}
                          </dd>
                        </div>
                        {priceVal && (
                          <div className="fp-spec-cell is-value">
                            <dt>{project.cardRightMetaLabel || 'Project Value'}</dt>
                            <dd>{priceVal}</dd>
                          </div>
                        )}
                      </dl>

                      {platforms.length > 0 && (
                        <div className="fp-scope-row">
                          <span className="fp-scope-label">Delivered Scope</span>
                          <div className="fp-scope-chips">
                            {platforms.slice(0, 4).map((plat) => (
                              <span key={plat} className="fp-scope-chip">
                                {plat}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="project-card-actions-row fp-actions-footer">
                    <a
                      href={`/work/${project.id}`}
                      className="btn-pill-dark fp-cta-btn"
                      onClick={(e) => handleOpen(e, `work/${project.id}`)}
                    >
                      <span>VIEW CASE STUDY</span>
                      <span className="btn-arrow">↗</span>
                    </a>

                    {(project.liveUrl || playLinks.length > 0) && (
                      <div className="fp-proof-links">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fp-proof-pill"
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
                            className="fp-proof-pill"
                          >
                            {pl.label.replace(/^Google Play\s*[—–-]\s*/i, '').replace(/^PID\s+/i, '')} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="project-visual-side">
                  <a
                    href={`/work/${project.id}`}
                    className={`project-device-frame ${thumbSrc ? 'has-photo' : ''}`}
                    onClick={(e) => handleOpen(e, `work/${project.id}`)}
                    aria-label={`Open ${project.title} case study`}
                  >
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={`${project.title} — ${project.client || 'LeoVantage Web Studio'}`}
                        className="project-device-photo"
                        width="640"
                        height="400"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="device-ui-canvas">
                        <div style={{ color: 'var(--brand-lime)', fontWeight: 800, fontSize: '1.25rem' }}>
                          {project.mockTitle || project.title}
                        </div>
                      </div>
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
