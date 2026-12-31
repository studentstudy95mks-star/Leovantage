/**
 * WakeUp Bell — HTML Template Generator (Home, Privacy Policy, Terms & Conditions)
 * Theme: OLED Nocturnal Precision
 */

import { STUDIO_PUBLISHER } from '../../data/productSitesData.js';
import {
  buildPlayStoreIconSvg,
  buildProductHead,
  escapeAttr,
  escapeHtml,
  resolvePath
} from '../shared/seoHead.js';

const WAKEUPBELL_FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Red+Hat+Mono:wght@500;600;700&family=Wix+Madefor+Display:wght@600;700;800&display=swap" rel="stylesheet" />';

function renderHeader(app, pageType, basePath) {
  const homeHref = resolvePath(basePath, '/');
  const privacyHref = resolvePath(basePath, '/privacy');
  const termsHref = resolvePath(basePath, '/terms');
  const iconSrc = resolvePath(basePath, '/app-icon-512.png');

  return `<header class="wb-header">
  <div class="wb-container wb-header-inner">
    <a class="wb-brand" href="${escapeAttr(homeHref)}">
      <img class="wb-brand-icon" src="${escapeAttr(iconSrc)}" alt="${escapeAttr(app.name)} icon" width="38" height="38" />
      <span class="wb-brand-text">
        <span class="wb-brand-name">${escapeHtml(app.name)}</span>
        <span class="wb-brand-meta">v${escapeHtml(app.versionName)} · ${escapeHtml(app.packageId)}</span>
      </span>
    </a>

    <nav class="wb-nav" aria-label="WakeUp Bell navigation">
      <a href="${escapeAttr(`${homeHref}#mission`)}"${pageType === 'home' ? ' aria-current="page"' : ''}>Mission Flow</a>
      <a href="${escapeAttr(`${homeHref}#features`)}">Capabilities</a>
      <a href="${escapeAttr(`${homeHref}#permissions`)}">Permissions</a>
      <a href="${escapeAttr(`${homeHref}#faq`)}">FAQ</a>
      <a href="${escapeAttr(privacyHref)}"${pageType === 'privacy' ? ' aria-current="page"' : ''}>Privacy</a>
      <a href="${escapeAttr(termsHref)}"${pageType === 'terms' ? ' aria-current="page"' : ''}>Terms</a>
    </nav>

    <div class="wb-header-actions">
      <a class="wb-btn wb-btn-primary wb-btn-sm" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
        ${buildPlayStoreIconSvg()}
        <span>Install v${escapeHtml(app.versionName)}</span>
      </a>
      <button type="button" class="wb-menu-btn" data-wb-menu-toggle aria-label="Toggle menu" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
  <div class="wb-mobile-drawer" data-wb-mobile-drawer>
    <nav aria-label="Mobile navigation">
      <a href="${escapeAttr(`${homeHref}#mission`)}">Mission Flow</a>
      <a href="${escapeAttr(`${homeHref}#features`)}">Capabilities</a>
      <a href="${escapeAttr(`${homeHref}#permissions`)}">Permissions &amp; Android 13–16</a>
      <a href="${escapeAttr(`${homeHref}#faq`)}">FAQ</a>
      <a href="${escapeAttr(privacyHref)}">Privacy Policy</a>
      <a href="${escapeAttr(termsHref)}">Terms &amp; Conditions</a>
      <a class="wb-btn wb-btn-primary" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
        ${buildPlayStoreIconSvg()}
        <span>Get WakeUp Bell · v${escapeHtml(app.versionName)}</span>
      </a>
    </nav>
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

  return `<footer class="wb-footer">
  <div class="wb-container">
    <div class="wb-footer-grid">
      <div>
        <strong style="font-family: var(--font-display); font-size: 1.05rem;">${escapeHtml(app.name)}</strong>
        <p style="margin: 0.35rem 0 0; font-size: 0.86rem; color: var(--wb-text-muted); max-width: 44ch;">
          Native Android anti-cheat QR smart alarm clock (<span class="wb-mono">${escapeHtml(app.packageId)}</span>, v${escapeHtml(app.versionName)}). Built and published by
          <a href="${escapeAttr(STUDIO_PUBLISHER.url)}" style="color: var(--wb-amber-hi); text-decoration: underline;" target="_blank" rel="noopener noreferrer">${escapeHtml(STUDIO_PUBLISHER.name)}</a>.
        </p>
      </div>
      <div class="wb-footer-links">
        <a href="${escapeAttr(homeHref)}">Overview</a>
        <a href="${escapeAttr(privacyHref)}">Privacy Policy</a>
        <a href="${escapeAttr(termsHref)}">Terms &amp; Conditions</a>
        <a href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">Google Play</a>
        <a href="${escapeAttr(whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp Support</a>
        <a href="${escapeAttr(STUDIO_PUBLISHER.url)}" target="_blank" rel="noopener noreferrer">LeoVantage Web Studio</a>
      </div>
    </div>
    <div class="wb-footer-copy">
      <span>© 2026 ${escapeHtml(STUDIO_PUBLISHER.name)} · ${escapeHtml(STUDIO_PUBLISHER.location)}</span>
      <span>Email: <a href="mailto:${escapeAttr(STUDIO_PUBLISHER.email)}">${escapeHtml(STUDIO_PUBLISHER.email)}</a> · WhatsApp Only: ${escapeHtml(STUDIO_PUBLISHER.whatsappDisplay)}</span>
    </div>
  </div>
</footer>`;
}

