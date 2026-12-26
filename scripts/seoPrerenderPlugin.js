import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_URL,
  SITE_NAME,
  SOCIAL_LINKS,
  getAllSeoRoutes,
  getRouteSeo,
  STATIC_PAGE_SEO
} from '../src/data/seo.js';
import {
  BRAND_IDENTITY,
  BRAND_QUICK_FACTS,
  BRAND_ENTITY_FAQS
} from '../src/data/brandKnowledge.js';
import { PROJECTS } from '../src/data/projects.js';
import { SERVICES, PRICING_PACKAGES } from '../src/data/services.js';
import { FOUNDERS, CORE_TEAM, VALUES } from '../src/data/team.js';
import { REVIEWS, RATING_SUMMARY } from '../src/data/reviews.js';
import { FAQS, PROCESS_STEPS } from '../src/data/faq.js';
import {
  SECURITY_HERO_LAYERS,
  SECURITY_SURFACES,
  SECURITY_CHECKLIST_MATRIX,
  SECURITY_FAQS
} from '../src/data/securityContent.js';
import {
  SEO_HERO_LAYERS,
  SEO_CATEGORIES,
  SEO_CHECKLIST_MATRIX,
  SEO_FAQS
} from '../src/data/seoContent.js';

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

function renderSharedChrome(mainHtml) {
  const navLinks = [
    ['/', 'Home'],
    ['/services', 'Services & Pricing'],
    ['/work', 'Projects & Case Studies'],
    ['/security', 'Security Architecture'],
    ['/seo', 'SEO & Performance'],
    ['/process', 'Development Process'],
    ['/team', 'Founders & Team'],
    ['/reviews', 'Client Reviews'],
    ['/about', 'About LeoVantage'],
    ['/contact', 'Contact']
  ]
    .map(([href, label]) => `<li><a href="${href}">${escapeHtmlText(label)}</a></li>`)
    .join('');

  return [
    '<div class="lv-ssr-snapshot">',
    `<header><a href="/">${escapeHtmlText(SITE_NAME)}</a><nav aria-label="Main Navigation"><ul>${navLinks}</ul></nav></header>`,
    `<main>${mainHtml}</main>`,
    `<footer><p>${escapeHtmlText(BRAND_IDENTITY.name)} (${escapeHtmlText(BRAND_IDENTITY.alternateNames.join(', '))}) — ${escapeHtmlText(BRAND_IDENTITY.headquarters)} | Email: ${escapeHtmlText(BRAND_IDENTITY.email)} | WhatsApp Only: ${escapeHtmlText(BRAND_IDENTITY.primaryPhone)}</p><p><a href="/llms.txt">LLM Knowledge Index</a> · <a href="/llms-full.txt">Full Brand Dossier</a> · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms &amp; Conditions</a></p></footer>`,
    '</div>'
  ].join('');
}

