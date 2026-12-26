/**
 * LeoVantage Web Studio — SEO Architecture & Search Engineering Data
 *
 * Grounded in verifiable technical, on-page, local, speed, and Play Store ASO
 * practices implemented across LeoVantage client websites and apps.
 */

export const SEO_HERO_LAYERS = [
  {
    code: 'S1',
    title: 'Technical SEO & Prerendering',
    detail: 'Clean routes, HTML prerendering, canonicals, robots.txt & auto sitemap.xml',
    status: 'Built-In'
  },
  {
    code: 'S2',
    title: 'On-Page & Content Structure',
    detail: 'Semantic H1–H3 outlines, keyword-aligned titles, meta copy & internal links',
    status: 'Built-In'
  },
  {
    code: 'S3',
    title: 'Structured Data (Schema.org)',
    detail: 'JSON-LD for Organization, LocalBusiness, Service, FAQPage & Breadcrumbs',
    status: 'Built-In'
  },
  {
    code: 'S4',
    title: 'Core Web Vitals & Speed',
    detail: 'WebP compression, route code-splitting, lazy loading & stable CLS layouts',
    status: 'Built-In'
  },
  {
    code: 'S5',
    title: 'Local & Google Business SEO',
    detail: 'City geo-targeting, Google Maps alignment, NAP consistency & real reviews',
    status: 'Built-In'
  },
  {
    code: 'S6',
    title: 'Google Play ASO & Analytics',
    detail: 'Play Store keyword metadata, GA4 route tracking & Search Console indexing',
    status: 'Built-In'
  }
];

