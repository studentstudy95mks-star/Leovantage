import React, { useState, useEffect, useRef } from 'react';
import Logo from './Logo';

// Parse both legacy rgb(r, g, b, a) and modern rgb(r g b / a) color strings
function parseRgbString(str) {
  const match = str.match(/rgba?\(([^)]+)\)/i);
  if (!match) return null;
  const parts = match[1].trim().split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const r = parseFloat(parts[0]);
  const g = parseFloat(parts[1]);
  const b = parseFloat(parts[2]);
  const a = parts.length >= 4 ? parseFloat(parts[3]) : 1;
  if ([r, g, b, a].some((n) => Number.isNaN(n))) return null;
  return { r, g, b, a: Math.max(0, Math.min(1, a)) };
}

// Extract average color across linear/radial gradient stops (ignores url() SVG layers)
function parseGradientColor(bgImage) {
  if (!bgImage || bgImage === 'none' || !bgImage.includes('gradient(')) return null;
  const withoutUrls = bgImage.replace(/url\([^)]*\)/gi, '');
  const gradientTokens = withoutUrls.match(/rgba?\([^)]+\)/gi);
  if (!gradientTokens || gradientTokens.length === 0) return null;

  let totalR = 0;
  let totalG = 0;
  let totalB = 0;
  let totalA = 0;
  let count = 0;

  for (const token of gradientTokens) {
    const c = parseRgbString(token);
    if (!c) continue;
    totalR += c.r;
    totalG += c.g;
    totalB += c.b;
    totalA += c.a;
    count += 1;
  }

  if (count === 0) return null;
  return {
    r: totalR / count,
    g: totalG / count,
    b: totalB / count,
    a: totalA / count
  };
}

