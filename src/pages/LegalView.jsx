import React from 'react';

const PRIVACY_SECTIONS = [
  {
    id: 'privacy-introduction',
    number: '01',
    title: 'Introduction',
    paragraphs: [
      'LeoVantage Web Studio is committed to respecting and protecting the privacy of every individual who visits our website or engages with our services. We understand that your personal information is valuable, and we take our responsibility to safeguard it seriously. This policy outlines the types of information we may collect and the purpose for which it is used.'
    ]
  },
  {
    id: 'privacy-information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'When you interact with our website or contact us regarding our services, we may collect certain personal and business-related information, including but not limited to:'
    ],
    list: [
      'Full name',
      'Email address',
      'Phone number',
      'Business name and relevant business information',
      'Website usage data, including pages visited, time spent, and browser type'
    ],
    closing:
      'This information is collected only when voluntarily provided by you through forms, emails, or other methods of communication.'
  },
  {
    id: 'privacy-how-we-use-information',
    number: '03',
    title: 'How We Use Your Information',
    paragraphs: [
      'The information we collect is used solely for legitimate business purposes. Specifically, we may use your data to:'
    ],
    list: [
      'Respond to your inquiries and provide requested information',
      'Deliver our web development, app development, and digital services',
      'Improve the performance, content, and user experience of our website',
      'Communicate project updates, proposals, and relevant information with clients'
    ],
    closing:
      'We do not sell, trade, or transfer your personal information to any third parties for marketing or commercial purposes.'
  },
  {
    id: 'privacy-cookies',
    number: '04',
    title: 'Cookies',
    paragraphs: [
      'Our website may use cookies — small text files stored on your device — to enhance your browsing experience and analyse website traffic. Cookies help us understand how visitors interact with our site, allowing us to make improvements over time.',
      'You may choose to disable cookies through your browser settings at any time. However, please note that doing so may affect certain features or functionality of the website.'
    ]
  },
  {
    id: 'privacy-third-party-services',
    number: '05',
    title: 'Third-Party Services',
    paragraphs: [
      'To operate and improve our website, we may integrate third-party tools and services such as analytics platforms, hosting providers, or performance monitoring tools. These third-party services may collect and process certain data in accordance with their own privacy policies.',
      'LeoVantage Web Studio is not responsible for the data practices of any third-party service providers. We encourage you to review their respective privacy policies for further information.'
    ]
  },
  {
    id: 'privacy-data-security',
    number: '06',
    title: 'Data Security',
    paragraphs: [
      'We take the security of your personal information seriously and implement reasonable technical and administrative measures to protect it against unauthorised access, misuse, disclosure, or loss.',
      'While we strive to maintain the highest level of data security, please be aware that no method of transmission over the internet or electronic storage is completely secure. We cannot guarantee absolute security of your data.'
    ]
  },
  {
    id: 'privacy-external-links',
    number: '07',
    title: 'Links to Other Websites',
    paragraphs: [
      'Our website may contain links to external websites or resources that are not operated or controlled by LeoVantage Web Studio. These links are provided for your convenience and reference only.',
      'We are not responsible for the content, accuracy, or privacy practices of any external websites. We strongly recommend reviewing the privacy policies of any third-party sites you visit through links on our website.'
    ]
  },
  {
    id: 'privacy-changes',
    number: '08',
    title: 'Changes to This Policy',
    paragraphs: [
      'LeoVantage Web Studio reserves the right to update or revise this Privacy Policy at any time without prior notice. Any changes will take effect immediately upon being published on this page.',
      'We encourage you to review this page periodically to stay informed about how we are protecting your information. Your continued use of our website following any updates constitutes your acceptance of the revised policy.'
    ]
  }
];

