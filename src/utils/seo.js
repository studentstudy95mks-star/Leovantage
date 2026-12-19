import { getRouteSeo, GA_MEASUREMENT_ID, SITE_NAME } from '../data/seo';

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyRouteSeo(route, projectOverride = null) {
  const seo = getRouteSeo(route, projectOverride);

  document.title = seo.title;

  upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
  if (seo.keywords) {
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
  }
  upsertMeta(
    'meta[name="robots"]',
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );

  upsertLink('canonical', seo.canonical);

  // Open Graph
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle || seo.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription || seo.description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType || 'website');
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonical);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);

  // Twitter Card
  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.ogTitle || seo.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.ogDescription || seo.description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);

  // Route-level JSON-LD Schema
  const schemaId = 'lv-dynamic-schema';
  let scriptEl = document.getElementById(schemaId);
  if (seo.schema) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(seo.schema);
  } else if (scriptEl) {
    scriptEl.remove();
  }

  return seo;
}

export function trackPageView(route, title) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const pagePath = route === 'home' ? '/' : `/${String(route).replace(/^\/+/, '')}`;
  window.gtag('event', 'page_view', {
    send_to: GA_MEASUREMENT_ID,
    page_path: pagePath,
    page_title: title || document.title,
    page_location: window.location.href
  });
}
