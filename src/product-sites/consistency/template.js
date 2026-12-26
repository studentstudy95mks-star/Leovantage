/**
 * Consistency — HTML Template Generator (Home, Privacy Policy, Terms & Conditions)
 * Theme: Warm Ceramic & Deep Focus Cobalt (Zero emojis, tabular numerals)
 */

import { STUDIO_PUBLISHER } from '../../data/productSitesData.js';
import {
  buildPlayStoreIconSvg,
  buildProductHead,
  escapeAttr,
  escapeHtml,
  resolvePath
} from '../shared/seoHead.js';

const CONSISTENCY_FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Red+Hat+Mono:wght@500;600;700&display=swap" rel="stylesheet" />';

function renderHeader(app, pageType, basePath) {
  const homeHref = resolvePath(basePath, '/');
  const privacyHref = resolvePath(basePath, '/privacy');
  const termsHref = resolvePath(basePath, '/terms');
  const iconSrc = resolvePath(basePath, '/app-icon-512.png');

  return `<header class="cs-header">
  <div class="cs-container">
    <div class="cs-topbar">
      <a class="cs-brand" href="${escapeAttr(homeHref)}">
        <img class="cs-brand-icon" src="${escapeAttr(iconSrc)}" alt="${escapeAttr(app.name)} app icon" width="36" height="36" />
        <span class="cs-brand-name">${escapeHtml(app.name)}</span>
        <span class="cs-brand-ver">v${escapeHtml(app.versionName)}</span>
      </a>

      <nav class="cs-nav" aria-label="Consistency navigation">
        <a href="${escapeAttr(`${homeHref}#balance`)}"${pageType === 'home' ? ' aria-current="page"' : ''}>Balance Engine</a>
        <a href="${escapeAttr(`${homeHref}#screens`)}">App Screens</a>
        <a href="${escapeAttr(`${homeHref}#modules`)}">Modules</a>
        <a href="${escapeAttr(`${homeHref}#ownership`)}">Offline &amp; ZIP</a>
        <a href="${escapeAttr(privacyHref)}"${pageType === 'privacy' ? ' aria-current="page"' : ''}>Privacy</a>
        <a href="${escapeAttr(termsHref)}"${pageType === 'terms' ? ' aria-current="page"' : ''}>Terms</a>
      </nav>

      <div class="cs-header-actions">
        <a class="cs-btn cs-btn-cobalt cs-btn-sm" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
          ${buildPlayStoreIconSvg()}
          <span>Install v${escapeHtml(app.versionName)}</span>
        </a>
        <button type="button" class="cs-menu-btn" data-cs-menu-toggle aria-label="Toggle menu" aria-expanded="false">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>

    <div class="cs-mobile-drawer" data-cs-mobile-drawer>
      <nav aria-label="Mobile navigation">
        <a href="${escapeAttr(`${homeHref}#balance`)}">Balance Engine &amp; 5-10-10 Timer</a>
        <a href="${escapeAttr(`${homeHref}#screens`)}">7 Real Android Screens</a>
        <a href="${escapeAttr(`${homeHref}#modules`)}">All 6 Modules</a>
        <a href="${escapeAttr(`${homeHref}#ownership`)}">Offline &amp; ZIP Ownership</a>
        <a href="${escapeAttr(privacyHref)}">Privacy Policy</a>
        <a href="${escapeAttr(termsHref)}">Terms &amp; Conditions</a>
        <a class="cs-btn cs-btn-cobalt" style="margin-top: 0.65rem;" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
          ${buildPlayStoreIconSvg()}
          <span>Get Consistency · v${escapeHtml(app.versionName)}</span>
        </a>
      </nav>
    </div>
  </div>
</header>`;
}

function renderFooter(app, basePath) {
  const homeHref = resolvePath(basePath, '/');
  const privacyHref = resolvePath(basePath, '/privacy');
  const termsHref = resolvePath(basePath, '/terms');
  const whatsappUrl = `https://wa.me/${STUDIO_PUBLISHER.whatsappDigits}?text=${encodeURIComponent(
    `Hi ${STUDIO_PUBLISHER.name}, I have a question about ${app.name} (v${app.versionName}).`
  )}`;

  return `<footer class="cs-footer">
  <div class="cs-container">
    <div class="cs-footer-top">
      <div>
        <strong style="font-size: 1.05rem;">${escapeHtml(app.name)}</strong>
        <p style="margin: 0.35rem 0 0; font-size: 0.87rem; color: var(--cs-slate); max-width: 48ch;">
          100% offline-first Daily Balance tracker, 5-10-10 focus timer, Glance widgets &amp; PDF notes (<span class="cs-mono">${escapeHtml(app.packageId)}</span>, v${escapeHtml(app.versionName)}). Built by
          <a href="${escapeAttr(STUDIO_PUBLISHER.url)}" style="color: var(--cs-cobalt); font-weight: 700; text-decoration: underline;" target="_blank" rel="noopener noreferrer">${escapeHtml(STUDIO_PUBLISHER.name)}</a>.
        </p>
      </div>
      <div class="cs-footer-links">
        <a href="${escapeAttr(homeHref)}">Overview</a>
        <a href="${escapeAttr(privacyHref)}">Privacy Policy</a>
        <a href="${escapeAttr(termsHref)}">Terms &amp; Conditions</a>
        <a href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">Google Play</a>
        <a href="${escapeAttr(whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp Support</a>
        <a href="${escapeAttr(STUDIO_PUBLISHER.url)}" target="_blank" rel="noopener noreferrer">LeoVantage Web Studio</a>
      </div>
    </div>
    <div class="cs-footer-bottom">
      <span>© 2026 ${escapeHtml(STUDIO_PUBLISHER.name)} · ${escapeHtml(STUDIO_PUBLISHER.location)}</span>
      <span>Email: <a href="mailto:${escapeAttr(STUDIO_PUBLISHER.email)}">${escapeHtml(STUDIO_PUBLISHER.email)}</a> · WhatsApp Only: ${escapeHtml(STUDIO_PUBLISHER.whatsappDisplay)}</span>
    </div>
  </div>
