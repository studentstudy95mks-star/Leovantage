import React, { useState, useEffect } from 'react';
import {
  subscribePublishedReviews,
  computeReviewStats,
  submitClientReview
} from '../services/publicContentService';
import { useScrollReveal, usePrefersReducedMotion } from '../utils/motion';
import { unlockAudioContext, playSuccessChime } from '../utils/sound';

let hasSubmittedReviewInPageSession = false;

const STAR_LABELS = {
  1: '1 Star — Needs Improvement',
  2: '2 Stars — Fair',
  3: '3 Stars — Good',
  4: '4 Stars — Very Good',
  5: '5 Stars — Exceptional'
};

export default function ReviewsView() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    business: '',
    project: '',
    stars: 5,
    quote: '',
    companyWebsite: ''
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(() => hasSubmittedReviewInPageSession);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { ref: summaryRef, isRevealed: summaryRevealed } = useScrollReveal({ threshold: 0.1 });
  const { ref: gridRef, isRevealed: gridRevealed } = useScrollReveal({ threshold: 0.05 });
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const unsub = subscribePublishedReviews((liveReviews) => {
      setReviews(liveReviews);
      setLoading(false);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  useEffect(() => {
    if (window.location.hash === '#write-review') {
      window.setTimeout(() => {
        const el = document.getElementById('write-review');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, []);

  const stats = computeReviewStats(reviews);

  const starCounts = reviews.reduce(
    (acc, rev) => {
      const s = Math.min(5, Math.max(1, parseInt(rev.stars, 10) || 5));
      if (s === 5) acc.five += 1;
      else if (s === 4) acc.four += 1;
      else acc.other += 1;
      return acc;
    },
    { five: 0, four: 0, other: 0 }
  );

  const totalCount = reviews.length;
  const numericScore = totalCount > 0 ? parseFloat(stats.score) : 0;
  const ratingRows = [
    {
      label: '5 Stars',
      pct: stats.fiveStarPct,
      ratio: totalCount > 0 ? starCounts.five / totalCount : 0,
      count: starCounts.five,
      delay: '0ms',
      isTop: true
    },
    {
      label: '4 Stars',
      pct: stats.fourStarPct,
      ratio: totalCount > 0 ? starCounts.four / totalCount : 0,
      count: starCounts.four,
      delay: '70ms',
      isTop: false
    },
    {
      label: '3 & under',
      pct: stats.threeStarPct,
      ratio: totalCount > 0 ? starCounts.other / totalCount : 0,
      count: starCounts.other,
      delay: '140ms',
      isTop: false
    }
  ];

  const getBarScale = (ratio) => (prefersReduced || summaryRevealed ? ratio : 0);

  const scrollToForm = (e) => {
    e.preventDefault();
    const el = document.getElementById('write-review');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFieldChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage('');
    const audioCtx = unlockAudioContext();

    try {
      await submitClientReview(formData);
      hasSubmittedReviewInPageSession = true;
      setJustSubmitted(true);
      setSubmitted(true);
      playSuccessChime(audioCtx);
      setFormData({
        name: '',
        designation: '',
        business: '',
        project: '',
        stars: 5,
        quote: '',
        companyWebsite: ''
      });
    } catch (err) {
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
      setErrorMessage(err.message || 'Unable to submit your review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeStars = hoverRating || formData.stars;

  return (
    <div className="page-view">
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">CLIENT REVIEWS</div>
          <h1 className="headline-mega dark">WHAT CLIENTS SAY.</h1>
          <p className="hero-subcopy">
            Read verified feedback from founders, business owners, and product teams who work with LeoVantage.
          </p>
          <div style={{ marginTop: '24px' }}>
            <a href="#write-review" onClick={scrollToForm} className="btn-pill-dark">
              <span>WRITE A REVIEW</span>
              <span className="btn-arrow">↓</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container reviews-view-container">
        {/* Live Rating Overview Card */}
        <div
          ref={summaryRef}
          className={`rating-summary-card ${summaryRevealed ? 'is-revealed' : ''}`}
        >
          <div className="rating-score-block">
            <div className="rating-score-value-row">
              <span className="rating-score-value">
                {stats.count > 0 ? stats.score : '—'}
              </span>
              {stats.count > 0 && <span className="rating-score-max">/ 5</span>}
            </div>
            <div
              className="rating-stars-row"
              aria-label={stats.count > 0 ? `${stats.score} out of 5 stars` : 'No ratings yet'}
            >
              {[1, 2, 3, 4, 5].map((starIdx) => (
                <span
                  key={starIdx}
                  className={starIdx <= Math.round(numericScore) ? 'is-filled' : 'is-empty'}
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>
            <div className="rating-verified-badge">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="7" fill="#121A2E" />
                <path d="M5 8.1L7.1 10.2L11.2 6" stroke="#C7F36B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                {stats.count > 0
                  ? `${stats.count} verified ${stats.count === 1 ? 'review' : 'reviews'}`
                  : 'Verified client reviews'}
              </span>
            </div>
          </div>

          <div className="rating-breakdown" aria-label="Rating distribution">
            {ratingRows.map((row) => (
              <div key={row.label} className="rating-bar-row">
                <span className="rating-bar-label">{row.label}</span>
                <div className="rating-bar-track">
                  <div
                    className={`rating-bar-fill ${row.isTop ? 'is-top' : ''}`}
                    style={{
                      transform: `scaleX(${getBarScale(row.ratio)})`,
                      transitionDelay: prefersReduced ? '0ms' : row.delay
                    }}
                  />
                </div>
                <span className="rating-bar-pct">
                  {row.pct}
                  <small>({row.count})</small>
                </span>
              </div>
            ))}
          </div>

          <div className="rating-snapshot">
            <div className="rating-snapshot-grid">
              <div className="rating-stat-box">
                <span className="rating-stat-num">{stats.count}</span>
                <span className="rating-stat-lbl">Published</span>
              </div>
              <div className="rating-stat-box">
                <span className="rating-stat-num">{stats.fiveStarPct}</span>
                <span className="rating-stat-lbl">5-Star Rate</span>
              </div>
            </div>
            <a href="#write-review" onClick={scrollToForm} className="rating-write-link">
              <span>Share your review</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* Live Published Reviews Grid from Firebase */}
        {loading ? (
          <div className="reviews-empty-state">
            <p>Loading client reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="reviews-empty-state">
            <h3>No published reviews yet</h3>
            <p>Be the first client to share your experience below — approved reviews appear here live.</p>
          </div>
        ) : (
          <div
            ref={gridRef}
            className={`reviews-page-grid ${gridRevealed ? 'is-revealed' : ''}`}
          >
            {reviews.map((rev, idx) => (
              <div
                key={rev.id}
                className="review-card"
                style={{ minWidth: 0, maxWidth: 'none', '--card-idx': idx % 6 }}
                tabIndex={0}
              >
                <div>
                  {rev.project && (
                    <div className="project-pill" style={{ width: 'fit-content', marginBottom: '12px' }}>
                      {rev.project}
                    </div>
                  )}
                  <div className="review-stars" aria-label={`${rev.stars} out of 5 stars`}>
                    {(() => {
                      const s = Math.min(5, Math.max(1, parseInt(rev.stars, 10) || 5));
                      return '★'.repeat(s) + '☆'.repeat(5 - s);
                    })()}
                  </div>
                  <p className="review-quote">{rev.quote}</p>
                </div>
                <div className="reviewer-meta">
                  <div className="reviewer-avatar" aria-hidden="true">{rev.initials}</div>
                  <div>
                    <div className="reviewer-name">{rev.name}</div>
                    <div className="reviewer-role">{rev.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Client Review Submission Section */}
        <section id="write-review" className="write-review-section" aria-labelledby="writeReviewHeading">
          <div className="write-review-section-head">
            <div className="sub-title">SUBMIT A REVIEW</div>
            <h2 id="writeReviewHeading" className="write-review-section-title">
              Worked with us? Share your experience.
            </h2>
          </div>

          {submitted ? (
            <div
              className={`contact-form-card is-submitted write-review-card ${justSubmitted ? 'is-celebrating' : 'is-settled'}`}
              role="status"
              aria-live="polite"
            >
              <div className="inquiry-success-card">
                <div className="inquiry-success-badge-stage" aria-hidden="true">
                  <span className="inquiry-success-ripple ripple-1" />
                  <span className="inquiry-success-ripple ripple-2" />
                  {justSubmitted && (
                    <span
                      className="inquiry-success-spark is-pill"
                      style={{ '--tx': '-52px', '--ty': '-36px', '--rot': '-25deg', '--spark-color': '#10B981', '--spark-delay': '0.12s' }}
                    />
                  )}
                  {justSubmitted && (
                    <span
                      className="inquiry-success-spark"
                      style={{ '--tx': '54px', '--ty': '-34px', '--rot': '30deg', '--spark-color': '#0B1020', '--spark-delay': '0.14s' }}
                    />
                  )}
                  <div className="inquiry-success-icon-wrap">
                    <svg className="inquiry-success-ring-svg" viewBox="0 0 80 80" width="80" height="80">
                      <circle className="inquiry-success-ring-track" cx="40" cy="40" r="36" fill="none" strokeWidth="3" />
                      <circle className="inquiry-success-ring-path" cx="40" cy="40" r="36" fill="none" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                    <div className="inquiry-success-icon">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <polyline className="inquiry-success-check-path" points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                </div>
                <span className="inquiry-success-pill">SENT FOR APPROVAL</span>
                <h3 className="inquiry-success-title">
                  Thank you! Your review has been submitted.
                </h3>
                <p className="inquiry-success-desc">
                  Our team will review your feedback in the Admin Panel shortly. Once approved, it will go live in our Client Reviews section.
                </p>
              </div>
            </div>
          ) : (
            <div className="write-review-card">
              <div className="write-review-header">
                <div className="write-review-heading-group">
                  <div className="sub-title">SHARE YOUR FEEDBACK</div>
                  <h3 className="write-review-title">WRITE A CLIENT REVIEW.</h3>
                  <p className="write-review-sub">
                    Add your rating and project details below.
                  </p>
                </div>

                <div className="write-review-rating-box">
                  <span className="write-review-rating-kicker">Your Rating *</span>
                  <div className="star-rating-picker" role="radiogroup" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`star-pick-btn ${num <= activeStars ? 'is-active' : ''}`}
                        onClick={() => setFormData((prev) => ({ ...prev, stars: num }))}
                        onMouseEnter={() => setHoverRating(num)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`${num} Star${num > 1 ? 's' : ''}`}
                        aria-pressed={formData.stars === num}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <span className="star-rating-label">{STAR_LABELS[activeStars]}</span>
                </div>
              </div>

              <form onSubmit={handleReviewSubmit} className="write-review-form">
                <input
                  type="text"
                  id="companyWebsite"
                  name="companyWebsite"
                  value={formData.companyWebsite}
                  onChange={handleFieldChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-9999px',
                    width: '1px',
                    height: '1px',
                    opacity: 0,
                    pointerEvents: 'none'
                  }}
                />
                <div className="write-review-grid">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      className="form-control"
                      placeholder="e.g. Rajesh Verma"
                      value={formData.name}
                      onChange={handleFieldChange}
                      maxLength={100}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="project">Project / Work Done *</label>
                    <input
                      type="text"
                      id="project"
                      className="form-control"
                      placeholder="e.g. Business Website, ERP Portal"
                      value={formData.project}
                      onChange={handleFieldChange}
                      maxLength={100}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="designation">Role / Designation *</label>
                    <input
                      type="text"
                      id="designation"
                      className="form-control"
                      placeholder="e.g. Founder, Director"
                      value={formData.designation}
                      onChange={handleFieldChange}
                      maxLength={60}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="business">Business / Service *</label>
                    <input
                      type="text"
                      id="business"
                      className="form-control"
                      placeholder="e.g. Apex Builders"
                      value={formData.business}
                      onChange={handleFieldChange}
                      maxLength={60}
                      required
                    />
                  </div>
                </div>

                <div className="form-group write-review-textarea-group">
                  <div className="write-review-label-row">
                    <label htmlFor="quote">Review Description *</label>
                    <span className="write-review-counter">
                      {formData.quote.length} / 1200
                    </span>
                  </div>
                  <textarea
                    id="quote"
                    className="form-control"
                    rows="3"
                    placeholder="Share how our work, communication, and final product helped your business..."
                    value={formData.quote}
                    onChange={handleFieldChange}
                    maxLength={1200}
                    required
                  />
                </div>

                <div className="write-review-actions">
                  <span className="write-review-note">
                    Verified by our team before publishing live.
                  </span>
                  <button
                    type="submit"
                    className="btn-pill-mint write-review-submit-btn"
                    style={{
                      opacity: isSubmitting ? 0.75 : 1,
                      cursor: isSubmitting ? 'wait' : 'pointer'
                    }}
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'SUBMITTING...' : 'SUBMIT REVIEW'}</span>
                    <span className="btn-arrow">↗</span>
                  </button>
                </div>

                {errorMessage && (
                  <div
                    className="form-error-banner"
                    role="alert"
                    aria-live="polite"
                  >
                    {errorMessage}
                  </div>
                )}
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
