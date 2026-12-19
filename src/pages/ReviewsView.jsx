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
    quote: ''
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

  const getBarWidth = (pct) => {
    if (prefersReduced || summaryRevealed) return pct;
    return '0%';
  };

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
        quote: ''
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
        {/* Live Rating Summary Bar Breakdown */}
        <div
          ref={summaryRef}
          className={`rating-summary-card ${summaryRevealed ? 'is-revealed' : ''}`}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '3.6rem',
                fontWeight: 900,
                lineHeight: 1,
                color: 'var(--brand-navy)'
              }}
            >
              {stats.count > 0 ? stats.score : '—'}
            </div>
            <div className="review-stars" style={{ fontSize: '1.4rem', margin: '8px 0', color: '#F59E0B' }}>
              ★★★★★
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dark-secondary)', fontWeight: 600 }}>
              {stats.count > 0
                ? `Based on ${stats.count} verified ${stats.count === 1 ? 'review' : 'reviews'}`
                : 'Verified reviews from Firebase'}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: 'var(--text-dark)' }}>
              <span style={{ width: '55px', fontWeight: 600 }}>5 Stars</span>
              <div style={{ flex: 1, height: '8px', background: 'rgba(18, 26, 46, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: getBarWidth(stats.fiveStarPct),
                    height: '100%',
                    background: 'var(--brand-navy)',
                    borderRadius: '4px',
                    transition: prefersReduced ? 'none' : 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />
              </div>
              <span style={{ fontWeight: 700, width: '40px', textAlign: 'right' }}>{stats.fiveStarPct}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: 'var(--text-dark)' }}>
              <span style={{ width: '55px', fontWeight: 600 }}>4 Stars</span>
              <div style={{ flex: 1, height: '8px', background: 'rgba(18, 26, 46, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: getBarWidth(stats.fourStarPct),
                    height: '100%',
                    background: 'var(--brand-navy)',
                    borderRadius: '4px',
                    transition: prefersReduced ? 'none' : 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s'
                  }}
                />
              </div>
              <span style={{ fontWeight: 700, width: '40px', textAlign: 'right' }}>{stats.fourStarPct}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: 'var(--text-dark)' }}>
              <span style={{ width: '55px', fontWeight: 600 }}>3 Stars</span>
              <div style={{ flex: 1, height: '8px', background: 'rgba(18, 26, 46, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: getBarWidth(stats.threeStarPct),
                    height: '100%',
                    background: 'var(--brand-navy)',
                    borderRadius: '4px',
                    transition: prefersReduced ? 'none' : 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
                  }}
                />
              </div>
              <span style={{ fontWeight: 700, width: '40px', textAlign: 'right' }}>{stats.threeStarPct}</span>
            </div>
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
                  <div className="review-stars" aria-label={`${rev.stars} stars`}>
                    {'★'.repeat(Math.min(5, Math.max(1, parseInt(rev.stars, 10) || 5)))}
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
                <div className="sub-title">SHARE YOUR FEEDBACK</div>
                <h2 id="writeReviewHeading" className="headline-section">WRITE A CLIENT REVIEW.</h2>
                <p className="write-review-sub">
                  Worked with LeoVantage Web Studio? Share your rating and project experience. Submitted reviews are verified by our team before publishing.
                </p>
              </div>

              <form onSubmit={handleReviewSubmit} className="write-review-form">
                <div className="form-group">
                  <label>Your Rating *</label>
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
                    <span className="star-rating-label">{STAR_LABELS[activeStars]}</span>
                  </div>
                </div>

                <div className="form-row">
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
                    <label htmlFor="project">Project / Work Done For You *</label>
                    <input
                      type="text"
                      id="project"
                      className="form-control"
                      placeholder="e.g. Business Website, Mobile App, ERP Portal"
                      value={formData.project}
                      onChange={handleFieldChange}
                      maxLength={100}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="designation">Your Role / Designation *</label>
                    <input
                      type="text"
                      id="designation"
                      className="form-control"
                      placeholder="e.g. Founder, Director, Manager"
                      value={formData.designation}
                      onChange={handleFieldChange}
                      maxLength={60}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="business">Business / Service Name *</label>
                    <input
                      type="text"
                      id="business"
                      className="form-control"
                      placeholder="e.g. Apex Builders, Patel Institute"
                      value={formData.business}
                      onChange={handleFieldChange}
                      maxLength={60}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <label htmlFor="quote">Review Description *</label>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dark-secondary)' }}>
                      {formData.quote.length} / 1200
                    </span>
                  </div>
                  <textarea
                    id="quote"
                    className="form-control"
                    rows="4"
                    placeholder="Share how our work, communication, and final website or app helped your business..."
                    value={formData.quote}
                    onChange={handleFieldChange}
                    maxLength={1200}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-pill-mint"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    opacity: isSubmitting ? 0.75 : 1,
                    cursor: isSubmitting ? 'wait' : 'pointer'
                  }}
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? 'SUBMITTING REVIEW...' : 'SUBMIT REVIEW FOR APPROVAL'}</span>
                  <span className="btn-arrow">↗</span>
                </button>

                {errorMessage && (
                  <div
                    className="form-error-banner"
                    role="alert"
                    aria-live="polite"
                    style={{
                      display: 'block',
                      marginTop: '16px',
                      padding: '14px 18px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(244, 63, 94, 0.12)',
                      border: '1px solid #F43F5E',
                      color: '#F43F5E',
                      fontSize: '0.9rem',
                      fontWeight: 500
                    }}
                  >
                    ⚠️ {errorMessage}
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