function getRelativeLuminance({ r, g, b }) {
  const toLinear = (channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function isIgnoredOverlay(el, headerEl) {
  if (!el || el === headerEl) return true;
  if (headerEl && headerEl.contains(el)) return true;
  if (el.id === 'preloader' || el.closest?.('#preloader')) return true;
  if (el.classList?.contains('custom-cursor') || el.classList?.contains('custom-cursor-follower')) {
    return true;
  }
  if (el.classList?.contains('mobile-nav-overlay') || el.closest?.('.mobile-nav-overlay')) {
    return true;
  }
  return false;
}

// Sample composite surface brightness right beneath (x, y) across DOM layers
function sampleLuminanceAtPoint(x, y, headerEl, prevIsDark) {
  if (typeof document === 'undefined' || typeof document.elementsFromPoint !== 'function') {
    return prevIsDark ? 0.1 : 0.9;
  }

  const stack = document.elementsFromPoint(x, y);
  let accR = 0;
  let accG = 0;
  let accB = 0;
  let remain = 1;

  for (const el of stack) {
    if (remain <= 0.04) break;
    if (isIgnoredOverlay(el, headerEl)) continue;

    // Optional explicit override attribute for image/video-backed surfaces
    if (el.dataset?.navTheme === 'dark') return 0.05;
    if (el.dataset?.navTheme === 'light') return 0.95;

    const style = window.getComputedStyle(el);
    if (style.display === 'inline' || style.visibility === 'hidden') continue;

    const elOpacity = parseFloat(style.opacity);
    if (Number.isNaN(elOpacity) || elOpacity <= 0.02) continue;

    // Ignore pure text/media leaf tags so photos/buttons do not cause noisy flips
    const tag = el.tagName;
    if (tag === 'IMG' || tag === 'VIDEO' || tag === 'SVG' || tag === 'PATH' || tag === 'SPAN' || tag === 'A' || tag === 'BUTTON' || tag === 'P' || tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'H4' || tag === 'LI' || tag === 'STRONG') {
      continue;
    }

    // Prefer opaque/semi-opaque gradient layer first, then solid backgroundColor
    const grad = parseGradientColor(style.backgroundImage);
    const solid = parseRgbString(style.backgroundColor);

    if (grad && grad.a > 0.05) {
      const a = Math.min(1, grad.a * elOpacity);
      accR += remain * a * grad.r;
      accG += remain * a * grad.g;
      accB += remain * a * grad.b;
      remain *= 1 - a;
    }

    if (remain > 0.04 && solid && solid.a > 0.02) {
      const a = Math.min(1, solid.a * elOpacity);
      accR += remain * a * solid.r;
      accG += remain * a * solid.g;
      accB += remain * a * solid.b;
      remain *= 1 - a;
    }
  }

  // Fallback blend against default light page background (#F5F7F2)
  if (remain > 0) {
    accR += remain * 245;
    accG += remain * 247;
    accB += remain * 242;
  }

  return getRelativeLuminance({ r: accR, g: accG, b: accB });
}

export default function Navbar({ currentRoute, navigate }) {
  const isDarkHeroRoute = (route) =>
    route === 'home' || route === 'work' || (typeof route === 'string' && route.startsWith('work'));

  const [scrolled, setScrolled] = useState(false);
  const [onDarkBg, setOnDarkBg] = useState(() => isDarkHeroRoute(currentRoute));
  const [themeChanging, setThemeChanging] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef(null);
  const navWrapRef = useRef(null);
  const prevOnDarkRef = useRef(onDarkBg);
  const onDarkRef = useRef(onDarkBg);

  useEffect(() => {
    onDarkRef.current = onDarkBg;
  }, [onDarkBg]);

  // Trigger micro-capsule transition animation whenever header theme flips
  useEffect(() => {
    if (prevOnDarkRef.current !== onDarkBg) {
      prevOnDarkRef.current = onDarkBg;
      setThemeChanging(true);
      const timer = setTimeout(() => {
        setThemeChanging(false);
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [onDarkBg]);

  useEffect(() => {
    let ticking = false;
    let settleTimer1 = null;
    let settleTimer2 = null;

    const updateHeaderState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 30);

      const headerEl = headerRef.current;
      const wrapEl = navWrapRef.current;
      if (!headerEl || !wrapEl) {
        ticking = false;
        return;
      }

      const rect = wrapEl.getBoundingClientRect();
      const sampleY = Math.max(4, Math.min(window.innerHeight - 4, Math.round(rect.top + rect.height / 2)));
      const ratios = [0.14, 0.32, 0.5, 0.68, 0.86];

      let darkVotes = 0;
      let lightVotes = 0;
      const prevDark = onDarkRef.current;

      for (const ratio of ratios) {
        const sampleX = Math.max(4, Math.min(window.innerWidth - 4, Math.round(rect.left + rect.width * ratio)));
        const lum = sampleLuminanceAtPoint(sampleX, sampleY, headerEl, prevDark);

        // Hysteresis band prevents flickering on mid-tone edges
        if (prevDark) {
          if (lum >= 0.36) lightVotes += 1;
          else darkVotes += 1;
        } else {
          if (lum <= 0.24) darkVotes += 1;
          else lightVotes += 1;
        }
      }

      const nextOnDark = darkVotes >= 3 ? true : lightVotes >= 3 ? false : prevDark;
      setOnDarkBg((prev) => (prev === nextOnDark ? prev : nextOnDark));
      ticking = false;
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderState);
        ticking = true;
      }
    };

    updateHeaderState();
    // Re-check shortly after route transitions / async section paints
    settleTimer1 = window.setTimeout(updateHeaderState, 80);
    settleTimer2 = window.setTimeout(updateHeaderState, 260);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (settleTimer1) window.clearTimeout(settleTimer1);
      if (settleTimer2) window.clearTimeout(settleTimer2);
    };
  }, [currentRoute]);

  const navItems = [
    { label: 'HOME', route: 'home' },
    { label: 'SERVICES', route: 'services' },
    { label: 'PROJECTS', route: 'work' },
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
