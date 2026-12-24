import React, { useState, useEffect } from 'react';
import { SERVICES as defaultServices } from '../data/services';
import { subscribePublishedServices } from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';

export default function ServicesPreview({ navigate }) {
  const [services, setServices] = useState(defaultServices);
  const { ref: sectionRef, isRevealed } = useScrollReveal();

  useEffect(() => {
    const unsub = subscribePublishedServices(({ services: liveServices }) => {
      if (Array.isArray(liveServices) && liveServices.length > 0) {
        setServices(liveServices);
      }
    });
    return () => unsub();
  }, []);

  const previewServices = services.filter((s) => s.featured);

  return (
    <section className={`section-services ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="sub-title">OUR SERVICES</div>
            <h2 className="headline-section">SERVICES WE PROVIDE</h2>
          </div>
          <a
            href="/services"
            className="btn-pill-dark"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate('services');
            }}
          >
            <span>VIEW ALL SERVICES</span>
            <span className="btn-arrow">↗</span>
          </a>
        </div>

        <div className={`services-grid-home svc-tile-grid ${isRevealed ? 'is-revealed' : ''}`}>
          {previewServices.map((service, idx) => (
            <article
              key={service.id}
              className="svc-tile"
              style={{ '--card-idx': idx }}
            >
              <div className="svc-tile-visual">
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="svc-tile-photo"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <span className="svc-tile-num">{service.number || String(idx + 1).padStart(2, '0')}</span>
              </div>

              <div className="svc-tile-body">
                <h3 className="svc-tile-title">{service.title}</h3>
                <p className="svc-tile-desc">{service.desc}</p>

                <ul className="svc-tile-list">
                  {(service.deliverables || []).slice(0, 3).map((item, i) => (
                    <li key={i}>
                      <span className="svc-tile-check" aria-hidden="true">
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="2.2 6.2 4.8 8.8 9.8 3.4" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="svc-tile-footer">
                <span className="svc-tile-timeline">{service.timeline}</span>
                <a
                  href="/services"
                  className="svc-tile-icon-cta"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate('services');
                  }}
                  aria-label={`View ${service.title} details`}
                >
                  <svg className="svc-tile-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="4.5" y1="11.5" x2="11.5" y2="4.5" />
                    <polyline points="5.5 4.5 11.5 4.5 11.5 10.5" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