const TERMS_SECTIONS = [
  {
    id: 'terms-services',
    number: '01',
    tocNumber: '1',
    title: 'Services',
    content: (
      <p>
        LeoVantage Web Studio provides a comprehensive range of digital services, including Website Development, Mobile
        App Development, UI/UX Design, and other digital solutions, all designed to help businesses grow and strengthen
        their presence online.
      </p>
    )
  },
  {
    id: 'terms-payment',
    number: '02',
    tocNumber: '2',
    title: 'Payment Terms',
    content: (
      <>
        <p>
          All projects require an advance payment of <strong className="legal-emphasis">50%</strong> of the total
          project cost before work begins. The remaining balance must be paid in full prior to the final delivery of the
          project.
        </p>
        <div className="legal-note-box">
          <span>
            No work will commence until the initial advance payment has been received and confirmed.
          </span>
        </div>
      </>
    )
  },
  {
    id: 'terms-refund',
    number: '03',
    tocNumber: '3',
    title: 'Refund Policy',
    content: (
      <p>
        Refund requests are only eligible within the first <strong className="legal-emphasis">6 months</strong> from the
        project start date. After this period has elapsed, all payments made are considered non-refundable.
      </p>
    )
  },
  {
    id: 'terms-client',
    number: '04',
    tocNumber: '4',
    title: 'Client Responsibilities',
    content: (
      <p>
        Clients are required to provide all necessary materials in a timely manner, including content, images, login
        credentials, and any other project-related information. Failure to supply the required information on time may
        result in delays to the project timeline, for which LeoVantage Web Studio will not be held responsible.
      </p>
    )
  },
  {
    id: 'terms-revisions',
    number: '05',
    tocNumber: '5',
    title: 'Revisions',
    content: (
      <p>
        Each project includes a defined number of revisions as specified in the project agreement. Requests for major
        changes or revisions that exceed the agreed limit may be subject to additional charges, which will be
        communicated to the client in advance.
      </p>
    )
  },
  {
    id: 'terms-ownership',
    number: '06',
    tocNumber: '6',
    title: 'Ownership',
    content: (
      <p>
        Upon receipt of full and final payment, complete ownership of the delivered website or application will be
        transferred to the client. LeoVantage Web Studio reserves the right to feature completed projects in its
        portfolio and marketing materials unless the client explicitly requests otherwise in writing.
      </p>
    )
  },
  {
    id: 'terms-liability',
    number: '07',
    tocNumber: '7',
    title: 'Liability',
    content: (
      <p>
        LeoVantage Web Studio shall not be held liable for any issues, damages, or losses arising from third-party
        services, hosting providers, domain registrars, or the misuse of any delivered product by the client or any
        associated parties.
      </p>
    )
  }
];

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function PrivacyView({ navigate }) {
  const handleLink = (route, e) => {
    if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <div className="page-view" style={{ background: 'var(--surface-light)' }}>
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">LEOVANTAGE WEB STUDIO</div>
          <h1 className="headline-mega">PRIVACY POLICY.</h1>
          <div className="legal-hero-meta">
            <span className="legal-meta-pill">
              <span className="legal-meta-dot" aria-hidden="true" />
              Effective Date: March 2026
            </span>
            <span className="legal-meta-pill">
              <span className="legal-meta-dot" aria-hidden="true" />
              9 Sections
            </span>
          </div>
        </div>
      </div>

      <div className="container-narrow legal-container">
        <div className="legal-stack">
          {/* Intro Notice */}
          <div className="legal-intro-notice">
            At LeoVantage Web Studio, your privacy is important to us. This Privacy Policy explains how we collect, use,
            and protect your personal information when you visit our website or use our services. By accessing our
            website, you agree to the practices described in this policy.
          </div>

          {/* Policy Sections */}
          {PRIVACY_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="legal-section-card">
              <div className="legal-section-header">
                <span className="legal-section-num">{section.number}</span>
                <h2>{section.title}</h2>
              </div>

              {section.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}

              {section.list && (
                <ul className="legal-bullet-list">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {section.closing && <p className="legal-closing-note">{section.closing}</p>}
            </section>
          ))}

          {/* Section 09: Contact Us */}
          <section id="privacy-contact" className="legal-contact-card">
            <div className="legal-section-header legal-section-header-dark">
              <span className="legal-section-num legal-section-num-dark">09</span>
              <h2>Contact Us</h2>
            </div>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your
              personal information, please do not hesitate to reach out to us. We are happy to assist.
            </p>
            <div className="legal-contact-grid">
              <div className="legal-contact-item">
                <span className="legal-contact-label">Email</span>
                <a href="mailto:leovantage059@gmail.com">leovantage059@gmail.com</a>
              </div>
              <div className="legal-contact-item">
                <span className="legal-contact-label">Website</span>
                <a href="https://www.leovantagewebstudio.com" target="_blank" rel="noopener noreferrer">
                  leovantagewebstudio.com
                </a>
              </div>
              <div className="legal-contact-item">
                <span className="legal-contact-label">Business Email</span>
                <a href="mailto:info@leovantagewebstudio.com">info@leovantagewebstudio.com</a>
              </div>
              <div className="legal-contact-item">
                <span className="legal-contact-label">Studio</span>
                <span>LeoVantage Web Studio</span>
              </div>
            </div>
          </section>

          {/* Bottom Navigation Links */}
          <div className="legal-bottom-nav">
            <a href="/" className="btn-pill-dark" onClick={(e) => handleLink('home', e)}>
              ← BACK TO HOME
            </a>
            <a href="/terms" className="btn-pill-mint" onClick={(e) => handleLink('terms', e)}>
              <span>READ TERMS &amp; CONDITIONS</span>
              <span className="btn-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TermsView({ navigate }) {
  const handleLink = (route, e) => {
    if (!navigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(route);
  };

  return (
    <div className="page-view" style={{ background: 'var(--surface-light)' }}>
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">LEGAL DOCUMENT</div>
          <h1 className="headline-mega">TERMS &amp; CONDITIONS.</h1>
          <div className="legal-hero-meta">
            <span className="legal-meta-pill">
              <span className="legal-meta-dot" aria-hidden="true" />
              LeoVantage Web Studio
            </span>
            <span className="legal-meta-pill">
              <span className="legal-meta-dot" aria-hidden="true" />
              Last Updated: 5 March 2026
            </span>
            <span className="legal-meta-pill">
              <span className="legal-meta-dot" aria-hidden="true" />
              7 Sections
            </span>
          </div>
        </div>
      </div>

      <div className="container-narrow legal-container">
        <div className="legal-stack">
          {/* Intro Notice */}
          <div className="legal-intro-notice">
            Welcome to LeoVantage Web Studio. By using our services, you agree to the following terms and conditions.
            Please read them carefully before proceeding.
          </div>

          {/* Table of Contents */}
          <nav className="legal-toc-card" aria-label="Table of Contents">
            <h3>Table of Contents</h3>
            <ul className="legal-toc-list">
              {TERMS_SECTIONS.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    className="legal-toc-btn"
                    onClick={() => scrollToSection(section.id)}
                  >
                    <span className="legal-toc-num">{section.tocNumber}</span>
                    <span>{section.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Terms Sections */}
          {TERMS_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="legal-section-card">
              <div className="legal-section-header">
                <span className="legal-section-num">{section.number}</span>
                <h2>{section.title}</h2>
              </div>
              {section.content}
            </section>
          ))}

          {/* Contact Information */}
          <section id="terms-contact" className="legal-contact-card">
            <div className="legal-section-header legal-section-header-dark">
              <span className="legal-section-num legal-section-num-dark">INFO</span>
              <h2>Contact Information</h2>
            </div>
            <div className="legal-contact-grid">
              <div className="legal-contact-item">
                <span className="legal-contact-label">Email</span>
                <a href="mailto:leovantage059@gmail.com">leovantage059@gmail.com</a>
              </div>
              <div className="legal-contact-item">
                <span className="legal-contact-label">Business Email</span>
                <a href="mailto:info@leovantagewebstudio.com">info@leovantagewebstudio.com</a>
              </div>
              <div className="legal-contact-item">
                <span className="legal-contact-label">Website</span>
                <a href="https://www.leovantagewebstudio.com" target="_blank" rel="noopener noreferrer">
                  leovantagewebstudio.com
                </a>
              </div>
              <div className="legal-contact-item">
                <span className="legal-contact-label">Studio</span>
                <span>LeoVantage Web Studio</span>
              </div>
            </div>
          </section>

          {/* Acknowledgement & Signatures */}
          <section id="terms-signatures" className="legal-signature-card">
            <h2>Acknowledgement &amp; Signatures</h2>
            <div className="legal-sig-grid">
              <div className="legal-sig-block">
                <span className="legal-sig-label">Authorised by — Founders</span>
                <div className="legal-sig-line" />
                <p className="legal-sig-name">LeoVantage Web Studio</p>
                <p className="legal-sig-meta">Gulesh Patel &amp; Nitin Sinha · Co-Founders</p>
                <div className="legal-sig-date-row">
                  <span>Date:</span>
                  <div className="legal-sig-date-box" />
                </div>
              </div>

              <div className="legal-sig-block">
                <span className="legal-sig-label">Accepted by — Client</span>
                <div className="legal-sig-line" />
                <p className="legal-sig-name">Client Full Name</p>
                <p className="legal-sig-meta">Company / Business Name (if applicable)</p>
                <div className="legal-sig-date-row">
                  <span>Date:</span>
                  <div className="legal-sig-date-box" />
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Navigation Links */}
          <div className="legal-bottom-nav">
            <a href="/" className="btn-pill-dark" onClick={(e) => handleLink('home', e)}>
              ← BACK TO HOME
            </a>
            <a href="/privacy" className="btn-pill-mint" onClick={(e) => handleLink('privacy', e)}>
              <span>READ PRIVACY POLICY</span>
              <span className="btn-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
