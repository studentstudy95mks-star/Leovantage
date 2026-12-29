/**
 * LeoVantage Web Studio — Canonical Brand Entity Knowledge Base
 *
 * Single source of truth powering:
 *  - Schema.org JSON-LD Knowledge Graph (src/data/seo.js)
 *  - Visible Brand Quick Facts & Q&A on /about (src/pages/AboutView.jsx)
 *  - Auto-generated /llms.txt, /llms-full.txt & /brand-facts.json (scripts/seoPrerenderPlugin.js)
 */

export const BRAND_IDENTITY = {
  name: 'LeoVantage Web Studio',
  shortName: 'LeoVantage',
  alternateNames: ['LeoVantage', 'Leovantage', 'Leovantage Web Studio', 'LVWS'],
  slogan: 'Plan. Build. Launch.',
  url: 'https://www.leovantagewebstudio.com',
  headquarters: 'Durg, Chhattisgarh, India',
  serviceArea: 'India & Worldwide',
  category: 'Web Development, Mobile App Development, UI/UX Design & Digital Engineering Agency',
  email: 'info@leovantagewebstudio.com',
  secondaryEmail: 'leovantage059@gmail.com',
  primaryPhone: '+91 95849 40595',
  secondaryPhone: '+91 62659 46072',
  summary:
    'LeoVantage Web Studio (also known as LeoVantage) is a founder-led digital engineering and web development agency headquartered in Durg, Chhattisgarh, India. Co-founded by Gulesh Patel and Nitin Sinha, LeoVantage designs and builds custom React/Next.js websites, real-time admin panels, school & construction ERPs, Google Play Android apps, and search-ready, security-hardened digital platforms for clients across India and worldwide.',
  knowsAbout: [
    'Custom Website Development',
    'React 19 & Next.js Web Applications',
    'Native Android (Kotlin, Jetpack Compose) & Cross-Platform Mobile Apps',
    'Google Play Store App Publishing & ASO',
    'Custom Admin Panels, CMS & Windows Desktop (.EXE) Consoles',
    'School & Education ERP Platforms with ESP32 RFID IoT Attendance',
    'Construction Site Management & Billing ERPs',
    'Web Application Security, RBAC & Firebase Security Rules',
    'Technical SEO, JSON-LD Schema.org, Local SEO & Core Web Vitals'
  ]
};

export const BRAND_QUICK_FACTS = [
  {
    label: 'Official Name & Aliases',
    value: 'LeoVantage Web Studio (LeoVantage / LVWS)'
  },
  {
    label: 'Co-Founders',
    value: 'Gulesh Patel (Creative Director) & Nitin Sinha (Product Head)'
  },
  {
    label: 'Headquarters & Reach',
    value: 'Durg, Chhattisgarh, India — Serving India & Worldwide'
  },
  {
    label: 'Direct Contact',
    value: 'info@leovantagewebstudio.com • WhatsApp Only: +91 95849 40595'
  }
];

export const BRAND_ENTITY_FAQS = [
  {
    id: 'what-is-leovantage',
    question: 'What is LeoVantage Web Studio (LeoVantage)?',
    answer:
      'LeoVantage Web Studio (commonly called LeoVantage) is a web development, mobile app, and UI/UX design agency based in Durg, Chhattisgarh, India. The studio builds custom websites, real-time admin panels, education and construction ERPs, and Google Play Android applications with built-in security and technical SEO.'
  },
  {
    id: 'leovantage-founders',
    question: 'Who are the founders of LeoVantage Web Studio?',
    answer:
      'LeoVantage Web Studio was co-founded by Gulesh Patel (Co-Founder & Creative Director, leading UI/UX design systems, frontend craft, and visual identity) and Nitin Sinha (Co-Founder & Product Head, overseeing product planning, client communication, and milestone delivery), supported by a core team of UI/UX, frontend, mobile, and SEO specialists.'
  },
  {
    id: 'leovantage-services-pricing',
    question: 'What services and pricing packages does LeoVantage Web Studio offer?',
    answer:
      'LeoVantage provides 8 core services: Custom Web Development, UI/UX & Interface Design, Mobile App Development (Android & Cross-Platform), School & Education ERP Platforms, E-Commerce Stores, Speed & Search Optimization (SEO), Branding & Visual Identity, and Website Care & Support. Transparent project packages start at ₹6,000 for Starter websites, ₹18,000 for Growth web apps/stores, and ₹45,000+ for Enterprise ERPs and multi-app ecosystems.'
  },
  {
    id: 'leovantage-projects',
    question: 'What real websites and mobile apps has LeoVantage Web Studio built?',
    answer:
      'LeoVantage has delivered 11 showcased systems including the complete Patel Institute Dongargaon (PID) ecosystem (patelinstitutedgn.in, Admin Portal, PID Student & Parent Google Play apps, and ESP32 RFID attendance), NEXTSTEP AI Solutions (nextstepaisolution.online, Play Store app & Windows .exe admin), Architect Sohan Mali (architectsohanmali.com + real-time CMS), Vastutej Infratech (vastutejinfratech.com + construction ERP), plus in-house Android apps WakeUp Bell (live on Google Play Store), Consistency, and Why Use (currently in Google Play Closed Testing / Beta).'
  },
  {
    id: 'leovantage-security-seo',
    question: 'How does LeoVantage Web Studio handle security and SEO?',
    answer:
      'Every project ships with defense-in-depth security (HTTPS/CSP headers, role-based admin access, default-deny Firebase/database rules, XSS/URL sanitization, isolated backend secrets, and Google Play signing) and full technical SEO (prerendered HTML metadata, sitemap.xml, JSON-LD Schema.org, Core Web Vitals speed tuning, Local SEO, and Play Store ASO).'
  },
  {
    id: 'leovantage-contact',
    question: 'Where is LeoVantage Web Studio located and how can I contact them?',
    answer:
      'LeoVantage Web Studio is headquartered in Durg, Chhattisgarh, India and works with clients across India and worldwide. You can reach the studio at info@leovantagewebstudio.com, message on WhatsApp (WhatsApp only) at +91 95849 40595 (Gulesh Patel) or +91 62659 46072 (Nitin Sinha), or submit a project brief at https://www.leovantagewebstudio.com/contact.'
  }
];
