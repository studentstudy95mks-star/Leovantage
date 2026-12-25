import React from 'react';
import Logo from './Logo';

export default function Footer({ navigate }) {
  const handleLink = (route, e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-col-brand">
            <a
              href="/"
              className="brand-logo-wrap"
              style={{ marginBottom: '20px', display: 'inline-block' }}
              onClick={(e) => handleLink('home', e)}
              aria-label="LeoVantage Web Studio Home"
            >
              <Logo variant="horizontal" theme="dark" height={48} />
            </a>
            <p className="footer-brand-desc">
              We design and build websites, web applications, and mobile apps that help businesses serve their customers better.
            </p>
            <div className="footer-social-row">
              <a
                href="https://www.instagram.com/leovantage.webstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LeoVantage Web Studio on Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/leovantage-web-studio-5b936a3b4"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LeoVantage Web Studio on LinkedIn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@leovantage.webstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LeoVantage Web Studio on YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/187xN55nm4/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LeoVantage Web Studio on Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <div className="footer-col-title">NAVIGATION</div>
            <ul className="footer-links-list">
              <li>
                <a href="/" className="footer-link" onClick={(e) => handleLink('home', e)}>
                  Home
                </a>
              </li>
              <li>
                <a href="/services" className="footer-link" onClick={(e) => handleLink('services', e)}>
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a href="/work" className="footer-link" onClick={(e) => handleLink('work', e)}>
                  Featured Work
                </a>
              </li>
              <li>
                <a href="/security" className="footer-link" onClick={(e) => handleLink('security', e)}>
                  Security Standards
                </a>
              </li>
              <li>
                <a href="/seo" className="footer-link" onClick={(e) => handleLink('seo', e)}>
                  SEO Architecture
                </a>
              </li>
              <li>
                <a href="/process" className="footer-link" onClick={(e) => handleLink('process', e)}>
                  Our Process
                </a>
              </li>
              <li>
                <a href="/team" className="footer-link" onClick={(e) => handleLink('team', e)}>
                  Team &amp; Culture
                </a>
              </li>
              <li>
                <a href="/reviews" className="footer-link" onClick={(e) => handleLink('reviews', e)}>
                  Client Reviews
                </a>
              </li>
              <li>
                <a href="/about" className="footer-link" onClick={(e) => handleLink('about', e)}>
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <div className="footer-col-title">SERVICES</div>
            <ul className="footer-links-list">
              <li>
                <a href="/services" className="footer-link" onClick={(e) => handleLink('services', e)}>
                  Custom Web Apps
                </a>
              </li>
              <li>
                <a href="/services" className="footer-link" onClick={(e) => handleLink('services', e)}>
                  React Native Mobile
                </a>
              </li>
              <li>
                <a href="/services" className="footer-link" onClick={(e) => handleLink('services', e)}>
                  Education ERPs
                </a>
              </li>
              <li>
                <a href="/services" className="footer-link" onClick={(e) => handleLink('services', e)}>
                  UI/UX Systems
                </a>
              </li>
              <li>
                <a href="/services" className="footer-link" onClick={(e) => handleLink('services', e)}>
                  D2C E-Commerce
                </a>
              </li>
              <li>
                <a href="/seo" className="footer-link" onClick={(e) => handleLink('seo', e)}>
                  Speed &amp; SEO Optimization
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Inquiries & Agency Contact */}
          <div className="footer-col-contact">
            <div className="footer-col-title">START A PROJECT</div>
            <div className="footer-status-pill">
              <span className="footer-status-dot" />
              <span>Available for New Projects</span>
            </div>
            <p className="footer-inquiry-desc">
              Have an idea or need to modernize your web platform? We help founders &amp; businesses plan, build, and launch custom digital products.
            </p>
            <a
              href="/contact"
              className="footer-cta-btn"
              onClick={(e) => handleLink('contact', e)}
            >
              <span>DISCUSS YOUR PROJECT</span>
              <span className="footer-cta-arrow">↗</span>
            </a>
            <div className="footer-contact-details">
              <div className="footer-contact-item">
                <span className="footer-contact-icon">📍</span>
                <span>Durg, Chhattisgarh, India</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">✉️</span>
                <a href="mailto:info@leovantagewebstudio.com" className="footer-contact-link">
                  info@leovantagewebstudio.com
                </a>
              </div>
              <div className="footer-contact-item footer-response-badge">
                <span className="footer-contact-icon">⚡</span>
                <span>Typical response time: &lt; 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom-bar">
          <div>© 2026 LeoVantage Web Studio. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="/privacy" className="footer-link" onClick={(e) => handleLink('privacy', e)}>
              Privacy Policy
            </a>
            <a href="/terms" className="footer-link" onClick={(e) => handleLink('terms', e)}>
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
