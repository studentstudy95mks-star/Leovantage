/**
 * Canonical Data & Legal Specification for All 3 Standalone Product Subdomain Websites:
 *   1. WakeUp Bell   -> https://wakeupbell.leovantagewebstudio.com  (com.wakelock.ai, v1.3.0)
 *   2. Why Use       -> https://whyuse.leovantagewebstudio.com      (com.why.wellbeing, v1.0.3)
 *   3. Consistency   -> https://consistency.leovantagewebstudio.com (com.gulesh.consistency, v1.1.0)
 *
 * Every version, Android SDK level, permission, and feature comes directly from
 * each app's real Gradle config and AndroidManifest.xml.
 */

export const STUDIO_PUBLISHER = {
  name: 'LeoVantage Web Studio',
  url: 'https://www.leovantagewebstudio.com',
  email: 'info@leovantagewebstudio.com',
  whatsappDisplay: '+91 95849 40595',
  whatsappDigits: '919584940595',
  location: 'Durg, Chhattisgarh, India'
};

export const PRODUCT_SITES = {
  wakeupbell: {
    slug: 'wakeupbell',
    subdomain: 'wakeupbell.leovantagewebstudio.com',
    origin: 'https://wakeupbell.leovantagewebstudio.com',
    name: 'WakeUp Bell',
    shortName: 'WakeUp Bell',
    fullTitle: 'WakeUp Bell — Anti-Cheat QR Smart Alarm Clock for Android',
    tagline: 'An alarm clock that refuses to shut off until you physically walk away from bed and scan your registered QR or barcode.',
    packageId: 'com.wakelock.ai',
    versionName: '1.3.0',
    versionCode: 5,
    minAndroid: 'Android 8.0+ (API 26–36)',
    releaseDate: '2026-12-20',
    effectiveDate: 'December 26, 2026',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wakelock.ai',
    betaNote: 'Currently rolling out via Google Play Closed Testing (Beta). Need early tester access? Message us on WhatsApp.',
    whatsappBetaUrl: 'https://wa.me/919584940595?text=Hi%20LeoVantage%20Web%20Studio!%20I%20would%20like%20early%20beta%20tester%20access%20for%20WakeUp%20Bell%20(v1.3.0).',
    themeColor: '#0B0E14',
    appCategory: 'UtilitiesApplication',
    price: '0',
    currency: 'INR',
    seo: {
      title: 'WakeUp Bell (v1.3.0) — Anti-Cheat QR & Barcode Smart Alarm for Android',
      description: 'WakeUp Bell is a native Android smart alarm clock with registered QR/Barcode wake missions, snooze penalty (+1 scan), volume lock, anti-force-close shield, and post-alarm morning app launcher. 100% local, zero cloud tracking.',
      keywords: 'WakeUp Bell, WakeUp Bell Android app, QR alarm clock Android, barcode alarm app, anti-cheat alarm clock, smart alarm heavy sleepers, com.wakelock.ai, LeoVantage Web Studio',
      privacyTitle: 'Privacy Policy — WakeUp Bell (com.wakelock.ai)',
      privacyDescription: 'Official Privacy Policy for WakeUp Bell Android smart alarm (com.wakelock.ai). 100% local on-device Room DB storage, zero internet permission, on-device CameraX/ML Kit scanning.',
      termsTitle: 'Terms & Conditions — WakeUp Bell (com.wakelock.ai)',
      termsDescription: 'Official Terms and Conditions for WakeUp Bell Android smart alarm clock (com.wakelock.ai), including alarm reliability notice and optional anti-cheat permission disclosures.'
    },
    heroSpecs: [
      { label: 'Version', value: 'v1.3.0' },
      { label: 'Android', value: 'API 26–36' },
      { label: 'Network', value: '0% (Offline)' },
      { label: 'Cost', value: 'Free · No Ads' }
    ],
    features: [
      {
        code: '01',
        accent: 'cyan',
        title: 'Strict Registered QR / Barcode Missions',
        desc: 'Register your toothpaste, coffee jar, desk book, or bathroom door QR code using live CameraX or gallery upload. Random barcodes are rejected—only your registered target stops the alarm.'
      },
      {
        code: '02',
        accent: 'amber',
        title: 'Snooze Penalty (+1 Extra Scan)',
        desc: 'Cap snoozes at 0–2 per alarm. Every time you hit snooze while half-asleep, WakeUp Bell stacks +1 additional QR scan onto your wake mission so snoozing has a real physical cost.'
      },
      {
        code: '03',
        accent: 'crimson',
        title: 'Anti-Cheat Shield Suite',
        desc: 'Optional opt-in guards for Volume Lock, Anti-Force Close overlay, No Power-Off protection, and Device Admin uninstall shield—engineered with a guided Android 13–16 setup walkthrough.'
      },
      {
        code: '04',
        accent: 'amber',
        title: 'Gradual Volume Ramp & Custom SAF Audio',
        desc: 'Wake smoothly with a 10s–120s volume ramp up to your exact target volume ceiling (10%–100%), custom vibration waveforms, and local MP3 ringtone support via Android Storage Access Framework.'
      },
      {
        code: '05',
        accent: 'emerald',
        title: 'Post-Alarm Morning App Launcher',
        desc: 'The moment your mission clears, WakeUp Bell automatically hands off media volume and launches Spotify, YouTube, your notes app, or a deep-linked morning playlist after 0s, 3s, or 5s.'
      },
      {
        code: '06',
        accent: 'emerald',
        title: 'Zero Internet Permission & Local Room DB',
        desc: 'No account login, no analytics trackers, and zero cloud uploads. CameraX + Google ML Kit scan barcodes completely on-device, and every alarm schedule stays inside local Android Room DB.'
      }
    ],
    missionSteps: [
      {
        step: '01',
        tag: '06:00 AM · ALARM TRIGGERS',
        title: 'Full-Screen Lock-Screen Wake Takeover',
        desc: 'Exact alarm wakes your screen even over lock screen with gradual Media3 ExoPlayer audio ramp and Volume Lock active.'
      },
      {
        step: '02',
        tag: 'SCAN MISSION · CAMERAX + ML KIT',
        title: 'Walk to Your Registered Barcode',
        desc: 'Point your camera (with built-in flashlight toggle) at your registered QR or product barcode across the room. Unregistered codes are denied.'
      },
      {
        step: '03',
        tag: 'ANTI-CHEAT GUARD · ACTIVE',
        title: 'Zero Half-Asleep Shortcuts',
        desc: 'Optional Accessibility, Overlay, and Volume Lock guards stop you from muting audio, swiping the task away, or powering off mid-alarm.'
      },
      {
        step: '04',
        tag: 'MISSION CLEARED · HANDOFF',
        title: 'Automatic Morning App Launch',
        desc: 'Alarm silences cleanly, restores your preferred media volume, and launches your morning music, podcast, or study app in 0–5 seconds.'
      }
    ],
    screens: [
      {
        url: '/images/projects/wakeup-bell/cover.webp',
        caption: 'WakeUp Bell — OLED Nocturnal Precision Interface & Mission Overview'
      }
    ],
    permissions: [
      {
        name: 'Camera (CAMERA)',
        purpose: 'Used strictly on-device by CameraX + ML Kit to verify your registered QR or barcode during an active wake mission. No photos or video are ever saved or transmitted.'
      },
      {
        name: 'Exact Alarms & Full-Screen Intent',
        purpose: 'Guarantees alarms fire on the exact second and display the wake mission screen directly over a locked screen.'
      },
      {
        name: 'Accessibility, Overlay & Device Admin (Optional)',
        purpose: '100% opt-in anti-cheat protections (Anti-Force Close, No Power-Off, Volume Lock) that you can enable or revoke anytime inside Anti-Cheat Settings.'
      },
      {
        name: 'Installed Apps Query (QUERY_ALL_PACKAGES)',
        purpose: 'Populates the local picker inside Post-Alarm App Launcher so you can select which morning app launches after clearing a mission.'
      },
      {
        name: 'Location (Optional Geofencing)',
        purpose: 'Used solely on-device when you explicitly configure location-aware alarm rules. Location coordinates never leave your device.'
      }
    ],
    changelog: [
      {
        version: 'v1.3.0',
        date: 'Dec 2026',
        notes: [
          'Added configurable Target Max Alarm Volume ceiling (10%–100%) with smooth 10s–120s ramp.',
          'Enhanced Android 13–16 Restricted Settings guided 2-step flow for Accessibility anti-cheat guards.',
          'Improved CameraX flashlight toggle & Photo Picker QR/Barcode pool registration.'
        ]
      },
      {
        version: 'v1.2.0',
        date: 'Nov 2026',
        notes: [
          'Introduced Post-Alarm Morning App Launcher with Media Volume Handoff & Spotify/YouTube deep links.',
          'Added +1 extra QR scan snooze penalty and OLED Nocturnal Precision Material 3 polish.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does WakeUp Bell work without an internet connection?',
        a: 'Yes, 100%. WakeUp Bell declares zero INTERNET permission in its Android manifest. Alarm scheduling, CameraX + ML Kit barcode verification, audio ramps, and post-alarm launches all run entirely offline.'
      },
      {
        q: 'What if I lose or damage the item with my registered QR code?',
        a: 'You can register multiple backup QR/barcodes in your mission pool (e.g., both your kitchen coffee jar and desk book) and also import QR images from your photo gallery during setup.'
      },
      {
        q: 'Are Accessibility and Device Admin permissions mandatory?',
        a: 'No. Core alarms, QR/barcode wake missions, gradual volume ramp, and the post-alarm launcher work without them. Anti-cheat shields (Anti-Force Close, No Power-Off, Volume Lock) are completely optional.'
      },
      {
        q: 'Which Android versions are supported?',
        a: 'WakeUp Bell supports Android 8.0 (API 26) through Android 16 (API 36), built natively in Kotlin and Jetpack Compose.'
      }
    ],
    privacySections: [
      {
        title: '1. Zero Internet Permission & Local-Only Architecture',
        paragraphs: [
          'WakeUp Bell (package com.wakelock.ai), developed by LeoVantage Web Studio, is engineered as a 100% offline Android utility. The application does not request android.permission.INTERNET, meaning it is technically unable to transmit personal data, camera frames, alarm schedules, or device telemetry to any external server.',
          'All alarm schedules, registered QR/barcode identifiers, vibration settings, and post-alarm preferences are stored exclusively in local app-private storage (Room Database and Android DataStore) on your device.'
        ]
      },
      {
        title: '2. Personal & Sensitive Data Collection',
        paragraphs: [
          'WakeUp Bell does not collect, sell, rent, or share personal information. There are no user accounts, no cloud sign-in, no advertising networks, and no third-party analytics or crash-tracking SDKs bundled in the app.'
        ]
      },
      {
        title: '3. Camera, Accessibility & Sensitive Android Permissions',
        paragraphs: [
          'WakeUp Bell requests specific Android permissions solely to deliver core alarm and opt-in anti-cheat functionality on your device:'
        ],
        bullets: [
          'Camera (CAMERA): Used exclusively in real time via CameraX and on-device Google ML Kit Barcode Scanning to verify registered QR/barcodes when dismissing an alarm. Camera frames are never recorded, stored, or uploaded.',
          'Accessibility Service, Display Over Other Apps & Device Admin (Optional): Strictly opt-in anti-cheat guards used only while an alarm is actively ringing to prevent accidental force-close, volume muting, or power-off bypasses. WakeUp Bell never reads personal messages, passwords, or keystrokes.',
          'Exact Alarms, Full-Screen Intent & Foreground Service: Required by Android to guarantee accurate wake times, play alarm audio reliably, and show the wake mission over the lock screen.',
          'Location (Optional): Used solely on-device if you enable geofenced alarm rules. Location data is never stored externally or shared.',
          'Installed Packages Query (QUERY_ALL_PACKAGES): Used strictly locally to populate your installed apps list for the optional Post-Alarm Morning App Launcher.'
        ]
      },
      {
        title: '4. Data Retention, Deletion & User Control',
        paragraphs: [
          'Because all data resides strictly on your phone, you have complete control at all times. You can delete individual alarms or registered codes inside the app, revoke any optional permission in Android Settings, or clear app storage / uninstall WakeUp Bell to permanently erase all local data.'
        ]
      },
      {
        title: '5. Children’s Privacy & Policy Updates',
        paragraphs: [
          'WakeUp Bell is a general utility app not directed to children under 13 and collects zero personal data from users of any age. If a future version introduces optional cloud features, this policy will be updated clearly before release.'
        ]
      }
    ],
    termsSections: [
      {
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By installing or using WakeUp Bell (com.wakelock.ai), developed by LeoVantage Web Studio, you agree to these Terms and Conditions. If you do not agree, please uninstall the application.'
        ]
      },
      {
        title: '2. Alarm Reliability & Hardware Limitations',
        paragraphs: [
          'WakeUp Bell uses Android Exact Alarm APIs, Foreground Services, and battery-optimization guidance to maximize alarm reliability. However, operating system power restrictions, dead batteries, silent/hardware switches, manufacturer task killers, or revoked system permissions can affect any mobile alarm. You remain responsible for verifying critical wake-up schedules and keeping your device charged.'
        ]
      },
      {
        title: '3. Optional Anti-Cheat Protections',
        paragraphs: [
          'Anti-Force Close, Volume Lock, No Power-Off, and Device Admin guards are entirely optional features enabled by your explicit consent. Always register accessible QR/barcodes (and a backup code) that you can physically reach. You can disable Device Admin or Accessibility protections anytime in Android Settings when no alarm is active.'
        ]
      },
      {
        title: '4. Intellectual Property & License',
        paragraphs: [
          'WakeUp Bell’s code, interface design, branding, and assets belong to LeoVantage Web Studio. We grant you a personal, non-exclusive, revocable license to use the app on compatible Android devices for lawful personal use.'
        ]
      },
      {
        title: '5. Disclaimer of Warranties & Limitation of Liability',
        paragraphs: [
          'WakeUp Bell is provided "as is" without warranties of any kind. To the fullest extent permitted by law, LeoVantage Web Studio shall not be liable for missed alarms, missed flights/appointments, or indirect damages arising from use or inability to use the application.'
        ]
      }
    ]
  },

  whyuse: {
    slug: 'whyuse',
    subdomain: 'whyuse.leovantagewebstudio.com',
    origin: 'https://whyuse.leovantagewebstudio.com',
    name: 'Why Use',
    shortName: 'Why Use',
    fullTitle: 'Why Use — Privacy-First Digital Wellbeing & Reels/Shorts Shield for Android',
    tagline: 'Pause mindless opens, surgically block Instagram Reels & YouTube Shorts while keeping DMs open, with strictly zero internet permission.',
    packageId: 'com.why.wellbeing',
    versionName: '1.0.3',
    versionCode: 4,
    minAndroid: 'Android 8.0+ (API 26–36)',
    releaseDate: '2026-12-18',
    effectiveDate: 'December 26, 2026',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.why.wellbeing',
    betaNote: 'Currently rolling out via Google Play Closed Testing (Beta). Want early tester access? Message us on WhatsApp.',
    whatsappBetaUrl: 'https://wa.me/919584940595?text=Hi%20LeoVantage%20Web%20Studio!%20I%20would%20like%20early%20beta%20tester%20access%20for%20Why%20Use%20(v1.0.3).',
    themeColor: '#F6F4EF',
    appCategory: 'LifestyleApplication',
    price: '0',
    currency: 'INR',
    seo: {
      title: 'Why Use (v1.0.3) — Zero-Internet Digital Wellbeing & Reels/Shorts Blocker for Android',
      description: 'Why Use is a calm, privacy-first Android digital wellbeing utility with ZERO internet permission. Break app-opening reflexes with Mindful Breath Pause, Intention Gatekeeper, surgical Reels/Shorts blocking, and local Room DB insights.',
      keywords: 'Why Use app, Why Use digital wellbeing, block Instagram Reels Android, block YouTube Shorts Android, privacy screen time blocker, zero internet wellbeing app, com.why.wellbeing, LeoVantage Web Studio',
      privacyTitle: 'Privacy Policy — Why Use (com.why.wellbeing)',
      privacyDescription: 'Official Privacy Policy for Why Use Android digital wellbeing app (com.why.wellbeing). Strictly zero internet permission, 100% on-device Accessibility analysis, zero data collection.',
      termsTitle: 'Terms & Conditions — Why Use (com.why.wellbeing)',
      termsDescription: 'Official Terms and Conditions for Why Use (com.why.wellbeing), covering Accessibility Service wellbeing disclosures, strict mode opt-in, and local CSV data ownership.'
    },
    heroSpecs: [
      { label: 'Version', value: 'v1.0.3' },
      { label: 'Internet Perm', value: 'NONE (0%)' },
      { label: 'Storage', value: 'Local Room DB' },
      { label: 'Price', value: 'Free · No Ads' }
    ],
    features: [
      {
        code: '01',
        title: 'Mindful Breath Pause',
        desc: 'Before a distracting app opens, a quiet timed breath pause interrupts automatic thumb reflex—giving your conscious brain five calm seconds to decide if you actually want to enter.'
      },
      {
        code: '02',
        title: 'Intention Gatekeeper',
        desc: 'State your purpose and pick a deliberate time cap or reel allowance before unlocking. When your chosen session ends, Why Use nudges you out without guilt or loud alarms.'
      },
      {
        code: '03',
        title: 'Surgical Reels & Shorts Blocking',
        desc: 'Keep Instagram DMs, search, and long-form YouTube learning videos completely accessible while surgically intercepting infinite Reels, Shorts, and algorithmic feeds.'
      },
      {
        code: '04',
        title: 'Zombie Scroll & Cooldown Lockouts',
        desc: 'On-device scroll detectors catch repetitive endless scrolling loops and transition gently into a calm full-screen cooldown timer so short breaks never steal two hours.'
      },
      {
        code: '05',
        title: 'Deep Focus & Anti-Cheat Strict Mode',
        desc: 'Schedule recurring daily focus windows and per-app budgets, reinforced by optional Wait, Mental Math, or Quote friction plus Device Admin uninstall protection.'
      },
      {
        code: '06',
        title: '100% Verifiable Zero-Network Privacy',
        desc: 'Android manifest completely omits INTERNET permission. All daily rollups, intention logs, and screen-time charts stay locally in Room DB with one-tap CSV export.'
      }
    ],
    surgicalCompare: {
      keptOpen: [
        'Instagram Direct Messages & Replies',
        'YouTube Long-Form Lectures & Search',
        'Important Calls, Calendar & Utility Apps',
        'Deliberate Timed Sessions You Approve'
      ],
      blocked: [
        'Instagram Reels Infinite Feed',
        'YouTube Shorts Auto-Loops',
        'Mindless Sub-Minute Habit Opens',
        'Late-Night Zombie Doomscrolling'
      ]
    },
    screens: [
      { url: '/images/projects/why-use/breath-pause.webp', title: 'Mindful Breath Pause', caption: 'Breaks the subconscious thumb reflex before distracting apps open.' },
      { url: '/images/projects/why-use/intention-gatekeeper.webp', title: 'Intention Gatekeeper', caption: 'Name your exact purpose and set a deliberate session cap.' },
      { url: '/images/projects/why-use/surgical-block.webp', title: 'Surgical Block Mode', caption: 'Keep DMs and long-form content open while intercepting Reels & Shorts.' },
      { url: '/images/projects/why-use/cooldown-lockout.webp', title: 'Cooldown Lockout', caption: 'Catches zombie scrolling loops and enforces a calm reset window.' },
      { url: '/images/projects/why-use/deep-focus.webp', title: 'Deep Focus & Routines', caption: 'Recurring daily schedules and per-app time budgets.' },
      { url: '/images/projects/why-use/local-insights.webp', title: 'Local Insights & Security', caption: '100% local Room DB charts, CSV export, and zero internet permission.' }
    ],
    permissions: [
      {
        name: 'Accessibility Service (Opt-In)',
        purpose: 'Detects foreground app opens and on-device Reels/Shorts feed views solely to display your Breath Pause, Intention prompt, or Surgical Block. Never reads typed passwords, DMs, or financial inputs.'
      },
      {
        name: 'Display Over Other Apps (SYSTEM_ALERT_WINDOW)',
        purpose: 'Renders calm pause prompts, Intention Gatekeeper sheets, and cooldown overlays cleanly on top of monitored apps.'
      },
      {
        name: 'Foreground Service & Notifications',
        purpose: 'Maintains accurate session budgets and deep-focus countdowns reliably in the background.'
      },
      {
        name: 'Device Admin (Optional Strict Mode)',
        purpose: 'Optional opt-in guard that adds friction against impulsive uninstallation during an active Deep Focus lockout.'
      },
      {
        name: 'Internet Permission (NOT REQUESTED)',
        purpose: 'Explicitly omitted from AndroidManifest.xml — zero cloud sync, zero analytics, zero ad SDKs.'
      }
    ],
    changelog: [
      {
        version: 'v1.0.3',
        date: 'Dec 2026',
        notes: [
          'Refined Instagram Reels, YouTube Shorts, and Zombie Scroll on-device detectors for lower battery impact.',
          'Added in-app Security Center transparency dashboard and one-tap local CSV export.'
        ]
      },
      {
        version: 'v1.0.0',
        date: 'Nov 2026',
        notes: [
          'Initial release featuring Mindful Breath Pause, Intention Gatekeeper, Surgical Block, Deep Focus, and zero-network Room DB analytics.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can Why Use really guarantee my usage data never leaves my phone?',
        a: 'Yes — it is enforced by the Android operating system itself. Why Use omits android.permission.INTERNET from its manifest, so the app physically cannot open a network connection or upload data.'
      },
      {
        q: 'Why does Why Use ask for Accessibility Service permission?',
        a: 'Android only allows apps to detect when you enter specific sub-feeds like Instagram Reels or YouTube Shorts through the Accessibility API. All inspection happens transiently in local memory and is never logged or transmitted.'
      },
      {
        q: 'Will it lock me out of Instagram DMs or YouTube tutorials?',
        a: 'No. Surgical Block Mode specifically targets short-form infinite feeds (Reels and Shorts) while letting you keep direct messages, search, and long-form videos accessible.'
      },
      {
        q: 'Can I export or delete my local screen-time history?',
        a: 'Yes. You can export your daily usage rollups as a clean CSV file anytime from Local Insights, or clear all local history with a single tap.'
      }
    ],
    privacySections: [
      {
        title: '1. Zero Network Permission & 100% On-Device Processing',
        paragraphs: [
          'Why Use (package com.why.wellbeing), developed by LeoVantage Web Studio, is built on a strict privacy-by-architecture guarantee: the app declares NO internet permission in AndroidManifest.xml. It cannot connect to remote servers, cloud databases, advertising networks, or third-party telemetry SDKs.',
          'All focus schedules, per-app budgets, intention entries, and daily usage rollups remain strictly inside app-private local storage (Room DB and DataStore) on your Android device.'
        ]
      },
      {
        title: '2. Explicit AccessibilityService API Disclosure',
        paragraphs: [
          'Why Use uses the Android AccessibilityService API strictly for user-configured digital wellbeing features after your explicit consent:'
        ],
        bullets: [
          'Detecting when a user-selected monitored app enters the foreground so Mindful Breath Pause or Intention Gatekeeper can appear.',
          'Recognizing short-form feed UI layouts (such as Instagram Reels or YouTube Shorts) locally in real time for Surgical Block Mode and Zombie Scroll Guard.',
          'Why Use NEVER captures, reads, stores, or transmits text you type, private messages, passwords, credit card numbers, or contact lists.',
          'You can pause or revoke Accessibility access at any time in Android Settings → Accessibility.'
        ]
      },
      {
        title: '3. Data Collection, Sharing & Third Parties',
        paragraphs: [
          'Data collected: None. Data shared with third parties: None. Why Use requires no registration or login and contains zero ads or analytics libraries.'
        ]
      },
      {
        title: '4. Local CSV Export & Complete Deletion',
        paragraphs: [
          'When you use the optional CSV Export button, the file is saved strictly to the location you choose via Android’s file system. Clearing app data or uninstalling Why Use permanently deletes all local usage rollups and rules.'
        ]
      },
      {
        title: '5. Contact & Privacy Inquiries',
        paragraphs: [
          'For privacy questions regarding Why Use (com.why.wellbeing), contact LeoVantage Web Studio at info@leovantagewebstudio.com or WhatsApp Only +91 95849 40595.'
        ]
      }
    ],
    termsSections: [
      {
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By downloading or using Why Use (com.why.wellbeing), you agree to these Terms and Conditions published by LeoVantage Web Studio.'
        ]
      },
      {
        title: '2. Digital Wellbeing Utility Disclaimer',
        paragraphs: [
          'Why Use is a self-directed focus and habit-awareness tool—not a medical, psychological, or parental-control service. Blocking rules, cooldown timers, and friction prompts are configured entirely by you.'
        ]
      },
      {
        title: '3. Third-Party App Interface Changes',
        paragraphs: [
          'Surgical feed detectors (such as Reels or Shorts interception) rely on standard on-screen UI structures of third-party apps. When third-party apps update their interface, detection behavior may require a future Why Use update.'
        ]
      },
      {
        title: '4. Strict Mode & Uninstall Protection',
        paragraphs: [
          'Optional Anti-Cheat Strict Mode and Device Admin shield are opt-in features designed to help you honor your own focus commitments. You retain full administrative control to disable Device Admin in Android Settings once your lockout window ends.'
        ]
      },
      {
        title: '5. Limitation of Liability',
        paragraphs: [
          'Why Use is provided "as is" without warranties. LeoVantage Web Studio is not liable for indirect or incidental damages resulting from blocked notifications, locked apps during self-configured focus sessions, or device configuration.'
        ]
      }
    ]
  },

  consistency: {
    slug: 'consistency',
    subdomain: 'consistency.leovantagewebstudio.com',
    origin: 'https://consistency.leovantagewebstudio.com',
    name: 'Consistency',
    shortName: 'Consistency',
    fullTitle: 'Consistency — Daily Balance Score, 5-10-10 Focus Timer & Offline Smart Notes',
    tagline: 'Stop overworking one habit while silently neglecting the rest. Balance every daily priority with minimum time floors, a progressive 5-10-10 focus timer, Glance widgets, and offline PDF notes.',
    packageId: 'com.gulesh.consistency',
    versionName: '1.1.0',
    versionCode: 3,
    minAndroid: 'Android 8.0+ (API 26–36)',
    releaseDate: '2026-12-22',
    effectiveDate: 'December 26, 2026',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gulesh.consistency',
    betaNote: 'Currently rolling out via Google Play Closed Testing (Beta). Want early tester access? Message us on WhatsApp.',
    whatsappBetaUrl: 'https://wa.me/919584940595?text=Hi%20LeoVantage%20Web%20Studio!%20I%20would%20like%20early%20beta%20tester%20access%20for%20Consistency%20(v1.1.0).',
    themeColor: '#F5F4F0',
    appCategory: 'ProductivityApplication',
    price: '0',
    currency: 'INR',
    seo: {
      title: 'Consistency (v1.1.0) — Daily Balance Tracker, 5-10-10 Focus Timer & Offline Notes for Android',
      description: 'Consistency is a 100% offline-first Android productivity app uniting Daily Balance Score floors, Neglect Radar, a progressive 5-10-10 Focus Timer, Glance home widgets, unlimited nested Smart Notes, and offline PDF annotation.',
      keywords: 'Consistency app, Consistency Focus Notes, daily balance score habit tracker, 5-10-10 focus timer Android, offline PDF annotator Android, study planner zero ads, com.gulesh.consistency, LeoVantage Web Studio',
      privacyTitle: 'Privacy Policy — Consistency (com.gulesh.consistency)',
      privacyDescription: 'Official Privacy Policy for Consistency Android app (com.gulesh.consistency). 100% offline-first local storage, zero account required, zero ads, zero trackers.',
      termsTitle: 'Terms & Conditions — Consistency (com.gulesh.consistency)',
      termsDescription: 'Official Terms and Conditions for Consistency Android app (com.gulesh.consistency), covering offline local storage, portable ZIP backups, and intellectual property.'
    },
    heroSpecs: [
      { label: 'Version', value: 'v1.1.0' },
      { label: 'Privacy', value: '100% Offline' },
      { label: 'Backup', value: 'Portable ZIP' },
      { label: 'Ads / Login', value: 'Zero' }
    ],
    features: [
      {
        code: '01',
        accent: 'teal',
        title: 'Daily Balance Score (Not Raw Hours)',
        desc: 'Assign every priority a Minimum Daily Floor (e.g. 15m Study, 10m Writing, 20m Coding, 15m Exercise) plus an Ideal stretch target. Overworking one area never hides neglected priorities.'
      },
      {
        code: '02',
        accent: 'terracotta',
        title: 'Neglect Radar & Smart "Pick For Me"',
        desc: 'Spots any priority untouched for 2+ days with a 5-minute rescue starter. Have 10, 15, or 30 free minutes? Tap "Pick For Me" and get your highest-priority untouched task instantly.'
      },
      {
        code: '03',
        accent: 'cobalt',
        title: 'Progressive 5-10-10 Focus & Wellness Timers',
        desc: 'Beat procrastination with a 5m Start → 10m Flow → 10m Deep progressive timer (or Flowtime / Pomodoro), plus concurrent Break, Walk, Hydration & 20-20-20 Eye-Rest timers with offline chimes.'
      },
      {
        code: '04',
        accent: 'violet',
        title: 'Integrated Smart Notes & Offline PDF Annotator',
        desc: 'Build unlimited nested note folders with checklists, spaced repetition reminders (1d/3d/7d/14d), and link notes directly to daily priorities. Annotate images & multi-page PDFs with pen and highlighter offline.'
      },
      {
        code: '05',
        accent: 'cobalt',
        title: 'Minimum Day Mode & Routine Profiles',
        desc: 'Busy exam week or low-energy day? Toggle Minimum Day Mode to drop targets to 5-minute micro-commitments, or switch between Normal, Exam Week, and Light Recovery profiles.'
      },
      {
        code: '06',
        accent: 'teal',
        title: 'Android Glance Widgets & Portable ZIP Ownership',
        desc: 'Pin 4×2 or 2×2 Glance widgets on your home screen to launch a 5-minute starter in one tap. Export and restore your entire library—priorities, logs, notes, and PDFs—as a portable ZIP archive.'
      }
    ],
    timerStages: [
      { id: 'start', duration: '05:00', label: 'Stage 1 · Low-Friction Start', desc: 'Just 5 minutes to break mental resistance—anyone can start for 5 minutes.' },
      { id: 'flow', duration: '10:00', label: 'Stage 2 · Momentum Flow', desc: 'Once started, smoothly extend into 10 minutes of uninterrupted execution with a Distraction Parking Lot.' },
      { id: 'deep', duration: '10:00', label: 'Stage 3 · Deep Stretch', desc: 'Optional 10-minute deep push with synthesized offline completion chimes and Last Session Handoff notes.' }
    ],
    screens: [
      { url: '/images/projects/consistency/01-today.webp', title: 'Today Dashboard', tag: 'Balance', caption: 'Daily Balance Score, Neglect Radar, and quick 5-minute starters.' },
      { url: '/images/projects/consistency/02-focus.webp', title: '5-10-10 Focus Timer', tag: 'Timer', caption: 'Progressive anti-procrastination timer with Distraction Parking Lot.' },
      { url: '/images/projects/consistency/03-priorities.webp', title: 'Priorities Manager', tag: 'Balance', caption: 'Set Minimum Floors and Ideal Stretch goals across life categories.' },
      { url: '/images/projects/consistency/04-notes.webp', title: 'Offline Smart Notes', tag: 'Notes', caption: 'Unlimited nested folders, rich formatting, checklists, and spaced repetition.' },
      { url: '/images/projects/consistency/05-pdf.webp', title: 'PDF & Image Annotator', tag: 'Notes', caption: '100% offline multi-page PDF pen, highlighter, and callout annotations.' },
      { url: '/images/projects/consistency/06-insights.webp', title: '35-Day Insights', tag: 'Insights', caption: 'Category Balance vs. Target charts, 35-day heatmap, and weekly reflections.' },
      { url: '/images/projects/consistency/07-dark.webp', title: 'AMOLED Dark Mode', tag: 'Dark', caption: 'True obsidian dark theme crafted for calm late-night study sessions.' }
    ],
    permissions: [
      {
        name: 'Notifications (POST_NOTIFICATIONS)',
        purpose: 'Displays active Focus Timer and Break countdown controls in your notification shade plus local spaced-repetition revision reminders.'
      },
      {
        name: 'Foreground Service (Special Use)',
        purpose: 'Keeps your Focus, Break, Hydration, and Eye-Rest timers accurate when you switch to study PDFs or lock your screen.'
      },
      {
        name: 'Vibration (VIBRATE)',
        purpose: 'Optional gentle haptic feedback for timer stage transitions and offline chimes.'
      },
      {
        name: 'Internet Permission (NOT REQUESTED)',
        purpose: '100% offline-first — zero accounts, zero cloud syncing servers, zero ads, and zero analytics SDKs.'
      }
    ],
    changelog: [
      {
        version: 'v1.1.0',
        date: 'Dec 2026',
        notes: [
          'Added full portable ZIP export & restore covering priorities, focus history, nested notes, PDFs, and annotations.',
          'Upgraded Android Glance home screen widgets (4×2 & 2×2) and concurrent wellness break timers.'
        ]
      },
      {
        version: 'v1.0.1',
        date: 'Nov 2026',
        notes: [
          'Launched Daily Balance Engine, Neglect Radar, 5-10-10 Focus Timer, Smart Notes, offline PDF Annotator, and AMOLED Dark Mode.'
        ]
      }
    ],
    faqs: [
      {
        q: 'How is Daily Balance Score different from normal habit streak apps?',
        a: 'Normal apps reward total hours even if you spent 3 hours on one subject and 0 minutes on health or practicals. Consistency gives each priority a minimum floor so your Balance Score honestly reflects showing up across every area.'
      },
      {
        q: 'Do I need to create an account or pay a subscription?',
        a: 'No. Consistency requires zero sign-up, contains zero ads, and works 100% offline out of the box.'
      },
      {
        q: 'How do I transfer my notes and history to a new phone?',
        a: 'Open Settings → Backup & Restore and export a complete portable ZIP archive containing your priorities, focus sessions, notes, PDFs, and annotations. Import that single ZIP on your new device anytime.'
      },
      {
        q: 'Does the timer stay accurate when I open a PDF or lock my screen?',
        a: 'Yes. Focus and wellness break timers run inside an Android Foreground Service with wall-clock timing and live Pause/Resume/Finish notification controls.'
      }
    ],
    privacySections: [
      {
        title: '1. Offline-First Architecture & Local Storage',
        paragraphs: [
          'Consistency (package com.gulesh.consistency), developed and published by LeoVantage Web Studio, is a 100% offline-first Android application. Every priority category, minimum target, focus session log, balance score, weekly reflection, smart note, attached image, PDF document, and pen/text annotation stays strictly in app-private local storage (Room SQLite DB & local files) on your Android device.',
          'Consistency does not require account creation, cloud login, or an active internet connection.'
        ]
      },
      {
        title: '2. Personal & Sensitive Data Collection',
        paragraphs: [
          'Data collected: None (Zero). Data shared with third parties: None. Consistency contains zero advertisements, zero tracking pixels, and zero third-party analytics or crash-reporting SDKs.'
        ]
      },
      {
        title: '3. Android Permissions Transparency',
        paragraphs: [
          'Consistency requests only the minimal local permissions needed for timers and reminders:'
        ],
        bullets: [
          'Notifications & Foreground Service (Special Use): Powers ongoing Focus Timer and Break/Wellness notifications with live Pause, Resume, and Finish controls.',
          'Vibration: Provides optional tactile chime cues when timer stages complete.',
          'Storage Access Framework (User-Initiated File Picker): Accessed only when you explicitly import a PDF/image or export/restore a portable ZIP backup.'
        ]
      },
      {
        title: '4. Portable ZIP Backups & User Ownership',
        paragraphs: [
          'When you export a portable ZIP backup, you choose where to save it (local storage, Drive, or SD card). LeoVantage Web Studio never receives or accesses your backup archives. Uninstalling Consistency or clearing app storage permanently removes all local data.'
        ]
      },
      {
        title: '5. Contact & Privacy Inquiries',
        paragraphs: [
          'Questions about Consistency (com.gulesh.consistency)? Reach LeoVantage Web Studio at info@leovantagewebstudio.com or WhatsApp Only +91 95849 40595.'
        ]
      }
    ],
    termsSections: [
      {
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By installing or using Consistency (com.gulesh.consistency), developed by LeoVantage Web Studio, you agree to these Terms and Conditions.'
        ]
      },
      {
        title: '2. Local Data & Backup Responsibility',
        paragraphs: [
          'Because Consistency stores all notes, PDF annotations, and habit history strictly offline on your device without cloud servers, you are solely responsible for creating periodic portable ZIP backups before factory resets, device loss, or uninstalling the app.'
        ]
      },
      {
        title: '3. Permitted Use & User Content',
        paragraphs: [
          'You retain 100% ownership of every note, reflection, PDF, image, and annotation you create or import inside Consistency. You agree to use the application only for lawful personal or educational purposes.'
        ]
      },
      {
        title: '4. Intellectual Property',
        paragraphs: [
          'The Consistency application code, Warm Ceramic design system, Glance widgets, Balance Engine, and branding remain the intellectual property of LeoVantage Web Studio.'
        ]
      },
      {
        title: '5. Disclaimer of Warranties',
        paragraphs: [
          'Consistency is provided "as is" without warranties of any kind. LeoVantage Web Studio shall not be liable for accidental local data loss caused by unbacked-up device resets, OS updates, or third-party storage failures.'
        ]
      }
    ]
  }
};

export const PRODUCT_SITE_LIST = Object.values(PRODUCT_SITES);
