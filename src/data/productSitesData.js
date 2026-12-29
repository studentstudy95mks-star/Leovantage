/**
 * Canonical Data & Legal Specification for All 3 Standalone Product Subdomain Websites:
 *   1. WakeUp Bell   -> https://wakeupbell.leovantagewebstudio.com  (com.wakelock.ai, v1.3.2)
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
    fullTitle: 'WakeUp Bell — Anti-Cheat QR & Multi-Mission Smart Alarm Clock for Android',
    tagline: 'An offline-first alarm clock that refuses to shut off until you complete your wake-up mission—QR/barcode scanning with mandatory Walk Steps Backup, Math Solving, Phone Shake, Walk Steps, or Memory Pattern Grid.',
    packageId: 'com.wakelock.ai',
    versionName: '1.3.2',
    versionCode: 7,
    minAndroid: 'Android 8.0+ (API 26–36)',
    releaseDate: '2026-12-29',
    effectiveDate: 'December 29, 2026',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wakelock.ai',
    betaNote: 'Currently rolling out via Google Play Closed Testing & Production review. Need early tester access? Message us on WhatsApp.',
    whatsappBetaUrl: 'https://wa.me/919584940595?text=Hi%20LeoVantage%20Web%20Studio!%20I%20would%20like%20early%20beta%20tester%20access%20for%20WakeUp%20Bell%20(v1.3.2).',
    themeColor: '#0B0E14',
    appCategory: 'UtilitiesApplication',
    price: '0',
    currency: 'INR',
    seo: {
      title: 'WakeUp Bell (v1.3.2) — Anti-Cheat QR & Multi-Mission Smart Alarm for Android',
      description: 'WakeUp Bell is a native Android smart alarm clock with registered QR/Barcode wake missions, mandatory Walk Steps Backup, Math/Shake/Memory tasks, 60s quiet-walk mute, optional Location Guard geofencing, Anti-Cheat shields, and post-alarm app launcher. 100% on-device local storage.',
      keywords: 'WakeUp Bell, WakeUp Bell Android app, QR alarm clock Android, barcode alarm app, walk steps alarm, math alarm, location guard alarm, anti-cheat alarm clock, com.wakelock.ai, LeoVantage Web Studio',
      privacyTitle: 'Privacy Policy — WakeUp Bell (com.wakelock.ai)',
      privacyDescription: 'Official Privacy Policy for WakeUp Bell Android smart alarm (com.wakelock.ai). Full disclosure of optional Location Guard (foreground & background location), CameraX/ML Kit scanning, accelerometer missions, optional anti-cheat permissions, and 100% local Room DB storage.',
      termsTitle: 'Terms & Conditions — WakeUp Bell (com.wakelock.ai)',
      termsDescription: 'Official Terms and Conditions for WakeUp Bell Android smart alarm clock (com.wakelock.ai), covering wake-up missions, Location Guard, alarm reliability notice, and optional anti-cheat disclosures.'
    },
    heroSpecs: [
      { label: 'Version', value: 'v1.3.2' },
      { label: 'Android', value: 'API 26–36' },
      { label: 'Storage', value: '100% Local' },
      { label: 'Cost', value: 'Free · No Ads' }
    ],
    features: [
      {
        code: '01',
        accent: 'cyan',
        title: 'Registered QR / Barcode + Always-On Walk Steps Backup',
        desc: 'Register your toothpaste, coffee jar, desk book, or door QR code via CameraX or gallery upload. Every scan plays a confirmation chime & animated green checkmark, and every QR alarm includes a mandatory Walk Steps Backup if you cannot scan.'
      },
      {
        code: '02',
        accent: 'amber',
        title: 'Additional Optional Missions: Math, Shake, Walk & Memory',
        desc: 'Use QR scanning alone or combine/replace it with Math Solving (Easy/Medium/Hard), Phone Shake, standalone Walk Steps, or a glowing 3×3 Memory Pattern Grid—all running strictly on-device.'
      },
      {
        code: '03',
        accent: 'emerald',
        title: '60-Second Quiet-Walk Mute & Gradual Volume Ramp',
        desc: 'Tap Mute 60s on the ringing screen to walk quietly without disturbing roommates (auto-resumes if not dismissed in 60s), paired with a 10s–120s volume ramp up to your exact target volume ceiling (10%–100%).'
      },
      {
        code: '04',
        accent: 'cyan',
        title: 'Optional Location Guard (On-Device Geofencing)',
        desc: 'Restrict hostel or campus QR alarms to a chosen zone radius (50m–2,000m). Location Guard automatically pauses the alarm when you travel away and reactivates it when you return—using 100% on-device geofencing.'
      },
      {
        code: '05',
        accent: 'crimson',
        title: 'Anti-Cheat Shield Suite & Snooze Penalty',
        desc: 'Cap snoozes at 0–2 with +1 extra mission penalty, plus optional opt-in guards for Volume Lock, Anti-Force Close overlay, No Power-Off protection, and Device Admin uninstall shield.'
      },
      {
        code: '06',
        accent: 'emerald',
        title: 'Post-Alarm Launcher & Offline-First Local Privacy',
        desc: 'Automatically hand off media volume and launch Spotify, YouTube, or your study app after clearing your mission. Zero user accounts, zero ads, and all alarm/location data stays locally on your device.'
      }
    ],
    missionSteps: [
      {
        step: '01',
        tag: '06:00 AM · ALARM TRIGGERS',
        title: 'Full-Screen Lock-Screen Wake Takeover',
        desc: 'Exact alarm wakes your screen over the lock screen with gradual Media3 ExoPlayer audio ramp, optional 60s Quiet-Walk Mute, and Volume Lock active.'
      },
      {
        step: '02',
        tag: 'SCAN OR MULTI-MISSION · ON-DEVICE',
        title: 'Scan QR (With Chime & Tick) or Walk Backup',
        desc: 'Verify your registered QR/barcode with instant chime and animated checkmark—or switch to Walk Steps Backup, Math, Phone Shake, or Memory Pattern Grid.'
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
        name: 'Precise, Approximate & Background Location (Optional — Location Guard)',
        purpose: 'ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, and optional ACCESS_BACKGROUND_LOCATION ("Allow all the time") are accessed and stored strictly on your device only when you enable Location Guard on an alarm—monitoring on-device geofence zones even when the app is closed so alarms stay active inside your saved area and pause outside it. Never transmitted off-device.'
      },
      {
        name: 'Camera (CAMERA)',
        purpose: 'Used strictly on-device by CameraX + ML Kit to register and verify your chosen QR or barcode during an active wake mission. No photos or videos are ever saved or transmitted.'
      },
      {
        name: 'Photo Picker & Local Audio Picker (SAF)',
        purpose: 'Reads only the specific QR image or local ringtone file (.mp3, .wav, .m4a, .ogg) that you manually choose.'
      },
      {
        name: 'Motion Sensor (Accelerometer — No Extra Permission)',
        purpose: 'Used strictly in real time while an alarm is actively ringing for Walk Steps, Walk Steps Backup (on QR alarms), and Phone Shake missions. Does not request ACTIVITY_RECOGNITION and never stores or transmits step or fitness history.'
      },
      {
        name: 'Package Visibility (<queries> — No QUERY_ALL_PACKAGES)',
        purpose: 'Uses standard Android <queries> declarations to populate the local picker inside Post-Alarm App Launcher so you can select which morning app launches after clearing a mission. WakeUp Bell does not request QUERY_ALL_PACKAGES.'
      },
      {
        name: 'Accessibility, Overlay & Device Admin (Optional)',
        purpose: '100% opt-in anti-cheat protections (Anti-Force Close, No Power-Off, Volume Lock, Uninstall Guard) active only during ringing alarms. Never reads messages, passwords, or personal content.'
      },
      {
        name: 'Exact Alarms, Foreground Media Playback, Notifications, Boot Rescheduling & Full-Screen Intent',
        purpose: 'Schedules and reschedules alarms across reboots, plays alarm audio reliably in the foreground (FOREGROUND_SERVICE_MEDIA_PLAYBACK), wakes the screen, and keeps the mission visible over the lock screen.'
      }
    ],
    changelog: [
      {
        version: 'v1.3.2',
        date: 'Dec 2026',
        notes: [
          'Removed QUERY_ALL_PACKAGES permission and migrated Post-Alarm App Launcher to standard Android <queries> package visibility for full Google Play compliance.'
        ]
      },
      {
        version: 'v1.3.1',
        date: 'Dec 2026',
        notes: [
          'Full Android 15 & Android 16 edge-to-edge compliance, adaptive two-pane landscape & foldable/tablet layouts, and R8 DEX optimization.',
          'Removed unused camera foreground service permission and hardened Android 15+ boot-rescheduling & alarm service handling.'
        ]
      },
      {
        version: 'v1.3.0',
        date: 'Dec 2026',
        notes: [
          'Added 60-second temporary ringtone mute (Quiet Walk), QR scan confirmation chime + animated checkmark + duplicate cooldown UX.',
          'Added mandatory always-on Walk Steps Backup for every QR alarm, plus optional Math Solving, Phone Shake, standalone Walk Steps, and Memory Pattern Grid missions.',
          'Added optional Location Guard on-device geofencing and configurable Target Max Alarm Volume ceiling (10%–100%).'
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
        q: 'Does WakeUp Bell work offline without uploading my data?',
        a: 'Yes, 100%. WakeUp Bell operates offline-first with zero user accounts, zero developer servers, and zero ad or analytics trackers. Alarm schedules, CameraX + ML Kit barcode verification, motion missions, and Location Guard coordinates stay strictly on your device.'
      },
      {
        q: 'What if I lose or cannot reach the item with my registered QR code?',
        a: 'Every QR alarm includes a built-in, always-on Walk Steps Backup button on the ringing screen so you can walk your configured step count to dismiss the alarm. You can also register multiple backup QR/barcodes or enable Location Guard so hostel alarms auto-pause when you travel home.'
      },
      {
        q: 'Why does WakeUp Bell ask for Location / Background Location permission?',
        a: 'Location access is 100% optional and is only requested if you enable Location Guard on an alarm. Foreground and optional background ("Allow all the time") location evaluate on-device geofences so location-linked alarms activate inside your saved zone and pause outside it—even while the app is closed. Coordinates never leave your device.'
      },
      {
        q: 'Are Accessibility and Device Admin permissions mandatory?',
        a: 'No. Core alarms, QR/barcode missions, Walk Steps, Math, Phone Shake, Memory Grid, gradual volume ramp, and the post-alarm launcher work without them. Anti-cheat shields (Anti-Force Close, No Power-Off, Volume Lock) are completely optional.'
      },
      {
        q: 'Which Android versions are supported?',
        a: 'WakeUp Bell supports Android 8.0 (API 26) through Android 16 (API 36), built natively in Kotlin and Jetpack Compose with adaptive phone, landscape, foldable, and tablet layouts.'
      }
    ],
    privacySections: [
      {
        title: '1. Data We Access, Collect, and Store Locally',
        paragraphs: [
          'Leovantage Web Studio (founded by Gulesh Patel) built the WakeUp Bell Android application (package com.wakelock.ai) as an offline-first utility app. This Privacy Policy explains how WakeUp Bell accesses, collects, uses, stores, and deletes user and device data—including Precise and Approximate Location data (foreground and optional background location), camera input, installed app lists, and motion sensor data.',
          'WakeUp Bell accesses and collects only the data strictly required to operate its alarm, wake-up mission, and optional Location Guard features. All stored data remains strictly on your device inside Android Room Database and Jetpack DataStore. WakeUp Bell does not create user accounts, does not transmit or upload personal or location data to external servers, and does not use third-party advertising or analytics SDKs.'
        ],
        bullets: [
          'Location Data (Precise & Approximate — Foreground & Background, Optional): When you enable Location Guard on an alarm, WakeUp Bell accesses and collects your device’s precise GPS and approximate network location coordinates (latitude, longitude, and accuracy) in the foreground and, if you grant background location permission, in the background to monitor geofence entry and exit transitions. Your saved location label, target coordinates, and zone radius are stored locally on your device.',
          'Alarm & Mission Settings: Alarm times, labels, repeat weekdays or specific dates, gradual volume preferences, snooze limits, and configured wake-up missions (QR/barcode, Walk Steps & Walk Steps Backup, Math Solving, Phone Shake, and Memory Pattern Grid).',
          'Registered QR & Barcodes: Barcode/QR string values and custom labels you explicitly save for alarm dismissal.',
          'Camera & Motion Sensor Inputs (Real-Time Only): Camera frames (for QR/barcode scanning) and accelerometer readings (for Walk Steps, Walk Steps Backup, and Phone Shake) are processed solely in memory during active scanning or alarm dismissal and are never saved or uploaded.',
          'Post-Alarm Launcher Preferences: Your chosen morning app package name, launch delay, and optional playlist/deep-link URL.'
        ]
      },
      {
        title: '2. Location Data Access, Collection, Use & Control (Location Guard)',
        paragraphs: [
          'Prominent Location & Background Location Disclosure: WakeUp Bell accesses and collects Precise Location (ACCESS_FINE_LOCATION), Approximate Location (ACCESS_COARSE_LOCATION), and optional Background Location (ACCESS_BACKGROUND_LOCATION) strictly on your device to enable the optional Location Guard feature—even when the app is closed or not in use—so location-linked alarms stay active inside your saved area and automatically pause when you leave. Location data is never used for advertising, analytics, or movement-history tracking and is never sent off your device.'
        ],
        bullets: [
          'What Location Data Is Accessed & Collected: Your device’s current precise GPS and approximate network location (latitude, longitude, and accuracy), along with the target coordinates, radius (50m–2,000m), and place label you choose to save for a Location Guard alarm.',
          'Foreground Location Use: Used when you capture a location inside the Alarm Editor, test whether you are inside your saved zone, or verify your location at the moment a Location Guard alarm triggers.',
          'Background Location Use ("Allow all the time" — Optional): Used strictly via on-device Android Geofencing APIs so WakeUp Bell can automatically deactivate a location-linked alarm when you travel outside your saved zone (for example, leaving a hostel where your QR code is placed) and automatically reactivate it when you return—even when the app is closed or not in use.',
          'Storage & Non-Sharing: Saved coordinates, location labels, and geofence active/paused states remain 100% locally inside your phone’s private Room database. WakeUp Bell never transmits, sells, rents, or shares location data with developer servers or third parties.',
          'Retention, Revocation & Deletion: Saved location zones are retained on your device only while Location Guard remains enabled on an alarm. You can turn off Location Guard, delete the alarm, clear app storage, uninstall the app, or revoke location permissions at any time in Android Settings → Apps → WakeUp Bell → Permissions → Location.'
        ]
      },
      {
        title: '3. Android Permissions and Purpose',
        paragraphs: [
          'WakeUp Bell requests device permissions strictly to provide alarm, wake-up mission, Location Guard, and optional anti-cheat features on your device:',
          'Accessibility Service Disclosure: Enabling Accessibility Service is completely optional. When turned on by you, WakeUp Bell monitors only system window events during an active alarm ring to keep the alarm screen on top. It never collects, logs, or transmits screen text, keystrokes, or personal content.'
        ],
        bullets: [
          'ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION & ACCESS_BACKGROUND_LOCATION (Optional): Accesses precise and approximate location (and background geofence transitions when "Allow all the time" is granted) strictly when you enable Location Guard on an alarm, so alarms ring only inside your saved area (e.g., hostel), auto-pause when you leave, and auto-reactivate when you return—even while the app is closed. On-device only.',
          'CAMERA: Scans QR codes and barcodes in real time via CameraX and on-device Google ML Kit to register items and dismiss ringing alarms. No photos or videos are saved or uploaded. On-device only.',
          'Photo Picker & Audio Picker (SAF): Reads only the specific QR image or local audio file (.mp3, .wav, .m4a, .ogg) that you manually choose. On-device only.',
          'Package Visibility (<queries> — No QUERY_ALL_PACKAGES): Uses standard Android <queries> intent visibility strictly locally to populate your launchable apps list for the optional Post-Alarm App Launcher. On-device only.',
          'BIND_ACCESSIBILITY_SERVICE (Optional): Active only when an alarm is ringing to prevent power-off menus or force-close screens from bypassing a wake-up mission. Does not read messages, passwords, or financial data. On-device only.',
          'BIND_DEVICE_ADMIN (Optional): Optional safeguard to prevent accidental uninstallation while Anti-Cheat protection is enabled. Can be deactivated anytime in Android Settings. On-device only.',
          'Exact Alarms, Foreground Media Playback (FOREGROUND_SERVICE_MEDIA_PLAYBACK), Notifications, Boot Rescheduling, Full-Screen Intent & Overlay: Schedules and reschedules alarms reliably across reboots, plays alarm audio in the foreground, wakes the screen, and keeps the dismissal screen visible over the lock screen. On-device only.',
          'Motion Sensor (Accelerometer — No Extra Permission): Used strictly in real time while an alarm is actively ringing for Walk Steps, Walk Steps Backup (on QR alarms), and Phone Shake missions. WakeUp Bell does not request ACTIVITY_RECOGNITION and never stores or transmits step or fitness history. On-device only.'
        ]
      },
      {
        title: '4. Data Sharing, Security, Retention & Deletion',
        paragraphs: [
          'We never sell, rent, or share your personal or location data with third parties. Because WakeUp Bell operates offline without developer servers, all stored data stays inside Android’s sandboxed private storage on your device. If you enable the Post-Alarm App Launcher, WakeUp Bell simply fires a standard Android launch intent to open the app you selected on your phone.',
          'You can delete your data (including all saved location coordinates and zones) at any time:'
        ],
        bullets: [
          'Disable Location Guard or remove individual alarms, saved location zones, or registered QR/barcodes directly inside WakeUp Bell.',
          'Revoke Location, Camera, Accessibility, or any other permission via Android Settings → Apps → WakeUp Bell → Permissions.',
          'Clear all app data via Android Settings → Apps → WakeUp Bell → Storage → Clear data.',
          'Uninstalling WakeUp Bell permanently deletes all locally stored data from your device.'
        ]
      },
      {
        title: '5. Children’s Privacy & Changes to This Policy',
        paragraphs: [
          'WakeUp Bell is not directed toward children under the age of 13 and does not knowingly collect personal information from children under 13.',
          'If we update WakeUp Bell’s functionality or permissions in future releases, we will update this page and revise the effective date shown at the top.'
        ]
      },
      {
        title: '6. Contact Developer',
        paragraphs: [
          'Developer: Gulesh Patel · LeoVantage Web Studio. Application: WakeUp Bell (com.wakelock.ai). For privacy questions, data-deletion inquiries, or support, email info@leovantagewebstudio.com or message WhatsApp Only at +91 95849 40595.'
        ]
      }
    ],
    termsSections: [
      {
        title: '1. Acceptance of Terms',
        paragraphs: [
          'By installing or using WakeUp Bell (com.wakelock.ai), developed by Gulesh Patel (LeoVantage Web Studio), you agree to these Terms and Conditions. If you do not agree, please uninstall the application.'
        ]
      },
      {
        title: '2. Intended Use, Wake-Up Missions & User Responsibility',
        paragraphs: [
          'WakeUp Bell is a personal alarm and productivity tool. Because alarms may require completing your configured wake-up missions (such as QR/barcode scanning with its built-in Walk Steps Backup, standalone Walk Steps, Math Solving, Phone Shake, or Memory Pattern Grid) before stopping, and optional Location Guard alarms automatically pause when you are outside the configured area, you are responsible for keeping a registered QR/barcode reachable, checking your device battery and GPS/location permissions, and testing your alarm setup before relying on time-sensitive schedules.',
          'Temporary 60-second mute pauses alarm audio briefly while completing a mission and automatically resumes ringing if the mission is not completed.'
        ]
      },
      {
        title: '3. Device & Operating System Limitations & Optional Anti-Cheat',
        paragraphs: [
          'Android manufacturers apply different battery-optimization and background-execution rules. Please verify that required permissions (Exact Alarms, Notifications, Camera, Full-Screen Lock Wake, and Location / Background Location if using Location Guard) are granted in Anti-Cheat Protection for reliable ringing.',
          'Anti-Force Close, Volume Lock, No Power-Off, and Device Admin guards are entirely optional features enabled by your explicit consent and can be disabled anytime in Android Settings when no alarm is active.'
        ]
      },
      {
        title: '4. Intellectual Property & License',
        paragraphs: [
          'The WakeUp Bell name, logo, interface design, and application code are the property of LeoVantage Web Studio (Gulesh Patel). We grant you a personal, non-exclusive, revocable license to use the app on compatible Android devices for lawful personal use. You may not redistribute, decompile, or repackage the application without permission.'
        ]
      },
      {
        title: '5. Disclaimer of Warranties & Limitation of Liability',
        paragraphs: [
          'WakeUp Bell is provided "as is" and "as available" without warranties of any kind, express or implied. To the fullest extent permitted by law, LeoVantage Web Studio and Gulesh Patel shall not be liable for missed alarms, missed appointments, device malfunctions, or issues arising from third-party applications launched after dismissal.'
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
