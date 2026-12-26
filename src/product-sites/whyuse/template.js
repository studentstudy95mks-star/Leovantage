/**
 * Why Use — HTML Template Generator (Home, Privacy Policy, Terms & Conditions)
 * Theme: Kanso Swiss-Editorial Wellbeing (Zero gradients, zero neon, zero purple, zero blur)
 */

import { STUDIO_PUBLISHER } from '../../data/productSitesData.js';
import {
  buildPlayStoreIconSvg,
  buildProductHead,
  escapeAttr,
  escapeHtml,
  resolvePath
} from '../shared/seoHead.js';

const WHYUSE_FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />';

function renderHeader(app, pageType, basePath) {
  const homeHref = resolvePath(basePath, '/');
  const privacyHref = resolvePath(basePath, '/privacy');
  const termsHref = resolvePath(basePath, '/terms');
  const iconSrc = resolvePath(basePath, '/app-icon-512.png');

  return `<header class="wu-header">
  <div class="wu-container wu-header-inner">
    <a class="wu-brand" href="${escapeAttr(homeHref)}">
      <img class="wu-brand-icon" src="${escapeAttr(iconSrc)}" alt="${escapeAttr(app.name)} app icon" width="36" height="36" />
      <span class="wu-brand-name">${escapeHtml(app.name)}</span>
      <span class="wu-brand-ver">v${escapeHtml(app.versionName)}</span>
    </a>

    <nav class="wu-nav" aria-label="Why Use navigation">
      <a href="${escapeAttr(`${homeHref}#pause-demo`)}"${pageType === 'home' ? ' aria-current="page"' : ''}>Breath Pause</a>
      <a href="${escapeAttr(`${homeHref}#surgical`)}">Surgical Block</a>
      <a href="${escapeAttr(`${homeHref}#walkthrough`)}">Screens</a>
      <a href="${escapeAttr(`${homeHref}#permissions`)}">Zero-Network Audit</a>
      <a href="${escapeAttr(privacyHref)}"${pageType === 'privacy' ? ' aria-current="page"' : ''}>Privacy</a>
      <a href="${escapeAttr(termsHref)}"${pageType === 'terms' ? ' aria-current="page"' : ''}>Terms</a>
    </nav>

    <div class="wu-header-actions">
      <a class="wu-btn wu-btn-ink wu-btn-sm" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
        ${buildPlayStoreIconSvg()}
        <span>Google Play · v${escapeHtml(app.versionName)}</span>
      </a>
      <button type="button" class="wu-menu-btn" data-wu-menu-toggle aria-label="Toggle menu" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
  <div class="wu-mobile-drawer" data-wu-mobile-drawer>
    <nav aria-label="Mobile navigation">
      <a href="${escapeAttr(`${homeHref}#pause-demo`)}">Mindful Breath Pause</a>
      <a href="${escapeAttr(`${homeHref}#surgical`)}">Surgical Block Mode</a>
      <a href="${escapeAttr(`${homeHref}#walkthrough`)}">Product Screens</a>
      <a href="${escapeAttr(`${homeHref}#permissions`)}">Permissions &amp; Privacy</a>
      <a href="${escapeAttr(privacyHref)}">Privacy Policy</a>
      <a href="${escapeAttr(termsHref)}">Terms &amp; Conditions</a>
      <a class="wu-btn wu-btn-ink" style="margin-top: 0.65rem;" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
        ${buildPlayStoreIconSvg()}
        <span>Download Why Use · v${escapeHtml(app.versionName)}</span>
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

  return `<footer class="wu-footer">
  <div class="wu-container">
    <div class="wu-footer-top">
      <div>
        <strong style="font-family: var(--font-display); font-size: 1.05rem;">${escapeHtml(app.name)}</strong>
        <p style="margin: 0.35rem 0 0; font-size: 0.87rem; color: var(--wu-body); max-width: 48ch;">
          Privacy-first Android digital wellbeing &amp; Reels/Shorts shield (<span class="wu-mono">${escapeHtml(app.packageId)}</span>, v${escapeHtml(app.versionName)}). Built by
          <a href="${escapeAttr(STUDIO_PUBLISHER.url)}" style="color: var(--wu-rust); font-weight: 600; text-decoration: underline;" target="_blank" rel="noopener noreferrer">${escapeHtml(STUDIO_PUBLISHER.name)}</a>.
        </p>
      </div>
      <div class="wu-footer-links">
        <a href="${escapeAttr(homeHref)}">Overview</a>
        <a href="${escapeAttr(privacyHref)}">Privacy Policy</a>
        <a href="${escapeAttr(termsHref)}">Terms &amp; Conditions</a>
        <a href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">Google Play</a>
        <a href="${escapeAttr(whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp Support</a>
        <a href="${escapeAttr(STUDIO_PUBLISHER.url)}" target="_blank" rel="noopener noreferrer">LeoVantage Web Studio</a>
      </div>
    </div>
    <div class="wu-footer-bottom">
      <span>© 2026 ${escapeHtml(STUDIO_PUBLISHER.name)} · ${escapeHtml(STUDIO_PUBLISHER.location)}</span>
      <span>Email: <a href="mailto:${escapeAttr(STUDIO_PUBLISHER.email)}">${escapeHtml(STUDIO_PUBLISHER.email)}</a> · WhatsApp Only: ${escapeHtml(STUDIO_PUBLISHER.whatsappDisplay)}</span>
    </div>
  </div>
</footer>`;
}