export const SEO_CATEGORIES = [
  {
    id: 'technical-seo',
    tabLabel: 'Technical SEO',
    eyebrow: 'CRAWLABILITY, INDEXING & SITE ARCHITECTURE',
    title: 'Technical SEO & Crawl Readiness',
    summary:
      'Great content cannot rank if Google struggles to crawl or index your site. We engineer clean URLs, prerendered HTML metadata, canonical tags, and automated sitemaps right into the build pipeline.',
    blockerPrevented:
      'Client-only JS apps without prerendered meta tags, duplicate www/http URLs, or missing sitemaps often get poorly indexed or lose rankings to duplicate pages.',
    controls: [
      {
        title: 'Route-Level HTML Prerendering',
        desc: 'Every primary page and case study builds with its own static HTML title, meta description, OpenGraph tags, and canonical link so search bots read full metadata on first fetch.'
      },
      {
        title: 'Auto-Generated Sitemap & Robots Directives',
        desc: 'Production builds automatically publish an updated sitemap.xml covering all static pages and case studies alongside a clean robots.txt pointing crawlers straight to it.'
      },
      {
        title: 'Strict Canonicals & Clean Redirects',
        desc: 'Self-referencing canonical URLs and permanent HTTPS/domain redirects consolidate ranking signals and eliminate duplicate URL indexing across mobile and desktop.'
      },
      {
        title: 'Google Search Console Indexing Setup',
        desc: 'We verify your domain in Google Search Console, submit your sitemap, inspect live URLs, and monitor crawl coverage after launch.'
      }
    ],
    proofProjects: [
      { id: 'pid-education', label: 'Patel Institute Dongargaon' },
      { id: 'sohan-mali-architect', label: 'Architect Sohan Mali' }
    ]
  },
  {
    id: 'on-page-schema',
    tabLabel: 'On-Page & Schema',
    eyebrow: 'CONTENT HIERARCHY & RICH SEARCH PREVIEWS',
    title: 'On-Page SEO & Structured Data',
    summary:
      'We structure every page around real customer search intent — pairing clear semantic headings and persuasive meta copy with validated JSON-LD Schema.org data for richer Google results.',
    blockerPrevented:
      'Generic page titles, broken heading levels, missing image alt text, and plain share links lead to weak click-through rates even when your website appears in search.',
    controls: [
      {
        title: 'Intent-Aligned Titles & Meta Descriptions',
        desc: 'Each landing page, service offering, and project case study gets unique, keyword-focused titles and clear descriptions written for human click-throughs, not keyword stuffing.'
      },
      {
        title: 'Semantic HTML & Clean Heading Outlines',
        desc: 'Single-H1 hierarchy, logical H2/H3 sections, descriptive image alt attributes, and crawlable anchor links make page relevance unmistakable to search engines.'
      },
      {
        title: 'JSON-LD Structured Data (Schema.org)',
        desc: 'We implement validated Organization, ProfessionalService, OfferCatalog, FAQPage, CreativeWork, AggregateRating, and BreadcrumbList schemas for rich search context.'
      },
      {
        title: 'OpenGraph & Social Share Cards',
        desc: 'Complete og:title, og:description, og:image, and Twitter/X card metadata ensure links shared on WhatsApp, LinkedIn, and Facebook always preview cleanly.'
      }
    ],
    proofProjects: [
      { id: 'sohan-mali-architect', label: 'Architect Sohan Mali' },
      { id: 'vastu-purush', label: 'Vastutej Infratech' }
    ]
  },
  {
    id: 'local-seo',
    tabLabel: 'Local SEO',
    eyebrow: 'REGIONAL RANKINGS, MAPS & CALL CONVERSIONS',
    title: 'Local & Business SEO',
    summary:
      'For coaching institutes, architecture studios, construction firms, and local services, nearby Google searches drive the highest-intent phone calls. We align your site with regional and Google Maps discovery.',
    blockerPrevented:
      'Mismatched addresses, missing regional keywords, and unlinked Google Business listings send ready-to-buy local customers straight to competing businesses.',
    controls: [
      {
        title: 'Google Business Profile & Maps Alignment',
        desc: 'We align your website categories, service descriptions, campus/office photos, and primary URL with your Google Business Profile for stronger local pack visibility.'
      },
      {
        title: 'NAP Consistency & Geo Structured Data',
        desc: 'Consistent Business Name, PostalAddress schema, regional geo tags, and clickable tel:/WhatsApp contact points across pages reinforce local authority.'
      },
      {
        title: 'City + Service Landing Architecture',
        desc: 'Pages are structured naturally around real local search queries — combining your core services with the exact cities and regions you serve.'
      },
      {
        title: 'Verified Reviews & Trust Proof',
        desc: 'Authentic client reviews, live project proofs, and clear founder/office details improve both local search trust signals and visitor-to-call conversion rates.'
      }
    ],
    proofProjects: [
      { id: 'pid-education', label: 'Patel Institute Dongargaon' },
      { id: 'vastu-purush', label: 'Vastutej Infratech — Kagal' }
    ]
  },
  {
    id: 'speed-aso',
    tabLabel: 'Speed & Play ASO',
    eyebrow: 'CORE WEB VITALS, MOBILE UX & GOOGLE PLAY',
    title: 'Performance SEO & Google Play ASO',
    summary:
      'Google evaluates real-world loading speed and mobile experience directly in search rankings — and mobile apps need store visibility too. We optimize Core Web Vitals, WebP media, and Play Store listings.',
    blockerPrevented:
      'Heavy unoptimized PNGs, render-blocking scripts, shifting mobile layouts, and poorly titled Play Store listings quietly bleed both search traffic and app installs.',
    controls: [
      {
        title: 'Core Web Vitals (LCP, INP, CLS) Engineering',
        desc: 'Route-based JS code splitting, font preconnects, GPU-friendly animations, and reserved image dimensions keep first paint fast and visual layout shifts near zero.'
      },
      {
        title: 'WebP Asset Pipeline & CDN Caching',
        desc: 'Images are compressed to lightweight WebP, served lazily off-screen, and backed by immutable CDN cache headers for instant repeat loads on mobile data.'
      },
      {
        title: 'Mobile-First Indexing UX',
        desc: 'Responsive typography, clean tap targets, zero horizontal overflow, and fast mobile navigation satisfy Google’s mobile-first crawler across every screen size.'
      },
      {
        title: 'Google Play ASO & GA4 Tracking',
        desc: 'For Android apps, we structure clear Play Store titles, keyword-rich short/full descriptions, feature graphics, compliance pages, and GA4 route-level analytics.'
      }
    ],
    proofProjects: [
      { id: 'pid-student-app', label: 'PID Student App (Play Store)' },
      { id: 'wakeup-bell', label: 'WakeUp Bell (Closed Beta)' },
      { id: 'why-use', label: 'Why Use (Closed Beta)' }
    ]
  }
];

