import React, { useState } from 'react';
import { FOUNDERS } from '../data/team';
import { useScrollReveal } from '../utils/motion';
import FounderDetailModal from './FounderDetailModal';

export default function TeamSection({ navigate }) {
  const { ref: sectionRef, isRevealed } = useScrollReveal();
  const [selectedFounder, setSelectedFounder] = useState(null);

  return (
    <section className={`section-team ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="sub-title">OUR TEAM</div>
            <h2 className="headline-section">MEET OUR FOUNDERS.</h2>
          </div>
          <a
            href="/team"
            className="btn-pill-dark"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate('team');
            }}
          >
            <span>VIEW FULL TEAM</span>
            <span className="btn-arrow">↗</span>
          </a>
        </div>

        {/* Founder Editorial Cards */}
        <div className="team-grid founder-editorial-grid">
          {FOUNDERS.map((founder, idx) => (
            <div
              key={founder.id}
              className={`founder-card-editorial ${founder.isShowcase ? 'is-founders-showcase' : ''}`}
              style={{ '--card-idx': idx }}
              onClick={() => setSelectedFounder(founder)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedFounder(founder);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View profile and bio of ${founder.name}, ${founder.role}`}
            >
              {/* Clean Studio Photo Canvas */}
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

              {/* Minimal Clean Card Footer: Name, Role & Arrow Action */}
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
      </div>

      {/* Blurred Backdrop Detail Modal */}
      <FounderDetailModal
        founder={selectedFounder}
        onClose={() => setSelectedFounder(null)}
      />
    </section>
  );
}