</footer>`;
}

export function renderConsistencyHome(app, basePath = '') {
  const head = buildProductHead(app, 'home', basePath, CONSISTENCY_FONTS);
  const timerStagesJson = escapeAttr(JSON.stringify(app.timerStages));
  const firstTimer = app.timerStages[0];

  const specsHtml = app.heroSpecs
    .map(
      (s) => `<div class="cs-spec-card">
        <span class="cs-spec-k">${escapeHtml(s.label)}</span>
        <span class="cs-spec-v">${escapeHtml(s.value)}</span>
      </div>`
    )
    .join('');

  const demoFloors = [
    { name: 'Core Study', init: '15m / 15m floor' },
    { name: 'Project Coding', init: '20m / 20m floor' },
    { name: 'Writing & Revision', init: '5m / 10m floor' },
    { name: 'Daily Exercise', init: '0m / 15m floor' }
  ];

  const floorsHtml = demoFloors
    .map(
      (f, idx) => `<div class="cs-floor-row">
        <div class="cs-floor-info">
          <span class="cs-floor-name">${escapeHtml(f.name)}</span>
          <span class="cs-floor-meta" data-cs-floor-meta="${idx}">${escapeHtml(f.init)}</span>
        </div>
        <button type="button" class="cs-floor-btn" data-cs-floor-btn>+5m Starter</button>
      </div>`
    )
    .join('');

  const timerTabsHtml = app.timerStages
    .map(
      (st, idx) =>
        `<button type="button" class="cs-timer-tab${idx === 0 ? ' is-active' : ''}" data-cs-timer-idx="${idx}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">${escapeHtml(st.duration)} · ${escapeHtml(
          idx === 0 ? 'Start' : idx === 1 ? 'Flow' : 'Deep'
        )}</button>`
    )
    .join('');

  const filterTags = ['All', 'Balance', 'Timer', 'Notes', 'Insights', 'Dark'];
  const filtersHtml = filterTags
    .map(
      (tag, idx) =>
        `<button type="button" class="cs-filter-pill${idx === 0 ? ' is-active' : ''}" data-cs-filter="${escapeAttr(tag)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${escapeHtml(
          tag === 'All' ? `All ${app.screens.length} Screens` : tag
        )}</button>`
    )
    .join('');

  const screensHtml = app.screens
    .map(
      (s) => `<figure class="cs-screen-card" data-cs-screen-tag="${escapeAttr(s.tag)}">
        <button type="button" class="cs-screen-btn" data-cs-open-img="${escapeAttr(s.url)}" data-cs-open-title="${escapeAttr(`${s.title} — ${s.caption}`)}">
          <img src="${escapeAttr(s.url)}" alt="${escapeAttr(`${s.title} — ${s.caption}`)}" width="450" height="950" loading="lazy" />
        </button>
        <figcaption class="cs-screen-cap">
          <span class="cs-screen-tag">${escapeHtml(s.tag)}</span>
          <strong>${escapeHtml(s.title)}</strong>
          <span>${escapeHtml(s.caption)}</span>
        </figcaption>
      </figure>`
    )
    .join('');

  const modulesHtml = app.features
    .map(
      (f) => `<article class="cs-module" data-accent="${escapeAttr(f.accent || 'cobalt')}">
        <div class="cs-module-code">SYSTEM // ${escapeHtml(f.code)}</div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.desc)}</p>
      </article>`
    )
    .join('');

  const permsHtml = app.permissions
    .map(
      (p) => `<article class="cs-perm-card">
        <h3>${escapeHtml(p.name)}</h3>
        <p>${escapeHtml(p.purpose)}</p>
      </article>`
    )
    .join('');

  const changelogHtml = app.changelog
    .map(
      (rel) => `<article class="cs-release">
        <div class="cs-release-head">
          <strong class="cs-mono" style="color: var(--cs-cobalt);">${escapeHtml(rel.version)}</strong>
          <span class="cs-mono" style="font-size: 0.78rem; color: var(--cs-muted);">${escapeHtml(rel.date)}</span>
        </div>
        <ul>${rel.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
      </article>`
    )
    .join('');

  const faqHtml = app.faqs
    .map(
      (item, idx) => `<div class="cs-faq-item">
        <button type="button" class="cs-faq-q" data-cs-faq-btn aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="cs-faq-${idx}">
          <span>${escapeHtml(item.q)}</span>
          <span class="cs-faq-icon cs-mono" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="cs-faq-a" id="cs-faq-${idx}"${idx === 0 ? '' : ' hidden'}>
          <p style="margin: 0;">${escapeHtml(item.a)}</p>
        </div>
      </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head}
