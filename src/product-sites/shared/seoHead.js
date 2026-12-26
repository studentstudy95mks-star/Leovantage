/**
 * Shared SEO, Favicon, Manifest, JSON-LD, robots.txt, sitemap.xml & llms.txt
 * builder for LeoVantage Web Studio's standalone Android product subdomains.
 */

import { STUDIO_PUBLISHER } from '../../data/productSitesData.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function resolvePath(basePath, relPath) {
  const cleanBase = String(basePath || '').replace(/\/+$/, '');
  const cleanRel = String(relPath || '').startsWith('/') ? relPath : `/${relPath}`;
  if (!cleanBase) return cleanRel;
  return cleanRel === '/' ? `${cleanBase}/` : `${cleanBase}${cleanRel}`;
}

export function buildPlayStoreIconSvg() {
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92zm11.213 11.213l2.302 2.302-10.937 6.333 8.635-8.635zm3.266-1.89l2.473 1.432c.78.452.78 1.41 0 1.862l-2.473 1.432-2.536-2.363 2.536-2.363zM6.188 2.338l10.937 6.333-2.302 2.302-8.635-8.635z"/></svg>';
}

export function buildStructuredData(app, pageType) {
  const origin = app.origin;
  const pageUrl =
    pageType === 'privacy'
      ? `${origin}/privacy`
      : pageType === 'terms'
        ? `${origin}/terms`
        : `${origin}/`;

  const organizationNode = {
    '@type': 'Organization',
    '@id': `${STUDIO_PUBLISHER.url}/#organization`,
    name: STUDIO_PUBLISHER.name,
    url: STUDIO_PUBLISHER.url,
    email: STUDIO_PUBLISHER.email,
    logo: {
      '@type': 'ImageObject',
      url: `${STUDIO_PUBLISHER.url}/leovantage-logo-share.png`,
      width: 512,
      height: 512
    }
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: app.name,
    alternateName: app.fullTitle,
    description: app.seo.description,
    inLanguage: 'en-IN',
    publisher: { '@id': `${STUDIO_PUBLISHER.url}/#organization` }
  };

  const appNode = {
    '@type': 'MobileApplication',
    '@id': `${origin}/#app`,
    name: app.name,
    alternateName: app.fullTitle,
    description: app.seo.description,
    url: `${origin}/`,
    applicationCategory: app.appCategory,
    operatingSystem: app.minAndroid,
    softwareVersion: app.versionName,
    datePublished: app.releaseDate,
    dateModified: app.releaseDate,
    identifier: app.packageId,
    downloadUrl: app.playStoreUrl,
    installUrl: app.playStoreUrl,
    isAccessibleForFree: true,
    image: `${origin}/app-icon-512.png`,
    screenshot: (app.screens || []).map((s) => `${STUDIO_PUBLISHER.url}${s.url}`),
    featureList: (app.features || []).map((f) => f.title),
    permissions: (app.permissions || []).map((p) => p.name).join('; '),
    offers: {
      '@type': 'Offer',
      price: app.price || '0',
      priceCurrency: app.currency || 'INR',
      availability: 'https://schema.org/InStock',
      url: app.playStoreUrl
    },
    author: { '@id': `${STUDIO_PUBLISHER.url}/#organization` },
    publisher: { '@id': `${STUDIO_PUBLISHER.url}/#organization` }
  };

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: app.name,
      item: `${origin}/`
    }
  ];

  if (pageType === 'privacy') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Privacy Policy',
      item: `${origin}/privacy`
    });
  } else if (pageType === 'terms') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Terms & Conditions',
      item: `${origin}/terms`
    });
  }

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbItems
  };

  const graph = [organizationNode, websiteNode, appNode, breadcrumbNode];

  if (pageType === 'home' && Array.isArray(app.faqs) && app.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${origin}/#faq`,
      mainEntity: app.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    });
  } else if (pageType === 'privacy' || pageType === 'terms') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageType === 'privacy' ? app.seo.privacyTitle : app.seo.termsTitle,
      description: pageType === 'privacy' ? app.seo.privacyDescription : app.seo.termsDescription,
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': `${origin}/#app` },
      dateModified: app.releaseDate
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export function buildProductHead(app, pageType = 'home', basePath = '', fontLinksHtml = '') {
  const origin = app.origin;
  const canonicalUrl =
    pageType === 'privacy'
      ? `${origin}/privacy`
      : pageType === 'terms'
        ? `${origin}/terms`
        : `${origin}/`;

  const title =
    pageType === 'privacy'
      ? app.seo.privacyTitle
      : pageType === 'terms'
        ? app.seo.termsTitle
        : app.seo.title;

  const description =
    pageType === 'privacy'
      ? app.seo.privacyDescription
      : pageType === 'terms'
        ? app.seo.termsDescription
        : app.seo.description;

  const ogImageUrl = `${origin}/og-share.png`;
  const jsonLd = safeJsonLd(buildStructuredData(app, pageType));

  return `<meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeAttr(description)}" />
  <meta name="keywords" content="${escapeAttr(app.seo.keywords)}" />
  <meta name="author" content="${escapeAttr(STUDIO_PUBLISHER.name)}" />
  <meta name="application-name" content="${escapeAttr(app.name)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="theme-color" content="${escapeAttr(app.themeColor)}" />
  <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />

  <link rel="icon" href="${escapeAttr(resolvePath(basePath, '/favicon.ico'))}" sizes="any" />
  <link rel="icon" type="image/png" sizes="48x48" href="${escapeAttr(resolvePath(basePath, '/favicon-48x48.png'))}" />
  <link rel="icon" type="image/png" sizes="96x96" href="${escapeAttr(resolvePath(basePath, '/favicon-96x96.png'))}" />
  <link rel="apple-touch-icon" sizes="180x180" href="${escapeAttr(resolvePath(basePath, '/apple-touch-icon.png'))}" />
  <link rel="manifest" href="${escapeAttr(resolvePath(basePath, '/site.webmanifest'))}" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeAttr(app.name)}" />
  <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
  <meta property="og:title" content="${escapeAttr(title)}" />
  <meta property="og:description" content="${escapeAttr(description)}" />
  <meta property="og:image" content="${escapeAttr(ogImageUrl)}" />
  <meta property="og:image:width" content="512" />
  <meta property="og:image:height" content="512" />
  <meta property="og:image:alt" content="${escapeAttr(`${app.name} official Android app icon`)}" />
  <meta property="og:locale" content="en_IN" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeAttr(title)}" />
  <meta name="twitter:description" content="${escapeAttr(description)}" />
  <meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  ${fontLinksHtml}
  <link rel="stylesheet" href="${escapeAttr(resolvePath(basePath, '/styles.css'))}" />
  <script type="application/ld+json">${jsonLd}</script>`;
}