export function renderWakeUpBellHome(app, basePath = '') {
  const head = buildProductHead(app, 'home', basePath, WAKEUPBELL_FONTS);
  const stagesJson = escapeAttr(JSON.stringify(app.missionSteps));
  const specsHtml = app.heroSpecs
    .map(
      (s) => `<div class="wb-telemetry-cell">
        <span class="wb-telemetry-label">${escapeHtml(s.label)}</span>
        <span class="wb-telemetry-value">${escapeHtml(s.value)}</span>
      </div>`
    )
    .join('');

  const simTabsHtml = app.missionSteps
    .map(
      (st, idx) =>
        `<button type="button" class="wb-sim-tab${idx === 0 ? ' is-active' : ''}" data-stage-index="${idx}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">${escapeHtml(st.step)} · ${escapeHtml(
          idx === 0 ? 'Trigger' : idx === 1 ? 'QR Scan' : idx === 2 ? 'Shield' : 'Launch'
        )}</button>`
    )
    .join('');

  const featuresHtml = app.features
    .map(
      (f) => `<article class="wb-card" data-accent="${escapeAttr(f.accent || 'amber')}">
        <div class="wb-card-code">MODULE // ${escapeHtml(f.code)}</div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.desc)}</p>
      </article>`
    )
    .join('');

  const permsHtml = app.permissions
    .map(
      (p) => `<article class="wb-perm-item">
        <h3>${escapeHtml(p.name)}</h3>
        <p>${escapeHtml(p.purpose)}</p>
      </article>`
    )
    .join('');

  const changelogHtml = app.changelog
    .map(
      (rel) => `<article class="wb-release-card">
        <div class="wb-release-head">
          <span class="wb-release-ver">${escapeHtml(rel.version)}</span>
          <span class="wb-release-date">${escapeHtml(rel.date)}</span>
        </div>
        <ul>${rel.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
      </article>`
    )
    .join('');

  const faqHtml = app.faqs
    .map(
      (item, idx) => `<div class="wb-faq-item">
        <button type="button" class="wb-faq-q" data-wb-faq-btn aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="wb-faq-${idx}">
          <span>${escapeHtml(item.q)}</span>
          <span class="wb-faq-icon" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="wb-faq-a" id="wb-faq-${idx}"${idx === 0 ? '' : ' hidden'}>
          <p style="margin: 0;">${escapeHtml(item.a)}</p>
        </div>
      </div>`
    )
    .join('');

  const firstStage = app.missionSteps[0];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head}