</head>
<body>
  ${renderHeader(app, 'home', basePath)}

  <main>
    <section class="cs-hero" id="balance">
      <div class="cs-container cs-hero-grid">
        <div>
          <div class="cs-kicker">
            <span>100% OFFLINE-FIRST ANDROID</span>
            <span>·</span>
            <span>${escapeHtml(app.packageId)}</span>
            <span>·</span>
            <span>v${escapeHtml(app.versionName)}</span>
          </div>

          <h1 class="cs-h1">Balance every daily priority—<span>not just the easiest one.</span></h1>
          <p class="cs-lead">${escapeHtml(app.tagline)}</p>

          <div class="cs-cta-row">
            <a class="cs-btn cs-btn-cobalt" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
              ${buildPlayStoreIconSvg()}
              <span>Get Consistency · v${escapeHtml(app.versionName)}</span>
            </a>
            <a class="cs-btn cs-btn-ceramic" href="${escapeAttr(app.whatsappBetaUrl)}" target="_blank" rel="noopener noreferrer">
              Request Beta Access (WhatsApp)
            </a>
          </div>

          <p class="cs-beta-note">
            <strong>Current Build (v${escapeHtml(app.versionName)}):</strong> ${escapeHtml(app.betaNote)}
            <a href="${escapeAttr(app.whatsappBetaUrl)}" target="_blank" rel="noopener noreferrer">Message on WhatsApp →</a>
          </p>

          <div class="cs-spec-row">
            ${specsHtml}
          </div>
        </div>

        <aside class="cs-widget" data-cs-widget data-timer-stages="${timerStagesJson}" aria-label="Interactive Daily Balance and 5-10-10 Timer Preview">
          <div class="cs-widget-head">
            <div class="cs-ring-wrap">
              <svg class="cs-ring-svg" viewBox="0 0 68 68" aria-hidden="true">
                <circle class="cs-ring-track" cx="34" cy="34" r="28"></circle>
                <circle class="cs-ring-fill" data-cs-ring cx="34" cy="34" r="28"></circle>
              </svg>
              <div>
                <div class="cs-score-num" data-cs-score>63%</div>
                <span class="cs-score-label">Daily Balance Score</span>
              </div>
            </div>
            <span class="cs-mono" style="font-size: 0.72rem; color: var(--cs-muted); text-align: right;" data-cs-radar>Neglect Radar: 1 priority untouched today</span>
          </div>

          <div class="cs-floors">
            ${floorsHtml}
          </div>

          <div class="cs-timer-box">
            <div class="cs-timer-tabs" role="tablist" aria-label="5-10-10 progressive timer stages">
              ${timerTabsHtml}
            </div>
            <div class="cs-timer-readout">
              <span class="cs-timer-clock" data-cs-timer-clock>${escapeHtml(firstTimer.duration)}</span>
              <span class="cs-timer-stage-label" data-cs-timer-label>${escapeHtml(firstTimer.label)}</span>
            </div>
            <p class="cs-timer-desc" data-cs-timer-desc>${escapeHtml(firstTimer.desc)}</p>
          </div>
        </aside>
      </div>
    </section>

    <section class="cs-section cs-section-white" id="screens">
      <div class="cs-container">
        <p class="cs-eyebrow">REAL ANDROID INTERFACE</p>
        <h2 class="cs-h2">Seven Screens Built for Deep, Calm Execution</h2>
        <p class="cs-sub">Filter by module and tap any screen to inspect Consistency’s Warm Ceramic light mode and AMOLED obsidian dark mode full-size.</p>

        <div class="cs-filter-row" role="group" aria-label="Filter app screenshots by category">
          ${filtersHtml}
        </div>

        <div class="cs-screens-grid">
          ${screensHtml}
        </div>
      </div>
    </section>

    <section class="cs-section" id="modules">
      <div class="cs-container">
        <p class="cs-eyebrow">SYSTEM ARCHITECTURE</p>
        <h2 class="cs-h2">Habits, Focus Timers, Notes &amp; PDFs Under One Roof</h2>
        <p class="cs-sub">Engineered in native Kotlin, Jetpack Compose, Room SQLite DB, WorkManager, and Android Glance Widgets.</p>

        <div class="cs-grid-3">
          ${modulesHtml}
        </div>
      </div>
    </section>

    <section class="cs-section cs-section-white" id="ownership">
      <div class="cs-container">
        <p class="cs-eyebrow">DATA OWNERSHIP &amp; PERMISSIONS</p>
        <h2 class="cs-h2">Zero Cloud Lock-In. Complete Portable ZIP Backups.</h2>
        <p class="cs-sub">Your habits, study notes, and annotated PDFs belong solely on your phone—never behind a paywall or external tracking server.</p>

        <div class="cs-two-col">
          <div class="cs-perm-stack">
            ${permsHtml}
          </div>
          <aside class="cs-zip-box">
            <span class="cs-zip-badge">PORTABLE ZIP ARCHIVE · v${escapeHtml(app.versionName)}</span>
            <h3 style="margin: 0 0 0.55rem; font-size: 1.18rem;">Switch phones without losing a single note</h3>
            <p style="margin: 0 0 1rem; font-size: 0.92rem; color: var(--cs-slate);">Export one self-contained ZIP archive containing every priority floor, 35-day heatmap log, nested note folder, attached image, and PDF annotation—then restore offline on any Android device.</p>
            <p style="margin: 0 0 1.2rem; font-family: var(--font-mono); font-size: 0.78rem; color: var(--cs-muted);">ANDROID 8.0–16 · GLANCE WIDGETS 4×2 &amp; 2×2 · ZERO ADS</p>
            <a class="cs-btn cs-btn-ceramic cs-btn-sm" href="${escapeAttr(resolvePath(basePath, '/privacy'))}">Read Official Privacy Policy →</a>
          </aside>
        </div>
      </div>
    </section>

    <section class="cs-section" id="releases">
      <div class="cs-container">
        <p class="cs-eyebrow">CHANGELOG</p>
        <h2 class="cs-h2">Latest Release: v${escapeHtml(app.versionName)}</h2>
        <div class="cs-changelog-grid">
          ${changelogHtml}
        </div>
      </div>
    </section>

    <section class="cs-section cs-section-white" id="faq">
      <div class="cs-container">
        <p class="cs-eyebrow">FAQ</p>
        <h2 class="cs-h2">Questions About Consistency</h2>
        <div class="cs-faq-list">
          ${faqHtml}
        </div>
      </div>
    </section>

    <section class="cs-section">
      <div class="cs-container" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem;">
        <div>
          <h2 class="cs-h2" style="margin-bottom: 0.35rem;">Show up evenly across what matters.</h2>
          <p style="margin: 0; color: var(--cs-slate); max-width: 54ch;">Install Consistency v${escapeHtml(app.versionName)} (${escapeHtml(app.packageId)}) on Android. 100% offline, zero ads, zero login.</p>
        </div>
        <a class="cs-btn cs-btn-cobalt" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
          ${buildPlayStoreIconSvg()}
          <span>Install Consistency · v${escapeHtml(app.versionName)}</span>
        </a>
      </div>
    </section>
  </main>

  <div class="cs-lightbox" data-cs-lightbox role="dialog" aria-modal="true" aria-label="Full screen Android screenshot" hidden>
    <div class="cs-lightbox-bar">
      <span data-cs-lb-title style="font-size: 0.9rem;"></span>
      <button type="button" class="cs-lightbox-close" data-cs-lb-close>Close [ESC]</button>
    </div>
    <img class="cs-lightbox-img" data-cs-lb-img src="" alt="" />
  </div>

  ${renderFooter(app, basePath)}
  <script src="${escapeAttr(resolvePath(basePath, '/app.js'))}" defer></script>