export function buildProductRobotsTxt(app) {
  return `# robots.txt for ${app.name} (${app.origin})
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${app.origin}/sitemap.xml
`;
}

export function buildProductSitemapXml(app) {
  const lastmod = app.releaseDate || '2026-12-26';
  const urls = [
    { loc: `${app.origin}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${app.origin}/privacy`, changefreq: 'monthly', priority: '0.6' },
    { loc: `${app.origin}/terms`, changefreq: 'monthly', priority: '0.6' }
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function buildProductLlmsTxt(app) {
  const featureLines = (app.features || [])
    .map((f) => `- **${f.title}**: ${f.desc}`)
    .join('\n');
  const permissionLines = (app.permissions || [])
    .map((p) => `- **${p.name}**: ${p.purpose}`)
    .join('\n');
  const faqLines = (app.faqs || [])
    .map((f) => `- **Q: ${f.q}**\n  A: ${f.a}`)
    .join('\n');

  return `# ${app.name} — Official Product Overview

> ${app.tagline}

- **Official Website:** ${app.origin}/
- **Google Play Store:** ${app.playStoreUrl}
- **Android Package ID:** \`${app.packageId}\`
- **Current Version:** v${app.versionName} (versionCode ${app.versionCode})
- **Supported Android:** ${app.minAndroid}
- **Publisher:** ${STUDIO_PUBLISHER.name} (${STUDIO_PUBLISHER.url})
- **Support Contact:** ${STUDIO_PUBLISHER.email} | WhatsApp Only: ${STUDIO_PUBLISHER.whatsappDisplay}
- **Privacy Policy:** ${app.origin}/privacy
- **Terms & Conditions:** ${app.origin}/terms

## Core Capabilities
${featureLines}

## Permissions & Privacy Architecture
${permissionLines}

## Frequently Asked Questions
${faqLines}
`;
}

export function buildProductManifest(app) {
  return JSON.stringify(
    {
      name: app.fullTitle,
      short_name: app.shortName,
      description: app.seo.description,
      start_url: '/',
      display: 'standalone',
      background_color: app.themeColor,
      theme_color: app.themeColor,
      icons: [
        { src: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
        { src: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/app-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
      ]
    },
    null,
    2
  );
}
