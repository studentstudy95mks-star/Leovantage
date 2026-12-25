import React, { useState } from 'react';
import { FOUNDERS } from '../data/team';
import { PROJECT_IMAGES } from '../data/projects';
import { BRAND_QUICK_FACTS, BRAND_ENTITY_FAQS } from '../data/brandKnowledge';
import { useScrollReveal } from '../utils/motion';

const WHAT_WE_BUILD = [
  {
    id: 'websites',
    title: 'Websites',
    desc: 'Business and organization websites that explain what you offer and make it easy for visitors to find information and get in touch.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="7" y1="14" x2="13" y2="14" />
        <line x1="7" y1="17" x2="11" y2="17" />
      </svg>
    )
  },
  {
    id: 'web-apps',
    title: 'Web Applications',
    desc: 'Custom web tools and admin panels that help teams manage information and everyday work.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="5" rx="1.5" />
        <rect x="13" y="10" width="8" height="11" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
      </svg>
    )
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    desc: 'Apps that give students, parents, customers, or team members useful information and features on their phones.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
      </svg>
    )
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design and Redesign',
    desc: 'Clear page layouts, navigation, and mobile experiences designed around how people use a product.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="11" height="11" rx="2" />
        <rect x="10" y="9" width="11" height="11" rx="2" />
      </svg>
    )
  },
  {
    id: 'education',
    title: 'Education Platforms',
    desc: 'Connected digital tools for education, such as institute websites, admin systems, and apps for students and parents.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z" />
        <path d="M6.5 11.6v4.6c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.6" />
        <line x1="21.5" y1="9.5" x2="21.5" y2="15" />
      </svg>
    )
  }
];

const HOW_WE_WORK = [
  {
    num: '01',
    title: 'Understand the need',
    desc: 'We learn about the organization, the people who will use the product, and the tasks it needs to support.'
  },
  {
    num: '02',
    title: 'Plan the work',
    desc: 'We agree on the main goals, features, and priorities before moving into design and development.'
  },
  {
    num: '03',
    title: 'Design and build',
    desc: 'We create the interface and develop the website, application, or other agreed digital tools.'
  },
  {
    num: '04',
    title: 'Review and refine',
    desc: 'We review the work, gather feedback, and make the agreed improvements.'
  },
  {
    num: '05',
    title: 'Prepare for launch',
    desc: 'We help get the finished work ready to use and explain the key parts of the handover.'
  }
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Clarity',
    desc: 'We use straightforward content and layouts so people can understand where to go and what to do.'
  },
  {
    num: '02',
    title: 'Practical design',
    desc: 'We consider how a product will be used on phones and computers, not just how it looks in a mockup.'
  },
  {
    num: '03',
    title: 'Direct communication',
    desc: 'We keep project discussions clear and share progress as the work moves forward.'
  },
  {
    num: '04',
    title: 'Thoughtful building',
    desc: 'We focus on the agreed needs and avoid adding complexity without a clear purpose.'
  }
];

const FOUNDERS_SHOWCASE_IMAGE =
  FOUNDERS.find((f) => f.id === 'founders')?.image || '';

const PATEL_PROJECT_COMPONENTS = [
  'Institute website',
  'Admin panel',
  'Student app',
  'Parent app'
];

