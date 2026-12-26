import React, { useState } from 'react';
import { submitContactInquiry } from '../services/publicContentService';
import { unlockAudioContext, playSuccessChime } from '../utils/sound';
import { STUDIO_CONTACT, buildWhatsAppUrl } from '../data/studioConfig';
import { PROJECTS } from '../data/projects';

// Tracks inquiry submission per browser page load (resets only on full page refresh)
let hasSubmittedInquiryInPageSession = false;

const WHATSAPP_URL = buildWhatsAppUrl();
const SECONDARY_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Nitin! I visited LeoVantage Web Studio and would like to discuss a project.',
  STUDIO_CONTACT.secondaryWhatsAppDigits
);

function getInitialContactFormData() {
  let service = '';
  let message = '';

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search || '');
    const projSlug = params.get('project');
    const svc = params.get('service');
    service = svc || '';
    if (projSlug) {
      const matched = PROJECTS.find((p) => p.id === projSlug);
      if (matched) {
        message = `I reviewed the "${matched.title}" case study and would like to discuss a similar project.`;
      }
    }
  }

  return {
    name: '',
    email: '',
    phone: '',
    service,
    budget: '',
    timeline: 'Immediately (Within 3 weeks)',
    message,
    companyWebsite: ''
  };
}

const SPARK_PARTICLES = [
  { tx: '-54px', ty: '-36px', rot: '-25deg', color: '#10B981', delay: '0.12s', pill: true },
  { tx: '56px', ty: '-34px', rot: '30deg', color: '#0B1020', delay: '0.14s', pill: false },
  { tx: '-64px', ty: '8px', rot: '-65deg', color: '#38BDF8', delay: '0.16s', pill: false },
  { tx: '66px', ty: '12px', rot: '70deg', color: '#10B981', delay: '0.15s', pill: true },
  { tx: '-44px', ty: '48px', rot: '-120deg', color: '#A3E635', delay: '0.18s', pill: false },
  { tx: '48px', ty: '46px', rot: '125deg', color: '#38BDF8', delay: '0.17s', pill: true },
  { tx: '0px', ty: '-62px', rot: '0deg', color: '#A3E635', delay: '0.11s', pill: true },
  { tx: '0px', ty: '60px', rot: '0deg', color: '#0B1020', delay: '0.19s', pill: false }
];

