/**
 * LeoVantage Web Studio — Real Portfolio & Case Study Catalog (8 Projects)
 *
 * NOTE: Fields marked with `isPrototype: true` or `PROTOTYPE` comments contain
 * placeholder data pending final client verification from the founder:
 *   1. Exact Live Website / Google Play Store URLs
 *   2. Final public client naming (Vastu Purush vs Vastutej Infratech) & pricing guide brackets
 *   3. Verified real client quotes / reviews (replace with approved client quotes)
 *   4. Primary phone CTA configuration (see src/data/studioConfig.js)
 */

export const PROJECT_IMAGES = {
  'pid-education': '/images/projects/pid-education/cover.webp',
  nextstep: '/images/projects/nextstep/cover.webp',
  'sohan-mali-architect': '/images/projects/sohan-mali-architect/cover.webp',
  'vastu-purush': '/images/projects/vastu-purush/cover.webp',
  'wakeup-bell': '/images/projects/wakeup-bell/cover.webp',
  consistency: '/images/projects/consistency/cover.webp',
  'why-use': '/images/projects/why-use/cover.webp',
  'smart-notes': '/images/projects/smart-notes/cover.webp'
};

export const PROJECT_FILTERS = [
  { label: 'ALL WORK', val: 'all' },
  { label: 'CLIENT ECOSYSTEMS', val: 'client' },
  { label: 'WEB & CMS', val: 'web' },
  { label: 'MOBILE APPS', val: 'mobile' },
  { label: 'EDUCATION & ERP', val: 'education' },
  { label: 'GOOGLE PLAY', val: 'product' },
  { label: 'IN-HOUSE R&D', val: 'rd' }
];