</head>
<body>
  ${renderHeader(app, 'home', basePath)}

  <main>
    <section class="wb-hero" id="mission">
      <div class="wb-container wb-hero-grid">
        <div>
          <div class="wb-status-line">
            <span class="wb-status-dot" aria-hidden="true"></span>
            <span>NATIVE KOTLIN · ${escapeHtml(app.packageId)} · v${escapeHtml(app.versionName)}</span>
          </div>
          <h1 class="wb-h1">An alarm that refuses to stop until you <em>stand up and scan.</em></h1>
          <p class="wb-lead">${escapeHtml(app.tagline)} Engineered natively in Kotlin &amp; Jetpack Compose with CameraX + ML Kit on-device verification, anti-shake step &amp; motion missions, and 100% local on-device storage.</p>

          <div class="wb-cta-row">
            <a class="wb-btn wb-btn-primary" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
              ${buildPlayStoreIconSvg()}
              <span>Get WakeUp Bell · v${escapeHtml(app.versionName)}</span>
            </a>
            <a class="wb-btn wb-btn-ghost" href="${escapeAttr(app.whatsappBetaUrl)}" target="_blank" rel="noopener noreferrer">
              WhatsApp Support
            </a>
          </div>

          <p class="wb-beta-note">
            <strong>Release Status (v${escapeHtml(app.versionName)}):</strong> ${escapeHtml(app.betaNote)}
            <a href="${escapeAttr(app.whatsappBetaUrl)}" target="_blank" rel="noopener noreferrer">Message on WhatsApp →</a>
          </p>

          <div class="wb-telemetry-strip">
            ${specsHtml}
          </div>
        </div>

        <aside class="wb-console" data-wb-simulator data-stages="${stagesJson}" aria-label="Interactive Wake Mission Console">
          <div class="wb-console-top">
            <span class="wb-console-id">LIVE WAKE SIMULATOR // OLED</span>
            <span class="wb-console-pill" data-sim-pill>RINGING · LOCKED</span>
          </div>

          <div class="wb-clock-face">
            <div class="wb-clock-row">
              <div class="wb-clock-time">06:00<span>AM</span></div>
              <span class="wb-scan-badge" data-sim-scans>REQUIRED: 1 QR SCAN</span>
            </div>
            <div class="wb-ramp-row">
              <div class="wb-ramp-meta">
                <span>MEDIA3 AUDIO RAMP</span>
                <span data-sim-ramp-pct>RAMP 45% · LOCKED</span>
              </div>
              <div class="wb-ramp-track"><div class="wb-ramp-fill" data-sim-ramp></div></div>
            </div>
          </div>

          <div class="wb-sim-tabs" role="tablist" aria-label="Mission sequence stages">
            ${simTabsHtml}
          </div>

          <div class="wb-sim-stage" aria-live="polite">
            <div class="wb-sim-tag" data-sim-tag>${escapeHtml(firstStage.tag)}</div>
            <h2 class="wb-sim-title" data-sim-title>${escapeHtml(firstStage.title)}</h2>
            <p class="wb-sim-desc" data-sim-desc>${escapeHtml(firstStage.desc)}</p>
          </div>

          <div class="wb-sim-actions">
            <button type="button" class="wb-sim-btn wb-sim-btn--penalty" data-sim-snooze>Test Snooze (+1 Scan Penalty)</button>
            <button type="button" class="wb-sim-btn wb-sim-btn--scan" data-sim-scan>Verify Registered QR</button>
          </div>
        </aside>
      </div>
    </section>

    <section class="wb-section">
      <div class="wb-container">
        <div class="wb-section-head">
          <div>
            <p class="wb-eyebrow">INTERFACE ARCHITECTURE</p>
            <h2 class="wb-h2">OLED Nocturnal Precision for 5:30 AM Eyes</h2>
          </div>
          <span class="wb-mono" style="font-size: 0.8rem; color: var(--wb-text-muted);">JETPACK COMPOSE · MATERIAL 3 · ROOM DB</span>
        </div>
        <figure class="wb-showcase-frame" style="margin: 0;">
          <img src="${escapeAttr(app.screens[0].url)}" alt="${escapeAttr(app.screens[0].caption)}" width="1280" height="720" loading="lazy" />
          <figcaption class="wb-showcase-bar">
            <span>${escapeHtml(app.screens[0].caption)}</span>
            <span>Build v${escapeHtml(app.versionName)} (code ${escapeHtml(app.versionCode)}) · ${escapeHtml(app.minAndroid)}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="wb-section" id="features">
      <div class="wb-container">
        <div class="wb-section-head">
          <div>
            <p class="wb-eyebrow">SYSTEM CAPABILITIES</p>
            <h2 class="wb-h2">Engineered Against Every Half-Asleep Excuse</h2>
            <p class="wb-section-sub">Built for heavy sleepers, students, and early risers who need dependable physical wake verification without cloud bloat or ads.</p>
          </div>
        </div>
        <div class="wb-grid-3">
          ${featuresHtml}
        </div>
      </div>
    </section>

    <section class="wb-section" id="permissions">
      <div class="wb-container">
        <div class="wb-section-head">
          <div>
            <p class="wb-eyebrow">PRIVACY &amp; PERMISSIONS TRANSPARENCY</p>
            <h2 class="wb-h2">Every Android Permission Explained Plainly</h2>
          </div>
        </div>
        <div class="wb-two-col">
          <div class="wb-perm-list">
            ${permsHtml}
          </div>
          <aside class="wb-guide-box">
            <div class="wb-zero-seal">100% ON-DEVICE LOCAL PRIVACY</div>
            <h3>Android 13–16 Opt-In Anti-Cheat Setup</h3>
            <p>Core QR alarms work immediately without Accessibility. If you enable optional Anti-Force Close or No Power-Off guards on Android 13–16, Android protects Accessibility under Restricted Settings:</p>
            <ol class="wb-step-list">
              <li><span class="wb-step-num">01</span><span>Open <strong>App Info → WakeUp Bell</strong> and tap the top-right menu (⋮) → <strong>Allow restricted settings</strong>.</span></li>
              <li><span class="wb-step-num">02</span><span>Return to <strong>WakeUp Bell → Anti-Cheat Settings</strong> and toggle only the shields you want active while ringing.</span></li>
            </ol>
            <a class="wb-btn wb-btn-ghost wb-btn-sm" href="${escapeAttr(resolvePath(basePath, '/privacy'))}">Read Full Privacy Policy →</a>
          </aside>
        </div>
      </div>
    </section>

    <section class="wb-section" id="releases">
      <div class="wb-container">
        <div class="wb-section-head">
          <div>
            <p class="wb-eyebrow">RELEASE LOG</p>
            <h2 class="wb-h2">Latest Production Build: v${escapeHtml(app.versionName)}</h2>
          </div>
        </div>
        <div class="wb-changelog-grid">
          ${changelogHtml}
        </div>
      </div>
    </section>

    <section class="wb-section" id="faq">
      <div class="wb-container">
        <div class="wb-section-head">
          <div>
            <p class="wb-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
            <h2 class="wb-h2">Common Questions About WakeUp Bell</h2>
          </div>
        </div>
        <div class="wb-faq-list">
          ${faqHtml}
        </div>
      </div>
    </section>

    <section class="wb-section">
      <div class="wb-container">
        <div class="wb-cta-band">
          <div>
            <h2>Ready for mornings you actually keep?</h2>
            <p>Install WakeUp Bell v${escapeHtml(app.versionName)} on Android 8.0–16. Free, zero ads, and 100% offline on-device QR scanning.</p>
          </div>
          <div class="wb-cta-row">
            <a class="wb-btn wb-btn-primary" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
              ${buildPlayStoreIconSvg()}
              <span>Install on Google Play · v${escapeHtml(app.versionName)}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(app, basePath)}
  <script src="${escapeAttr(resolvePath(basePath, '/app.js'))}" defer></script>
