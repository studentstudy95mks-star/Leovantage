export const FAQS = [
  {
    id: 1,
    question: 'How long does a typical project take from start to launch?',
    answer: 'Most custom website projects take 3 to 6 weeks. Multi-app ecosystems, admin dashboards, or native Android apps generally take 6 to 12 weeks. We organize work into clear milestones with regular progress demos.'
  },
  {
    id: 2,
    question: 'Do you build mobile apps for iOS and Android?',
    answer: 'Yes. We build both native Android apps (Kotlin & Jetpack Compose for Play Store products) and cross-platform apps using React Native, Expo, or Capacitor so you get the right architecture for your budget and device requirements.'
  },
  {
    id: 3,
    question: 'Who owns the code and design files after completion?',
    answer: 'You own 100% of all design files, intellectual property, and source code. Once the final invoice is settled, we transfer full code repositories and administrative credentials to your team.'
  },
  {
    id: 4,
    question: 'What post-launch support do you provide?',
    answer: 'Every project includes post-launch support for bug fixes, performance checks, and team walkthroughs. We also offer monthly maintenance plans for teams that want continuous updates.'
  },
  {
    id: 5,
    question: 'How do you keep clients updated during a project?',
    answer: 'We communicate directly via WhatsApp, scheduled video demos, and private preview links where you can test working versions of your website, admin panel, or app at each milestone.'
  }
];

export const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Discovery & Planning',
    desc: 'We clarify your business goals, target audience, and project scope to create a practical technical plan.',
    pills: ['Project Scope', 'User Flow', 'Tech Recommendations'],
    duration: 'Week 1'
  },
  {
    number: '02.',
    title: 'Design & Prototyping',
    desc: 'We design intuitive wireframes and interactive UI layouts so you can review the experience before development begins.',
    pills: ['Wireframes', 'Interactive Prototype', 'Design System'],
    duration: 'Weeks 2–3'
  },
  {
    number: '03.',
    title: 'Development',
    desc: 'We build your website, admin panel, desktop tool, or mobile app with clean code, secure databases, and smooth interactions.',
    pills: ['Web / Mobile / Admin', 'Database Setup', 'API & IoT Integration'],
    duration: 'Weeks 4–7'
  },
  {
    number: '04.',
    title: 'Security, Testing & Production',
    desc: 'We harden database rules, RBAC, and headers, run real-device QA & speed tests, then deploy cleanly to production or Google Play.',
    pills: ['Security Hardening', 'Real Device QA', 'Production Launch'],
    duration: 'Week 8+'
  }
];

export const TECH_ITEMS = [
  { name: 'React 19', cat: 'frontend' },
  { name: 'Next.js 16', cat: 'frontend' },
  { name: 'TypeScript', cat: 'frontend' },
  { name: 'Vite', cat: 'frontend' },
  { name: 'Tailwind CSS', cat: 'frontend' },
  { name: 'Recharts & PDF.js', cat: 'frontend' },
  { name: 'Kotlin', cat: 'mobile' },
  { name: 'Jetpack Compose', cat: 'mobile' },
  { name: 'Room DB & Hilt', cat: 'mobile' },
  { name: 'Capacitor 8', cat: 'mobile' },
  { name: 'React Native / Expo', cat: 'mobile' },
  { name: 'Electron (.EXE)', cat: 'mobile' },
  { name: 'Firebase & FCM', cat: 'backend' },
  { name: 'Node.js & Express', cat: 'backend' },
  { name: 'SQLite & IndexedDB', cat: 'backend' },
  { name: 'ESP32 / RFID IoT', cat: 'backend' },
  { name: 'Gemini AI API', cat: 'backend' },
  { name: 'Cloudinary', cat: 'backend' },
  { name: 'Figma', cat: 'design' },
  { name: 'Design Systems', cat: 'design' },
  { name: 'UI/UX Prototyping', cat: 'design' }
];