export const PROJECTS = [
  {
    id: 'pid-education',
    order: 1,
    title: 'Patel Institute Dongargaon (PID)',
    projectType: 'client', // 'client' | 'product' | 'rd'
    badgeText: 'CLIENT ECOSYSTEM • LIVE',
    image: PROJECT_IMAGES['pid-education'],
    category: 'client education web mobile erp',
    categoryLabel: 'EDUCATION ERP • WEB, APPS & IOT',
    tagline:
      'Complete digital ecosystem uniting the institute website, admin portal, Student & Parent Android apps, and ESP32 RFID smart attendance hardware.',
    year: '2026',
    tech: ['Next.js 16', 'React 19', 'Firebase', 'Gemini AI', 'Capacitor 8', 'Expo / React Native', 'ESP32 RFID'],
    featured: true,
    status: 'Published',
    verificationStatus: 'Live in Production',
    client: 'Patel Institute Dongargaon',
    location: 'Dongargaon, Chhattisgarh',
    industry: 'Education & Coaching Institute',
    timeline: '10–12 Weeks', // PROTOTYPE: confirm exact delivery timeline
    role: 'Full-Stack Architecture, UI/UX, Mobile Apps & IoT Integration',
    platforms: ['Public Website', 'Admin Portal', 'Student App', 'Parent App', 'ESP32 RFID Hardware'],
    // PROTOTYPE URLs: confirm exact Play Store & live URLs
    liveUrl: 'https://patelinstitute.in',
    playStoreUrls: [
      {
        label: 'PID Student App',
        url: 'https://play.google.com/store/apps/details?id=in.patelinstitutedgn.studentapp',
        packageId: 'in.patelinstitutedgn.studentapp',
        isPrototype: true
      },
      {
        label: 'PID Parent App',
        url: 'https://play.google.com/store/apps/details?id=in.patelinstitutedgn.parentapp',
        packageId: 'in.patelinstitutedgn.parentapp',
        isPrototype: true
      }
    ],
    gallery: [
      {
        url: '/images/projects/pid-education/cover.webp',
        caption: 'PID Ecosystem Overview — Website, Apps & RFID Hardware',
        type: 'desktop'
      },
      {
        url: '/images/projects/pid-education/banner.webp',
        caption: 'Official Institute Branding & Digital Welcome Experience',
        type: 'desktop'
      },
      {
        url: '/images/projects/pid-education/campus-01.webp',
        caption: 'Institute Showcase & Student Activities Gallery',
        type: 'desktop'
      },
      {
        url: '/images/projects/pid-education/campus-02.webp',
        caption: 'Campus Visuals Optimized for Fast Mobile Loading',
        type: 'desktop'
      }
    ],
    videoUrl: '',
    problem:
      'Managing classes from Class 2nd to 12th, B.Sc., Navodaya, Prayas, JEE, and NEET batches across paper attendance registers, disconnected phone messages, and manual parent updates created daily bottlenecks for faculty and left parents without real-time visibility.',
    solution:
      'We engineered a 5-part connected platform: a fast Next.js 16 public website, a centralized Admin Portal, dedicated Student & Parent Android apps (offline-capable with push alerts), Gemini AI-assisted test/attendance APIs, and custom ESP32 RFID firmware (`PID_RFID_v7_3_LightningSync`) syncing student taps directly to the cloud.',
    challenges: [
      {
        title: 'Real-Time Physical-to-Cloud Attendance',
        challenge: 'Attendance registers were slow and prone to missed parent notifications during busy batch shifts.',
        solution: 'Engineered custom ESP32 RFID firmware with device heartbeat, OTA endpoints, and cached sync (`/api/attendance/sync-rfid`) connected straight to Firebase.',
        impact: 'Tap-to-cloud attendance records with automated parent alert triggers.'
      },
      {
        title: 'Two Distinct Mobile User Journeys',
        challenge: 'Students need study materials, PDFs, lectures, and tests; parents need clean attendance, notices, and performance views.',
        solution: 'Built dedicated Student and Parent Android apps (`in.patelinstitutedgn.studentapp` & `parentapp`) sharing one cloud backend with custom notification sounds.',
        impact: 'Focused, clutter-free experience for both audiences.'
      },
      {
        title: 'AI-Assisted Content & Test Workflows',
        challenge: 'Manually drafting repetitive test checks and parent summaries consumed significant staff hours.',
        solution: 'Integrated server-side Gemini AI routes (`/api/gemini`, `/api/attendance/gemini`) with scheduled absent-alert automation.',
        impact: 'Faster academic workflows managed straight from the web portal.'
      }
    ],
    deliverables: [
      'SEO-Optimized Next.js 16 Institute Website & PWA',
      'Centralized Admin Panel (Courses, Toppers, Events, Notifications)',
      'Dedicated Android Student App (Lectures, PDFs, Tests, AI Helper)',
      'Dedicated Android Parent App (Attendance, Notices, Performance)',
      'ESP32 RFID Firmware & Device Management APIs (Heartbeat & OTA)',
      'Privacy Policy & Play Store Compliance Legal Pages'
    ],
    stats: [
      { label: 'Connected Platforms', value: '5' },
      { label: 'Android Apps Shipped', value: '2' },
      { label: 'Hardware Sync', value: 'ESP32 RFID' }
    ],
    pricingGuide: {
      tierLabel: 'Enterprise Multi-App Ecosystem',
      startingRange: '₹75,000+', // PROTOTYPE: confirm public starting bracket
      timelineEstimate: '10–14 Weeks',
      note: 'Indicative range for a custom web portal, admin system, dual mobile apps, and optional IoT/hardware integration. Final quote depends on exact modules.',
      isPrototype: true
    },
    mockTitle: 'PID CONNECTED ECOSYSTEM',
    reviewRefId: '',
    quote:
      'Sample placeholder — replace with verified quote from Patel Institute Dongargaon management once approved for public display.',
    author: 'Patel Institute Dongargaon',
    authorRole: 'Client Review Pending Verification',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw the Patel Institute Dongargaon (Web + Apps + RFID) case study and want to discuss a similar education platform.'
  },
  {
    id: 'nextstep',
    order: 2,
    title: 'NEXTSTEP AI Solutions',
    projectType: 'client',
    badgeText: 'CLIENT ECOSYSTEM • LIVE',
    image: PROJECT_IMAGES.nextstep,
    category: 'client education web mobile erp',
    categoryLabel: 'EDTECH • MOBILE APP, ADMIN & DESKTOP',
    tagline:
      'Multi-platform learning academy featuring a Capacitor Android app, React 19 Admin Panel, Windows Desktop (.exe) console, Jitsi live classes, and push alerts.',
    year: '2026',
    tech: ['Vite 8', 'Capacitor 8', 'React 19', 'Electron', 'Firebase Functions', 'FCM Push', 'Jitsi Meet', 'PDF.js'],
    featured: true,
    status: 'Published',
    verificationStatus: 'Live in Production',
    client: 'NEXTSTEP AI Solutions',
    location: 'Chhattisgarh, India',
    industry: 'AI & Technical Education',
    timeline: '8–10 Weeks', // PROTOTYPE
    role: 'End-to-End Mobile App, Web Admin, Windows Desktop App & Cloud Backend',
    platforms: ['Android Student App', 'Web Admin Panel', 'Windows Desktop .EXE', 'Live Classrooms', 'Legal Site (Deno)'],
    liveUrl: 'https://nextstepacademy.online', // PROTOTYPE: confirm exact public URL
    playStoreUrls: [
      {
        label: 'NEXTSTEP Academy App',
        url: 'https://play.google.com/store/apps/details?id=com.nextstep.academy',
        packageId: 'com.nextstep.academy',
        isPrototype: true
      }
    ],
    gallery: [
      {
        url: '/images/projects/nextstep/cover.webp',
        caption: 'NEXTSTEP AI Solutions — Android Learning App Ecosystem',
        type: 'desktop'
      },
      {
        url: '/images/projects/nextstep/app-home.webp',
        caption: 'Student Home Dashboard with Quick Actions & Enrolled Courses',
        type: 'mobile'
      },
      {
        url: '/images/projects/nextstep/app-courses.webp',
        caption: 'My Batches & Course Explorer with Study Material Access',
        type: 'mobile'
      }
    ],
    videoUrl: '',
    problem:
      'Courses, study PDFs, recorded lectures, live sessions, admissions, and student notices were fragmented across multiple apps and chat groups — creating confusion for learners and extra manual coordination for administrators.',
    solution:
      'We designed and built a unified EdTech suite: a smooth Capacitor-powered Android student app (`com.nextstep.academy`) with bundled PDF.js viewing and push alerts, a React 19 Admin Panel packaged both for the web and as an installable Windows desktop `.exe`, integrated Jitsi live classrooms, and an automated legal compliance site.',
    challenges: [
      {
        title: 'Reliable In-App PDF & Lecture Delivery',
        challenge: 'Opening study notes in external apps broke student focus and behaved inconsistently across Android phones.',
        solution: 'Bundled a dedicated offline-friendly PDF.js viewer (`pdfJsNotesViewer.js`) alongside custom video playback and download management inside the Capacitor shell.',
        impact: 'Smooth in-app study flow without jumping between third-party viewers.'
      },
      {
        title: 'Desktop-Speed Admin Operations',
        challenge: 'Managing admissions, registrations, courses, chapters, teachers, reviews, and live classes needed a fast back-office app.',
        solution: 'Packaged the React 19 Admin Panel both on Vercel and as an Electron Windows installer (`NEXTSTEP Admin Setup.exe`) with Firebase Auth & Cloud Functions.',
        impact: 'Unified management for batches, notifications, notes, and live schedules.'
      },
      {
        title: 'Live Classes & Instant Alerts',
        challenge: 'Students missed scheduled classes and announcements when shared only on messaging groups.',
        solution: 'Integrated Jitsi live sessions with Firebase Cloud Messaging push notifications and a dedicated Alert Center tab inside the app.',
        impact: 'Single hub for live class links, announcements, and project submissions.'
      }
    ],
    deliverables: [
      'Student Android App (`com.nextstep.academy`) via Capacitor 8',
      'Web Admin Panel (Courses, Lectures, Notes, Admissions, Reviews, Projects)',
      'Windows Desktop Admin Installer (Electron `.exe`)',
      'Jitsi Live Classrooms & Firebase Push Notification System',
      'Firebase Cloud Functions Backend & Firestore Security Setup',
      'Dedicated Legal / Privacy Site (Deno Deploy & Static Export)'
    ],
    stats: [
      { label: 'Client Surfaces', value: '4' },
      { label: 'Admin Packaging', value: 'Web + .EXE' },
      { label: 'Live Delivery', value: 'Jitsi + FCM' }
    ],
    pricingGuide: {
      tierLabel: 'Custom EdTech LMS Suite',
      startingRange: '₹55,000+', // PROTOTYPE
      timelineEstimate: '8–12 Weeks',
      note: 'Indicative range for a branded learning mobile app, full admin panel, live class integration, and optional Windows desktop packaging.',
      isPrototype: true
    },
    mockTitle: 'NEXTSTEP LEARNING SUITE',
    reviewRefId: '',
    quote:
      'Sample placeholder — replace with verified quote from NEXTSTEP AI Solutions team once approved for public display.',
    author: 'NEXTSTEP AI Solutions',
    authorRole: 'Client Review Pending Verification',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw the NEXTSTEP AI Solutions (EdTech App + Admin + Desktop) case study and want a quote for my academy or LMS.'
  },
  {
    id: 'sohan-mali-architect',
    order: 3,
    title: 'Architect Sohan Mali',
    projectType: 'client',
    badgeText: 'CLIENT WEB + CMS • LIVE',
    image: PROJECT_IMAGES['sohan-mali-architect'],
    category: 'client web cms architecture',
    categoryLabel: 'ARCHITECTURE • PORTFOLIO & DESKTOP CMS',
    tagline:
      'Luxury editorial architecture website powered by real-time Firebase sync and a custom Electron + Express + Cloudinary CMS panel supporting bilingual categories.',
    year: '2026',
    tech: ['React 18', 'TypeScript', 'Vite', 'Firebase Realtime DB', 'Electron', 'Express.js', 'Cloudinary'],
    featured: true,
    status: 'Published',
    verificationStatus: 'Live in Production',
    client: 'Architect Sohan Mali Studio',
    location: 'India', // PROTOTYPE: confirm city
    industry: 'Architecture & Interior Design',
    timeline: '5–6 Weeks', // PROTOTYPE
    role: 'Frontend Re-Architecture, Real-Time CMS Integration & Admin Tooling',
    platforms: ['Editorial Public Website', 'Custom Desktop CMS (.EXE)', 'Serverless API (Vercel)', 'Cloudinary Media Pipeline'],
    liveUrl: '', // PROTOTYPE: add live domain URL
    playStoreUrls: [],
    gallery: [
      {
        url: '/images/projects/sohan-mali-architect/cover.webp',
        caption: 'Editorial Portfolio & Real-Time CMS Showcase',
        type: 'desktop'
      },
      {
        url: '/images/projects/sohan-mali-architect/arch-01.webp',
        caption: 'Real Architectural Project Visual from Studio Catalogue',
        type: 'desktop'
      },
      {
        url: '/images/projects/sohan-mali-architect/arch-02.webp',
        caption: 'Responsive Gallery Card & High-Res Detail Preview',
        type: 'desktop'
      },
      {
        url: '/images/projects/sohan-mali-architect/arch-03.webp',
        caption: 'Dynamic Category Filtering Supporting Hindi & English',
        type: 'desktop'
      },
      {
        url: '/images/projects/sohan-mali-architect/arch-04.webp',
        caption: 'Optimized Media Delivery via Cloudinary & Asset Resolver',
        type: 'desktop'
      }
    ],
    videoUrl: '',
    problem:
      'The previous single-file ~99 KB static HTML site broke whenever new projects, categories, or testimonials were added — and its admin panel wrote to three separate places (local JSON, Firebase, and an old HTML publisher) causing live content drift.',
    solution:
      'We re-architected the public showcase into a strictly typed React 18 + TypeScript app that subscribes directly to Firebase Realtime Database (`onValue`), making every add, edit, or delete in the custom Electron/Express CMS appear instantaneously with zero manual HTML rebuilds.',
    challenges: [
      {
        title: 'Eliminating CMS & Live Site Drift',
        challenge: 'Previously, adding new featured cards or categories failed silently because the old DOM mutated fixed HTML nodes by index.',
        solution: 'Replaced static DOM mutation with a single typed data contract (`src/types/content.ts`) and live Firebase `onValue` subscription rendering dynamic arrays.',
        impact: 'Admin updates appear immediately on the live website with zero publish step.'
      },
      {
        title: 'Bilingual & Dynamic Category Engine',
        challenge: 'The studio needed custom project categories including Hindi (`रेखाटने` — Sketches & Drawings) without hard-coded filters.',
        solution: 'Built data-driven filter pills and modal galleries derived directly from live database records.',
        impact: 'Unlimited new categories & galleries manageable directly by the studio.'
      },
      {
        title: 'Hybrid Legacy + Cloud Media Resolution',
        challenge: 'Over 80 legacy project images lived on relative paths while new uploads went to Cloudinary.',
        solution: 'Created a unified `assetUrl()` resolver seamlessly supporting both legacy `/media/*` paths and HTTPS Cloudinary URLs.',
        impact: 'Zero broken images across historical and newly uploaded projects.'
      }
    ],
    deliverables: [
      'Luxury Editorial React 18 + TypeScript Website',
      'Live Firebase Realtime Database Integration (`onValue`)',
      'Dynamic Filterable Portfolio & Lightbox Modal Galleries',
      'Custom Electron Desktop & Express Admin CMS Panel',
      'Vercel Serverless API & Cloudinary Media Pipeline',
      'SEO-Ready Privacy & Responsive Mobile/Desktop Layouts'
    ],
    stats: [
      { label: 'Media Assets Managed', value: '87+' },
      { label: 'Initial Catalogue', value: '12+ Projects' },
      { label: 'Publish Sync', value: 'Real-Time' }
    ],
    pricingGuide: {
      tierLabel: 'Custom Portfolio + CMS',
      startingRange: '₹28,000 – ₹45,000', // PROTOTYPE
      timelineEstimate: '4–6 Weeks',
      note: 'Indicative range for a custom-designed brand website with a real-time admin panel, dynamic gallery management, and cloud image uploads.',
      isPrototype: true
    },
    mockTitle: 'ARCHITECT SOHAN MALI CMS',
    reviewRefId: '',
    quote:
      'Sample placeholder — replace with verified quote from Architect Sohan Mali once approved for public display.',
    author: 'Architect Sohan Mali',
    authorRole: 'Client Review Pending Verification',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw the Architect Sohan Mali portfolio & custom CMS case study and want a similar website with admin panel.'
  },
  {
    id: 'vastu-purush',
    order: 4,
    title: 'Vastu Purush / Vastutej Infratech', // PROTOTYPE: confirm final public brand name
    projectType: 'client',
    badgeText: 'CLIENT WEB + ERP • LIVE',
    image: PROJECT_IMAGES['vastu-purush'],
    category: 'client web erp construction',
    categoryLabel: 'CONSTRUCTION • BRAND SITE & ERP',
    tagline:
      'Brand showcase website paired with a custom React 19 construction site management ERP for multi-site material, labour, billing, and PDF reporting.',
    year: '2026',
    tech: ['React 19', 'Vite 8', 'Firebase', 'Recharts', 'jsPDF + AutoTable', 'HTML/CSS/JS'],
    featured: true,
    status: 'Published',
    verificationStatus: 'Live in Production',
    client: 'Vastutej Infratech (Vastu Purush)', // PROTOTYPE: confirm exact client name
    location: 'Maharashtra / India', // PROTOTYPE
    industry: 'Construction & Infrastructure',
    timeline: '6–8 Weeks', // PROTOTYPE
    role: 'Web Showcase Design & Custom Construction ERP Development',
    platforms: ['Construction Brand Website', 'Internal Site Management ERP', 'PDF Billing Engine', 'Visual Analytics'],
    liveUrl: '', // PROTOTYPE: confirm live URL (avoid exposing internal GitHub Pages if custom domain exists)
    playStoreUrls: [],
    gallery: [
      {
        url: '/images/projects/vastu-purush/cover.webp',
        caption: 'Construction Brand Website & Management ERP Module Overview',
        type: 'desktop'
      }
    ],
    videoUrl: '',
    problem:
      'Construction contractors and site owners often lose track of cement/steel vendor advances, daily labour worker payouts, partial vs paid bills, and true site-level costs when juggling paper notebooks and spreadsheets.',
    solution:
      'We built a premium public-facing brand website (`Vastutej Infratech`) alongside a dedicated React 19 Construction Management ERP connected to Firebase — tracking ongoing and completed sites, material ledgers, labour entries, payment modes (`Cash`, `UPI`, `NEFT`, `Cheque`), Recharts financial analytics, and instant `jsPDF` bill exports.',
    challenges: [
      {
        title: 'Multi-Site Material & Labour Accounting',
        challenge: 'Each site mixes vendor materials, contractor labour advances, partial settlements, and overheads.',
        solution: 'Structured separate real-time Firebase collections for sites, material entries, labour entries, and direct bills with live advance/remaining balance computation.',
        impact: 'Clear financial snapshot per site without manual Excel formulas.'
      },
      {
        title: 'Instant Printable Billing & Financial Visuals',
        challenge: 'Owners needed ready-to-share PDF summaries and quick cost-breakdown charts on desktop and tablet.',
        solution: 'Integrated `jsPDF` + `jspdf-autotable` for downloadable tabular bills and `Recharts` for live Material vs Labour vs Revenue comparison.',
        impact: 'Professional client/contractor statements generated in one click.'
      }
    ],
    deliverables: [
      'Premium Construction Showcase Website (Residential, Commercial, Interior, Infra)',
      'Custom React 19 Site Management & ERP Dashboard',
      'Ongoing & Completed Sites Tracker with Progress & Contractors',
      'Material & Labour Expense Ledgers (Paid / Partial / Advance / Unpaid)',
      'Interactive Cost & Revenue Charts (Recharts)',
      'One-Click PDF Bill & Report Generator (jsPDF AutoTable)'
    ],
    stats: [
      { label: 'Core ERP Modules', value: '5+' },
      { label: 'Expense Categories', value: 'Material & Labour' },
      { label: 'Export Engine', value: 'PDF Bills' }
    ],
    pricingGuide: {
      tierLabel: 'Business Website + Custom ERP',
      startingRange: '₹45,000 – ₹85,000', // PROTOTYPE
      timelineEstimate: '6–10 Weeks',
      note: 'Indicative range for a branded business website plus a custom internal operations dashboard with PDF billing and role-based Firebase access.',
      isPrototype: true
    },
    mockTitle: 'VASTUTEJ CONSTRUCTION ERP',
    reviewRefId: '',
    quote:
      'Sample placeholder — replace with verified quote from Vastu Purush / Vastutej Infratech once approved for public display.',
    author: 'Vastutej Infratech',
    authorRole: 'Client Review Pending Verification',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw the Vastu Purush / Construction ERP case study and want to build a similar site management dashboard.'
  },
  {
    id: 'wakeup-bell',
    order: 5,
    title: 'WakeUp Bell',
    projectType: 'product',
    badgeText: 'GOOGLE PLAY PRODUCT • ANDROID',
    image: PROJECT_IMAGES['wakeup-bell'],
    category: 'product mobile productivity',
    categoryLabel: 'NATIVE ANDROID • SMART ALARM UTILITY',
    tagline:
      'Anti-cheat native Android smart alarm clock featuring QR/Barcode wake missions, snooze penalty, volume lock, and a post-alarm morning app launcher.',
    year: '2026',
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Hilt', 'Room DB', 'CameraX', 'ML Kit Barcode', 'Media3 ExoPlayer'],
    featured: false,
    status: 'Published',
    verificationStatus: 'Live on Google Play',
    client: 'LeoVantage Web Studio (In-House Product)',
    location: 'Google Play Store',
    industry: 'Mobile Productivity & Utility',
    timeline: '4–6 Weeks',
    role: 'Product Design, Native Kotlin Engineering & Play Store Release',
    platforms: ['Native Android App (API 26–36)', 'Google Play Store'],
    liveUrl: '',
    playStoreUrls: [
      {
        label: 'Google Play — WakeUp Bell',
        url: 'https://play.google.com/store/apps/details?id=com.wakelock.ai',
        packageId: 'com.wakelock.ai',
        isPrototype: true
      }
    ],
    gallery: [
      {
        url: '/images/projects/wakeup-bell/cover.webp',
        caption: 'WakeUp Bell — OLED Nocturnal Precision Smart Alarm',
        type: 'desktop'
      },
      {
        url: '/images/projects/wakeup-bell/icon.webp',
        caption: 'Custom App Icon & Brand Identity',
        type: 'desktop'
      }
    ],
    videoUrl: '',
    problem:
      'Heavy sleepers routinely dismiss or snooze standard phone alarms while half-asleep — or force-close the app and lower volume — causing missed mornings and broken routines.',
    solution:
      'We engineered a native Kotlin & Jetpack Compose alarm (`com.wakelock.ai`, v1.2.0) enforcing real physical wake-up via registered QR/Barcode scans powered by CameraX + ML Kit, snooze penalties, Accessibility/Overlay/Device Admin anti-cheat guards, and automatic post-alarm morning app handoff.',
    challenges: [
      {
        title: 'Preventing Half-Asleep Force-Close Cheating',
        challenge: 'Standard alarms allow users to mute volume, power off, or swipe away the alarm screen effortlessly.',
        solution: 'Combined optional No Power-Off, Anti-Force Close overlay guard, Volume Lock, Exact Alarms, and Full-Screen Intent permissions with a guided Android 13–16 setup flow.',
        impact: 'Robust wake reliability across modern Android versions (API 26–36).'
      },
      {
        title: 'Strict QR/Barcode Mission Verification',
        challenge: 'Generic scanner alarms accept any random barcode without verifying the user actually walked to their target.',
        solution: 'Built a registered code pool supporting both live CameraX scanning and Photo Picker uploads, plus a +1 extra scan penalty per snooze.',
        impact: 'Reliable, tamper-resistant wake routine without cloud dependencies.'
      }
    ],
    deliverables: [
      '6-Screen Native Jetpack Compose OLED UI',
      'CameraX + ML Kit QR / Barcode Wake Mission Engine',
      'Gradual Volume Ramp (10s–120s), Custom Ringtone SAF & Vibration Patterns',
      'Anti-Cheat Guards (Accessibility, Overlay, Device Admin & Volume Lock)',
      'Post-Alarm App Launcher with Media Volume Handoff & Deep Links',
      'Google Play Production Build (v1.2.0)'
    ],
    stats: [
      { label: 'Android Support', value: 'API 26–36' },
      { label: 'Release Version', value: 'v1.2.0' },
      { label: 'Stack', value: 'Kotlin + ML Kit' }
    ],
    pricingGuide: {
      tierLabel: 'Native Android App Build',
      startingRange: '₹30,000 – ₹60,000', // PROTOTYPE
      timelineEstimate: '4–8 Weeks',
      note: 'Indicative range for a custom native Kotlin / Jetpack Compose Android app with device APIs, offline Room storage, and Google Play release support.',
      isPrototype: true
    },
    mockTitle: 'WAKEUP BELL — ANDROID',
    reviewRefId: '',
    quote: '',
    author: '',
    authorRole: '',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw WakeUp Bell on your portfolio and want to discuss building a custom Android app.'
  },
  {
    id: 'consistency',
    order: 6,
    title: 'Consistency — Focus & Notes',
    projectType: 'product',
    badgeText: 'GOOGLE PLAY PRODUCT • ANDROID',
    image: PROJECT_IMAGES.consistency,
    category: 'product mobile productivity',
    categoryLabel: 'NATIVE ANDROID • HABIT, FOCUS & PDF NOTES',
    tagline:
      '100% offline-first Android app balancing daily priority floors, a progressive 5-10-10 focus timer, Glance home widgets, rich notes, and offline PDF annotation.',
    year: '2026',
    tech: ['Kotlin', 'Jetpack Compose', 'Room DB', 'DataStore', 'WorkManager', 'Glance Widgets', 'Foreground Service'],
    featured: false,
    status: 'Published',
    verificationStatus: 'Live on Google Play',
    client: 'LeoVantage Web Studio (In-House Product)',
    location: 'Google Play Store',
    industry: 'Productivity & Study Tech',
    timeline: '6–8 Weeks',
    role: 'Product Design, Native Kotlin Architecture, Promo Media & Play Store Launch',
    platforms: ['Native Android App (API 26–36)', 'Home Screen Glance Widgets', 'Google Play Store'],
    liveUrl: '',
    playStoreUrls: [
      {
        label: 'Google Play — Consistency',
        url: 'https://play.google.com/store/apps/details?id=com.gulesh.consistency',
        packageId: 'com.gulesh.consistency',
        isPrototype: true
      }
    ],
    gallery: [
      {
        url: '/images/projects/consistency/feature.webp',
        caption: 'Consistency — Google Play Store Feature Graphic',
        type: 'desktop'
      },
      {
        url: '/images/projects/consistency/01-today.webp',
        caption: 'Today Dashboard — Daily Balance Score & Neglect Radar',
        type: 'mobile'
      },
      {
        url: '/images/projects/consistency/02-focus.webp',
        caption: 'Progressive 5-10-10 Focus Timer & Distraction Parking Lot',
        type: 'mobile'
      },
      {
        url: '/images/projects/consistency/03-priorities.webp',
        caption: 'Priorities Manager with Minimum Floors & Ideal Targets',
        type: 'mobile'
      },
      {
        url: '/images/projects/consistency/04-notes.webp',
        caption: 'Integrated Unlimited-Depth Offline Smart Notes',
        type: 'mobile'
      },
      {
        url: '/images/projects/consistency/05-pdf.webp',
        caption: 'Offline Image & Multi-Page PDF Annotator',
        type: 'mobile'
      },
      {
        url: '/images/projects/consistency/06-insights.webp',
        caption: '35-Day Heatmap, Balance Charts & Weekly Reflection',
        type: 'mobile'
      },
      {
        url: '/images/projects/consistency/07-dark.webp',
        caption: 'AMOLED Dark Mode Crafted for Late-Night Study',
        type: 'mobile'
      }
    ],
    videoUrl: '',
    problem:
      'Most habit trackers reward raw hours on a single task — letting students or professionals overwork one exciting goal while silently neglecting reading, practicals, health, or revision.',
    solution:
      'We designed Consistency (`com.gulesh.consistency`, v1.0.1) around a Daily Balance Score with minimum time floors, a Neglect Radar, a low-friction 5-10-10 Foreground Service timer with synthesized offline chimes, integrated smart notes & PDF annotations, Android Glance home widgets, and portable ZIP ownership — zero ads, zero trackers, zero account required.',
    challenges: [
      {
        title: 'Fair Cross-Category Habit Scoring',
        challenge: 'Simple streak counters hide imbalance when one category dominates all focus time.',
        solution: 'Built a dedicated `BalanceEngine.kt` enforcing minimum daily floors, Minimum Day Mode, and exam/recovery routine profiles.',
        impact: 'Honest daily visibility across every priority area.'
      },
      {
        title: 'Background-Safe Concurrent Timers',
        challenge: 'Focus timers and wellness/break timers must stay accurate when users switch to study PDFs or lock their screen.',
        solution: 'Implemented an Android Foreground Service with live notification controls plus wall-clock break timers and offline audio synthesis (`TimerToneSynthesizer.kt`).',
        impact: 'Reliable session tracking with zero cloud dependency.'
      }
    ],
    deliverables: [
      'Balance Score, Neglect Radar & Smart "Pick For Me" (10m/15m/30m)',
      '5-10-10, Task Minimum, Flowtime & Pomodoro Focus Timer Service',
      'Concurrent Break, Walk, Hydration & Eye-Rest Wellness Timers',
      'Integrated Offline Smart Notes, Checklists & PDF/Image Annotator',
      '4×2 & 2×2 Android Glance Home Screen Widgets',
      'Full Portable ZIP Export/Restore & Play Store Launch Kit'
    ],
    stats: [
      { label: 'Privacy Model', value: '100% Offline' },
      { label: 'Ads & Trackers', value: 'Zero' },
      { label: 'Release Version', value: 'v1.0.1' }
    ],
    pricingGuide: {
      tierLabel: 'Full-Featured Native App',
      startingRange: '₹40,000 – ₹75,000', // PROTOTYPE
      timelineEstimate: '6–10 Weeks',
      note: 'Indicative range for a multi-module native Android app featuring widgets, background services, analytics charts, local DB, and Play Store assets.',
      isPrototype: true
    },
    mockTitle: 'CONSISTENCY — PLAY STORE',
    reviewRefId: '',
    quote: '',
    author: '',
    authorRole: '',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw Consistency on your portfolio and want to discuss a custom productivity or study Android app.'
  },
  {
    id: 'why-use',
    order: 7,
    title: 'Why Use — Digital Wellbeing',
    projectType: 'product',
    badgeText: 'GOOGLE PLAY PRODUCT • ZERO NETWORK',
    image: PROJECT_IMAGES['why-use'],
    category: 'product mobile productivity',
    categoryLabel: 'NATIVE ANDROID • DIGITAL WELLBEING',
    tagline:
      'Privacy-first Android focus shield with ZERO internet permission — pausing mindless app opens, detecting Reels/Shorts doomscrolling, and enforcing cooldown lockouts.',
    year: '2026',
    tech: ['Kotlin', 'Jetpack Compose', 'Room DB', 'DataStore', 'Accessibility Service', 'Device Admin', 'Foreground Service'],
    featured: false,
    status: 'Published',
    verificationStatus: 'Live on Google Play',
    client: 'LeoVantage Web Studio (In-House Product)',
    location: 'Google Play Store',
    industry: 'Digital Wellbeing & Focus',
    timeline: '5–6 Weeks',
    role: 'System Architecture, Anti-Cheat Wellbeing Detectors & Play Store Release',
    platforms: ['Native Android App (API 26–36)', 'Google Play Store', 'Privacy Policy Microsite'],
    liveUrl: '',
    playStoreUrls: [
      {
        label: 'Google Play — Why Use',
        url: 'https://play.google.com/store/apps/details?id=com.why.wellbeing',
        packageId: 'com.why.wellbeing',
        isPrototype: true
      }
    ],
    gallery: [
      {
        url: '/images/projects/why-use/cover.webp',
        caption: 'Why Use — Zero Network Permission Digital Wellbeing Utility',
        type: 'desktop'
      },
      {
        url: '/images/projects/why-use/feature.webp',
        caption: 'Play Store Feature Graphic — Pause Before Opening Apps',
        type: 'desktop'
      },
      {
        url: '/images/projects/why-use/thumb-dark.webp',
        caption: 'Dark Theme Promotional Visual',
        type: 'desktop'
      },
      {
        url: '/images/projects/why-use/thumb-light.webp',
        caption: 'Light Theme Promotional Visual',
        type: 'desktop'
      }
    ],
    videoUrl: '',
    problem:
      'Most screen-time blockers rely on cloud accounts, tracking SDKs, or crude hard locks that users immediately uninstall — while short-form feeds (Instagram Reels, YouTube Shorts) silently eat hours.',
    solution:
      'We engineered Why Use (`com.why.wellbeing`, v1.0.3) with strictly **zero internet permission** so usage logs never leave the phone. Dedicated detectors catch Reels, Shorts, and zombie scrolling in real time, displaying calm intention prompts, friction pauses, floating session timers, and cooldown lockouts.',
    challenges: [
      {
        title: 'Detecting Short-Video Loops On-Device',
        challenge: 'Users often open YouTube or Instagram for a useful purpose, then slip unknowingly into Reels/Shorts.',
        solution: 'Engineered modular on-device detectors (`InstagramReelsDetector.kt`, `YouTubeShortsDetector.kt`, `ZombieScrollDetector.kt`) via Accessibility Service with zero network calls.',
        impact: 'Targeted interception without blocking legitimate messaging or utility usage.'
      },
      {
        title: '100% Verifiable Local Privacy',
        challenge: 'Accessibility utilities require deep user trust to install.',
        solution: 'Excluded network permission entirely, stored all rollups locally in Room DB with CSV export, and published a clear standalone privacy site.',
        impact: 'Maximum user trust and transparent Google Play compliance.'
      }
    ],
    deliverables: [
      'Intention Interception, Friction Pause & Cooldown Lockout Overlays',
      'Reels, Shorts & Zombie Scroll On-Device Detectors',
      'Floating Session Counter Pill & Daily App Budget Schedules',
      'Anti-Cheat Security Center & Device Admin Protection',
      'Local Usage Charts, Daily Rollup Worker & CSV Exporter',
      'Dedicated Vercel Privacy Policy Site & Remotion Promo Video'
    ],
    stats: [
      { label: 'Network Permission', value: 'NONE (0%)' },
      { label: 'Release Version', value: 'v1.0.3' },
      { label: 'Storage', value: 'Local Room DB' }
    ],
    pricingGuide: {
      tierLabel: 'System-Level Android Utility',
      startingRange: '₹35,000 – ₹65,000', // PROTOTYPE
      timelineEstimate: '5–8 Weeks',
      note: 'Indicative range for privacy-first system utilities using Android Accessibility/Overlay APIs, local analytics, and Play Store policy documentation.',
      isPrototype: true
    },
    mockTitle: 'WHY USE — ZERO TRACKING',
    reviewRefId: '',
    quote: '',
    author: '',
    authorRole: '',
    verifiedClient: false,
    isPrototype: true,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw Why Use on your portfolio and want to talk about building a privacy-first Android app.'
  },
  {
    id: 'smart-notes',
    order: 8,
    title: 'Smart Notes',
    projectType: 'rd',
    badgeText: 'IN-HOUSE R&D • PERSONAL SHOWCASE',
    image: PROJECT_IMAGES['smart-notes'],
    category: 'rd web mobile productivity',
    categoryLabel: 'PERSONAL R&D • WEB, ELECTRON & ANDROID',
    tagline:
      'Production-grade offline-first TypeScript monorepo supporting Web, Windows Desktop (.exe), and Android — with unlimited nested notes, PDF pen annotations, and 3-way conflict-free sync.',
    year: '2026',
    tech: ['TypeScript', 'React 19', 'Vite', 'Electron 32', 'Capacitor 8', 'Node / Express', 'SQLite', 'IndexedDB', 'PDF.js'],
    featured: false,
    status: 'Published',
    verificationStatus: 'Internal R&D Showcase',
    client: 'Personal Engineering Project (Not Yet Public)',
    location: 'Internal Lab — LeoVantage Studio',
    industry: 'Knowledge Management & Sync Systems',
    timeline: 'Ongoing R&D',
    role: 'Monorepo Architecture, Sync Engine, Cross-Platform Packaging & UI Design',
    platforms: ['Desktop Web App', 'Windows Desktop .EXE', 'Android App (Capacitor)', 'Node + SQLite Sync Server'],
    liveUrl: '',
    playStoreUrls: [],
    gallery: [
      {
        url: '/images/projects/smart-notes/cover.webp',
        caption: 'Smart Notes — Unified Desktop & Android Offline-First Workspace',
        type: 'desktop'
      },
      {
        url: '/images/projects/smart-notes/desktop-light.webp',
        caption: 'Desktop Rich Text Editor (Light Theme) with Tree Navigation',
        type: 'desktop'
      },
      {
        url: '/images/projects/smart-notes/desktop-dark.webp',
        caption: 'Desktop Workspace (Dark Theme) & Versioned Conflict Tracking',
        type: 'desktop'
      },
      {
        url: '/images/projects/smart-notes/android-library.webp',
        caption: 'Android Library (Light Theme) with Folder Color Themes',
        type: 'mobile'
      },
      {
        url: '/images/projects/smart-notes/android-dark.webp',
        caption: 'Android Library (Dark Theme) Optimized for One-Hand Use',
        type: 'mobile'
      },
      {
        url: '/images/projects/smart-notes/android-pdf.webp',
        caption: 'Offline Multi-Page PDF Annotation Engine (PDF.js)',
        type: 'mobile'
      },
      {
        url: '/images/projects/smart-notes/android-image.webp',
        caption: 'Image Pen Stroke & Draggable Callout Annotations',
        type: 'mobile'
      }
    ],
    videoUrl: '',
    problem:
      'Built as a personal engineering challenge to solve what breaks in most note apps: offline editing stalls, nested folders break on moves, PDF annotations misalign across screen sizes, and cloud sync silently overwrites conflicting edits.',
    solution:
      'Architected a clean npm-workspaces TypeScript monorepo (`packages/shared`, `packages/server`, `packages/client`) combining immediate IndexedDB persistence, outbox delta tracking, deterministic 3-way conflict resolution against an Express + SQLite backend, normalized-coordinate PDF/image annotations, and traversal-safe ZIP backup/restore.',
    challenges: [
      {
        title: 'Zero Silent Data Loss During Offline Sync',
        challenge: 'Editing the same note on desktop and mobile while offline triggers version collisions when reconnected.',
        solution: 'Designed an IndexedDB mutation outbox and deterministic 3-way conflict resolution (`Keep Local`, `Keep Cloud`, `Merge Both`) validated by shared domain types.',
        impact: 'Safe multi-device synchronization without silent overwrites.'
      },
      {
        title: 'Unlimited Nesting Without Tree Cycles',
        challenge: 'Allowing folders inside folders and notes inside notes creates risk of circular parent loops on move.',
        solution: 'Built cycle-prevention graph validation inside `packages/shared` plus clear tree connector lines and 11 custom folder themes.',
        impact: 'Arbitrary knowledge hierarchy with predictable ZIP backup structure.'
      },
      {
        title: 'Screen-Independent PDF & Image Annotations',
        challenge: 'Annotations drawn on a phone misalign when viewed later on a wide desktop monitor.',
        solution: 'Stored pen strokes and draggable text callouts in normalized media coordinate space layered over PDF.js canvases.',
        impact: 'Consistent markup rendering across Android and Desktop screens.'
      }
    ],
    deliverables: [
      'TypeScript Monorepo (`shared`, `server`, `client`) with Automated Tests',
      'React 19 Rich-Text Editor (H1–H3, Checklists, Code Blocks, Undo/Redo)',
      'Offline Image & Multi-Page PDF Annotation Engine (PDF.js)',
      'Electron Windows `.EXE` + Capacitor Android Native Packaging',
      'Node/Express + SQLite Sync Server with JWT Auth & Outbox Engine',
      'Traversal-Safe ZIP Archive Backup & Restore'
    ],
    stats: [
      { label: 'Target Platforms', value: '3' },
      { label: 'Sync Strategy', value: '3-Way Merge' },
      { label: 'Project Status', value: 'R&D / Private' }
    ],
    pricingGuide: {
      tierLabel: 'Custom SaaS / Sync Tool',
      startingRange: '₹60,000+', // PROTOTYPE
      timelineEstimate: '8–12 Weeks',
      note: 'Shown as an internal R&D capability demo — contact us if you need a custom offline-first SaaS, desktop `.exe`, or cross-platform workspace tool.',
      isPrototype: true
    },
    mockTitle: 'SMART NOTES — R&D LABS',
    reviewRefId: '',
    quote: '',
    author: '',
    authorRole: '',
    verifiedClient: false,
    isPrototype: false,
    whatsappPrompt:
      'Hi LeoVantage Web Studio! I saw your Smart Notes R&D monorepo showcase and want to discuss a custom cross-platform desktop/mobile app.'
  }
];