</body>
</html>`;
}

export function renderWakeUpBellLegal(app, pageType, basePath = '') {
  const isPrivacy = pageType === 'privacy';
  const sections = isPrivacy ? app.privacySections : app.termsSections;
  const heading = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const intro = isPrivacy
    ? 'WakeUp Bell is an offline-first Android utility. This Privacy Policy explains how WakeUp Bell accesses, processes locally, stores, and deletes device data—including Camera input for QR/barcode missions, local accelerometer sensor input, Post-Alarm app selection, and optional anti-cheat permissions.'
    : 'Clear terms governing use of WakeUp Bell (com.wakelock.ai), wake-up missions, 30-second temporary mute, alarm hardware considerations, and optional anti-cheat protections.';
  const head = buildProductHead(app, pageType, basePath, WAKEUPBELL_FONTS);

  const tocHtml = sections
    .map((s, idx) => `<li><a href="#sec-${idx + 1}">${escapeHtml(s.title)}</a></li>`)
    .join('');

  const bodyHtml = sections
    .map(
      (s, idx) => `<section class="wb-legal-section" id="sec-${idx + 1}">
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

  <main class="wb-legal-wrap">
    <div class="wb-container">
      <div class="wb-legal-header">
        <p class="wb-eyebrow">${escapeHtml(app.name.toUpperCase())} · LEGAL DOCUMENTATION</p>
        <h1 class="wb-h1" style="font-size: clamp(1.9rem, 3.6vw, 2.7rem);">${escapeHtml(heading)}</h1>
        <p class="wb-lead" style="margin-bottom: 0;">${escapeHtml(intro)}</p>
        <div class="wb-legal-meta">
          <span class="wb-legal-chip">App: ${escapeHtml(app.name)}</span>
          <span class="wb-legal-chip">Package: ${escapeHtml(app.packageId)}</span>
          <span class="wb-legal-chip">Version: v${escapeHtml(app.versionName)}</span>
          <span class="wb-legal-chip">Effective: ${escapeHtml(app.effectiveDate)}</span>
        </div>
      </div>

      <div class="wb-legal-grid">
        <aside class="wb-legal-toc" aria-label="Document sections">
          <p class="wb-legal-toc-title">On This Page</p>
          <ul>${tocHtml}</ul>
          <div style="margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid var(--wb-border);">
            <a class="wb-btn wb-btn-ghost wb-btn-sm" style="width: 100%;" href="${escapeAttr(resolvePath(basePath, '/'))}">← Back to App</a>
          </div>
        </aside>
        <div class="wb-legal-body">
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
