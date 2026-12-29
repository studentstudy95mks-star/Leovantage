/**
 * Vercel Platform Routing Middleware (proxy.entrypoint in vercel.json)
 *
 * Routes each product subdomain BEFORE static cache / filesystem:
 *   - wakeupbell.leovantagewebstudio.com   -> /apps/wakeupbell/*
 *   - whyuse.leovantagewebstudio.com       -> /apps/whyuse/*
 *   - consistency.leovantagewebstudio.com  -> /apps/consistency/*
 *
 * Also 308-redirects direct /apps/{slug}* hits on www.leovantagewebstudio.com
 * to the canonical product subdomain so search engines never index duplicate paths.
 */

import { next, rewrite } from '@vercel/functions';

export const SUBDOMAIN_ROUTES = {
  'wakeupbell.leovantagewebstudio.com': 'wakeupbell',
  'whyuse.leovantagewebstudio.com': 'whyuse',
  'consistency.leovantagewebstudio.com': 'consistency'
};

const CANONICAL_ORIGINS = {
  wakeupbell: 'https://wakeupbell.leovantagewebstudio.com',
  whyuse: 'https://whyuse.leovantagewebstudio.com',
  consistency: 'https://consistency.leovantagewebstudio.com'
};

const STATIC_ROOT_FILES = new Set([
  '/styles.css',
  '/app.js',
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/site.webmanifest',
  '/favicon.ico',
  '/favicon-48x48.png',
  '/favicon-96x96.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/app-icon-512.png',
  '/og-share.png'
]);

function getNormalizedHost(request) {
  const rawHost =
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    new URL(request.url).hostname ||
    '';
  return rawHost.split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');
}

export default function proxy(request) {
  const url = new URL(request.url);
  const host = getNormalizedHost(request);
  const rawPath = url.pathname || '/';
  const normalizedPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : '/';

  // 0. Never intercept Serverless API functions (/api/*)
  if (normalizedPath.startsWith('/api/')) {
    return next();
  }

  // 1. Canonicalize www.<product>.leovantagewebstudio.com -> <product>.leovantagewebstudio.com
  if (host.startsWith('www.')) {
    const bareSubdomain = host.slice(4);
    if (SUBDOMAIN_ROUTES[bareSubdomain]) {
      const target = new URL(url.pathname + url.search, `https://${bareSubdomain}`);
      return Response.redirect(target.toString(), 308);
    }
  }

  // 2. Serve standalone product subdomain site
  const slug = SUBDOMAIN_ROUTES[host];
  if (slug) {
    // Serve Google Search Console HTML verification directly with 200 OK (bypasses cleanUrls .html strip)
    if (normalizedPath === '/googlee9ec66bb2cc120e5.html') {
      return new Response('google-site-verification: googlee9ec66bb2cc120e5.html', {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' }
      });
    }

    // Allow shared product screenshots under /images/ straight through
    if (normalizedPath.startsWith('/images/')) {
      return next();
    }

    // Avoid duplicate /apps/{slug}/... URLs on the subdomain itself
    const internalPrefix = `/apps/${slug}`;
    if (normalizedPath === internalPrefix || normalizedPath.startsWith(`${internalPrefix}/`)) {
      const stripped = normalizedPath.slice(internalPrefix.length) || '/';
      return Response.redirect(`${CANONICAL_ORIGINS[slug]}${stripped}${url.search}`, 308);
    }

    // Canonicalize legal path aliases
    if (normalizedPath === '/privacy-policy' || normalizedPath === '/privacy.html') {
      return Response.redirect(`${CANONICAL_ORIGINS[slug]}/privacy`, 308);
    }
    if (
      normalizedPath === '/terms-and-conditions' ||
      normalizedPath === '/terms-of-service' ||
      normalizedPath === '/terms.html'
    ) {
      return Response.redirect(`${CANONICAL_ORIGINS[slug]}/terms`, 308);
    }

    const targetUrl = new URL(request.url);
    // Note: vercel.json sets "cleanUrls": true, which mounts static .html files
    // without extensions (/apps/{slug}, /apps/{slug}/privacy, /apps/{slug}/terms).
    if (normalizedPath === '/' || normalizedPath === '/index.html') {
      targetUrl.pathname = `/apps/${slug}`;
      return rewrite(targetUrl);
    }
    if (normalizedPath === '/privacy') {
      targetUrl.pathname = `/apps/${slug}/privacy`;
      return rewrite(targetUrl);
    }
    if (normalizedPath === '/terms') {
      targetUrl.pathname = `/apps/${slug}/terms`;
      return rewrite(targetUrl);
    }
    if (STATIC_ROOT_FILES.has(normalizedPath)) {
      targetUrl.pathname = `/apps/${slug}${normalizedPath}`;
      return rewrite(targetUrl);
    }

    // Fallback any unrecognized route on a product subdomain to that product's homepage
    targetUrl.pathname = `/apps/${slug}`;
    return rewrite(targetUrl);
  }

  // 3. On the main studio domain, redirect direct /apps/{slug}* requests to the canonical subdomain
  if (host === 'www.leovantagewebstudio.com' || host === 'leovantagewebstudio.com') {
    const appPathMatch = normalizedPath.match(/^\/apps\/(wakeupbell|whyuse|consistency)(?:(\/.*))?$/);
    if (appPathMatch) {
      const targetSlug = appPathMatch[1];
      const remainder = (appPathMatch[2] || '/').replace(/\/index\.html$/, '/') || '/';
      const cleanRemainder = remainder.replace(/\.html$/, '');
      return Response.redirect(`${CANONICAL_ORIGINS[targetSlug]}${cleanRemainder}${url.search}`, 308);
    }
  }

  // 4. Normal main website traffic passes straight through
  return next();
}
