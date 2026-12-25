import React, { useState, useEffect, useLayoutEffect, useCallback, lazy, Suspense } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Eager load HomeView for instant first paint; lazy-split secondary routes
import HomeView from './pages/HomeView';
const ServicesView = lazy(() => import('./pages/ServicesView'));
const WorkView = lazy(() => import('./pages/WorkView'));
const CaseStudyView = lazy(() => import('./pages/CaseStudyView'));
const SecurityView = lazy(() => import('./pages/SecurityView'));
const SeoView = lazy(() => import('./pages/SeoView'));
const ProcessView = lazy(() => import('./pages/ProcessView'));
const TeamView = lazy(() => import('./pages/TeamView'));
const ReviewsView = lazy(() => import('./pages/ReviewsView'));
const AboutView = lazy(() => import('./pages/AboutView'));
const ContactView = lazy(() => import('./pages/ContactView'));
const PrivacyView = lazy(() =>
  import('./pages/LegalView').then((m) => ({ default: m.PrivacyView }))
);
const TermsView = lazy(() =>
  import('./pages/LegalView').then((m) => ({ default: m.TermsView }))
);

import { routeToPath } from './data/seo';
import { applyRouteSeo, trackPageView } from './utils/seo';

const ROUTE_ALIASES = {
  '': 'home',
  'index.html': 'home',
  'home': 'home',
  'leovantage-privacy-policy.html': 'privacy',
  'leovantage-privacy-policy': 'privacy',
  'privacy-policy': 'privacy',
  'leovantage-terms-and-conditions.html': 'terms',
  'leovantage-terms-and-conditions': 'terms',
  'terms-and-conditions': 'terms',
  'terms-of-service': 'terms',
  'security-standards': 'security',
  'security-architecture': 'security',
  'seo-services': 'seo',
  'search-optimization': 'seo'
};

function parseRouteFromLocation() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/')) {
    const rawHashRoute = hash.slice(2).replace(/^\/+|\/+$/g, '');
    const normalized = ROUTE_ALIASES[rawHashRoute.toLowerCase()] || rawHashRoute || 'home';
    return { route: normalized, shouldNormalizeUrl: true };
  }

  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const alias = ROUTE_ALIASES[rawPath.toLowerCase()];
  if (alias !== undefined) {
    const shouldNormalizeUrl = rawPath !== '' && rawPath !== alias;
    return { route: alias, shouldNormalizeUrl };
  }

  return { route: rawPath || 'home', shouldNormalizeUrl: false };
}

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '62vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-dark-secondary)',
        fontSize: '0.88rem',
        fontWeight: 600
      }}
    >
      Loading...
    </div>
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(() => parseRouteFromLocation().route);

  useEffect(() => {
    const { route, shouldNormalizeUrl } = parseRouteFromLocation();
    if (shouldNormalizeUrl) {
      const targetPath = routeToPath(route);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.replaceState({}, '', targetPath);
      }
    }

    const handleLocationChange = () => {
      const parsed = parseRouteFromLocation();
      if (parsed.shouldNormalizeUrl) {
        const targetPath = routeToPath(parsed.route);
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.replaceState({}, '', targetPath);
        }
      }
      setCurrentRoute(parsed.route);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.routeGroup = currentRoute === 'home' ? 'dark-top' : 'light-top';
    document.documentElement.classList.add('lv-hydrated');
  }, [currentRoute]);

  useEffect(() => {
    const seo = applyRouteSeo(currentRoute);
    trackPageView(currentRoute, seo.title);
  }, [currentRoute]);

  const navigate = useCallback((route) => {
    const [withoutHash, hashPart] = String(route || 'home').split('#');
    const [rawRoutePart, queryPart] = withoutHash.split('?');
    const cleaned = rawRoutePart.replace(/^#?\/+|\/+$/g, '') || 'home';
    const normalized = ROUTE_ALIASES[cleaned.toLowerCase()] || cleaned;
    const basePath = routeToPath(normalized);
    const searchStr = queryPart ? `?${queryPart}` : '';
    const nextUrl = `${basePath}${searchStr}${hashPart ? `#${hashPart}` : ''}`;

    if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setCurrentRoute(normalized);
    if (hashPart) {
      window.setTimeout(() => {
        const target = document.getElementById(hashPart);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const renderCurrentPage = () => {
    if (currentRoute === 'home') return <HomeView navigate={navigate} />;
    if (currentRoute === 'services') return <ServicesView navigate={navigate} />;
    if (currentRoute === 'work') return <WorkView navigate={navigate} />;
    if (currentRoute.startsWith('work/')) {
      const slug = currentRoute.replace('work/', '');
      return <CaseStudyView slug={slug} navigate={navigate} />;
    }
    if (currentRoute === 'security') return <SecurityView navigate={navigate} />;
    if (currentRoute === 'seo') return <SeoView navigate={navigate} />;
    if (currentRoute === 'process') return <ProcessView navigate={navigate} />;
    if (currentRoute === 'team') return <TeamView navigate={navigate} />;
    if (currentRoute === 'reviews') return <ReviewsView navigate={navigate} />;
    if (currentRoute === 'about') return <AboutView navigate={navigate} />;
    if (currentRoute === 'contact') return <ContactView navigate={navigate} />;
    if (currentRoute === 'privacy') return <PrivacyView navigate={navigate} />;
    if (currentRoute === 'terms') return <TermsView navigate={navigate} />;
    return <HomeView navigate={navigate} />;
  };

  return (
    <>
      <a href="#appPages" className="skip-to-content">
        Skip to main content
      </a>
      <Preloader />
      <CustomCursor />
      <Navbar currentRoute={currentRoute} navigate={navigate} />
      <main id="appPages">
        <Suspense fallback={<RouteFallback />}>{renderCurrentPage()}</Suspense>
      </main>
      <Footer navigate={navigate} />
    </>
  );
}
