import React from 'react';

const PARTNER_BUSINESSES = [
  {
    name: 'LeoVantage Web Studio',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5zm0 11.4L4.2 9.5 2 10.6l10 5 10-5-2.2-1.1-7.8 3.9zm0 4.4L4.2 13.9 2 15l10 5 10-5-2.2-1.1-7.8 3.9z" />
      </svg>
    )
  },
  {
    name: 'Patel Institute Dongargaon',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.18V16c0 2.21 3.13 4 7 4s7-1.79 7-4v-3.82l-7 3.82-7-3.82z" />
      </svg>
    )
  },
  {
    name: 'NexStep AI Solutions',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l2.35 6.65L21 11l-6.65 2.35L12 20l-2.35-6.65L3 11l6.65-2.35L12 2zm7 14l1.1 2.9L23 20l-2.9 1.1L19 24l-1.1-2.9L15 20l2.9-1.1L19 16z" />
      </svg>
    )
  },
  {
    name: 'Architect Sohanmali',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 21V8l9-5 9 5v13h-6v-6H9v6H3zm8-11v3h2v-3h-2z" />
      </svg>
    )
  },
  {
    name: 'Vastutej Infratech',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 21h18v-2H3v2zm2-4h4V7H5v10zm5 0h4V3h-4v14zm5 0h4v-7h-4v7z" />
      </svg>
    )
  }
];

export default function TrustedMarquee() {
  // Duplicate once inside each track half so even ultrawide screens stay full without gaps
  const loopItems = [...PARTNER_BUSINESSES, ...PARTNER_BUSINESSES];

  return (
    <section className="trusted-strip" aria-label="Clients & Partners">
      <div className="container">
        <div className="trusted-caption">
          Teams and businesses we work with
        </div>
      </div>
      <div className="marquee-container" aria-label="Businesses and projects we work with">
        <div className="marquee-track">
          <div className="marquee-group">
            {loopItems.map((logo, idx) => (
              <div key={`a-${idx}`} className="client-logo-item" role="img" aria-label={logo.name}>
                {logo.icon}
                <span>{logo.name}</span>
              </div>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {loopItems.map((logo, idx) => (
              <div key={`b-${idx}`} className="client-logo-item">
                {logo.icon}
                <span>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
