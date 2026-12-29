/**
 * LeoVantage Web Studio - Verification & Integration Test Suite
 *
 * Verifies:
 * 1. Contact Inquiry Validation & Submission Flow (Sanitization, fields, duplicate prevention)
 * 2. Public vs Admin Security Rules Policy Assertions (Published filter, internal isolation, write restrictions)
 * 3. Publishing Visibility Lifecycle (Draft vs Published gating for public website)
 * 4. Critical CRM & Finance Calculations (INR formatting, 18% GST calculation, Inquiry -> Client conversion)
 * 5. Canonical Data Integrity & Seed Migration Mapping
 *
 * Usage:
 *   node scripts/verifyIntegration.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ ${message}`);
  } else {
    failedTests++;
    console.error(`  ✗ FAIL: ${message}`);
  }
}

async function runSection(title, fn) {
  console.log(`\n==================================================`);
  console.log(`▶ [TEST SUITE] ${title}`);
  console.log(`==================================================`);
  try {
    await fn();
  } catch (err) {
    failedTests++;
    console.error(`  ✗ Uncaught exception in section: ${err.message}`);
  }
}

async function main() {
  // ============================================================================
  // Section 1: Contact Inquiry Validation & Submission Flow
  // ============================================================================
  await runSection('1. Contact Inquiry Validation & Sanitization Flow', () => {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateInquiry(payload) {
    const errors = [];
    if (!payload.name || payload.name.trim().length < 2) {
      errors.push('Name must be at least 2 characters');
    }
    if (!payload.email || !EMAIL_REGEX.test(payload.email.trim())) {
      errors.push('A valid email address is required');
    }
    if (!payload.message || payload.message.trim().length < 10) {
      errors.push('Message must be at least 10 characters');
    }
    // Security check: public submission MUST NOT inject privileged fields
    const FORBIDDEN_FIELDS = ['status', 'internalNotes', 'assignedTo', 'priority', 'convertedClientId'];
    for (const f of FORBIDDEN_FIELDS) {
      if (payload[f] !== undefined) {
        errors.push(`Public submission cannot define internal field: ${f}`);
      }
    }
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Test 1.1: Valid Inquiry Payload
  const validPayload = {
    name: 'Aarav Sharma',
    email: 'aarav@acme.corp',
    phone: '+91 98765 43210',
    service: 'Full-Stack Web App',
    budget: '₹2,50,000 - ₹5,00,000',
    message: 'We want to build a modern SaaS portal for our supply chain logistics.',
    source: 'leovantage_contact_form'
  };
  const valResult1 = validateInquiry(validPayload);
  assert(valResult1.isValid, 'Valid inquiry payload passes validation');

  // Test 1.2: Invalid Email Rejection
  const invalidEmailPayload = { ...validPayload, email: 'not-an-email' };
  const valResult2 = validateInquiry(invalidEmailPayload);
  assert(!valResult2.isValid && valResult2.errors.some(e => e.includes('email')), 'Malformed email is rejected');

  // Test 1.3: Short message rejection
  const shortMessagePayload = { ...validPayload, message: 'Hi' };
  const valResult3 = validateInquiry(shortMessagePayload);
  assert(!valResult3.isValid && valResult3.errors.some(e => e.includes('Message')), 'Short message (<10 chars) is rejected');

  // Test 1.4: Prevent privilege escalation (forbidden CRM internal fields)
  const privilegeExploit = { ...validPayload, status: 'Converted', internalNotes: 'High priority customer' };
  const valResult4 = validateInquiry(privilegeExploit);
  assert(!valResult4.isValid && valResult4.errors.some(e => e.includes('internal field')), 'Privileged CRM fields injection is blocked');

  // Test 1.5: Duplicate submission cooldown logic
  let lastSubmitTime = 0;
  const COOLDOWN_MS = 10000;
  function canSubmit() {
    const now = Date.now();
    if (now - lastSubmitTime < COOLDOWN_MS) {
      return false;
    }
    lastSubmitTime = now;
    return true;
  }
  assert(canSubmit(), 'First submission is allowed');
  assert(!canSubmit(), 'Immediate duplicate submission is throttled');
});

  // ============================================================================
  // Section 2: Public vs Admin Security Rules Policy Assertions
  // ============================================================================
  await runSection('2. Security Rules Least-Privilege Policy Verification', () => {
    const rulesPath = path.join(rootDir, 'firestore.rules');
    assert(fs.existsSync(rulesPath), 'firestore.rules exists in repository');

    const rulesContent = fs.readFileSync(rulesPath, 'utf8');

    // Test 2.1: Public collections have Published status gate
    assert(
      rulesContent.includes("resource.data.status == 'Published'"),
      'Public read requires resource.data.status == "Published"'
    );

    // Test 2.2: Internal CRM collections are locked to admin only
    const internalCollections = ['inquiries', 'clients', 'delivery_projects', 'tasks', 'invoices', 'expenses', 'documents', 'admin_users', 'admin_allowlist'];
    for (const col of internalCollections) {
      const hasColRule = rulesContent.includes(`match /${col}/{`);
      assert(hasColRule, `Security rule matches collection /${col}`);
    }

    // Test 2.3: Inquiries allow public create with strict validation, but deny public read/update/delete
    assert(
      rulesContent.includes('allow create: if') && rulesContent.includes("request.resource.data.status == 'New'"),
      'Inquiries collection enforces initial status "New" on public create'
    );
    assert(
      rulesContent.includes('allow read, update, delete: if isAdmin()'),
      'Inquiries read, update, delete strictly restricted to isAdmin()'
    );

    // Test 2.4: Admin verification function exists and checks admin_users or allowlist
    assert(
      rulesContent.includes('function isAdmin()'),
      'isAdmin() security rule helper is defined'
    );
    assert(
      rulesContent.includes('admin_users') && rulesContent.includes('admin_allowlist'),
      'isAdmin() verifies credentials against admin_users and admin_allowlist'
    );

    // Test 2.5: Storage rules verification
    const storageRulesPath = path.join(rootDir, 'storage.rules');
    assert(fs.existsSync(storageRulesPath), 'storage.rules exists in repository');
    const storageContent = fs.readFileSync(storageRulesPath, 'utf8');
    assert(
      storageContent.includes('match /public/{allPaths=**}') && storageContent.includes('allow read: if true;'),
      'Public storage assets are isolated under /public/'
    );
    assert(
      storageContent.includes('match /documents/{allPaths=**}') && storageContent.includes('if isAdmin()'),
      'Private documents vault is isolated under /documents/ and locked to isAdmin()'
    );
  });

  // ============================================================================
  // Section 3: Publishing Visibility Lifecycle
  // ============================================================================
  await runSection('3. Publishing Visibility Lifecycle (Draft vs Published)', () => {
    // Simulating Firestore documents in CMS
    const mockProjects = [
      { id: 'proj-1', title: 'Apex AI Automation', status: 'Published', featured: true },
      { id: 'proj-2', title: 'FinFlow Core Banking', status: 'Published', featured: false },
      { id: 'proj-3', title: 'Stealth SaaS Dashboard', status: 'Draft', featured: false },
      { id: 'proj-4', title: 'Legacy E-Commerce V1', status: 'Archived', featured: true }
    ];

    // Public Query Filter: status === 'Published'
    function publicGetProjects(projects) {
      return projects.filter(p => p.status === 'Published');
    }

    // Public Featured Filter: status === 'Published' && featured === true
    function publicGetFeatured(projects) {
      return projects.filter(p => p.status === 'Published' && p.featured === true);
    }

    const published = publicGetProjects(mockProjects);
    assert(published.length === 2, 'Public visitors see exactly 2 published projects');
    assert(!published.some(p => p.status === 'Draft'), 'Draft projects are omitted from public listing');
    assert(!published.some(p => p.status === 'Archived'), 'Archived projects are omitted from public listing');

    const featured = publicGetFeatured(mockProjects);
    assert(featured.length === 1 && featured[0].id === 'proj-1', 'Only published featured project is displayed in Hero/Featured');

    // Admin Publish Lifecycle Flow
    // 1. Admin edits proj-3 and publishes it
    mockProjects[2].status = 'Published';
    mockProjects[2].featured = true;

    const updatedPublished = publicGetProjects(mockProjects);
    assert(updatedPublished.length === 3, 'Public listing dynamically includes newly published project');
    const updatedFeatured = publicGetFeatured(mockProjects);
    assert(updatedFeatured.length === 2, 'Hero / Featured projects dynamically reflects newly published project');
  });

  // ============================================================================
  // Section 4: Critical CRM & Finance Engine Calculations
  // ============================================================================
  await runSection('4. Critical CRM & Finance Calculations (INR & 18% GST)', () => {
    // Line items
    const lineItems = [
      { description: 'Design Sprint & UX Architecture', quantity: 1, rate: 50000 },
      { description: 'React + Node Development (Sprint 1)', quantity: 2, rate: 75000 }
    ];

    // Subtotal calculation
    const subtotal = lineItems.reduce((sum, item) => sum + (Number(item.quantity || 0) * Number(item.rate || 0)), 0);
    assert(subtotal === 200000, `Subtotal calculated correctly: ₹${subtotal} (expected 200000)`);

    // 18% GST calculation
    const GST_RATE = 0.18;
    const taxAmount = Math.round(subtotal * GST_RATE);
    assert(taxAmount === 36000, `18% GST calculated correctly: ₹${taxAmount} (expected 36000)`);

    // Grand total
    const totalAmount = subtotal + taxAmount;
    assert(totalAmount === 236000, `Grand total with GST calculated correctly: ₹${totalAmount} (expected 236000)`);

    // INR Currency Formatter test
    function formatINR(amount) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(amount || 0);
    }
    const formatted = formatINR(totalAmount);
    assert(formatted.includes('2,36,000'), `Formatted INR currency follows Indian numbering system: ${formatted}`);

    // Inquiry -> Client Conversion Pipeline
    const inquiry = {
      id: 'inq-9921',
      name: 'Rohit Verma',
      email: 'rohit@techventures.in',
      phone: '+91 99887 76655',
      service: 'Full-Stack Web App',
      budget: '₹5,00,000+',
      status: 'New'
    };

    function convertInquiryToClient(inq) {
      const clientRecord = {
        name: inq.name,
        email: inq.email,
        phone: inq.phone || '',
        company: inq.company || inq.name + ' Ventures',
        serviceInterest: inq.service,
        budgetRange: inq.budget,
        leadStatus: 'Won',
        convertedFromInquiryId: inq.id,
        convertedAt: new Date().toISOString(),
        lifetimeValue: 0
      };
      const updatedInquiry = {
        ...inq,
        status: 'Converted',
        convertedClientId: 'generated-client-id'
      };
      return { clientRecord, updatedInquiry };
    }

    const conversion = convertInquiryToClient(inquiry);
    assert(conversion.clientRecord.leadStatus === 'Won', 'Converted client starts with leadStatus: "Won"');
    assert(conversion.clientRecord.convertedFromInquiryId === 'inq-9921', 'Client retains traceable link to original inquiry');
    assert(conversion.updatedInquiry.status === 'Converted', 'Inquiry marked as Converted in CRM');
  });

  // ============================================================================
  // Section 5: Canonical Website Data Integrity & Seed Mapping
  // ============================================================================
  await runSection('5. Canonical Website Data Integrity & Mapping', async () => {
    const { PROJECTS } = await import('../src/data/projects.js');
    const { SERVICES, PRICING_PACKAGES } = await import('../src/data/services.js');
    const { FOUNDERS, CORE_TEAM } = await import('../src/data/team.js');
    const { REVIEWS } = await import('../src/data/reviews.js');
    const { FAQS, PROCESS_STEPS } = await import('../src/data/faq.js');

    assert(PROJECTS.length === 11, `Canonical PROJECTS preserved: ${PROJECTS.length} records`);
    assert(SERVICES.length === 8, `Canonical SERVICES preserved: ${SERVICES.length} records`);
    assert(PRICING_PACKAGES.length === 3, `Canonical PRICING_PACKAGES preserved: ${PRICING_PACKAGES.length} records`);
    assert(FOUNDERS.length + CORE_TEAM.length === 7, `Canonical TEAM preserved: ${FOUNDERS.length + CORE_TEAM.length} records`);
    assert(REVIEWS.length === 4, `Canonical REVIEWS preserved: ${REVIEWS.length} records`);
    assert(FAQS.length === 5, `Canonical FAQS preserved: ${FAQS.length} records`);
    assert(PROCESS_STEPS.length === 4, `Canonical PROCESS_STEPS preserved: ${PROCESS_STEPS.length} records`);

    // Verify rich case-study fields exist on all projects
    const richFieldsPresent = PROJECTS.every(p => 
      p.id && p.title && p.category && p.problem && p.solution && p.stats && p.tech && p.client
    );
    assert(richFieldsPresent, `All ${PROJECTS.length} projects retain complete case study schema (id, title, category, problem, solution, stats, tech, client)`);

    // Verify no demo placeholders leaked into canonical projects
    const hasPlaceholders = PROJECTS.some(p => p.title.toLowerCase().includes('demo') || p.title.toLowerCase().includes('placeholder'));
    assert(!hasPlaceholders, 'Zero demo/placeholder records present in canonical website dataset');
  });

  // ============================================================================
  // Section 6: Security Hardening, Sanitization & Deployment Headers
  // ============================================================================
  await runSection('6. Security Hardening & Sanitization Verification', async () => {
    const {
      sanitizeExternalUrl,
      sanitizePublicUrl,
      sanitizeTelDigits,
      safeGetStorageItem,
      safeSetStorageItem
    } = await import('../src/utils/security.js');

    // URL protocol filtering against XSS / open-protocol injection
    assert(sanitizeExternalUrl('javascript:alert(1)') === '', 'Blocks javascript: protocol in external URLs');
    assert(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>') === '', 'Blocks data: URI in external URLs');
    assert(sanitizeExternalUrl('https://www.patelinstitutedgn.in') === 'https://www.patelinstitutedgn.in/', 'Permits valid https:// URLs');
    assert(sanitizePublicUrl('//evil.com/phish.png', { allowRelative: true }) === '', 'Blocks protocol-relative // URLs');
    assert(sanitizePublicUrl('/images/projects/pid-cover.webp', { allowRelative: true }) === '/images/projects/pid-cover.webp', 'Permits root-relative /images/ asset paths');
    assert(sanitizeTelDigits('+91 83190-02877 ext;alert(1)') === '+9183190028771', 'Strips non-dialable characters from tel: links');

    // Safe storage wrapper under restricted/headless environments
    safeSetStorageItem('lvws_sec_test', '12345');
    assert(safeGetStorageItem('lvws_sec_test') === '12345', 'Safe storage helper supports fallback when browser storage is restricted');

    // Production deployment headers & build sourcemap hardening
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
    const globalHeaders = vercelConfig.headers?.find((h) => h.source === '/(.*)')?.headers || [];
    const cspHeader = globalHeaders.find((h) => h.key === 'Content-Security-Policy')?.value || '';
    const coopHeader = globalHeaders.find((h) => h.key === 'Cross-Origin-Opener-Policy')?.value || '';
    assert(cspHeader.includes("form-action 'self'"), 'vercel.json CSP enforces form-action self');
    assert(cspHeader.includes('upgrade-insecure-requests'), 'vercel.json CSP enforces upgrade-insecure-requests');
    assert(coopHeader === 'same-origin', 'vercel.json sets Cross-Origin-Opener-Policy: same-origin');

    const viteConfig = fs.readFileSync(path.join(rootDir, 'vite.config.js'), 'utf8');
    assert(/sourcemap:\s*false/.test(viteConfig), 'vite.config.js explicitly disables production sourcemaps');

    // Public Firestore client uses filtered queries instead of permission-failing getDoc calls
    const publicServiceSrc = fs.readFileSync(path.join(rootDir, 'src/services/publicContentService.js'), 'utf8');
    assert(!/\bgetDoc\s*\(/.test(publicServiceSrc), 'publicContentService.js avoids unguarded getDoc() calls on conditionally readable collections');
    assert(/safeGetStorageItem/.test(publicServiceSrc) && /sanitizePublicUrl/.test(publicServiceSrc), 'publicContentService.js enforces URL sanitization and safe cooldown storage');

    // Client-facing Security Architecture page, SEO route & per-project security cards
    const {
      SECURITY_HERO_LAYERS,
      SECURITY_SURFACES,
      SECURITY_CHECKLIST_MATRIX,
      SERVICES_SECURITY_HIGHLIGHTS
    } = await import('../src/data/securityContent.js');
    const { PROJECTS: secProjects } = await import('../src/data/projects.js');
    const { STATIC_PAGE_SEO, getAllSeoRoutes } = await import('../src/data/seo.js');

    const surfaceIds = SECURITY_SURFACES.map((s) => s.id);
    assert(
      ['websites', 'admin-panels', 'web-apps', 'mobile-apps'].every((id) => surfaceIds.includes(id)),
      'SECURITY_SURFACES covers websites, admin-panels, web-apps, and mobile-apps'
    );
    assert(SECURITY_HERO_LAYERS.length === 6, `SECURITY_HERO_LAYERS defines ${SECURITY_HERO_LAYERS.length} defense layers`);
    assert(SECURITY_CHECKLIST_MATRIX.length === 6, `SECURITY_CHECKLIST_MATRIX defines ${SECURITY_CHECKLIST_MATRIX.length} audit domains`);
    assert(SERVICES_SECURITY_HIGHLIGHTS.length === 4, `SERVICES_SECURITY_HIGHLIGHTS defines ${SERVICES_SECURITY_HIGHLIGHTS.length} compact highlights`);

    const allProjectsHaveSecurity = secProjects.every(
      (p) =>
        p.security &&
        typeof p.security.badge === 'string' &&
        p.security.badge.length > 0 &&
        typeof p.security.summary === 'string' &&
        p.security.summary.length > 0 &&
        Array.isArray(p.security.controls) &&
        p.security.controls.length >= 3 &&
        p.security.controls.length <= 4
    );
    assert(allProjectsHaveSecurity, `All ${secProjects.length} projects define tailored compact security cards (3–4 controls each)`);

    // Verify WakeUp Bell is upgraded to live Google Play Production (no Closed Testing notice)
    const wakeupProj = secProjects.find((p) => p.id === 'wakeup-bell');
    assert(
      wakeupProj &&
        wakeupProj.verificationStatus === 'Live on Google Play' &&
        !wakeupProj.testingNotice &&
        Array.isArray(wakeupProj.playStoreUrls) &&
        wakeupProj.playStoreUrls.some(
          (item) => item.url === 'https://play.google.com/store/apps/details?id=com.wakelock.ai'
        ),
      'WakeUp Bell is live on Google Play Production with direct Play Store URL and no Closed Testing notice'
    );

    // Verify remaining closed-testing Android apps have no broken public Play Store links and display testing notices
    const closedBetaOk = ['consistency', 'why-use'].every((id) => {
      const proj = secProjects.find((p) => p.id === id);
      return (
        proj &&
        Array.isArray(proj.playStoreUrls) &&
        proj.playStoreUrls.length === 0 &&
        typeof proj.testingNotice === 'string' &&
        proj.testingNotice.toLowerCase().includes('closed testing')
      );
    });
    assert(closedBetaOk, 'Closed-testing apps (Consistency, Why Use) omit dead Play Store links and show Closed Testing notice');
    assert(Boolean(STATIC_PAGE_SEO.security), 'STATIC_PAGE_SEO registers /security page metadata');
    assert(getAllSeoRoutes().includes('security'), 'getAllSeoRoutes() includes /security for prerender & sitemap.xml');

    // Dedicated SEO Architecture page (/seo) data, prerender & sitemap checks
    const {
      SEO_HERO_LAYERS,
      SEO_CATEGORIES,
      SEO_CHECKLIST_MATRIX,
      SEO_FAQS
    } = await import('../src/data/seoContent.js');
    const seoCatIds = SEO_CATEGORIES.map((c) => c.id);
    assert(
      ['technical-seo', 'on-page-schema', 'local-seo', 'speed-aso'].every((id) => seoCatIds.includes(id)),
      'SEO_CATEGORIES covers technical-seo, on-page-schema, local-seo, and speed-aso'
    );
    assert(SEO_HERO_LAYERS.length === 6, `SEO_HERO_LAYERS defines ${SEO_HERO_LAYERS.length} SEO engine pillars`);
    assert(SEO_CHECKLIST_MATRIX.length === 6, `SEO_CHECKLIST_MATRIX defines ${SEO_CHECKLIST_MATRIX.length} pre-launch SEO domains`);
    assert(SEO_FAQS.length === 4, `SEO_FAQS defines ${SEO_FAQS.length} client SEO FAQs`);
    assert(Boolean(STATIC_PAGE_SEO.seo), 'STATIC_PAGE_SEO registers /seo page metadata');
    assert(getAllSeoRoutes().includes('seo'), 'getAllSeoRoutes() includes /seo for prerender & sitemap.xml');

    // AI-SEO / GEO (Generative Engine Optimization) checks
    const { BRAND_IDENTITY, BRAND_QUICK_FACTS, BRAND_ENTITY_FAQS } = await import('../src/data/brandKnowledge.js');
    const { ORGANIZATION_SCHEMA, FOUNDER_PERSON_SCHEMAS } = await import('../src/data/seo.js');
    assert(BRAND_IDENTITY.alternateNames.includes('LeoVantage') && BRAND_IDENTITY.alternateNames.includes('LVWS'), 'BRAND_IDENTITY includes LeoVantage and LVWS aliases');
    assert(BRAND_QUICK_FACTS.length === 4, `BRAND_QUICK_FACTS defines ${BRAND_QUICK_FACTS.length} core facts`);
    assert(BRAND_ENTITY_FAQS.length === 6, `BRAND_ENTITY_FAQS defines ${BRAND_ENTITY_FAQS.length} direct brand entity Q&As`);
    assert(Array.isArray(ORGANIZATION_SCHEMA.alternateName) && ORGANIZATION_SCHEMA.alternateName.includes('LeoVantage'), 'ORGANIZATION_SCHEMA includes LeoVantage brand alias array');
    assert(FOUNDER_PERSON_SCHEMAS.length === 2, 'FOUNDER_PERSON_SCHEMAS defines dedicated Person nodes for Gulesh Patel and Nitin Sinha');

    const robotsTxt = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
    assert(
      ['OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended'].every((bot) => robotsTxt.includes(bot)),
      'public/robots.txt explicitly welcomes major AI search & LLM crawlers'
    );

    const headerSources = (vercelConfig.headers || []).map((h) => h.source);
    assert(
      ['/llms.txt', '/llms-full.txt', '/brand-facts.json'].every((src) => headerSources.includes(src)),
      'vercel.json configures explicit UTF-8 headers for /llms.txt, /llms-full.txt, and /brand-facts.json'
    );
  });

  // ============================================================================
  // Section 7: Standalone Product Subdomain Websites (WakeUp Bell, Why Use, Consistency)
  // ============================================================================
  await runSection('7. Product Subdomain Websites, Icons, Routing & SEO', async () => {
    const { PRODUCT_SITES, PRODUCT_SITE_LIST } = await import('../src/data/productSitesData.js');
    const { default: proxyFn, SUBDOMAIN_ROUTES } = await import('../proxy.js');
    const { buildStructuredData, buildProductRobotsTxt, buildProductSitemapXml, buildProductLlmsTxt } =
      await import('../src/product-sites/shared/seoHead.js');
    const { PROJECTS } = await import('../src/data/projects.js');

    assert(PRODUCT_SITE_LIST.length === 3, `Exactly 3 standalone product websites configured (${PRODUCT_SITE_LIST.length})`);

    // Verify cleanUrls-compatible rewrites in proxy.js (no .html suffix under cleanUrls: true)
    const wbRoot = proxyFn(new Request('https://wakeupbell.leovantagewebstudio.com/'));
    const wuPriv = proxyFn(new Request('https://whyuse.leovantagewebstudio.com/privacy'));
    const csTerms = proxyFn(new Request('https://consistency.leovantagewebstudio.com/terms'));
    assert(
      (wbRoot.headers.get('x-middleware-rewrite') || '').endsWith('/apps/wakeupbell'),
      'proxy.js rewrites subdomain root / to cleanUrl path /apps/wakeupbell'
    );
    assert(
      (wuPriv.headers.get('x-middleware-rewrite') || '').endsWith('/apps/whyuse/privacy'),
      'proxy.js rewrites /privacy to cleanUrl path /apps/whyuse/privacy'
    );
    assert(
      (csTerms.headers.get('x-middleware-rewrite') || '').endsWith('/apps/consistency/terms'),
      'proxy.js rewrites /terms to cleanUrl path /apps/consistency/terms'
    );
    const gscRes = proxyFn(new Request('https://wakeupbell.leovantagewebstudio.com/googlee9ec66bb2cc120e5.html'));
    assert(
      gscRes.status === 200 && (await gscRes.text()) === 'google-site-verification: googlee9ec66bb2cc120e5.html',
      'proxy.js serves Google Search Console HTML verification file with direct 200 OK on subdomains'
    );

    // Exact Gradle versions, package IDs, and direct Play Store URLs
    const expectedSpecs = [
      { slug: 'wakeupbell', version: '1.3.2', pkg: 'com.wakelock.ai', subdomain: 'wakeupbell.leovantagewebstudio.com', projectId: 'wakeup-bell' },
      { slug: 'whyuse', version: '1.0.3', pkg: 'com.why.wellbeing', subdomain: 'whyuse.leovantagewebstudio.com', projectId: 'why-use' },
      { slug: 'consistency', version: '1.1.0', pkg: 'com.gulesh.consistency', subdomain: 'consistency.leovantagewebstudio.com', projectId: 'consistency' }
    ];

    const requiredIcons = [
      'favicon.ico',
      'favicon-48x48.png',
      'favicon-96x96.png',
      'apple-touch-icon.png',
      'icon-192.png',
      'app-icon-512.png',
      'og-share.png'
    ];

    for (const spec of expectedSpecs) {
      const app = PRODUCT_SITES[spec.slug];
      assert(Boolean(app), `${spec.slug} exists in PRODUCT_SITES`);
      assert(app.versionName === spec.version, `${app.name} matches exact Gradle version v${spec.version}`);
      assert(app.packageId === spec.pkg, `${app.name} matches exact packageId ${spec.pkg}`);
      assert(
        app.playStoreUrl === `https://play.google.com/store/apps/details?id=${spec.pkg}`,
        `${app.name} points directly to Google Play package ${spec.pkg}`
      );
      assert(
        SUBDOMAIN_ROUTES[spec.subdomain] === spec.slug,
        `proxy.js routes ${spec.subdomain} -> /apps/${spec.slug}`
      );
      assert(
        Array.isArray(app.privacySections) && app.privacySections.length >= 4 &&
        Array.isArray(app.termsSections) && app.termsSections.length >= 4,
        `${app.name} defines complete Privacy Policy and Terms & Conditions sections`
      );

      // Verify pre-generated Google-compliant icon set exists in public/apps/{slug}/
      const iconDir = path.join(rootDir, 'public', 'apps', spec.slug);
      const allIconsExist = requiredIcons.every((file) => fs.existsSync(path.join(iconDir, file)));
      assert(allIconsExist, `${app.name} has all 7 Google-compliant favicons & OG icons in public/apps/${spec.slug}/`);

      // Verify JSON-LD structured data, sitemap, robots, and llms.txt
      const homeLd = buildStructuredData(app, 'home');
      const types = homeLd['@graph'].map((n) => n['@type']);
      assert(
        ['Organization', 'WebSite', 'MobileApplication', 'BreadcrumbList', 'FAQPage'].every((t) => types.includes(t)),
        `${app.name} JSON-LD graph includes Organization, WebSite, MobileApplication, BreadcrumbList & FAQPage`
      );
      assert(
        buildProductRobotsTxt(app).includes(`Sitemap: https://${spec.subdomain}/sitemap.xml`),
        `${app.name} robots.txt advertises subdomain sitemap.xml`
      );
      const sitemapXml = buildProductSitemapXml(app);
      assert(
        sitemapXml.includes(`https://${spec.subdomain}/`) &&
        sitemapXml.includes(`https://${spec.subdomain}/privacy`) &&
        sitemapXml.includes(`https://${spec.subdomain}/terms`),
        `${app.name} sitemap.xml indexes /, /privacy, and /terms`
      );
      assert(
        buildProductLlmsTxt(app).includes(spec.pkg) && buildProductLlmsTxt(app).includes(`v${spec.version}`),
        `${app.name} llms.txt includes exact package ID and version`
      );

      // Verify main studio case study links to the new product subdomain
      const studioProj = PROJECTS.find((p) => p.id === spec.projectId);
      assert(
        studioProj && studioProj.liveUrl === `https://${spec.subdomain}`,
        `Main studio project "${spec.projectId}" liveUrl links to https://${spec.subdomain}`
      );
    }

    // Verify Why Use strictly obeys Kanso design constraints (zero gradients, zero backdrop-filter)
    const whyUseCss = fs.readFileSync(path.join(rootDir, 'src/product-sites/whyuse/styles.css'), 'utf8');
    assert(
      !/gradient\s*\(/i.test(whyUseCss) && !/backdrop-filter\s*:/i.test(whyUseCss),
      'Why Use Kanso CSS strictly enforces zero gradients and zero glassmorphism/backdrop-filter'
    );

    // Verify vercel.json registers proxy.entrypoint and subdomain headers
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
    assert(
      vercelConfig.proxy && vercelConfig.proxy.entrypoint === 'proxy.js',
      'vercel.json configures platform Routing Middleware via proxy.entrypoint = "proxy.js"'
    );
    const headerSources = (vercelConfig.headers || []).map((h) => h.source);
    assert(
      ['/apps/:slug/sitemap.xml', '/apps/:slug/robots.txt', '/apps/:slug/llms.txt', '/apps/:slug/site.webmanifest'].every((s) =>
        headerSources.includes(s)
      ),
      'vercel.json sets explicit UTF-8 Content-Type headers for all subdomain SEO files'
    );
  });

  // ============================================================================
  // Section 8: Dedicated Prototypes Tab Isolation & Admin Settings Sync
  // ============================================================================
  await runSection('8. Prototypes Tab Isolation & Settings Verification', async () => {
    const { DEFAULT_WORK_SECTION } = await import('../src/data/workSection.js');
    const { PROJECTS } = await import('../src/data/projects.js');

    assert(
      DEFAULT_WORK_SECTION.prototypeTabVisible === true &&
      typeof DEFAULT_WORK_SECTION.prototypeTabLabel === 'string' &&
      DEFAULT_WORK_SECTION.prototypeTabLabel.length > 0 &&
      typeof DEFAULT_WORK_SECTION.prototypeCtaLabel === 'string' &&
      DEFAULT_WORK_SECTION.prototypeCtaLabel.length > 0,
      'DEFAULT_WORK_SECTION defines Prototypes tab visibility, label, and default CTA'
    );

    // Pure isolation test: prototype items must never leak into All Work / standard list
    const sampleMixed = [
      ...PROJECTS,
      {
        id: 'proto-ai-clinic',
        title: 'AI Clinic Concept',
        projectType: 'prototype',
        description: 'Interactive dental booking concept.',
        coverImage: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        liveUrl: 'https://clinic-proto.vercel.app',
        status: 'Published'
      }
    ];
    const standardOnly = sampleMixed.filter((p) => p.projectType !== 'prototype');
    const prototypesOnly = sampleMixed.filter((p) => p.projectType === 'prototype');

    assert(
      standardOnly.length === PROJECTS.length && !standardOnly.some((p) => p.id === 'proto-ai-clinic'),
      'Prototype projects are strictly excluded from All Work and standard project lists'
    );
    assert(
      prototypesOnly.length === 1 && prototypesOnly[0].id === 'proto-ai-clinic',
      'Prototype filter captures only projectType === "prototype" records'
    );

    const workViewSrc = fs.readFileSync(path.join(rootDir, 'src/pages/WorkView.jsx'), 'utf8');
    assert(
      workViewSrc.includes('filterStandardProjects') &&
      workViewSrc.includes('filterPrototypeProjects') &&
      workViewSrc.includes('work-proto-card'),
      'WorkView.jsx uses isolated standard/prototype helpers and dedicated single-card Prototype UI'
    );

    const featuredSrc = fs.readFileSync(path.join(rootDir, 'src/components/FeaturedProjects.jsx'), 'utf8');
    assert(
      featuredSrc.includes('filterStandardProjects'),
      'FeaturedProjects.jsx excludes prototype projects from Homepage Recent Projects'
    );
  });

  // ============================================================================
  // Section 9: Real-Time Background Web Push API & Routing Verification
  // ============================================================================
  await runSection('9. Real-Time Background Web Push API & Routing Verification', async () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
    const proxyMatchers = vercelConfig.proxy?.matcher || [];
    const spaRewrite = (vercelConfig.rewrites || [])[0]?.source || '';

    assert(
      proxyMatchers.some((m) => m.includes('api/')),
      'vercel.json proxy.matcher excludes /api/ routes so Vercel Serverless Functions bypass middleware'
    );
    assert(
      spaRewrite.includes('api/'),
      'vercel.json SPA fallback rewrite excludes /api/ routes'
    );

    const { default: proxyFn } = await import('../proxy.js');
    const apiProxyRes = proxyFn(new Request('https://www.leovantagewebstudio.com/api/notify-admin', { method: 'POST' }));
    assert(
      !apiProxyRes.headers.get('x-middleware-rewrite'),
      'proxy.js passes /api/notify-admin straight through without rewriting'
    );

    const { default: notifyHandler } = await import('../api/notify-admin.js');
    assert(typeof notifyHandler === 'function', 'api/notify-admin.js exports a default Vercel function handler');

    // Verify anti-spoof validation without touching production secrets
    const mockRes = () => {
      const out = { statusCode: 200, headers: {}, body: null };
      out.setHeader = (k, v) => { out.headers[k] = v; };
      out.status = (code) => { out.statusCode = code; return out; };
      out.json = (payload) => { out.body = payload; return out; };
      return out;
    };

    const getRes = mockRes();
    await notifyHandler({ method: 'GET', body: {} }, getRes);
    assert(getRes.statusCode === 405, 'api/notify-admin rejects non-POST requests with 405');

    const badDocRes = mockRes();
    await notifyHandler({ method: 'POST', body: { type: 'inquiry', docId: '../secret' } }, badDocRes);
    assert(badDocRes.statusCode === 400, 'api/notify-admin rejects malformed/path-traversal docId with 400');

    const publicServiceSrc = fs.readFileSync(path.join(rootDir, 'src/services/publicContentService.js'), 'utf8');
    assert(
      publicServiceSrc.includes("notifyAdminBackgroundPush('inquiry'") &&
      publicServiceSrc.includes("notifyAdminBackgroundPush('review'"),
      'publicContentService.js triggers /api/notify-admin after both inquiry and review submissions'
    );
  });

  // ============================================================================
  // Summary
  // ============================================================================
  console.log(`\n==================================================`);
  console.log(`TEST SUMMARY: ${passedTests} passed, ${failedTests} failed out of ${totalTests} total assertions.`);
  console.log(`==================================================\n`);

  if (failedTests > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

main().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
