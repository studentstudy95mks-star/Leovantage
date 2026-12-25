/**
 * LeoVantage Web Studio — Security Architecture & Engineering Trust Data
 *
 * Strictly grounded in real, verifiable engineering controls implemented across
 * LeoVantage client Websites, Admin Panels, Web Apps, and Android Mobile Apps.
 */

export const SECURITY_HERO_LAYERS = [
  {
    code: 'L1',
    title: 'Edge Transport & HTTP Headers',
    detail: 'HTTPS/TLS, HSTS, strict Content-Security-Policy, COOP & anti-clickjacking',
    status: 'Enforced'
  },
  {
    code: 'L2',
    title: 'Identity & Role-Based Access',
    detail: 'Verified-email logins, admin allowlists, separate Student / Parent / Staff scopes',
    status: 'Enforced'
  },
  {
    code: 'L3',
    title: 'Database & API Security Rules',
    detail: 'Default-deny rules, field whitelists, length caps & privilege-escalation blocks',
    status: 'Enforced'
  },
  {
    code: 'L4',
    title: 'Input Sanitization & Anti-Abuse',
    detail: 'XSS & URL protocol guards, control-char stripping, rate-limits & honeypots',
    status: 'Enforced'
  },
  {
    code: 'L5',
    title: 'Secret & Media Pipeline Isolation',
    detail: 'Zero backend secrets in client bundles, .env separation & signed uploads',
    status: 'Enforced'
  },
  {
    code: 'L6',
    title: 'Mobile & Production Hardening',
    detail: 'Google Play App Signing, minimal runtime permissions & disabled sourcemaps',
    status: 'Enforced'
  }
];