export function renderWhyUseHome(app, basePath = '') {
  const head = buildProductHead(app, 'home', basePath, WHYUSE_FONTS);

  const ledgerHtml = app.heroSpecs
    .map(
      (s) => `<div class="wu-ledger-cell">
        <span class="wu-ledger-k">${escapeHtml(s.label)}</span>
        <span class="wu-ledger-v">${escapeHtml(s.value)}</span>
      </div>`
    )
    .join('');

  const keptOpenHtml = app.surgicalCompare.keptOpen
    .map((item) => `<li><span class="wu-mark wu-mark--open" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
    .join('');

  const blockedHtml = app.surgicalCompare.blocked
    .map((item) => `<li><span class="wu-mark wu-mark--block" aria-hidden="true">×</span><span>${escapeHtml(item)}</span></li>`)
    .join('');

  const platesHtml = app.screens
    .map(
      (s) => `<figure class="wu-plate">
        <button type="button" class="wu-plate-btn" data-wu-open-img="${escapeAttr(s.url)}" data-wu-open-title="${escapeAttr(`${s.title} — ${s.caption}`)}">
          <img src="${escapeAttr(s.url)}" alt="${escapeAttr(`${s.title} — ${s.caption}`)}" width="960" height="600" loading="lazy" />
        </button>
        <figcaption class="wu-plate-cap">
          <strong>${escapeHtml(s.title)}</strong>
          <span>${escapeHtml(s.caption)}</span>
        </figcaption>
      </figure>`
    )
    .join('');

  const featuresHtml = app.features
    .map(
      (f) => `<article class="wu-feature">
        <div class="wu-feature-num">${escapeHtml(f.code)} / FEATURE</div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.desc)}</p>
      </article>`
    )
    .join('');

  const permRowsHtml = app.permissions
    .map(
      (p) => `<tr>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.purpose)}</td>
      </tr>`
    )
    .join('');

  const changelogHtml = app.changelog
    .map(
      (rel) => `<article class="wu-release">
        <div class="wu-release-top">
          <strong class="wu-mono" style="color: var(--wu-rust);">${escapeHtml(rel.version)}</strong>
          <span class="wu-mono" style="font-size: 0.78rem; color: var(--wu-muted);">${escapeHtml(rel.date)}</span>
        </div>
        <ul>${rel.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
      </article>`
    )
    .join('');

  const faqHtml = app.faqs
    .map(
      (item, idx) => `<div class="wu-faq-item">
        <button type="button" class="wu-faq-q" data-wu-faq-btn aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="wu-faq-${idx}">
          <span>${escapeHtml(item.q)}</span>
          <span class="wu-faq-icon wu-mono" aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="wu-faq-a" id="wu-faq-${idx}"${idx === 0 ? '' : ' hidden'}>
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
    <section class="wu-hero">
      <div class="wu-container">
        <div class="wu-hero-inner">
          <div class="wu-catalog-tag">
            <span>VERIFIED ZERO INTERNET PERMISSION</span>
            <span>·</span>
            <span>${escapeHtml(app.packageId)}</span>
            <span>·</span>
            <span>v${escapeHtml(app.versionName)}</span>
          </div>

          <h1 class="wu-h1">Pause before the <span>scroll</span> starts.</h1>
          <p class="wu-lead">${escapeHtml(app.tagline)} Built for Android 8.0–16 without cloud accounts, ad networks, or tracking SDKs.</p>

          <div class="wu-cta-row">
            <a class="wu-btn wu-btn-rust" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
              ${buildPlayStoreIconSvg()}
              <span>Download Why Use · v${escapeHtml(app.versionName)}</span>
            </a>
            <a class="wu-btn wu-btn-paper" href="${escapeAttr(app.whatsappBetaUrl)}" target="_blank" rel="noopener noreferrer">
              Request Early Beta Access (WhatsApp)
            </a>
          </div>

          <p class="wu-beta-strip">
            <strong>Current Release (v${escapeHtml(app.versionName)}):</strong> ${escapeHtml(app.betaNote)}
            <a href="${escapeAttr(app.whatsappBetaUrl)}" target="_blank" rel="noopener noreferrer">Message on WhatsApp →</a>
          </p>

          <div class="wu-ledger">
            ${ledgerHtml}
          </div>
        </div>
      </div>
    </section>

    <section class="wu-section wu-section-alt" id="pause-demo">
      <div class="wu-container">
        <p class="wu-eyebrow">INTERACTIVE DEMONSTRATION</p>
        <h2 class="wu-h2">Experience the 5-Second Breath Pause</h2>
        <p class="wu-sub">Most mindless opens happen on autopilot. Try the exact two-step interception Why Use displays locally before a distracting app opens.</p>

        <div class="wu-bench" data-wu-bench>
          <div class="wu-bench-left">
            <span class="wu-mono" style="font-size: 0.74rem; color: var(--wu-muted); margin-bottom: 0.5rem;">STEP 01 → STEP 02</span>
            <h3 style="font-family: var(--font-display); font-size: 1.35rem; margin: 0 0 0.6rem;">Calm friction beats harsh lockouts</h3>
            <p style="margin: 0 0 1.25rem; color: var(--wu-body); font-size: 0.94rem;">Instead of noisy guilt alerts, Why Use gives your conscious attention five quiet seconds to breathe—then asks for a concrete intention and time cap before entering.</p>
            <div>
              <button type="button" class="wu-btn wu-btn-ink" data-wu-start>Simulate Opening Instagram →</button>
            </div>
          </div>

          <div class="wu-bench-right" aria-live="polite">
            <div data-wu-state="idle">
              <p class="wu-mono" style="font-size: 0.75rem; color: var(--wu-muted); margin: 0 0 0.5rem;">STANDBY · ON-DEVICE DETECTOR READY</p>
              <p style="font-size: 0.96rem; color: var(--wu-body); max-width: 34ch; margin: 0;">Press <strong>Simulate Opening Instagram</strong> to preview the quiet 5-second Mindful Breath Pause and Intention Gatekeeper.</p>
            </div>

            <div data-wu-state="breath" hidden>
              <div class="wu-breath-ring" data-wu-ring>
                <span class="wu-breath-count" data-wu-count>5</span>
                <span class="wu-breath-label" data-wu-phase>INHALE SLOWLY</span>
              </div>
              <p style="margin: 0; font-size: 0.92rem; color: var(--wu-body);">Before Instagram opens, take one quiet breath.</p>
            </div>

            <div class="wu-gate-card" data-wu-state="gate" hidden>
              <p class="wu-mono" style="font-size: 0.72rem; color: var(--wu-rust); margin: 0 0 0.35rem;">INTENTION GATEKEEPER</p>
              <h4 class="wu-gate-title">Why are you opening Instagram right now?</h4>
              <p style="margin: 0; font-size: 0.86rem; color: var(--wu-body);">Choose a deliberate session cap or close the app immediately.</p>
              <div class="wu-gate-chips">
                <button type="button" class="wu-chip" data-wu-choice data-wu-msg="Approved: 3-minute DM session with Surgical Reels Block active. You will be gently nudged out when 3 minutes end.">Reply to a DM (3 min)</button>
                <button type="button" class="wu-chip" data-wu-choice data-wu-msg="Approved: 5-minute deliberate check. Infinite Reels feed remains intercepted locally.">Check 1 Update (5 min)</button>
                <button type="button" class="wu-chip" data-wu-choice data-wu-msg="Session skipped. Closed cleanly—average mindless session avoided: ~22 minutes reclaimed.">Actually, Close App</button>
              </div>
              <div class="wu-gate-outcome" data-wu-outcome hidden></div>
              <div style="margin-top: 0.9rem;">
                <button type="button" class="wu-btn wu-btn-paper wu-btn-sm" data-wu-reset>Reset Preview</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="wu-section" id="surgical">
      <div class="wu-container">
        <p class="wu-eyebrow">SURGICAL BLOCK MODE</p>
        <h2 class="wu-h2">Keep the useful app. Block the slot-machine feed.</h2>
        <p class="wu-sub">You shouldn't have to delete Instagram or YouTube just to escape algorithmic short-form loops. Why Use intercepts specific sub-feeds locally on your phone.</p>

        <div class="wu-surgical-grid">
          <div class="wu-surgical-col">
            <div class="wu-surgical-head wu-surgical-head--open">
              <span>Kept Open &amp; Accessible</span>
              <span>ALLOWED</span>
            </div>
            <ul class="wu-surgical-list">
              ${keptOpenHtml}
            </ul>
          </div>
          <div class="wu-surgical-col">
            <div class="wu-surgical-head wu-surgical-head--block">
              <span>Surgically Intercepted</span>
              <span>BLOCKED</span>
            </div>
            <ul class="wu-surgical-list">
              ${blockedHtml}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="wu-section wu-section-alt" id="walkthrough">
      <div class="wu-container">
        <p class="wu-eyebrow">PRODUCT WALKTHROUGH</p>
        <h2 class="wu-h2">Six Calm Screens, Zero Visual Noise</h2>
        <p class="wu-sub">Click any plate below to inspect the interface full-size. Every screen is built in native Kotlin and Jetpack Compose.</p>

        <div class="wu-plates">
          ${platesHtml}
        </div>
      </div>
    </section>

    <section class="wu-section">
      <div class="wu-container">
        <p class="wu-eyebrow">COMPLETE TOOLSET</p>
        <h2 class="wu-h2">Designed for Calm Habits, Not Surveillance</h2>
        <p class="wu-sub">Every feature executes on-device with minimal battery impact and complete transparency.</p>
        <div class="wu-grid-3">
          ${featuresHtml}
        </div>
      </div>
    </section>

    <section class="wu-section wu-section-alt" id="permissions">
      <div class="wu-container">
        <p class="wu-eyebrow">MANIFEST-LEVEL PRIVACY AUDIT</p>
        <h2 class="wu-h2">Zero Internet Permission. Every API Disclosed.</h2>
        <p class="wu-sub">Because Why Use omits <code>android.permission.INTERNET</code> entirely, Android itself prevents the app from sending your screen-time logs or Accessibility events anywhere.</p>

        <table class="wu-perm-table">
          <thead>
            <tr>
              <th>Android Permission / API</th>
              <th>Exact On-Device Purpose</th>
            </tr>
          </thead>
          <tbody>
            ${permRowsHtml}
          </tbody>
        </table>

        <div style="margin-top: 1.25rem;">
          <a class="wu-btn wu-btn-paper wu-btn-sm" href="${escapeAttr(resolvePath(basePath, '/privacy'))}">Read Official Privacy Policy (Accessibility Disclosure) →</a>
        </div>
      </div>
    </section>

    <section class="wu-section" id="releases">
      <div class="wu-container">
        <p class="wu-eyebrow">VERSION HISTORY</p>
        <h2 class="wu-h2">Release Notes — Currently v${escapeHtml(app.versionName)}</h2>
        <div class="wu-changelog-grid">
          ${changelogHtml}
        </div>
      </div>
    </section>

    <section class="wu-section wu-section-alt" id="faq">
      <div class="wu-container">
        <p class="wu-eyebrow">QUESTIONS &amp; ANSWERS</p>
        <h2 class="wu-h2">Frequently Asked Questions</h2>
        <div class="wu-faq-list">
          ${faqHtml}
        </div>
      </div>
    </section>

    <section class="wu-section">
      <div class="wu-container" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem;">
        <div>
          <h2 class="wu-h2" style="margin-bottom: 0.4rem;">Reclaim quiet attention on Android.</h2>
          <p style="margin: 0; color: var(--wu-body); max-width: 54ch;">Why Use v${escapeHtml(app.versionName)} (${escapeHtml(app.packageId)}) — Free, zero ads, and strictly zero internet permission.</p>
        </div>
        <a class="wu-btn wu-btn-rust" href="${escapeAttr(app.playStoreUrl)}" target="_blank" rel="noopener noreferrer">
          ${buildPlayStoreIconSvg()}
          <span>Get Why Use · v${escapeHtml(app.versionName)}</span>
        </a>
      </div>
    </section>
  </main>

  <div class="wu-lightbox" data-wu-lightbox role="dialog" aria-modal="true" aria-label="Full screen preview" hidden>
    <div class="wu-lightbox-bar">
      <span data-wu-lb-title style="font-size: 0.9rem;"></span>
      <button type="button" class="wu-lightbox-close" data-wu-lb-close>Close [ESC]</button>
    </div>
    <img class="wu-lightbox-img" data-wu-lb-img src="" alt="" />
  </div>

  ${renderFooter(app, basePath)}
  <script src="${escapeAttr(resolvePath(basePath, '/app.js'))}" defer></script>
</body>
</html>`;
}

export function renderWhyUseLegal(app, pageType, basePath = '') {
  const isPrivacy = pageType === 'privacy';
  const sections = isPrivacy ? app.privacySections : app.termsSections;
  const heading = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const intro = isPrivacy
    ? 'Why Use (com.why.wellbeing) is engineered with zero internet permission. This official policy includes our full Google Play AccessibilityService API disclosure.'
    : 'Terms and conditions governing use of Why Use (com.why.wellbeing), digital wellbeing disclosures, and optional strict mode protections.';
  const head = buildProductHead(app, pageType, basePath, WHYUSE_FONTS);

  const tocHtml = sections
    .map((s, idx) => `<li><a href="#sec-${idx + 1}">${escapeHtml(s.title)}</a></li>`)
    .join('');

  const bodyHtml = sections
    .map(
      (s, idx) => `<section class="wu-legal-sec" id="sec-${idx + 1}">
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

  <main class="wu-legal-wrap">
    <div class="wu-container">
      <div class="wu-legal-head">
        <p class="wu-eyebrow">${escapeHtml(app.name.toUpperCase())} · OFFICIAL LEGAL DOCUMENT</p>
        <h1 class="wu-h1" style="font-size: clamp(1.9rem, 3.6vw, 2.7rem);">${escapeHtml(heading)}</h1>
        <p style="margin: 0; color: var(--wu-body); max-width: 68ch;">${escapeHtml(intro)}</p>
        <div class="wu-legal-meta">
          <span>App: ${escapeHtml(app.name)}</span>
          <span>Package: ${escapeHtml(app.packageId)}</span>
          <span>Version: v${escapeHtml(app.versionName)}</span>
          <span>Effective: ${escapeHtml(app.effectiveDate)}</span>
        </div>
      </div>

      <div class="wu-legal-grid">
        <aside class="wu-legal-toc" aria-label="Document sections">
          <strong class="wu-mono" style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--wu-rust);">Contents</strong>
          <ul>${tocHtml}</ul>
          <div style="margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid var(--wu-rule);">
            <a class="wu-btn wu-btn-paper wu-btn-sm" style="width: 100%;" href="${escapeAttr(resolvePath(basePath, '/'))}">← Back to Why Use</a>
          </div>
        </aside>
        <div class="wu-legal-body">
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
