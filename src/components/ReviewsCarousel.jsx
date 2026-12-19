import React, { useState, useEffect } from 'react';
import { subscribePublishedReviews, computeReviewStats } from '../services/publicContentService';
import { useScrollReveal, usePrefersReducedMotion } from '../utils/motion';

export default function ReviewsCarousel({ navigate }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const { ref: sectionRef, isRevealed } = useScrollReveal();

  useEffect(() => {
    const unsub = subscribePublishedReviews((liveReviews) => {
      setReviews(liveReviews);
      setLoading(false);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const stats = computeReviewStats(reviews);

  // Repeat items enough for seamless wide-screen infinite right-to-left loop
  const baseReviews =
    reviews.length > 0 && reviews.length < 6
      ? Array.from({ length: Math.ceil(6 / reviews.length) }, () => reviews).flat()
      : reviews;

  return (
    <section className={`section-reviews ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="sub-title">CLIENT REVIEWS</div>
            <h2 className="headline-section">WHAT CLIENTS SAY.</h2>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a
              href="/reviews#write-review"
              className="btn-pill-outline-dark"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('reviews#write-review');
              }}
            >
              <span>WRITE A REVIEW</span>
            </a>
            <a
              href="/reviews"
              className="btn-pill-dark"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('reviews');
              }}
            >
              <span>
                {stats.count > 0 ? `VIEW ALL REVIEWS (${stats.score}/5)` : 'VIEW REVIEWS'}
              </span>
              <span className="btn-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="container">
          <div className="reviews-empty-home">Loading verified client reviews...</div>
        </div>
      ) : reviews.length === 0 ? (
        <div className="container">
          <div className="reviews-empty-home">
            <p>Have we worked on a project together? Share your feedback with LeoVantage Web Studio.</p>
            <a
              href="/reviews#write-review"
              className="btn-pill-dark"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('reviews#write-review');
              }}
            >
              <span>BE THE FIRST TO REVIEW</span>
              <span className="btn-arrow">↗</span>
            </a>
          </div>
        </div>
      ) : (
        /* Infinite Seamless Right-to-Left Continuous Loop Marquee */
        <div
          className="reviews-marquee-container"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          role="region"
          aria-label="Client Testimonials Continuous Feed"
          tabIndex={0}
        >
          <div
            className={`reviews-marquee-track ${isPaused ? 'is-paused' : ''}`}
            style={{
              animationPlayState: prefersReduced ? 'paused' : (isPaused ? 'paused' : 'running')
            }}
          >
            {[0, 1].map((copyIdx) =>
              baseReviews.map((rev, idx) => (
                <div
                  key={`${copyIdx}-${rev.id}-${idx}`}
                  className={`review-card ${copyIdx === 1 || idx >= reviews.length ? 'is-marquee-dup' : ''}`}
                  tabIndex={copyIdx === 0 && idx < reviews.length ? 0 : undefined}
                  aria-hidden={copyIdx === 1 || idx >= reviews.length ? 'true' : undefined}
                >
                  <div>
                    {rev.project && (
                      <div className="project-pill">
                        {rev.project}
                      </div>
                    )}
                    <div className="review-stars" aria-label={`${rev.stars} out of 5 stars`}>
                      {'★'.repeat(Math.min(5, Math.max(1, parseInt(rev.stars, 10) || 5)))}
                    </div>
                    <blockquote className="review-quote">{rev.quote}</blockquote>
                  </div>
                  <div className="reviewer-meta">
                    <div className="reviewer-avatar" aria-hidden="true">{rev.initials}</div>
                    <div>
                      <div className="reviewer-name">{rev.name}</div>
                      <div className="reviewer-role">{rev.role}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}