export const SECURITY_SURFACES = [
  {
    id: 'websites',
    tabLabel: 'Websites',
    eyebrow: 'PUBLIC FRONTENDS & PORTALS',
    title: 'Websites & Public Frontends',
    summary:
      'Your public website is the first surface attackers and automated bots scan. We harden browser headers, links, forms, and production builds so visitors and client inquiries stay protected.',
    threatPrevented:
      'Without proper headers, URL filtering, and build hygiene, public sites are exposed to clickjacking, script injection (XSS), form spam floods, and leaked source code.',
    controls: [
      {
        title: 'Strict Security Headers & CSP',
        desc: 'Every production deployment ships with HTTPS/HSTS, Content-Security-Policy (restricting script, frame, and form-action origins), X-Frame-Options, nosniff, and Cross-Origin-Opener-Policy.'
      },
      {
        title: 'XSS & Database-Driven URL Sanitization',
        desc: 'Dynamic links, gallery media, phone numbers, and rich content coming from CMS databases are validated against strict protocol whitelists — blocking javascript:, data:, and protocol-relative redirects.'
      },
      {
        title: 'Anti-Spam Forms & Rate-Limiting',
        desc: 'Contact and review forms combine client/server schema checks, submission cooldowns, silent bot honeypots, and optional Firebase App Check / reCAPTCHA v3 protection.'
      },
      {
        title: 'Clean Production Builds (No Sourcemap Leaks)',
        desc: 'Production JS bundles explicitly disable public .map files, keep zero secret keys in frontend code, and run automated dependency vulnerability audits before launch.'
      }
    ],
    proofProjects: [
      { id: 'sohan-mali-architect', label: 'Architect Sohan Mali' },
      { id: 'pid-education', label: 'Patel Institute Dongargaon' }
    ]
  },
  {
    id: 'admin-panels',
    tabLabel: 'Admin Panels',
    eyebrow: 'BACK-OFFICE CMS & ERP CONSOLES',
    title: 'Admin Panels & Internal Dashboards',
    summary:
      'Admin panels control your entire business — student records, invoices, expenses, client leads, and published content. We isolate management access behind verified identity and server-enforced rules.',
    threatPrevented:
      'Weak admin login checks, exposed API keys in frontend dashboards, or unverified email auth can let unauthorized users view private revenue, client contacts, or overwrite live content.',
    controls: [
      {
        title: 'Verified Identity & Admin Allowlists',
        desc: 'Admin access requires authenticated sessions backed by verified email claims, explicit admin allowlists, or role documents — never relying on hidden URLs or client-side flags alone.'
      },
      {
        title: 'Isolated Internal Collections & Financial Data',
        desc: 'CRM inquiries, client directories, invoices, labour ledgers, expenses, and internal documents live in admin-locked collections that public visitors can never read or enumerate.'
      },
      {
        title: 'Signed Server-Side Media & API Pipelines',
        desc: 'Cloudinary API secrets, AI keys, and upload signatures stay strictly on backend endpoints or isolated server environments — never shipped inside public website code.'
      },
      {
        title: 'Draft vs. Published Content Separation',
        desc: 'Unfinished drafts, internal notes, and pending user reviews stay invisible to the public until explicitly approved and published from the admin console.'
      }
    ],
    proofProjects: [
      { id: 'vastu-purush', label: 'Vastutej Infratech ERP' },
      { id: 'nextstep', label: 'NEXTSTEP Web & .EXE Admin' }
    ]
  },
  {
    id: 'web-apps',
    tabLabel: 'Web Apps & APIs',
    eyebrow: 'CLOUD DATABASES, AUTH & SYNC ENGINES',
    title: 'Web Apps, APIs & Cloud Databases',
    summary:
      'Security cannot live only in the UI. We enforce access rules, schema validation, and privilege boundaries directly at the database and API layer so malformed or forged requests are rejected automatically.',
    threatPrevented:
      'Attackers bypass frontend forms and call APIs or cloud databases directly to inject extra fields, self-approve records, scrape user lists, or corrupt synced workspaces.',
    controls: [
      {
        title: 'Default-Deny Database Security Rules',
        desc: 'Firestore and database access policies end with an explicit default-deny rule. Only explicitly permitted collections and conditions are readable or writable.'
      },
      {
        title: 'Strict Field Whitelists & Privilege Guards',
        desc: 'Public writes enforce exact allowed keys, string lengths, and fixed initial statuses (such as Pending or New) — making it impossible for outsiders to inject admin notes or self-publish content.'
      },
      {
        title: 'Authenticated APIs & Hardware/IoT Endpoints',
        desc: 'Custom REST routes, Cloud Functions, JWT sync servers, and IoT attendance bridges (like ESP32 RFID sync) validate payloads and credentials server-side before mutating records.'
      },
      {
        title: 'Safe Backups, Conflict Resolution & File Hygiene',
        desc: 'Workspace apps use deterministic sync merging, cycle validation, and path-traversal-safe ZIP archive handling so user files cannot overwrite unexpected paths or suffer silent data loss.'
      }
    ],
    proofProjects: [
      { id: 'pid-education', label: 'PID Ecosystem & RFID API' },
      { id: 'smart-notes', label: 'Smart Notes Sync Engine' }
    ]
  },
  {
    id: 'mobile-apps',
    tabLabel: 'Mobile Apps',
    eyebrow: 'ANDROID & GOOGLE PLAY PRODUCTION',
    title: 'Mobile Apps (Android & Google Play)',
    summary:
      'From connected Student and Parent education apps to zero-network digital wellbeing utilities, we engineer Android apps around scoped user data, minimal permissions, and Google Play release standards.',
    threatPrevented:
      'Over-privileged apps, leaky shared data queries, or unverified third-party tracking SDKs erode user trust and trigger Google Play policy rejections.',
    controls: [
      {
        title: 'Per-Role & Per-User Data Isolation',
        desc: 'In multi-app ecosystems like Student and Parent portals, accounts only access their own scoped attendance, notices, study materials, or linked ward fee records.'
      },
      {
        title: 'Minimal Permissions & Privacy-First Storage',
        desc: 'We request only permissions strictly required for core features. Utility apps store personal logs locally in Room DB — and where cloud sync isn’t needed, declare zero internet permission.'
      },
      {
        title: 'Google Play App Signing & Release Hardening',
        desc: 'Production Android App Bundles (AAB) are built with release signing, code shrinking/obfuscation where configured, and compliant in-app privacy policy disclosures.'
      },
      {
        title: 'Protected In-App Viewing & Push Routing',
        desc: 'Study PDFs, course materials, and FCM attendance alerts stay contained inside sandboxed app views and targeted device tokens rather than leaking through public links.'
      }
    ],
    proofProjects: [
      { id: 'pid-parent-app', label: 'PID Parent App' },
      { id: 'why-use', label: 'Why Use (Zero Network)' },
      { id: 'consistency', label: 'Consistency (100% Offline)' }
    ]
  }
];

