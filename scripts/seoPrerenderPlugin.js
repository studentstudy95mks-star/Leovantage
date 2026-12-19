import fs from 'node:fs';
import path from 'node:path';
import { getAllSeoRoutes, getRouteSeo, STATIC_PAGE_SEO } from '../src/data/seo.js';

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaTag(html, attrName, attrValue, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `(<meta\\s+${attrName}="${attrValue}"\\s+content=")([^"]*)("[^>]*>)`,
    'i'
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$3`);
  }
  return html;
}

function injectRouteSeoIntoHtml(templateHtml, route) {
  const seo = getRouteSeo(route);
  let html = templateHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(seo.title)}</title>`
  );

  html = replaceMetaTag(html, 'name', 'description', seo.description);
  if (seo.keywords) {
    html = replaceMetaTag(html, 'name', 'keywords', seo.keywords);
  }

  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")([^"]*)("[^>]*>)/i,
    `$1${escapeHtmlAttr(seo.canonical)}$3`
  );

  html = replaceMetaTag(html, 'property', 'og:title', seo.ogTitle || seo.title);
  html = replaceMetaTag(html, 'property', 'og:description', seo.ogDescription || seo.description);
  html = replaceMetaTag(html, 'property', 'og:type', seo.ogType || 'website');
  html = replaceMetaTag(html, 'property', 'og:url', seo.canonical);
  html = replaceMetaTag(html, 'property', 'og:image', seo.ogImage);

  html = replaceMetaTag(html, 'name', 'twitter:title', seo.ogTitle || seo.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', seo.ogDescription || seo.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', seo.ogImage);

  if (seo.schema) {
    const safeJson = JSON.stringify(seo.schema).replace(/</g, '\\u003c');
    html = html.replace(
      /<script id="lv-dynamic-schema" type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="lv-dynamic-schema" type="application/ld+json">${safeJson}</script>`
    );
  }

  return html;
}

function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const routes = getAllSeoRoutes();
  const entries = routes.map((route) => {
    const seo = getRouteSeo(route);
    const meta = STATIC_PAGE_SEO[route] || { changefreq: 'monthly', priority: '0.75' };
    return [
      '  <url>',
      `    <loc>${escapeHtmlText(seo.canonical)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${meta.changefreq || 'monthly'}</changefreq>`,
      `    <priority>${meta.priority || '0.75'}</priority>`,
      '  </url>'
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n');
}

export function seoStaticPagesPlugin() {
  let outDir = 'dist';
  let rootDir = process.cwd();

  return {
    name: 'lvws-seo-static-pages',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
      rootDir = config.root || process.cwd();
    },
    closeBundle() {
      const distDir = path.resolve(rootDir, outDir);
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const templateHtml = fs.readFileSync(indexPath, 'utf8');
      const routes = getAllSeoRoutes();

      for (const route of routes) {
        const renderedHtml = injectRouteSeoIntoHtml(templateHtml, route);
        if (route === 'home') {
          fs.writeFileSync(indexPath, renderedHtml, 'utf8');
          continue;
        }

        const targetFile = path.join(distDir, `${route}.html`);
        fs.mkdirSync(path.dirname(targetFile), { recursive: true });
        fs.writeFileSync(targetFile, renderedHtml, 'utf8');
      }

      const sitemapXml = buildSitemapXml();
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
    }
  };
}
