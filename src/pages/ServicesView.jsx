import React, { useState, useEffect } from 'react';
import { SERVICES as defaultServices, PRICING_PACKAGES as defaultPricing } from '../data/services';
import { SERVICES_SECURITY_HIGHLIGHTS } from '../data/securityContent';
import { subscribePublishedServices } from '../services/publicContentService';
import { useScrollReveal } from '../utils/motion';

export default function ServicesView({ navigate }) {
  const [services, setServices] = useState(defaultServices);
  const [pricingPackages, setPricingPackages] = useState(defaultPricing);
  const { ref: servicesRef, isRevealed: servicesRevealed } = useScrollReveal();
  const { ref: pricingRef, isRevealed: pricingRevealed } = useScrollReveal();

  useEffect(() => {
    const unsub = subscribePublishedServices(({ services: liveServices, pricing: livePricing }) => {
      if (Array.isArray(liveServices) && liveServices.length > 0) {
        setServices(liveServices);
      }
      if (Array.isArray(livePricing) && livePricing.length > 0) {
        setPricingPackages(livePricing);
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="page-view services-page-view">
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">WHAT WE DO</div>
          <h1 className="headline-mega dark">OUR SERVICES &amp; PRICING.</h1>
          <p className="hero-subcopy">
            We design and build reliable websites and applications tailored to your business needs and users.
          </p>
        </div>
      </div>

      <div className="container page-content-container">
        {/* Services Editorial Card Grid (Live from Firestore + Cloudinary) */}
        <div
          ref={servicesRef}
          className={`services-grid-home svc-tile-grid ${servicesRevealed ? 'is-revealed' : ''}`}
          style={{ marginBottom: '76px' }}
        >
          {services.map((service, index) => (
            <article
              key={service.id}
              className="svc-tile"
              style={{ '--card-idx': index % 6 }}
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
                <span className="svc-tile-num">{service.number || String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="svc-tile-body">
                <h3 className="svc-tile-title">{service.title}</h3>
                <p className="svc-tile-desc">{service.desc}</p>

                <ul className="svc-tile-list">
                  {(service.deliverables || []).map((item, idx) => (
                    <li key={idx}>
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
                  href="/contact"
                  className="svc-tile-cta"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate('contact');
                  }}
                  aria-label={`Get a quote for ${service.title}`}
                >
                  <span>Get a Quote</span>
                  <svg className="svc-tile-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="4.5" y1="11.5" x2="11.5" y2="4.5" />
                    <polyline points="5.5 4.5 11.5 4.5 11.5 10.5" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Built-In Security Strip */}
        <section className="svc-security-strip" aria-labelledby="svcSecurityHeading">
          <div className="svc-security-head">
            <div className="svc-security-title-group">
              <span className="svc-security-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <div>
                <div className="svc-security-kicker">INCLUDED BY DEFAULT</div>
                <h2 id="svcSecurityHeading" className="svc-security-heading">
                  Security Built Into Every Project
                </h2>
              </div>
            </div>
            <a
              href="/security"
              className="svc-security-link"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('security');
              }}
            >
              <span>Full Security Standards</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="svc-security-grid">
            {SERVICES_SECURITY_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="svc-security-pill">
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Packages Block */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div className="sub-title">PRICING</div>
          <h2 className="headline-section">PRICING PACKAGES.</h2>
          <p style={{ color: 'var(--text-dark-secondary)', maxWidth: '600px', margin: '12px auto 0 auto' }}>
            Choose a plan that fits your business stage. Custom quotes are available for specialized requirements.
          </p>
        </div>

        <div
          ref={pricingRef}
          className={`pricing-table-grid ${pricingRevealed ? 'is-revealed' : ''}`}
        >
          {pricingPackages.map((pkg) => (
            <div key={pkg.id} className={`pricing-card ${pkg.featured ? 'featured' : ''}`}>
              {pkg.badge && <div className="pricing-badge-popular">{pkg.badge}</div>}
              <div className="pricing-plan-name">{pkg.name}</div>
              <p
                style={{
                  color: pkg.featured ? 'var(--text-light-secondary)' : 'var(--text-dark-secondary)',
                  fontSize: '0.88rem',
                  marginBottom: '18px'
                }}
              >
                {pkg.subtitle}
              </p>
              <div className="pricing-price-tag">
                {pkg.price} <span>{pkg.unit}</span>
              </div>
              <ul className="pricing-features-list">
                {(pkg.features || []).map((feat, idx) => (
                  <li key={idx}>✓ {feat}</li>
                ))}
              </ul>
              <a
                href="/contact"
                className={pkg.btnClass || (pkg.featured ? 'btn-pill-mint' : 'btn-pill-dark')}
                style={{ justifyContent: 'center' }}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigate('contact');
                }}
              >
                {pkg.btnText || 'GET STARTED'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
