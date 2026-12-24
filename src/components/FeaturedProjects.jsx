import React, { useState, useEffect } from 'react';
import { PROJECTS as defaultProjects, PROJECT_IMAGES } from '../data/projects';
import { getPublishedProjects } from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';

function getTypePillText(project) {
  if (project.badgeText) return project.badgeText;
  if (project.projectType === 'product') return 'GOOGLE PLAY PRODUCT';
  if (project.projectType === 'rd') return 'IN-HOUSE R&D';
  return 'CLIENT CASE STUDY';
}

export default function FeaturedProjects({ navigate }) {
  const [allProjects, setAllProjects] = useState(defaultProjects);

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

  const featured = allProjects.filter((p) => p.featured).slice(0, 4);
  const { ref: sectionRef, isRevealed } = useScrollReveal();

  return (
    <section className={`section-work ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="sub-title">SELECTED WORK</div>
            <h2 className="headline-section">SHIPPED ECOSYSTEMS.</h2>
          </div>
          <a
            href="/work"
            className="btn-pill-dark"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate('work');
            }}
          >
            <span>VIEW ALL PROJECTS ({allProjects.length})</span>
            <span className="btn-arrow">↗</span>
          </a>
        </div>

        <div className="work-cards-stack">
          {featured.map((project) => {
            const thumbSrc = project.coverImage || project.image || PROJECT_IMAGES[project.id];
            const hasPlayStore = Array.isArray(project.playStoreUrls) && project.playStoreUrls.length > 0;
            const platforms = Array.isArray(project.platforms) ? project.platforms : [];

            return (
              <article key={project.id} className="project-card-large">
                <div className="project-info-side">
                  <div>
                    <div className="project-meta-pills">
                      <span className={`project-pill is-type-${project.projectType || 'client'}`}>
                        {getTypePillText(project)}
                      </span>
                      <span className="project-year">{project.year}</span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tagline">{project.tagline}</p>

                    {platforms.length > 0 && (
                      <div className="project-platform-line">
                        <span>{platforms.slice(0, 4).join(' • ')}</span>
                        {platforms.length > 4 && <span> +{platforms.length - 4} more</span>}
                      </div>
                    )}

                    <div className="project-tech-badges">
                      {(project.tech || []).slice(0, 5).map((t) => (
                        <span key={t} className="tech-badge-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-card-actions-row">
                    <a
                      href={`/work/${project.id}`}
                      className="btn-pill-dark"
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        navigate(`work/${project.id}`);
                      }}
                    >
                      <span>VIEW CASE STUDY</span>
                      <span className="btn-arrow">↗</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-inline-proof-link"
                      >
                        Live Site ↗
                      </a>
                    )}
                    {!project.liveUrl && hasPlayStore && (
                      <a
                        href={project.playStoreUrls[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-inline-proof-link"
                      >
                        Google Play ↗
                      </a>
                    )}
                  </div>
                </div>

                <div className="project-visual-side">
                  <a
                    href={`/work/${project.id}`}
                    className={`project-device-frame ${thumbSrc ? 'has-photo' : ''}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      navigate(`work/${project.id}`);
                    }}
                    aria-label={`Open ${project.title} case study`}
                  >
                    {thumbSrc ? (
                      <>
                        <img
                          src={thumbSrc}
                          alt={`${project.title} — ${project.client || 'LeoVantage Web Studio'}`}
                          className="project-device-photo"
                          loading="lazy"
                          decoding="async"
                        />
                        {project.verificationStatus && (
                          <span className="project-thumb-badge">{project.verificationStatus}</span>
                        )}
                      </>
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
