import { PROJECTS } from './projects.js';
import { SERVICES, PRICING_PACKAGES } from './services.js';
import { FAQS } from './faq.js';
import { REVIEWS, RATING_SUMMARY } from './reviews.js';

export const SITE_URL = 'https://leovantagewebstudio.com';
export const SITE_NAME = 'LeoVantage Web Studio';
export const GA_MEASUREMENT_ID = 'G-P83WEV31DD';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const SITE_LOGO_URL = `${SITE_URL}/android-chrome-512x512.png`;

export const SOCIAL_LINKS = [
  'https://www.instagram.com/leovantage.webstudio',
  'https://youtube.com/@leovantage.webstudio',
  'https://www.linkedin.com/in/nitin-sinha-5b936a3b4',
  'https://www.linkedin.com/in/gulesh-patel-leovantage-webstudio',
  'https://www.facebook.com/share/187xN55nm4/'
];

export function routeToPath(route) {
  if (!route || route === 'home' || route === '/') return '/';
  const cleaned = String(route).replace(/^#?\/+/, '').replace(/\/+$/, '');
  return cleaned ? `/${cleaned}` : '/';
}

export function routeToUrl(route) {
  const path = routeToPath(route);
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export const ORGANIZATION_SCHEMA = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'Leovantage Web Studio',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: SITE_LOGO_URL,
    width: 512,
    height: 512
  },
  image: DEFAULT_OG_IMAGE,
  description:
    'LeoVantage Web Studio is an AI-powered digital agency in Durg, Chhattisgarh, India specializing in custom website development, web applications, mobile apps, UI/UX design, education ERPs, and SEO optimization.',
  email: 'info@leovantagewebstudio.com',
  telephone: '+91-95849-40595',
  priceRange: '₹₹',
  founder: [
    {
      '@type': 'Person',
      name: 'Gulesh Patel',
      jobTitle: 'Co-Founder & Creative Director',
      sameAs: [
        'https://www.linkedin.com/in/gulesh-patel-leovantage-webstudio',
        'https://www.instagram.com/gulesh_creates/'
      ]
    },
    {
      '@type': 'Person',
      name: 'Nitin Sinha',
      jobTitle: 'Co-Founder & Product Head',
      sameAs: [
        'https://www.linkedin.com/in/nitin-sinha-dev',
        'https://www.instagram.com/nitinsinha.official'
      ]
    }
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Durg',
    addressRegion: 'Chhattisgarh',
    addressCountry: 'IN'
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'info@leovantagewebstudio.com',
      telephone: '+91-95849-40595',
      availableLanguage: ['English', 'Hindi'],
      areaServed: ['IN', 'Worldwide']
    },
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'leovantage059@gmail.com',
      telephone: '+91-62659-46072',
      availableLanguage: ['English', 'Hindi'],
      areaServed: ['IN', 'Worldwide']
    }
  ],
  serviceType: [
    'AI Website Development',
    'Custom Web Applications',
    'Native Android & Cross-Platform Mobile Apps',
    'UI/UX Design',
    'School & Education ERP Platforms',
    'Custom Admin Panels & Desktop CMS',
    'IoT & RFID Attendance Integrations',
    'SEO & Performance Optimization'
  ],
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Worldwide' }
  ],
  sameAs: SOCIAL_LINKS,
  ...(REVIEWS.length > 0
    ? {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: RATING_SUMMARY.score,
          bestRating: '5',
          worstRating: '1',
          ratingCount: String(REVIEWS.length)
        }
      }
    : {})
};

export const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description:
    'AI-powered web development, custom web applications, mobile apps, and UI/UX design agency.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-US'
};

export const FAQ_SCHEMA = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
};

function buildBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export const STATIC_PAGE_SEO = {
  home: {
    path: '/',
    title: 'LeoVantage Web Studio — AI-Powered Web Development, Mobile Apps & Digital Solutions Agency',
    description:
      'LeoVantage Web Studio is a digital agency specializing in AI-powered website development, custom web applications, React Native mobile apps, education ERPs, UI/UX design, and SEO optimization.',
    keywords:
      'LeoVantage Web Studio, AI website development, web design agency India, custom web application, mobile app development, React Native apps, UI UX design, SEO optimization, Durg Chhattisgarh web agency',
    ogTitle: 'LeoVantage Web Studio — Plan. Build. Launch.',
    ogDescription:
      'AI-powered digital agency designing and building fast custom websites, web applications, mobile apps, and UI/UX systems.',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '1.00',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, FAQ_SCHEMA]
    }
  },
  services: {
    path: '/services',
    title: 'Web Development, Mobile App & UI/UX Services & Pricing | LeoVantage Web Studio',
    description:
      'Explore LeoVantage Web Studio services and transparent pricing packages: custom React websites, web applications, mobile apps, school ERP platforms, e-commerce stores, UI/UX design, and SEO optimization.',
    keywords:
      'web development services India, website pricing packages, custom web apps, mobile app development, UI UX design, school ERP software, e-commerce development, SEO speed audit',
    ogTitle: 'Services & Pricing — LeoVantage Web Studio',
    ogDescription:
      'Transparent pricing and end-to-end engineering for custom websites, web applications, mobile apps, e-commerce, and technical SEO.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.90',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/services#webpage`,
          url: `${SITE_URL}/services`,
          name: 'Services & Pricing | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` }
        },
        {
          '@type': 'OfferCatalog',
          name: 'LeoVantage Web Studio Services & Packages',
          itemListElement: [
            ...SERVICES.map((svc) => ({
              '@type': 'Service',
              name: svc.title,
              description: svc.desc,
              provider: { '@id': `${SITE_URL}/#organization` }
            })),
            ...PRICING_PACKAGES.map((pkg) => ({
              '@type': 'Offer',
              name: `${pkg.name} Package`,
              description: pkg.subtitle,
              priceCurrency: 'INR',
              price: pkg.price.replace(/[^\d]/g, '')
            }))
          ]
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Services & Pricing', url: `${SITE_URL}/services` }
        ])
      ]
    }
  },
  work: {
    path: '/work',
    title: 'Portfolio & Case Studies — Web & Mobile Projects | LeoVantage Web Studio',
    description:
      'Browse websites, custom web apps, school ERP platforms, fintech PWAs, and mobile apps designed and launched by LeoVantage Web Studio.',
    keywords:
      'LeoVantage portfolio, web development case studies, mobile app projects, school ERP case study, fintech web app, e-commerce portfolio India',
    ogTitle: 'Projects & Case Studies — LeoVantage Web Studio',
    ogDescription:
      'Explore websites, custom web applications, and mobile apps built and launched for our clients.',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.90',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/work#webpage`,
          url: `${SITE_URL}/work`,
          name: 'Projects & Case Studies | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: PROJECTS.map((project, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: project.title,
              url: `${SITE_URL}/work/${project.id}`
            }))
          }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Work & Case Studies', url: `${SITE_URL}/work` }
        ])
      ]
    }
  },
  process: {
    path: '/process',
    title: 'Our Development Process — Discovery to Launch | LeoVantage Web Studio',
    description:
      'Discover LeoVantage Web Studio’s transparent 6-step product development process covering discovery, Figma prototyping, full-stack engineering, QA testing, launch, and post-launch support.',
    keywords:
      'web development process, software delivery workflow, UI UX prototyping, agile sprints, website launch support, LeoVantage Web Studio',
    ogTitle: 'Our Development Process — LeoVantage Web Studio',
    ogDescription:
      'A transparent, milestone-driven workflow from discovery and prototyping to launch and 30-day post-launch support.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.80',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/process#webpage`,
          url: `${SITE_URL}/process`,
          name: 'Our Process | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Our Process', url: `${SITE_URL}/process` }
        ])
      ]
    }
  },
  team: {
    path: '/team',
    title: 'Meet Our Founders & Team — Gulesh Patel & Nitin Sinha | LeoVantage Web Studio',
    description:
      'Meet LeoVantage Web Studio co-founders Gulesh Patel and Nitin Sinha along with our UI/UX designers, frontend engineers, mobile architects, and SEO specialists.',
    keywords:
      'Gulesh Patel, Nitin Sinha, LeoVantage Web Studio founders, web studio team Durg Chhattisgarh, UI UX designers, React developers India',
    ogTitle: 'Team & Founders — LeoVantage Web Studio',
    ogDescription:
      'Founder-led engineering and design studio led by Gulesh Patel and Nitin Sinha.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.80',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${SITE_URL}/team#webpage`,
          url: `${SITE_URL}/team`,
          name: 'Meet Our Team | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Team', url: `${SITE_URL}/team` }
        ])
      ]
    }
  },
  reviews: {
    path: '/reviews',
    title: 'Client Reviews & Testimonials | LeoVantage Web Studio',
    description:
      'Read verified feedback and testimonials from founders, institutes, and growing businesses who partnered with LeoVantage Web Studio for websites, admin systems, and mobile apps.',
    keywords:
      'LeoVantage Web Studio reviews, client testimonials, web design agency ratings, software agency reviews India',
    ogTitle: 'Client Reviews — LeoVantage Web Studio',
    ogDescription:
      'Read honest feedback from founders, institutions, and product teams who work with LeoVantage Web Studio.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.80',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/reviews#webpage`,
          url: `${SITE_URL}/reviews`,
          name: 'Client Reviews | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            ...(ORGANIZATION_SCHEMA.aggregateRating
              ? { aggregateRating: ORGANIZATION_SCHEMA.aggregateRating }
              : {}),
            ...(REVIEWS.length > 0
              ? {
                  review: REVIEWS.slice(0, 6).map((r) => ({
                    '@type': 'Review',
                    author: { '@type': 'Person', name: r.name },
                    reviewRating: {
                      '@type': 'Rating',
                      ratingValue: String(r.stars),
                      bestRating: '5'
                    },
                    reviewBody: r.quote
                  }))
                }
              : {})
          }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Client Reviews', url: `${SITE_URL}/reviews` }
        ])
      ]
    }
  },
  about: {
    path: '/about',
    title: 'About Us — Our Story & Mission | LeoVantage Web Studio',
    description:
      'Learn about LeoVantage Web Studio, founded in Durg, Chhattisgarh by Gulesh Patel and Nitin Sinha to build fast, reliable websites, web applications, and mobile apps.',
    keywords:
      'About LeoVantage Web Studio, digital agency Durg Chhattisgarh, web studio story, Gulesh Patel, Nitin Sinha',
    ogTitle: 'About LeoVantage Web Studio',
    ogDescription:
      'Founded by Gulesh Patel and Nitin Sinha to help businesses plan, build, and launch clean, fast digital products.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.80',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${SITE_URL}/about#webpage`,
          url: `${SITE_URL}/about`,
          name: 'About Us | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About Us', url: `${SITE_URL}/about` }
        ])
      ]
    }
  },
  contact: {
    path: '/contact',
    title: 'Contact Us — Start Your Web or App Project | LeoVantage Web Studio',
    description:
      'Contact LeoVantage Web Studio for a free consultation on your website, web app, mobile app, or UI/UX design project. Direct response within 24 hours.',
    keywords:
      'contact LeoVantage Web Studio, hire web developer India, free website consultation, Durg Chhattisgarh web agency contact',
    ogTitle: 'Contact Us — LeoVantage Web Studio',
    ogDescription:
      'Tell us about your project goals, timeline, and requirements. Our founders reply within 24 hours.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.85',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': `${SITE_URL}/contact#webpage`,
          url: `${SITE_URL}/contact`,
          name: 'Contact Us | LeoVantage Web Studio',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Contact Us', url: `${SITE_URL}/contact` }
        ])
      ]
    }
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy — LeoVantage Web Studio',
    description:
      'Privacy Policy of LeoVantage Web Studio. Learn how we collect, use, store, and protect your personal and business information when you visit our website or use our services.',
    keywords:
      'LeoVantage Web Studio privacy policy, data protection, cookies policy, client confidentiality',
    ogTitle: 'Privacy Policy — LeoVantage Web Studio',
    ogDescription:
      'Privacy Policy of LeoVantage Web Studio. Learn how we collect, use, and protect your personal information.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.60',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/privacy#webpage`,
          url: `${SITE_URL}/privacy`,
          name: 'Privacy Policy — LeoVantage Web Studio',
          description:
            'Privacy Policy of LeoVantage Web Studio. Learn how we collect, use, and protect your personal information.',
          isPartOf: { '@id': `${SITE_URL}/#website` }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Privacy Policy', url: `${SITE_URL}/privacy` }
        ])
      ]
    }
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions — LeoVantage Web Studio',
    description:
      'Terms and Conditions for LeoVantage Web Studio services. Review our policies on digital services, payment terms, refund policy, client responsibilities, revisions, ownership, and liability.',
    keywords:
      'LeoVantage Web Studio terms and conditions, terms of service, payment terms, refund policy, project ownership',
    ogTitle: 'Terms & Conditions — LeoVantage Web Studio',
    ogDescription:
      'Terms and Conditions for LeoVantage Web Studio services including payment terms, refund policy, revisions, ownership, and liability.',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.60',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/terms#webpage`,
          url: `${SITE_URL}/terms`,
          name: 'Terms & Conditions — LeoVantage Web Studio',
          description:
            'Terms and Conditions for LeoVantage Web Studio services. Review our policies on service agreements, payments, and usage terms.',
          isPartOf: { '@id': `${SITE_URL}/#website` }
        },
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Terms & Conditions', url: `${SITE_URL}/terms` }
        ])
      ]
    }
  }
};

