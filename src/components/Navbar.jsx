import React, { useState, useEffect, useRef } from 'react';
import Logo from './Logo';

const DARK_SURFACE_SELECTOR = [
  '.hero-section',
  '.page-hero-banner .container',
  '.case-study-hero .container',
  '.section-process',
  '.playstore-proof-band',
  '.cs-pricing-guide-card',
  '.cs-conversion-card',
  '.final-cta-card',
  '.site-footer',
  '[data-nav-theme="dark"]'
].join(', ');

export default function Navbar({ currentRoute, navigate }) {
  const isDarkHeroRoute = (route) =>
    route === 'home' ||
    route === 'work' ||
    route === 'security' ||
    route === 'seo' ||
    (typeof route === 'string' && route.startsWith('work'));

  const [scrolled, setScrolled] = useState(false);
  const [onDarkBg, setOnDarkBg] = useState(() => isDarkHeroRoute(currentRoute));
  const [themeChanging, setThemeChanging] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef(null);
  const navWrapRef = useRef(null);
  const prevOnDarkRef = useRef(onDarkBg);
  const darkBandsRef = useRef([]);
  const navMidYRef = useRef(46);

  // Trigger micro-capsule transition animation whenever header theme flips
  useEffect(() => {
    if (prevOnDarkRef.current !== onDarkBg) {
      prevOnDarkRef.current = onDarkBg;
      setThemeChanging(true);
      const timer = setTimeout(() => {
        setThemeChanging(false);
      }, 240);
      return () => clearTimeout(timer);
    }
  }, [onDarkBg]);

  useEffect(() => {
    let ticking = false;
    let measureTimer = null;
    let settleTimer1 = null;
    let settleTimer2 = null;

    // Pre-compute dark surface vertical bands ONCE per layout change (zero DOM reads on scroll!)
    const measureDarkBands = () => {
      const scrollY = window.scrollY;
      const wrapEl = navWrapRef.current;
      if (wrapEl) {
        const rect = wrapEl.getBoundingClientRect();
        navMidYRef.current = Math.max(24, Math.round(rect.top + rect.height / 2));
      }

      const nodes = document.querySelectorAll(DARK_SURFACE_SELECTOR);
      const bands = [];
      for (let i = 0; i < nodes.length; i++) {
        const rect = nodes[i].getBoundingClientRect();
        if (rect.height < 24 || rect.width < 120) continue;
        bands.push({
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY
        });
      }
      darkBandsRef.current = bands;
      evaluateScrollPosition();
    };

    const evaluateScrollPosition = () => {
      const scrollY = window.scrollY;
      const nextScrolled = scrollY > 30;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const checkY = scrollY + navMidYRef.current;
      const bands = darkBandsRef.current;
      let nextOnDark = false;
      for (let i = 0; i < bands.length; i++) {
        if (checkY >= bands[i].top && checkY <= bands[i].bottom) {
          nextOnDark = true;
          break;
        }
      }

      setOnDarkBg((prev) => (prev === nextOnDark ? prev : nextOnDark));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateScrollPosition);
      }
    };

    const scheduleRemeasure = () => {
      if (measureTimer) window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(measureDarkBands, 120);
    };

    measureDarkBands();
    settleTimer1 = window.setTimeout(measureDarkBands, 180);
    settleTimer2 = window.setTimeout(measureDarkBands, 700);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(scheduleRemeasure);
      resizeObserver.observe(document.body);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleRemeasure, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleRemeasure);
      if (resizeObserver) resizeObserver.disconnect();
      if (measureTimer) window.clearTimeout(measureTimer);
      if (settleTimer1) window.clearTimeout(settleTimer1);
      if (settleTimer2) window.clearTimeout(settleTimer2);
    };
  }, [currentRoute]);

  const navItems = [
    { label: 'HOME', route: 'home' },
    { label: 'SERVICES', route: 'services' },
    { label: 'PROJECTS', route: 'work' },
    { label: 'SECURITY', route: 'security' },
    { label: 'SEO', route: 'seo' },
    { label: 'PROCESS', route: 'process' },
    { label: 'TEAM', route: 'team' },
    { label: 'REVIEWS', route: 'reviews' },
    { label: 'ABOUT', route: 'about' },
    { label: 'CONTACT', route: 'contact' }
  ];

  const handleNavClick = (route, e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
    setMobileOpen(false);
  };

  const toHref = (route) => (route === 'home' ? '/' : `/${route}`);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Lock body scroll when mobile navigation is open to prevent background scrolling
  useEffect(() => {
    if (mobileOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header ${scrolled ? 'scrolled' : ''} ${onDarkBg ? 'in-hero' : ''} ${themeChanging ? 'theme-changing' : ''}`}
        id="siteHeader"
      >
        <div className="container-wide">
          <div className="header-nav-wrap" ref={navWrapRef}>
            {/* Brand Logo */}
            <a
              href="/"
              className="brand-logo-wrap"
              onClick={(e) => handleNavClick('home', e)}
              aria-label="LeoVantage Web Studio Home"
            >
              <Logo variant="horizontal" theme={onDarkBg ? 'light' : 'dark'} height={42} />
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Main Navigation">
              <ul className="nav-menu">
                {navItems.map((item, idx) => {
                  const isActive = currentRoute === item.route || (item.route === 'work' && currentRoute.startsWith('work/'));
                  const isLast = idx === navItems.length - 1;
                  return (
                    <li key={item.route} className="nav-item">
                      <a
                        href={toHref(item.route)}
                        className={`nav-link ${isActive ? 'active' : ''}`}
                        onClick={(e) => handleNavClick(item.route, e)}
                      >
                        {item.label}
                      </a>
                      {!isLast && <span className="nav-dot-sep">•</span>}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Nav Actions */}
            <div className="nav-actions">
              <a
                href="/contact"
                className="btn-nav-cta"
                onClick={(e) => handleNavClick('contact', e)}
              >
                START PROJECT ↗
              </a>
              <button
                className="mobile-toggle"
                onClick={() => setMobileOpen(true)}
                aria-label="Open mobile navigation"
                aria-expanded={mobileOpen}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div className="mobile-nav-header">
          <Logo variant="horizontal" theme="dark" height={36} />
          <button
            className="mobile-close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close mobile navigation"
          >
            &times;
          </button>
        </div>
        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.route}>
              <a
                href={toHref(item.route)}
                className="mobile-nav-link"
                onClick={(e) => handleNavClick(item.route, e)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: '30px', width: '100%', maxWidth: '280px' }}>
          <a
            href="/contact"
            className="btn-nav-cta"
            style={{ display: 'block', textAlign: 'center', width: '100%' }}
            onClick={(e) => handleNavClick('contact', e)}
          >
            START PROJECT ↗
          </a>
        </div>
      </div>
    </>
  );
}
