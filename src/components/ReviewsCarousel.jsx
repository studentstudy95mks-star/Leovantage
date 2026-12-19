import React, { useState, useEffect, useRef, useCallback } from 'react';
import { subscribePublishedReviews, computeReviewStats } from '../services/publicContentService';
import { useScrollReveal, usePrefersReducedMotion } from '../utils/motion';

const MOBILE_MQ = '(max-width: 768px)';
const MOBILE_SPEED_PX_PER_SEC = 105;
const RAMP_UP_DURATION_MS = 220;

export default function ReviewsCarousel({ navigate }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_MQ).matches;
  });
  const [pausedCardKey, setPausedCardKey] = useState(null);

  const prefersReduced = usePrefersReducedMotion();
  const { ref: sectionRef, isRevealed } = useScrollReveal();

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const firstCardRef = useRef(null);
  const secondCopyFirstCardRef = useRef(null);

  const isPausedRef = useRef(false);
  const offsetRef = useRef(0);
  const speedFactorRef = useRef(1);
  const isDraggingRef = useRef(false);
  const gestureAxisRef = useRef(null);
  const pointerStartXRef = useRef(0);
  const pointerStartYRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const pointerMovedRef = useRef(false);
  const pausedAtTimeRef = useRef(0);
  const pausedAtWindowYRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const unsub = subscribePublishedReviews((liveReviews) => {
      setReviews(liveReviews);
      setLoading(false);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const applyTransform = useCallback((offset) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(MOBILE_MQ);
    const onChange = (e) => {
      setIsMobile(e.matches);
      setIsPaused(false);
      setPausedCardKey(null);
      offsetRef.current = 0;
      speedFactorRef.current = 1;
      if (trackRef.current) {
        trackRef.current.style.transform = '';
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const stats = computeReviewStats(reviews);

  // Repeat items enough for seamless infinite right-to-left loop
  const baseReviews =
    reviews.length > 0 && reviews.length < 6
      ? Array.from({ length: Math.ceil(6 / reviews.length) }, () => reviews).flat()
      : reviews;

  const getCycleWidth = useCallback(() => {
    const first = firstCardRef.current;
    const second = secondCopyFirstCardRef.current;
    if (first && second) {
      const diff = second.offsetLeft - first.offsetLeft;
      if (diff > 0) return diff;
    }
    const track = trackRef.current;
    if (track && track.scrollWidth > 0) {
      return track.scrollWidth / 2;
    }
    return 0;
  }, []);

  const wrapOffset = useCallback(
    (val) => {
      const cycleWidth = getCycleWidth();
      if (cycleWidth <= 0) return 0;
      return ((val % cycleWidth) + cycleWidth) % cycleWidth;
    },
    [getCycleWidth]
  );

  const pauseCarousel = useCallback((cardKey = null) => {
    pausedAtTimeRef.current = performance.now();
    pausedAtWindowYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    speedFactorRef.current = 0;
    setIsPaused(true);
    setPausedCardKey(cardKey);
  }, []);

  const resumeCarousel = useCallback(() => {
    setIsPaused(false);
    setPausedCardKey(null);
  }, []);

  // Sub-pixel GPU-composited infinite right-to-left loop on mobile
  useEffect(() => {
    if (!isMobile || prefersReduced || loading || reviews.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();
    const trackEl = trackRef.current;

    const step = (now) => {
      const dt = Math.min(50, Math.max(0, now - lastTime));
      lastTime = now;

      if (!isPausedRef.current && !isDraggingRef.current) {
        const cycleWidth = getCycleWidth();
        if (cycleWidth > 0) {
          // Smooth ease-out velocity ramp-up after pausing or swiping
          if (speedFactorRef.current < 1) {
            speedFactorRef.current = Math.min(1, speedFactorRef.current + dt / RAMP_UP_DURATION_MS);
          }
          const eased = 1 - Math.pow(1 - speedFactorRef.current, 2);
          let next = offsetRef.current + (MOBILE_SPEED_PX_PER_SEC * eased * dt) / 1000;
          if (next >= cycleWidth) {
            next -= cycleWidth;
          }
          offsetRef.current = next;
          applyTransform(next);
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (trackEl) {
        trackEl.style.transform = '';
      }
    };
  }, [isMobile, prefersReduced, loading, reviews.length, getCycleWidth, applyTransform]);

  // Resume automatically when the user scrolls slightly (page vertical scroll)
  useEffect(() => {
    if (!isMobile || !isPaused) return;

    const handleWindowScroll = () => {
      if (performance.now() - pausedAtTimeRef.current < 240) return;
      if (Math.abs(window.scrollY - pausedAtWindowYRef.current) > 10) {
        resumeCarousel();
      }
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, [isMobile, isPaused, resumeCarousel]);

  const handleTouchStart = (e) => {
    if (!isMobile) {
      setIsPaused(true);
      return;
    }
    const touch = e.touches?.[0];
    if (!touch) return;
    isDraggingRef.current = false;
    gestureAxisRef.current = null;
    pointerMovedRef.current = false;
    pointerStartXRef.current = touch.clientX;
    pointerStartYRef.current = touch.clientY;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handleTouchMove = (e) => {
    if (!isMobile) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    const dx = touch.clientX - pointerStartXRef.current;
    const dy = touch.clientY - pointerStartYRef.current;

    if (!gestureAxisRef.current && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      gestureAxisRef.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (gestureAxisRef.current === 'x') {
        isDraggingRef.current = true;
        pointerMovedRef.current = true;
      }
    }

    if (gestureAxisRef.current === 'x') {
      const next = wrapOffset(dragStartOffsetRef.current - dx);
      offsetRef.current = next;
      applyTransform(next);
    }
  };

  const handleTouchEnd = () => {
    if (!isMobile) {
      setIsPaused(false);
      return;
    }
    const wasHorizontalSwipe = gestureAxisRef.current === 'x';
    isDraggingRef.current = false;
    gestureAxisRef.current = null;

    if (wasHorizontalSwipe) {
      speedFactorRef.current = 0.25;
      if (isPausedRef.current) {
        resumeCarousel();
      }
    }
  };

  const handleCardClick = (cardKey) => {
    if (!isMobile) return;
    if (pointerMovedRef.current) {
      pointerMovedRef.current = false;
      return;
    }
    if (isPausedRef.current && pausedCardKey === cardKey) {
      resumeCarousel();
    } else {
      pauseCarousel(cardKey);
    }
  };

  return (
    <section className={`section-reviews ${isRevealed ? 'is-revealed' : ''}`} ref={sectionRef}>
      <div className="container">
        <div className="section-header-row">
          <div>
            <div className="sub-title">CLIENT REVIEWS</div>
            <h2 className="headline-section">WHAT CLIENTS SAY.</h2>
          </div>
          <div className="reviews-cta-group">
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
                {stats.count > 0 ? `VIEW ALL (${stats.score}/5)` : 'VIEW REVIEWS'}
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
        <>
          {/* Infinite Seamless Right-to-Left Continuous Loop Marquee */}
          <div
            ref={containerRef}
            className={`reviews-marquee-container ${isMobile ? 'is-mobile-loop' : ''}`}
            onMouseEnter={() => {
              if (!isMobile) setIsPaused(true);
            }}
            onMouseLeave={() => {
              if (!isMobile) setIsPaused(false);
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            role="region"
            aria-label="Client Testimonials Continuous Feed"
            tabIndex={0}
          >
            <div
              ref={trackRef}
              className={`reviews-marquee-track ${!isMobile && isPaused ? 'is-paused' : ''}`}
              style={
                isMobile
                  ? undefined
                  : {
                      animationPlayState: prefersReduced ? 'paused' : (isPaused ? 'paused' : 'running')
                    }
              }
            >
              {[0, 1].map((copyIdx) =>
                baseReviews.map((rev, idx) => {
                  const cardKey = `${copyIdx}-${rev.id}-${idx}`;
                  const isDup = copyIdx === 1 || idx >= reviews.length;
                  const isCardPaused = isMobile && isPaused && pausedCardKey === cardKey;
                  const cardRef =
                    copyIdx === 0 && idx === 0
                      ? firstCardRef
                      : copyIdx === 1 && idx === 0
                        ? secondCopyFirstCardRef
                        : undefined;

                  return (
                    <div
                      key={cardKey}
                      ref={cardRef}
                      className={`review-card ${isDup ? 'is-marquee-dup' : ''} ${isCardPaused ? 'is-card-paused' : ''}`}
                      tabIndex={!isDup ? 0 : undefined}
                      aria-hidden={isDup ? 'true' : undefined}
                      onClick={() => handleCardClick(cardKey)}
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
                  );
                })
              )}
            </div>
          </div>

          {isMobile && !prefersReduced && (
            <div className="reviews-mobile-hint" aria-live="polite">
              <span className={`reviews-hint-dot ${isPaused ? 'is-paused' : ''}`} aria-hidden="true" />
              <span>{isPaused ? 'Paused — scroll to resume' : 'Tap any card to pause'}</span>
            </div>
          )}
        </>
      )}
    </section>
  );
}