export function getRouteSeo(route, projectOverride = null) {
  const normalized = routeToPath(route).replace(/^\//, '') || 'home';

  if (normalized.startsWith('work/')) {
    const slug = normalized.replace('work/', '');
    const project = projectOverride || PROJECTS.find((p) => p.id === slug);
    const url = `${SITE_URL}/work/${slug}`;

    if (!project) {
      return {
        path: `/work/${slug}`,
        canonical: url,
        title: `Case Study Not Found | ${SITE_NAME}`,
        description: `Browse real web development, mobile app, and ERP case studies built by ${SITE_NAME}.`,
        keywords: `${SITE_NAME}, portfolio, case studies`,
        ogTitle: `Projects & Case Studies | ${SITE_NAME}`,
        ogDescription: `Browse real projects built by ${SITE_NAME}.`,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumb([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Work', url: `${SITE_URL}/work` }
            ])
          ]
        }
      };
    }

    const title = `${project.title} — Case Study | ${SITE_NAME}`;
    const description = `${project.tagline} Built by ${SITE_NAME} for ${project.client} (${project.industry}).`;
    const rawImg = project.coverImage || project.image || '';
    const projectOgImage = rawImg
      ? rawImg.startsWith('http')
        ? rawImg
        : `${SITE_URL}${rawImg.startsWith('/') ? '' : '/'}${rawImg}`
      : DEFAULT_OG_IMAGE;

    return {
      path: `/work/${slug}`,
      canonical: url,
      title,
      description,
      keywords: `${project.title}, ${project.client}, ${project.industry}, ${(project.tech || []).join(', ')}, LeoVantage Web Studio case study`,
      ogTitle: title,
      ogDescription: description,
      ogType: 'article',
      ogImage: projectOgImage,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CreativeWork',
            '@id': `${url}#casestudy`,
            url,
            name: project.title,
            headline: project.title,
            description,
            image: projectOgImage,
            creator: { '@id': `${SITE_URL}/#organization` },
            datePublished: `${project.year || '2026'}-01-01`,
            keywords: (project.tech || []).join(', ')
          },
          buildBreadcrumb([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Work', url: `${SITE_URL}/work` },
            { name: project.title, url }
          ])
        ]
      }
    };
  }

  const page = STATIC_PAGE_SEO[normalized] || STATIC_PAGE_SEO.home;
  return {
    ...page,
    canonical: routeToUrl(normalized),
    ogImage: DEFAULT_OG_IMAGE
  };
}

export function getAllSeoRoutes() {
  const staticRoutes = Object.keys(STATIC_PAGE_SEO);
  const projectRoutes = PROJECTS.map((p) => `work/${p.id}`);
  return [...staticRoutes, ...projectRoutes];
}