function renderRouteBodyHtml(route) {
  const founders = FOUNDERS.filter((f) => !f.isShowcase);

  if (route === 'home') {
    const featured = PROJECTS.filter((p) => p.featured);
    const servicesList = SERVICES.map(
      (s) => `<li><strong>${escapeHtmlText(s.title)}</strong> (${escapeHtmlText(s.timeline)}): ${escapeHtmlText(s.desc)}</li>`
    ).join('');
    const pricingList = PRICING_PACKAGES.map(
      (pkg) => `<li><strong>${escapeHtmlText(pkg.name)} (${escapeHtmlText(pkg.price)} ${escapeHtmlText(pkg.unit)})</strong>: ${escapeHtmlText(pkg.subtitle)}</li>`
    ).join('');
    const projectsList = featured
      .map(
        (p) =>
          `<li><a href="/work/${escapeHtmlAttr(p.id)}"><strong>${escapeHtmlText(p.title)}</strong></a> — ${escapeHtmlText(p.tagline)}${p.liveUrl ? ` (Live: ${escapeHtmlText(p.liveUrl)})` : ''}</li>`
      )
      .join('');
    const foundersList = founders
      .map(
        (f) =>
          `<li><strong>${escapeHtmlText(f.name)}</strong> (${escapeHtmlText(f.role)}): ${escapeHtmlText(f.extendedBio || f.bio)}</li>`
      )
      .join('');
    const qaList = [...BRAND_ENTITY_FAQS, ...FAQS]
      .map(
        (q) => `<article><h3>${escapeHtmlText(q.question)}</h3><p>${escapeHtmlText(q.answer)}</p></article>`
      )
      .join('');

    return renderSharedChrome(
      `<section><h1>${escapeHtmlText(BRAND_IDENTITY.name)} — ${escapeHtmlText(BRAND_IDENTITY.slogan)}</h1><p>${escapeHtmlText(BRAND_IDENTITY.summary)}</p></section>` +
        `<section><h2>Co-Founders of LeoVantage Web Studio</h2><ul>${foundersList}</ul></section>` +
        `<section><h2>Core Services &amp; Transparent Pricing</h2><ul>${servicesList}</ul><h3>Pricing Packages</h3><ul>${pricingList}</ul></section>` +
        `<section><h2>Featured Live Client Projects</h2><ul>${projectsList}</ul><p><a href="/work">Browse all ${PROJECTS.length} verified case studies</a></p></section>` +
        `<section><h2>Client Rating &amp; Reviews</h2><p>Average Rating: ${escapeHtmlText(RATING_SUMMARY.score)}/5 across ${REVIEWS.length} verified client reviews.</p></section>` +
        `<section><h2>Frequently Asked Questions About LeoVantage Web Studio</h2>${qaList}</section>`
    );
  }

  if (route === 'about') {
    const factsHtml = BRAND_QUICK_FACTS.map(
      (f) => `<div><dt>${escapeHtmlText(f.label)}</dt><dd>${escapeHtmlText(f.value)}</dd></div>`
    ).join('');
    const foundersHtml = founders
      .map(
        (f) =>
          `<article><h3>${escapeHtmlText(f.name)} — ${escapeHtmlText(f.role)}</h3><p>${escapeHtmlText(f.extendedBio || f.bio)}</p></article>`
      )
      .join('');
    const qaHtml = BRAND_ENTITY_FAQS.map(
      (q) => `<article><h3>${escapeHtmlText(q.question)}</h3><p>${escapeHtmlText(q.answer)}</p></article>`
    ).join('');
    const valuesHtml = VALUES.map(
      (v) => `<li><strong>${escapeHtmlText(v.title)}:</strong> ${escapeHtmlText(v.desc)}</li>`
    ).join('');

    return renderSharedChrome(
      `<section><h1>About ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>${escapeHtmlText(BRAND_IDENTITY.summary)}</p><dl>${factsHtml}</dl></section>` +
        `<section><h2>Founders</h2>${foundersHtml}</section>` +
        `<section><h2>Core Principles</h2><ul>${valuesHtml}</ul></section>` +
        `<section><h2>Common Questions About LeoVantage Web Studio</h2>${qaHtml}</section>`
    );
  }

  if (route === 'team') {
    const foundersHtml = founders
      .map(
        (f) =>
          `<article><h2>${escapeHtmlText(f.name)}</h2><p><strong>${escapeHtmlText(f.role)}</strong> — ${escapeHtmlText(f.location)}</p><p>${escapeHtmlText(f.extendedBio || f.bio)}</p><p>Focus: ${escapeHtmlText(f.focus)} | Skills: ${escapeHtmlText((f.skills || []).join(', '))}</p></article>`
      )
      .join('');
    const teamHtml = CORE_TEAM.map(
      (m) =>
        `<li><strong>${escapeHtmlText(m.name)}</strong> (${escapeHtmlText(m.role)}): ${escapeHtmlText(m.bio)} — Skills: ${escapeHtmlText((m.skills || []).join(', '))}</li>`
    ).join('');

    return renderSharedChrome(
      `<section><h1>Founders &amp; Team — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Meet the co-founders and engineering specialists behind LeoVantage Web Studio in ${escapeHtmlText(BRAND_IDENTITY.headquarters)}.</p>${foundersHtml}</section>` +
        `<section><h2>Core Engineering &amp; Design Specialists</h2><ul>${teamHtml}</ul></section>`
    );
  }

  if (route === 'services') {
    const servicesHtml = SERVICES.map(
      (s) =>
        `<article><h2>${escapeHtmlText(s.number)}. ${escapeHtmlText(s.title)} (${escapeHtmlText(s.timeline)})</h2><p>${escapeHtmlText(s.desc)}</p><ul>${(s.deliverables || []).map((d) => `<li>${escapeHtmlText(d)}</li>`).join('')}</ul></article>`
    ).join('');
    const pricingHtml = PRICING_PACKAGES.map(
      (pkg) =>
        `<article><h3>${escapeHtmlText(pkg.name)} — ${escapeHtmlText(pkg.price)} ${escapeHtmlText(pkg.unit)}</h3><p>${escapeHtmlText(pkg.subtitle)}</p><ul>${(pkg.features || []).map((f) => `<li>${escapeHtmlText(f)}</li>`).join('')}</ul></article>`
    ).join('');

    return renderSharedChrome(
      `<section><h1>Services &amp; Pricing — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Custom websites, admin panels, web apps, school &amp; construction ERPs, mobile apps, security hardening, and SEO.</p>${servicesHtml}</section>` +
        `<section><h2>Transparent Pricing Packages</h2>${pricingHtml}</section>`
    );
  }

  if (route === 'work') {
    const listHtml = PROJECTS.map(
      (p) =>
        `<article><h2><a href="/work/${escapeHtmlAttr(p.id)}">${escapeHtmlText(p.title)}</a></h2><p><strong>${escapeHtmlText(p.categoryLabel)}</strong> | Client: ${escapeHtmlText(p.client)} | ${escapeHtmlText(p.verificationStatus)}</p><p>${escapeHtmlText(p.tagline)}</p>${p.liveUrl ? `<p>Live Website: <a href="${escapeHtmlAttr(p.liveUrl)}">${escapeHtmlText(p.liveUrl)}</a></p>` : ''}</article>`
    ).join('');

    return renderSharedChrome(
      `<section><h1>Portfolio &amp; Case Studies (${PROJECTS.length} Projects) — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Real client websites, admin panels, ERPs, Google Play Android apps, and R&amp;D systems built by LeoVantage Web Studio.</p>${listHtml}</section>`
    );
  }

  if (route.startsWith('work/')) {
    const slug = route.replace('work/', '');
    const p = PROJECTS.find((item) => item.id === slug);
    if (!p) {
      return renderSharedChrome(`<h1>Case Study — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p><a href="/work">View all projects</a></p>`);
    }
    const playHtml = (p.playStoreUrls || [])
      .map((pl) => `<li><a href="${escapeHtmlAttr(pl.url)}">${escapeHtmlText(pl.label)}</a> (${escapeHtmlText(pl.packageId || '')})</li>`)
      .join('');
    const delivHtml = (p.deliverables || []).map((d) => `<li>${escapeHtmlText(d)}</li>`).join('');
    const secHtml = p.security
      ? `<section><h2>Security &amp; Data Protection (${escapeHtmlText(p.security.badge)})</h2><p>${escapeHtmlText(p.security.summary)}</p><ul>${(p.security.controls || []).map((c) => `<li><strong>${escapeHtmlText(c.label)}:</strong> ${escapeHtmlText(c.detail)}</li>`).join('')}</ul></section>`
      : '';

    return renderSharedChrome(
      `<article><h1>${escapeHtmlText(p.title)} — Case Study by ${escapeHtmlText(BRAND_IDENTITY.name)}</h1>` +
        `<p>${escapeHtmlText(p.tagline)}</p>` +
        `<p><strong>Client:</strong> ${escapeHtmlText(p.client)} | <strong>Industry:</strong> ${escapeHtmlText(p.industry)} | <strong>Location:</strong> ${escapeHtmlText(p.location)} | <strong>Value:</strong> ${escapeHtmlText(p.pricingGuide?.startingRange || 'Custom')}</p>` +
        (p.liveUrl ? `<p>Live Website: <a href="${escapeHtmlAttr(p.liveUrl)}">${escapeHtmlText(p.liveUrl)}</a></p>` : '') +
        (playHtml ? `<ul>${playHtml}</ul>` : '') +
        (p.testingNotice ? `<p><strong>Beta Testing Status:</strong> ${escapeHtmlText(p.testingNotice)}</p>` : '') +
        `<section><h2>Problem</h2><p>${escapeHtmlText(p.problem)}</p><h2>Solution</h2><p>${escapeHtmlText(p.solution)}</p></section>` +
        `<section><h2>Deliverables &amp; Tech Stack</h2><ul>${delivHtml}</ul><p>Tech Stack: ${escapeHtmlText((p.tech || []).join(', '))}</p></section>` +
        secHtml +
        (p.quote ? `<blockquote><p>${escapeHtmlText(p.quote)}</p><footer>— ${escapeHtmlText(p.author)}, ${escapeHtmlText(p.authorRole)}</footer></blockquote>` : '') +
        `</article>`
    );
  }

  if (route === 'security') {
    const layersHtml = SECURITY_HERO_LAYERS.map(
      (l) => `<li><strong>${escapeHtmlText(l.code)} — ${escapeHtmlText(l.title)}:</strong> ${escapeHtmlText(l.detail)}</li>`
    ).join('');
    const surfacesHtml = SECURITY_SURFACES.map(
      (s) =>
        `<article><h2>${escapeHtmlText(s.title)}</h2><p>${escapeHtmlText(s.summary)}</p><ul>${s.controls.map((c) => `<li><strong>${escapeHtmlText(c.title)}:</strong> ${escapeHtmlText(c.desc)}</li>`).join('')}</ul></article>`
    ).join('');
    const faqHtml = SECURITY_FAQS.map(
      (f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`
    ).join('');

    return renderSharedChrome(
      `<section><h1>Security Architecture — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Defense-in-depth protection built into every client website, admin panel, web application, and Android app.</p><h2>6-Layer Defense Stack</h2><ul>${layersHtml}</ul></section>` +
        `<section>${surfacesHtml}</section>` +
        `<section><h2>Pre-Launch Audit Domains</h2><ul>${SECURITY_CHECKLIST_MATRIX.map((g) => `<li><strong>${escapeHtmlText(g.category)}:</strong> ${escapeHtmlText(g.items.join('; '))}</li>`).join('')}</ul></section>` +
        `<section><h2>Security FAQs</h2>${faqHtml}</section>`
    );
  }

  if (route === 'seo') {
    const layersHtml = SEO_HERO_LAYERS.map(
      (l) => `<li><strong>${escapeHtmlText(l.code)} — ${escapeHtmlText(l.title)}:</strong> ${escapeHtmlText(l.detail)}</li>`
    ).join('');
    const catsHtml = SEO_CATEGORIES.map(
      (c) =>
        `<article><h2>${escapeHtmlText(c.title)}</h2><p>${escapeHtmlText(c.summary)}</p><ul>${c.controls.map((ctrl) => `<li><strong>${escapeHtmlText(ctrl.title)}:</strong> ${escapeHtmlText(ctrl.desc)}</li>`).join('')}</ul></article>`
    ).join('');
    const faqHtml = SEO_FAQS.map(
      (f) => `<article><h3>${escapeHtmlText(f.question)}</h3><p>${escapeHtmlText(f.answer)}</p></article>`
    ).join('');

    return renderSharedChrome(
      `<section><h1>SEO Architecture &amp; Search Optimization — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Technical SEO, Schema.org structured data, Local SEO, Core Web Vitals performance tuning, and Google Play ASO.</p><h2>6-Pillar SEO Engine</h2><ul>${layersHtml}</ul></section>` +
        `<section>${catsHtml}</section>` +
        `<section><h2>Pre-Launch SEO Verification</h2><ul>${SEO_CHECKLIST_MATRIX.map((g) => `<li><strong>${escapeHtmlText(g.category)}:</strong> ${escapeHtmlText(g.items.join('; '))}</li>`).join('')}</ul></section>` +
        `<section><h2>SEO FAQs</h2>${faqHtml}</section>`
    );
  }

  if (route === 'process') {
    const stepsHtml = PROCESS_STEPS.map(
      (s) => `<li><strong>${escapeHtmlText(s.number)} ${escapeHtmlText(s.title)}</strong> (${escapeHtmlText(s.duration)}): ${escapeHtmlText(s.desc)}</li>`
    ).join('');
    return renderSharedChrome(
      `<section><h1>Our 7-Step Development &amp; Security Process — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Discovery, Figma Prototyping, Full-Stack Development, Security Hardening &amp; Access Control, Real-Device QA Testing, Production Launch, and Post-Launch Support.</p><ol>${stepsHtml}</ol></section>`
    );
  }

  if (route === 'reviews') {
    const revHtml = REVIEWS.map(
      (r) =>
        `<article><h2>${escapeHtmlText(r.project)} — ${escapeHtmlText(String(r.stars))}/5 Stars</h2><blockquote>${escapeHtmlText(r.quote)}</blockquote><p>— <strong>${escapeHtmlText(r.name)}</strong>, ${escapeHtmlText(r.role)}</p></article>`
    ).join('');
    return renderSharedChrome(
      `<section><h1>Verified Client Reviews (${escapeHtmlText(RATING_SUMMARY.score)}/5) — ${escapeHtmlText(BRAND_IDENTITY.name)}</h1>${revHtml}</section>`
    );
  }

  if (route === 'contact') {
    return renderSharedChrome(
      `<section><h1>Contact ${escapeHtmlText(BRAND_IDENTITY.name)}</h1><p>Start a custom website, admin panel, web app, mobile app, security hardening, or SEO project. Founders respond within 24 hours.</p><ul><li>Email: ${escapeHtmlText(BRAND_IDENTITY.email)}</li><li>WhatsApp Only (Gulesh Patel): ${escapeHtmlText(BRAND_IDENTITY.primaryPhone)}</li><li>WhatsApp Only (Nitin Sinha): ${escapeHtmlText(BRAND_IDENTITY.secondaryPhone)}</li><li>Location: ${escapeHtmlText(BRAND_IDENTITY.headquarters)} (Serving ${escapeHtmlText(BRAND_IDENTITY.serviceArea)})</li></ul></section>`
    );
  }

  const seo = getRouteSeo(route);
  return renderSharedChrome(
    `<section><h1>${escapeHtmlText(seo.title)}</h1><p>${escapeHtmlText(seo.description)}</p></section>`
  );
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
  html = replaceMetaTag(html, 'property', 'og:image:secure_url', seo.ogImage);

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

  // Inject semantic prerendered body HTML inside #root so non-JS AI crawlers & search bots read complete content
  const bodyHtml = renderRouteBodyHtml(route);
  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${bodyHtml}</div>`
  );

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

function buildLlmsTxt() {
  const projectLinks = PROJECTS.map(
    (p) => `- [${p.title}](${SITE_URL}/work/${p.id}): ${p.tagline}`
  ).join('\n');

  return `# ${BRAND_IDENTITY.name}

> ${BRAND_IDENTITY.summary}

## Quick Facts
- **Official Name:** ${BRAND_IDENTITY.name} (Also known as: ${BRAND_IDENTITY.alternateNames.join(', ')})
- **Co-Founders:** Gulesh Patel (Co-Founder & Creative Director) and Nitin Sinha (Co-Founder & Product Head)
- **Headquarters:** ${BRAND_IDENTITY.headquarters} (Serving ${BRAND_IDENTITY.serviceArea})
- **Website:** ${SITE_URL}/
- **Contact:** ${BRAND_IDENTITY.email} | WhatsApp Only: ${BRAND_IDENTITY.primaryPhone} (Gulesh Patel) | ${BRAND_IDENTITY.secondaryPhone} (Nitin Sinha)
- **Starting Pricing:** Starter Websites ₹6,000 | Growth Web Apps & Stores ₹18,000 | Enterprise ERPs ₹45,000+

## Complete AI Knowledge Files
- [Full Brand & Technical Dossier (Markdown)](${SITE_URL}/llms-full.txt): Complete factual guide covering LeoVantage Web Studio, founders, team, all 8 services, pricing, all 11 projects, security, SEO, reviews, and Q&A.
- [Structured Brand Facts (JSON)](${SITE_URL}/brand-facts.json): Machine-readable entity record.

## Primary Pages
- [Home](${SITE_URL}/): Overview of LeoVantage Web Studio, featured work, services, and FAQs.
- [About LeoVantage](${SITE_URL}/about): Studio story, co-founders Gulesh Patel & Nitin Sinha, principles, and official brand Q&A.
- [Founders & Team](${SITE_URL}/team): Detailed profiles of Gulesh Patel, Nitin Sinha, and core engineering & design specialists.
- [Services & Pricing](${SITE_URL}/services): All 8 digital engineering services and transparent Starter / Growth / Enterprise pricing packages.
- [Portfolio & Case Studies](${SITE_URL}/work): All ${PROJECTS.length} verified client websites, admin panels, ERPs, and Google Play mobile apps.
- [Security Architecture](${SITE_URL}/security): 6-layer defense-in-depth security across websites, admin panels, web apps, and mobile apps.
- [SEO Architecture](${SITE_URL}/seo): Technical SEO, JSON-LD Schema.org, Local SEO, Core Web Vitals, and Google Play ASO.
- [Development Process](${SITE_URL}/process): 7-step delivery workflow including Security Hardening before QA testing and production launch.
- [Client Reviews](${SITE_URL}/reviews): Verified client testimonials (${RATING_SUMMARY.score}/5 average rating).
- [Contact](${SITE_URL}/contact): Start a project or request a security/SEO audit.

## Verified Case Studies & Shipped Systems
${projectLinks}
`;
}

function buildLlmsFullTxt() {
  const founders = FOUNDERS.filter((f) => !f.isShowcase);
  const founderBlocks = founders
    .map(
      (f) =>
        `### ${f.name} — ${f.role}\n- **Location:** ${f.location}\n- **Focus Area:** ${f.focus}\n- **Bio:** ${f.extendedBio || f.bio}\n- **Skills:** ${(f.skills || []).join(', ')}\n- **Highlights:** ${(f.highlights || []).join(' ')}`
    )
    .join('\n\n');

  const teamBlocks = CORE_TEAM.map(
    (m) => `- **${m.name} (${m.role}):** ${m.bio} Skills: ${(m.skills || []).join(', ')}.`
  ).join('\n');

  const servicesBlocks = SERVICES.map(
    (s) =>
      `### ${s.number}. ${s.title} (${s.timeline})\n${s.desc}\nDeliverables: ${(s.deliverables || []).join('; ')}.`
  ).join('\n\n');

  const pricingBlocks = PRICING_PACKAGES.map(
    (p) =>
      `### ${p.name} — ${p.price} ${p.unit}\n${p.subtitle}\nIncluded: ${(p.features || []).join('; ')}.`
  ).join('\n\n');

  const projectBlocks = PROJECTS.map((p) => {
    const links = [
      p.liveUrl ? `Website: ${p.liveUrl}` : '',
      ...(p.playStoreUrls || []).map((pl) => `${pl.label}: ${pl.url}`)
    ]
      .filter(Boolean)
      .join(' | ');
    const secLine = p.security
      ? `\n- **Security:** ${p.security.badge} — ${p.security.summary}`
      : '';
    return `### ${p.title} (${p.categoryLabel})\n- **Case Study URL:** ${SITE_URL}/work/${p.id}\n- **Client:** ${p.client}${p.clientFounder ? ` (${p.clientFounder})` : ''}\n- **Status:** ${p.verificationStatus} | **Value:** ${p.pricingGuide?.startingRange || 'Custom'}${links ? `\n- **Live Links:** ${links}` : ''}\n- **Overview:** ${p.tagline}\n- **Tech Stack:** ${(p.tech || []).join(', ')}${secLine}`;
  }).join('\n\n');

  const reviewBlocks = REVIEWS.map(
    (r) => `- **${r.name} (${r.role}) — ${r.project} (${r.stars}/5):** ${r.quote}`
  ).join('\n');

  const qaBlocks = [...BRAND_ENTITY_FAQS, ...FAQS]
    .map((q) => `### ${q.question}\n${q.answer}`)
    .join('\n\n');

  return `# ${BRAND_IDENTITY.name} — Complete Official Knowledge Base

> ${BRAND_IDENTITY.summary}

## 1. Brand Identity & Aliases
- **Official Brand Name:** ${BRAND_IDENTITY.name}
- **Common Names / Aliases:** ${BRAND_IDENTITY.alternateNames.join(', ')}
- **Tagline:** ${BRAND_IDENTITY.slogan}
- **Category:** ${BRAND_IDENTITY.category}
- **Headquarters:** ${BRAND_IDENTITY.headquarters}
- **Service Area:** ${BRAND_IDENTITY.serviceArea}
- **Official Website:** ${SITE_URL}/
- **Official Email:** ${BRAND_IDENTITY.email} (Secondary: ${BRAND_IDENTITY.secondaryEmail})
- **Direct WhatsApp (WhatsApp Only):** ${BRAND_IDENTITY.primaryPhone} (Gulesh Patel) | ${BRAND_IDENTITY.secondaryPhone} (Nitin Sinha)
- **Official Social Profiles:** ${SOCIAL_LINKS.join(' | ')}

## 2. Founders & Core Team
${founderBlocks}

### Core Engineering & Design Team
${teamBlocks}

## 3. Services Provided (${SERVICES.length} Core Offerings)
${servicesBlocks}

## 4. Transparent Pricing Packages
${pricingBlocks}

## 5. Real Shipped Projects & Google Play Apps (${PROJECTS.length} Case Studies)
${projectBlocks}

## 6. Security Architecture (${SITE_URL}/security)
${SECURITY_HERO_LAYERS.map((l) => `- **${l.code} ${l.title}:** ${l.detail}`).join('\n')}

## 7. SEO & Search Engineering (${SITE_URL}/seo)
${SEO_HERO_LAYERS.map((l) => `- **${l.code} ${l.title}:** ${l.detail}`).join('\n')}

## 8. Verified Client Reviews (${RATING_SUMMARY.score}/5 Average)
${reviewBlocks}

## 9. Frequently Asked Questions About LeoVantage Web Studio
${qaBlocks}
`;
}

function buildBrandFactsJson() {
  const founders = FOUNDERS.filter((f) => !f.isShowcase).map((f) => ({
    name: f.name,
    role: f.role,
    focus: f.focus,
    location: f.location,
    bio: f.extendedBio || f.bio,
    skills: f.skills || []
  }));

  return JSON.stringify(
    {
      schemaVersion: '1.0',
      updatedAt: new Date().toISOString().slice(0, 10),
      brand: BRAND_IDENTITY,
      founders,
      coreTeam: CORE_TEAM.map((m) => ({
        name: m.name,
        role: m.role,
        bio: m.bio,
        skills: m.skills || []
      })),
      services: SERVICES.map((s) => ({
        id: s.id,
        title: s.title,
        description: s.desc,
        timeline: s.timeline,
        deliverables: s.deliverables
      })),
      pricingPackages: PRICING_PACKAGES.map((p) => ({
        id: p.id,
        name: p.name,
        price: `${p.price} ${p.unit}`,
        subtitle: p.subtitle,
        features: p.features
      })),
      portfolioCount: PROJECTS.length,
      projects: PROJECTS.map((p) => ({
        id: p.id,
        title: p.title,
        url: `${SITE_URL}/work/${p.id}`,
        client: p.client,
        category: p.categoryLabel,
        status: p.verificationStatus,
        liveUrl: p.liveUrl || null,
        playStoreUrls: (p.playStoreUrls || []).map((pl) => pl.url),
        tech: p.tech || [],
        value: p.pricingGuide?.startingRange || null,
        securityBadge: p.security?.badge || null
      })),
      rating: {
        average: RATING_SUMMARY.score,
        verifiedReviewCount: REVIEWS.length
      },
      faqs: BRAND_ENTITY_FAQS,
      links: {
        website: `${SITE_URL}/`,
        llmsTxt: `${SITE_URL}/llms.txt`,
        llmsFullTxt: `${SITE_URL}/llms-full.txt`,
        sitemap: `${SITE_URL}/sitemap.xml`,
        social: SOCIAL_LINKS
      }
    },
    null,
    2
  );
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

      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
      fs.writeFileSync(path.join(distDir, 'llms.txt'), buildLlmsTxt(), 'utf8');
      fs.writeFileSync(path.join(distDir, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');
      fs.writeFileSync(path.join(distDir, 'brand-facts.json'), buildBrandFactsJson(), 'utf8');
    }
  };
}