export default function ContactView() {
  const [formData, setFormData] = useState(getInitialContactFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(() => hasSubmittedInquiryInPageSession);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage('');
    // Unlock audio synchronously within user click gesture before async Firestore call
    const audioCtx = unlockAudioContext();

    try {
      await submitContactInquiry(formData);
      hasSubmittedInquiryInPageSession = true;
      setJustSubmitted(true);
      setSubmitted(true);
      playSuccessChime(audioCtx);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        timeline: 'Immediately (Within 3 weeks)',
        message: '',
        companyWebsite: ''
      });
    } catch (err) {
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
      console.error('[LeoVantage Contact Form Error]:', err);
      setErrorMessage(err.message || 'Unable to send your inquiry. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-view">
      <div className="page-hero-light">
        <div className="container">
          <div className="sub-title">GET IN TOUCH</div>
          <h1 className="headline-mega">CONTACT US.</h1>
          <p className="hero-subcopy">
            Tell us about your project goals, timeline, and requirements. We reply within 24 hours.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="contact-layout-grid">
          {/* Left: Project Brief Form or Post-Submit Confirmation Card */}
          {submitted ? (
            <div
              className={`contact-form-card is-submitted ${justSubmitted ? 'is-celebrating' : 'is-settled'}`}
              role="status"
              aria-live="polite"
            >
              <div className="inquiry-success-card">
                <div className="inquiry-success-badge-stage" aria-hidden="true">
                  <span className="inquiry-success-ripple ripple-1" />
                  <span className="inquiry-success-ripple ripple-2" />
                  {justSubmitted &&
                    SPARK_PARTICLES.map((p, idx) => (
                      <span
                        key={idx}
                        className={`inquiry-success-spark ${p.pill ? 'is-pill' : ''}`}
                        style={{
                          '--tx': p.tx,
                          '--ty': p.ty,
                          '--rot': p.rot,
                          '--spark-color': p.color,
                          '--spark-delay': p.delay
                        }}
                      />
                    ))}
                  <div className="inquiry-success-icon-wrap">
                    <svg className="inquiry-success-ring-svg" viewBox="0 0 80 80" width="80" height="80">
                      <circle
                        className="inquiry-success-ring-track"
                        cx="40"
                        cy="40"
                        r="36"
                        fill="none"
                        strokeWidth="3"
                      />
                      <circle
                        className="inquiry-success-ring-path"
                        cx="40"
                        cy="40"
                        r="36"
                        fill="none"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="inquiry-success-icon">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <polyline className="inquiry-success-check-path" points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                </div>
                <span className="inquiry-success-pill">INQUIRY RECEIVED</span>
                <h3 className="inquiry-success-title">
                  Thank you! Your message has been received.
                </h3>
                <p className="inquiry-success-desc">
                  We appreciate you reaching out to LeoVantage Web Studio. Our team is reviewing your project brief and will get back to you within 24 hours.
                </p>
                <div className="inquiry-success-meta">
                  <div className="inquiry-success-meta-row">
                    <span>Expected Reply</span>
                    <strong>Within 24 Hours</strong>
                  </div>
                  <div className="inquiry-success-meta-row">
                    <span>WhatsApp Only</span>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      +91 95849 40595 ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="contact-form-card">
              <h3 className="contact-form-heading">
                Start a Project
              </h3>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  id="companyWebsite"
                  name="companyWebsite"
                  value={formData.companyWebsite}
                  onChange={handleChange}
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
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      className="form-control"
                      placeholder="e.g. Anand Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      minLength={2}
                      maxLength={100}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      className="form-control"
                      placeholder="anand@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={120}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      id="phone"
                      className="form-control"
                      placeholder="+91 95849 40595"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={30}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service Needed *</label>
                    <select
                      id="service"
                      className="form-control"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Service...</option>
                      <option value="Custom Web Development">Custom Web Development</option>
                      <option value="UI/UX & Design Systems">UI/UX &amp; Design Systems</option>
                      <option value="Mobile App (Android / Cross-Platform)">Mobile App (Android / Cross-Platform)</option>
                      <option value="Education / School Platform">Education / School Platform</option>
                      <option value="Custom Admin Panel / ERP">Custom Admin Panel / ERP</option>
                      <option value="E-Commerce & Storefront">E-Commerce &amp; Storefront</option>
                      <option value="Security Audit & Hardening">Security Audit &amp; Hardening</option>
                      <option value="SEO & Speed Audit">SEO &amp; Speed Audit</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="budget">Budget Range *</label>
                    <select
                      id="budget"
                      className="form-control"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Budget Range...</option>
                      <option value="₹6,000 - ₹12,000">₹6,000 – ₹12,000 (Starter)</option>
                      <option value="₹12,000 - ₹25,000">₹12,000 – ₹25,000 (Growth / App)</option>
                      <option value="₹25,000 - ₹45,000">₹25,000 – ₹45,000 (Custom Web / Mobile)</option>
                      <option value="₹45,000+">₹45,000+ (Enterprise ERP)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="timeline">Desired Timeline</label>
                    <select
                      id="timeline"
                      className="form-control"
                      value={formData.timeline}
                      onChange={handleChange}
                    >
                      <option value="Immediately (Within 3 weeks)">Immediately (Within 3 weeks)</option>
                      <option value="1 to 2 Months">1 to 2 Months</option>
                      <option value="3+ Months">3+ Months</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details *</label>
                  <textarea
                    id="message"
                    className="form-control"
                    rows="3"
                    placeholder="Tell us what you want to build, key features you need, and any reference websites..."
                    value={formData.message}
                    onChange={handleChange}
                    minLength={10}
                    maxLength={2500}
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
                  <span>{isSubmitting ? 'SENDING INQUIRY...' : 'SEND INQUIRY'}</span>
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
                      fontWeight: 500,
                      animation: 'fadeIn 0.3s ease-out'
                    }}
                  >
                    ⚠️ {errorMessage}
                  </div>
                )}
              </form>
            </div>
          )}

          {/* Right: Direct Contact & Location Map */}
          <div className="contact-info-col">
            <a
              href="mailto:info@leovantagewebstudio.com"
              className="contact-card-item contact-card-link is-email"
            >
              <div className="contact-icon-bubble" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="contact-card-body">
                <span className="contact-card-label">Direct Email</span>
                <span className="contact-card-value">info@leovantagewebstudio.com</span>
              </div>
              <span className="contact-card-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-item contact-card-link is-whatsapp"
              aria-label="Chat with Gulesh Patel on WhatsApp (WhatsApp Only)"
            >
              <div className="contact-icon-bubble" aria-hidden="true">
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.14.16-.24.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43l-.48-.01c-.17 0-.44.06-.67.31-.22.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.52.6.19 1.14.17 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.29z" />
                </svg>
              </div>
              <div className="contact-card-body">
                <span className="contact-card-label">WhatsApp Only ({STUDIO_CONTACT.primaryContactLabel})</span>
                <span className="contact-card-value">{STUDIO_CONTACT.primaryPhoneDisplay}</span>
              </div>
              <span className="contact-card-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href={SECONDARY_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-item contact-card-link is-whatsapp"
              aria-label="Chat with Nitin Sinha on WhatsApp (WhatsApp Only)"
            >
              <div className="contact-icon-bubble" aria-hidden="true">
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.14.16-.24.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43l-.48-.01c-.17 0-.44.06-.67.31-.22.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.52.6.19 1.14.17 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.29z" />
                </svg>
              </div>
              <div className="contact-card-body">
                <span className="contact-card-label">WhatsApp Only ({STUDIO_CONTACT.secondaryContactLabel})</span>
                <span className="contact-card-value">{STUDIO_CONTACT.secondaryPhoneDisplay}</span>
              </div>
              <span className="contact-card-arrow" aria-hidden="true">↗</span>
            </a>

            {/* Stylized CSS Map Card */}
            <div className="styled-map-container" title="LeoVantage Web Studio Headquarters">
              <div className="map-grid-mesh" />
              <div className="map-pin-pulse">
                <div className="map-pin-bubble">LEOVANTAGE WEB STUDIO</div>
                <span style={{ fontSize: '0.76rem', color: 'var(--brand-lime)', fontWeight: 600 }}>
                  Durg, Chhattisgarh, India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