</body>
</html>`;
}

export function renderConsistencyLegal(app, pageType, basePath = '') {
  const isPrivacy = pageType === 'privacy';
  const sections = isPrivacy ? app.privacySections : app.termsSections;
  const heading = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const intro = isPrivacy
    ? 'Consistency (com.gulesh.consistency) is built offline-first with zero internet permission, zero accounts, and full user-owned portable ZIP backups.'
    : 'Terms and conditions governing use of Consistency (com.gulesh.consistency), offline local data ownership, and backup responsibilities.';
  const head = buildProductHead(app, pageType, basePath, CONSISTENCY_FONTS);

  const tocHtml = sections
    .map((s, idx) => `<li><a href="#sec-${idx + 1}">${escapeHtml(s.title)}</a></li>`)
    .join('');

  const bodyHtml = sections
    .map(
      (s, idx) => `<section class="cs-legal-sec" id="sec-${idx + 1}">
        <h2>${escapeHtml(s.title)}</h2>
        ${(s.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
      </section>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head}
</head>
<body>
  ${renderHeader(app, pageType, basePath)}

  <main class="cs-legal-wrap">
    <div class="cs-container">
      <div class="cs-legal-head">
        <p class="cs-eyebrow">${escapeHtml(app.name.toUpperCase())} · LEGAL DOCUMENTATION</p>
        <h1 class="cs-h1" style="font-size: clamp(1.9rem, 3.6vw, 2.65rem);">${escapeHtml(heading)}</h1>
        <p style="margin: 0; color: var(--cs-slate); max-width: 68ch;">${escapeHtml(intro)}</p>
        <div class="cs-legal-meta">
          <span>App: ${escapeHtml(app.name)}</span>
          <span>Package: ${escapeHtml(app.packageId)}</span>
          <span>Version: v${escapeHtml(app.versionName)}</span>
          <span>Effective: ${escapeHtml(app.effectiveDate)}</span>
        </div>
      </div>

      <div class="cs-legal-grid">
        <aside class="cs-legal-toc" aria-label="Document sections">
          <strong class="cs-mono" style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--cs-cobalt);">On This Page</strong>
          <ul>${tocHtml}</ul>
          <div style="margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid var(--cs-border);">
            <a class="cs-btn cs-btn-ceramic cs-btn-sm" style="width: 100%;" href="${escapeAttr(resolvePath(basePath, '/'))}">← Back to Consistency</a>
          </div>
        </aside>
        <div class="cs-legal-body">
          ${bodyHtml}
        </div>
      </div>
    </div>
  </main>

  ${renderFooter(app, basePath)}
  <script src="${escapeAttr(resolvePath(basePath, '/app.js'))}" defer></script>
</body>
</html>`;
}
