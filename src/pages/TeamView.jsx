import React, { useState } from 'react';
import { FOUNDERS, CORE_TEAM, VALUES } from '../data/team';
import { useScrollReveal } from '../utils/motion';
import FounderDetailModal from '../components/FounderDetailModal';

export default function TeamView({ navigate }) {
  const { ref: foundersRef, isRevealed: foundersRevealed } = useScrollReveal();
  const { ref: specialistsRef, isRevealed: specialistsRevealed } = useScrollReveal();
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div className="page-view">
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">OUR TEAM</div>
          <h1 className="headline-mega dark">MEET OUR TEAM.</h1>
          <p className="hero-subcopy">
            A dedicated team of developers, designers, and product specialists focused on building reliable digital products.
          </p>
        </div>
      </div>

      <div className="container page-content-container">
        {/* Founders Block */}
        <div style={{ marginBottom: '30px' }}>
          <div className="sub-title">LEADERSHIP</div>
          <h2 className="headline-section">FOUNDERS.</h2>
        </div>

        <div
          ref={foundersRef}
          className={`team-grid founder-editorial-grid ${foundersRevealed ? 'is-revealed' : ''}`}
          style={{ marginBottom: '80px' }}
        >
          {FOUNDERS.map((founder, idx) => (
            <div
              key={founder.id}
              className={`founder-card-editorial ${founder.isShowcase ? 'is-founders-showcase' : ''}`}
              style={{ '--card-idx': idx }}
              onClick={() => setSelectedMember(founder)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedMember(founder);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View profile and bio of ${founder.name}, ${founder.role}`}
            >
              <div className="founder-card-stage">
                {founder.badge && (
                  <div className="founder-stage-badge">
                    <span className="live-dot" />
                    <span>{founder.badge}</span>
                  </div>
                )}
                <div className="founder-photo-clip-wrap">
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role} at LeoVantage Web Studio`}
                    className="founder-card-photo"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="founder-card-footer">
                <div className="founder-card-titles">
                  <h3 className="founder-card-name">{founder.name}</h3>
                  <div className="founder-card-role">{founder.role}</div>
                </div>
                <div className="founder-card-arrow-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.4" fill="none">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Core Team Members */}
        <div style={{ marginBottom: '30px' }}>
          <div className="sub-title">SPECIALISTS</div>
          <h2 className="headline-section">DESIGN &amp; DEVELOPMENT TEAM.</h2>
        </div>

        <div
          ref={specialistsRef}
          className={`team-grid ${specialistsRevealed ? 'is-revealed' : ''}`}
          style={{ marginBottom: '80px' }}
        >
          {CORE_TEAM.map((member, idx) => (
            <div
              key={member.id}
              className="team-card"
              style={{ '--card-idx': idx }}
              tabIndex={0}
            >
              <div className="team-avatar-box">
                {member.initials}
              </div>
              <h3 className="team-name">{member.name}</h3>
              <div className="team-role">{member.role}</div>
              <p className="team-bio">{member.bio}</p>
              <div className="team-skills-row">
                {member.skills.map((s) => (
                  <span key={s} className="team-skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Values / Culture Block */}
        <div className="team-values-block">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 50px auto' }}>
            <div className="sub-title light">OUR VALUES</div>
            <h2 className="headline-section light">WHAT WE STAND FOR.</h2>
          </div>
          <div className="pricing-table-grid" style={{ marginTop: 0 }}>
            {VALUES.map((val) => (
              <div key={val.title}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--brand-lime)', marginBottom: '10px' }}>
                  {val.title}
                </h3>
                <p style={{ color: 'var(--text-light-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Careers Teaser */}
        <div className="team-careers-block">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--text-dark)', marginBottom: '10px' }}>
            Interested in working with us?
          </h3>
          <p style={{ color: 'var(--text-dark-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
            We're always looking for talented frontend engineers and thoughtful UI designers.
          </p>
          <a
            href="mailto:info@leovantagewebstudio.com?subject=Career%20Inquiry%20%E2%80%94%20LeoVantage%20Web%20Studio"
            className="btn-pill-dark"
          >
            <span>VIEW CAREER OPPORTUNITIES</span>
            <span className="btn-arrow">↗</span>
          </a>
        </div>
      </div>

      <FounderDetailModal
        founder={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}