export default function AboutView({ navigate }) {
  const [openBrandFaq, setOpenBrandFaq] = useState(0);
  const { ref: storyRef, isRevealed: storyRevealed } = useScrollReveal({ threshold: 0.08 });
  const { ref: buildRef, isRevealed: buildRevealed } = useScrollReveal({ threshold: 0.06 });
  const { ref: projectRef, isRevealed: projectRevealed } = useScrollReveal({ threshold: 0.08 });
  const { ref: processRef, isRevealed: processRevealed } = useScrollReveal({ threshold: 0.06 });
  const { ref: valuesRef, isRevealed: valuesRevealed } = useScrollReveal({ threshold: 0.06 });

  const handleStartProject = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (typeof navigate === 'function') {
      navigate('contact');
    } else {
      window.location.href = '/contact';
    }
  };

  return (
    <div className="page-view about-page-view">
      {/* Compact Page Banner */}
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">ABOUT LEOVANTAGE</div>
          <h1 className="headline-mega dark">ABOUT US.</h1>
          <p className="hero-subcopy">
            Websites, web applications, and mobile apps for businesses and education teams.
          </p>
        </div>
      </div>

      {/* 1. About LeoVantage */}
      <section
        ref={storyRef}
        className={`about-section about-story-section ${storyRevealed ? 'is-revealed' : ''}`}
        aria-labelledby="aboutStoryHeading"
      >
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-copy">
              <div className="sub-title">OUR STORY</div>
              <h2 id="aboutStoryHeading" className="about-section-heading">
                Digital products shaped around real work.
              </h2>
              <p className="about-body-text">
                LeoVantage Web Studio was founded by Gulesh Patel and Nitin Sinha. We work with businesses and education teams to plan, design, and build websites, web applications, and mobile apps.
              </p>
              <p className="about-body-text">
                We believe digital tools should be clear to use and suited to the people who rely on them. So we begin by understanding the goal, the users, and the everyday tasks the product needs to support. Then we shape the design and build around those needs.
              </p>
            </div>

            {FOUNDERS_SHOWCASE_IMAGE && (
              <figure className="about-story-media">
                <div className="about-story-image-frame">
                  <img
                    src={FOUNDERS_SHOWCASE_IMAGE}
                    alt="Gulesh Patel and Nitin Sinha, Co-Founders of LeoVantage Web Studio"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption className="about-story-caption">
                  Gulesh Patel &amp; Nitin Sinha — LeoVantage Web Studio
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* 2. What We Build */}
      <section
        ref={buildRef}
        className={`about-section about-band-alt ${buildRevealed ? 'is-revealed' : ''}`}
        aria-labelledby="whatWeBuildHeading"
      >
        <div className="container">
          <div className="about-section-head">
            <h2 id="whatWeBuildHeading" className="about-section-heading">
              What We Build
            </h2>
          </div>

          <div className="about-build-grid">
            {WHAT_WE_BUILD.map((item, idx) => (
              <article
                key={item.id}
                className={`about-build-card ${idx >= 3 ? 'is-wide-row' : ''}`}
                style={{ '--reveal-idx': idx }}
              >
                <div className="about-build-icon">{item.icon}</div>
                <h3 className="about-card-title">{item.title}</h3>
                <p className="about-card-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. A Project from Our Work */}
      <section
        ref={projectRef}
        className={`about-section ${projectRevealed ? 'is-revealed' : ''}`}
        aria-labelledby="aboutProjectHeading"
      >
        <div className="container">
          <div className="about-project-card">
            <div className="about-project-media">
              <img
                src={PROJECT_IMAGES['pid-education']}
                alt="Digital tools setup for Patel Institute Dongargaon"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="about-project-body">
              <div className="sub-title">A Project from Our Work</div>
              <h2 id="aboutProjectHeading" className="about-section-heading">
                Digital tools for Patel Institute Dongargaon
              </h2>
              <p className="about-body-text">
                One example of our work is a digital setup for Patel Institute Dongargaon. It includes an institute website, an admin panel, and separate apps for students and parents.
              </p>
              <p className="about-body-text">
                The project brings different parts of the institute’s digital experience together. It reflects the kind of work we enjoy: understanding a real need and building tools that support the people involved.
              </p>
              <ul className="about-project-parts" aria-label="Included digital tools">
                {PATEL_PROJECT_COMPONENTS.map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Work */}
      <section
        ref={processRef}
        className={`about-section about-band-alt ${processRevealed ? 'is-revealed' : ''}`}
        aria-labelledby="aboutProcessHeading"
      >
        <div className="container">
          <div className="about-process-layout">
            <div className="about-process-intro">
              <h2 id="aboutProcessHeading" className="about-section-heading">
                How We Work
              </h2>
            </div>

            <ol className="about-steps-list">
              {HOW_WE_WORK.map((step, idx) => (
                <li
                  key={step.num}
                  className="about-step-item"
                  style={{ '--reveal-idx': idx }}
                >
                  <span className="about-step-dot" aria-hidden="true" />
                  <div className="about-step-content">
                    <h3 className="about-step-title">
                      {step.num} — {step.title}
                    </h3>
                    <p className="about-card-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. What Guides Our Work */}
      <section
        ref={valuesRef}
        className={`about-section ${valuesRevealed ? 'is-revealed' : ''}`}
        aria-labelledby="aboutGuidesHeading"
      >
        <div className="container">
          <div className="about-section-head">
            <h2 id="aboutGuidesHeading" className="about-section-heading">
              What Guides Our Work
            </h2>
          </div>

          <div className="about-principles-grid">
            {PRINCIPLES.map((item, idx) => (
              <article
                key={item.title}
                className="about-principle-card"
                style={{ '--reveal-idx': idx }}
              >
                <span className="about-principle-num" aria-hidden="true">
                  {item.num}
                </span>
                <h3 className="about-card-title">{item.title}</h3>
                <p className="about-card-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. Studio Quick Facts & Brand Entity Q&A */}
      <section className="about-section about-band-alt" aria-labelledby="aboutFactsHeading">
        <div className="container">
          <div className="about-section-head">
            <h2 id="aboutFactsHeading" className="about-section-heading">
              LeoVantage Web Studio — Quick Facts &amp; Answers
            </h2>
          </div>

          <dl className="about-facts-strip">
            {BRAND_QUICK_FACTS.map((fact) => (
              <div key={fact.label} className="about-fact-cell">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="about-entity-qa-list">
            {BRAND_ENTITY_FAQS.map((item, idx) => {
              const isOpen = openBrandFaq === idx;
              return (
                <div key={item.id} className={`sec-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="sec-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenBrandFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="sec-faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="sec-faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Closing Call to Action */}
      <section className="about-section about-band-alt about-cta-section" aria-labelledby="aboutCtaHeading">
        <div className="container">
          <div className="about-cta-card">
            <div className="about-cta-copy">
              <h2 id="aboutCtaHeading" className="about-cta-heading">
                Have a digital project in mind?
              </h2>
              <p className="about-cta-desc">
                Tell us what you are trying to build or improve. We can discuss the requirements and identify a clear next step.
              </p>
            </div>
            <a
              href="/contact"
              className="btn-pill-mint about-cta-btn"
              onClick={handleStartProject}
            >
              <span>START A PROJECT</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