export const SECURITY_CHECKLIST_MATRIX = [
  {
    id: 'transport',
    category: 'Transport & Browser Defense',
    items: [
      'HTTPS / TLS encryption with HSTS preload headers',
      'Strict Content-Security-Policy (CSP) & form-action locking',
      'Clickjacking protection (X-Frame-Options & frame-ancestors)',
      'MIME-sniffing block (nosniff) & Cross-Origin-Opener-Policy'
    ]
  },
  {
    id: 'identity',
    category: 'Authentication & Role Controls',
    items: [
      'Verified email & token checks before admin operations',
      'Role separation across Public, Student, Parent, Staff & Admin',
      'Admin allowlist & per-user self-read isolation (no enumeration)',
      'Clean session handling and protected sign-out flows'
    ]
  },
  {
    id: 'database',
    category: 'Database & Payload Integrity',
    items: [
      'Server-enforced database security rules with default-deny fallback',
      'Strict field whitelists, data types & maximum character caps',
      'Fixed initial status enforcement (Pending / New) on public writes',
      'Zero privileged-field injection (status, role, internal notes blocked)'
    ]
  },
  {
    id: 'secrets',
    category: 'Secrets, APIs & Media Hygiene',
    items: [
      'All private API keys & secrets isolated in server-side env vars',
      '.env files gitignored & verified absent from built JS bundles',
      'Signed or authenticated media uploads (Cloudinary / Cloud Storage)',
      'Zero leaked stack traces or sensitive diagnostics in client UI'
    ]
  },
  {
    id: 'abuse',
    category: 'XSS, Input & Anti-Spam Guards',
    items: [
      'Protocol whitelisting on all dynamic URLs (blocks javascript:/data:)',
      'Control-character stripping & strict email/phone length validation',
      'Submission rate-limiting cooldowns with storage-blocked fallback',
      'Silent bot honeypots & optional Firebase App Check (reCAPTCHA v3)'
    ]
  },
  {
    id: 'delivery',
    category: 'Release, Dependencies & Handover',
    items: [
      'Production sourcemaps disabled (sourcemap: false) in web builds',
      'Automated npm audit CVE checks & static linter checks pre-deploy',
      'Google Play App Signing, policy compliance & permission audits',
      'Full account ownership transfer & clean credential handover'
    ]
  }
];

export const SECURITY_OWNERSHIP_PILLARS = [
  {
    title: '100% Client Account Ownership',
    desc: 'Domains, hosting, Firebase/cloud databases, and Google Play Developer consoles remain under your own credentials — never locked behind agency-controlled accounts.'
  },
  {
    title: 'Zero Hidden Backdoors',
    desc: 'At project handover, we transfer full source code, environment configuration guides, and admin access cleanly so your team holds complete operational control.'
  },
  {
    title: 'Verifiable Engineering, Not Buzzwords',
    desc: 'We never stamp fake compliance badges on projects. Every protection we list is backed by inspectable security rules, response headers, and automated verification tests.'
  }
];

export const SECURITY_FAQS = [
  {
    question: 'Do I have to pay extra for basic website or admin panel security?',
    answer:
      'No. Core security fundamentals — HTTPS, security headers/CSP, database access rules, input sanitization, anti-spam protection, and clean secret separation — are built into every website, admin panel, web app, and mobile app we deliver.'
  },
  {
    question: 'How do you keep client admin panels safe from unauthorized access?',
    answer:
      'We never rely on hidden URLs or frontend-only checks. Admin logins require authenticated accounts backed by verified identity claims or allowlists, and the database itself rejects read/write requests to internal collections like leads, fees, invoices, or student records unless the caller is a verified admin.'
  },
  {
    question: 'Who owns the Firebase, hosting, domain, and Play Store accounts after launch?',
    answer:
      'You do. We set up or configure cloud services, domains, and Google Play Console releases under your organization’s ownership and walk you through rotating keys or managing admin access whenever your staff changes.'
  },
  {
    question: 'Can LeoVantage audit and secure an existing website, admin panel, or app?',
    answer:
      'Yes. We review existing codebases, exposed frontend keys, Firebase/API permissions, HTTP security headers, form vulnerabilities, and dependency CVEs — then harden the stack and verify it with automated checks.'
  }
];

export const SERVICES_SECURITY_HIGHLIGHTS = [
  {
    title: 'Role-Based Access & Rules',
    detail: 'Database-level rules isolating public, user, and admin data'
  },
  {
    title: 'HTTPS, CSP & XSS Guard',
    detail: 'Hardened HTTP headers, URL filtering & anti-spam forms'
  },
  {
    title: 'Server-Only Secrets',
    detail: 'Zero backend API keys or sourcemaps exposed in client bundles'
  },
  {
    title: 'Play Store & Privacy Ready',
    detail: 'Signed Android releases, minimal permissions & local-first options'
  }
];