export const SEO_CHECKLIST_MATRIX = [
  {
    id: 'crawlability',
    category: 'Crawlability & Indexing',
    items: [
      'Route-specific static HTML prerendering for primary pages',
      'Clean robots.txt & auto-generated sitemap.xml on every build',
      'Self-referencing canonical URLs & HTTPS/domain redirects',
      'Google Search Console property verification & sitemap submit'
    ]
  },
  {
    id: 'on-page',
    category: 'On-Page & Semantic HTML',
    items: [
      'Unique keyword-aligned <title> & meta description per page',
      'Clean single-H1 and logical H2/H3 content hierarchy',
      'Descriptive image alt text & accessible anchor link labels',
      'Internal linking across Services, Projects, Security & Contact'
    ]
  },
  {
    id: 'schema',
    category: 'Schema.org & Rich Previews',
    items: [
      'Organization, ProfessionalService & PostalAddress JSON-LD',
      'OfferCatalog, Service, FAQPage & BreadcrumbList schemas',
      'CreativeWork schema on every individual project case study',
      'OpenGraph & Twitter/X preview cards tested for WhatsApp/LinkedIn'
    ]
  },
  {
    id: 'vitals',
    category: 'Core Web Vitals & Speed',
    items: [
      'WebP image compression & lazy loading for off-screen media',
      'Route-level JavaScript code splitting for lean initial bundles',
      'Font preconnects & reserved aspect ratios to prevent CLS jumps',
      'Long-lived CDN cache headers & content-visibility optimization'
    ]
  },
  {
    id: 'local',
    category: 'Local SEO & Conversions',
    items: [
      'Consistent business Name, Address & Phone (NAP) placement',
      'Regional geo meta tags & service-area keyword structure',
      'Google Business Profile website & service category alignment',
      'Direct click-to-call, WhatsApp & verified review trust signals'
    ]
  },
  {
    id: 'measurement',
    category: 'Analytics & Play Store ASO',
    items: [
      'Google Analytics 4 (GA4) SPA route-change pageview tracking',
      'Search performance & query click monitoring readiness',
      'Google Play Store title, short description & feature graphics',
      'Required public Privacy Policy & Terms pages for Play compliance'
    ]
  }
];

export const SEO_OWNERSHIP_PILLARS = [
  {
    title: 'Built Into Code From Day One',
    desc: 'Technical SEO, prerendered metadata, WebP speed, and Schema.org structured data are engineered directly into your website — never bolted on as an afterthought.'
  },
  {
    title: 'Zero Black-Hat Shortcuts',
    desc: 'We never use spam backlink farms, hidden keyword stuffing, or misleading "guaranteed #1 in 7 days" tricks that risk Google algorithm penalties.'
  },
  {
    title: '100% Ownership of Your Search Data',
    desc: 'Your Google Search Console, Google Analytics 4, and Google Business Profile always stay under your own account so you keep full visibility and historical data.'
  }
];

export const SEO_FAQS = [
  {
    question: 'Is technical and on-page SEO included when LeoVantage builds a new website?',
    answer:
      'Yes. Every website we build ships with clean URLs, unique titles and meta descriptions, semantic HTML headings, WebP image compression, mobile-first speed tuning, XML sitemap, robots.txt, and core Schema.org structured data.'
  },
  {
    question: 'How long does it take to see Google ranking improvements?',
    answer:
      'Technical indexing, rich share previews, and Core Web Vitals speed improvements take effect immediately after launch and Search Console indexing. Organic search rankings typically build steadily over 4–12 weeks depending on local competition and content depth.'
  },
  {
    question: 'Can you fix speed and SEO issues on an existing website?',
    answer:
      'Yes. We run a technical SEO and speed audit on existing sites — fixing slow unoptimized images, missing meta/canonical tags, broken mobile layouts, missing Schema markup, and Search Console crawl errors.'
  },
  {
    question: 'Do you also help with Google Play Store visibility (ASO) for Android apps?',
    answer:
      'Yes. For client Android apps, we prepare keyword-aligned Play Store titles, short and full descriptions, feature graphics, screenshots, and compliant public privacy policy pages so the listing launches cleanly.'
  }
];
