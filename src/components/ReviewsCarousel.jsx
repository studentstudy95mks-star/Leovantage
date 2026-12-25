import React, { useState, useEffect, useRef, useCallback } from 'react';
import { subscribePublishedReviews, computeReviewStats } from '../services/publicContentService';
import { useScrollReveal, usePrefersReducedMotion } from '../utils/motion';

const MOBILE_MQ = '(max-width: 768px)';
const DESKTOP_SPEED_PX_PER_SEC = 96;
const MOBILE_SPEED_PX_PER_SEC = 118;
const RAMP_UP_MS = 220;
const RAMP_DOWN_MS = 140;

export default function ReviewsCarousel({ navigate }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_MQ).matches;
  });
  const [mobilePaused, setMobilePaused] = useState(false);
  const [pausedCardKey, setPausedCardKey] = useState(null);
  const [isDraggingUi, setIsDraggingUi] = useState(false);

  const prefersReduced = usePrefersReducedMotion();
  const { ref: sectionRef, isRevealed } = useScrollReveal();

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const firstCardRef = useRef(null);
  const secondCopyFirstCardRef = useRef(null);

  // Live animation physics refs (zero React re-renders per frame)
  const isSectionVisibleRef = useRef(true);
  const hoveredCardElRef = useRef(null);
  const lastPointerPosRef = useRef({ x: -9999, y: -9999 });
  const mobilePausedRef = useRef(false);
  const offsetRef = useRef(0);
  const speedFactorRef = useRef(1);
  const inertiaVelRef = useRef(0);

  // Mouse drag refs (desktop)
  const mouseDownRef = useRef(false);
  const mouseDraggingRef = useRef(false);
  const mouseStartXRef = useRef(0);
  const mouseStartOffsetRef = useRef(0);
  const lastMouseXRef = useRef(0);
  const lastMouseTimeRef = useRef(0);

  // Touch swipe refs (mobile)
  const touchDraggingRef = useRef(false);
  const gestureAxisRef = useRef(null);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchStartOffsetRef = useRef(0);
  const touchMovedRef = useRef(false);
  const mobilePausedAtTimeRef = useRef(0);
  const mobilePausedAtWindowYRef = useRef(0);

  useEffect(() => {
    mobilePausedRef.current = mobilePaused;
  }, [mobilePaused]);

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
    track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(MOBILE_MQ);
    const onChange = (e) => {
      setIsMobile(e.matches);
      setMobilePaused(false);
      setPausedCardKey(null);
      hoveredCardElRef.current = null;
      inertiaVelRef.current = 0;
      offsetRef.current = 0;
      speedFactorRef.current = 1;
      applyTransform(0);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [applyTransform]);

  const stats = computeReviewStats(reviews);

  // Repeat items enough so track seamlessly fills wide desktops with zero edge gaps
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

  // Check if pointer coordinates still lie inside any review card (handles right-click menu & vertical scroll exit!)
  const syncHoverFromPoint = useCallback((clientX, clientY) => {
    const container = containerRef.current;
    if (!container) {
      hoveredCardElRef.current = null;
      return;
    }
    const cards = container.querySelectorAll('.review-card');
    let hit = null;
    for (let i = 0; i < cards.length; i++) {
      const r = cards[i].getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        hit = cards[i];
        break;
      }
    }
    hoveredCardElRef.current = hit;
  }, []);

  // Unified GPU-composited rAF engine for BOTH Desktop and Mobile (smooth speed, inertia, instant pause/resume)
  useEffect(() => {
    if (prefersReduced || loading || reviews.length === 0) return;

    const sectionEl = sectionRef.current;
    let observer = null;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isSectionVisibleRef.current = entry.isIntersecting;
        },
        { rootMargin: '180px 0px' }
      );
      observer.observe(sectionEl);
    }

    let rafId = 0;
    let lastTime = performance.now();
    const baseSpeed = isMobile ? MOBILE_SPEED_PX_PER_SEC : DESKTOP_SPEED_PX_PER_SEC;

    const step = (now) => {
      const dt = Math.min(48, Math.max(0, now - lastTime));
      lastTime = now;

      if (isSectionVisibleRef.current) {
        const cycleWidth = getCycleWidth();
        if (cycleWidth > 0) {
          const isActivelyDragging = mouseDraggingRef.current || touchDraggingRef.current;
          const shouldPauseAuto = isMobile
            ? mobilePausedRef.current
            : Boolean(hoveredCardElRef.current);

          if (!isActivelyDragging) {
            // Smooth inertia glide after mouse drag flick or touchpad scrub
            if (Math.abs(inertiaVelRef.current) > 0.02) {
              offsetRef.current = wrapOffset(offsetRef.current + inertiaVelRef.current * dt);
              inertiaVelRef.current *= Math.pow(0.91, dt / 16);
              if (Math.abs(inertiaVelRef.current) <= 0.02) {
                inertiaVelRef.current = 0;
              }
            }

            // Smooth ease-out stop when hovering card, smooth ease-out resume when cursor leaves
            if (shouldPauseAuto) {
              if (speedFactorRef.current > 0) {
                speedFactorRef.current = Math.max(0, speedFactorRef.current - dt / RAMP_DOWN_MS);
              }
            } else if (speedFactorRef.current < 1) {
              speedFactorRef.current = Math.min(1, speedFactorRef.current + dt / RAMP_UP_MS);
            }

            if (speedFactorRef.current > 0.001) {
              const eased = 1 - Math.pow(1 - speedFactorRef.current, 2);
              offsetRef.current = wrapOffset(offsetRef.current + (baseSpeed * eased * dt) / 1000);
            }

            applyTransform(offsetRef.current);
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [isMobile, prefersReduced, loading, reviews.length, getCycleWidth, wrapOffset, applyTransform, sectionRef]);

  // Desktop: Track pointer globally so moving below/above a card or closing a right-click menu ALWAYS resumes cleanly
  useEffect(() => {
    if (isMobile) return;

    const handleWindowPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      lastPointerPosRef.current = { x: e.clientX, y: e.clientY };

      if (mouseDownRef.current) {
        const dx = e.clientX - mouseStartXRef.current;
        if (!mouseDraggingRef.current && Math.abs(dx) > 5) {
          mouseDraggingRef.current = true;
          setIsDraggingUi(true);
        }
        if (mouseDraggingRef.current) {
          const next = wrapOffset(mouseStartOffsetRef.current - dx);
          const now = performance.now();
          const dt = Math.max(1, now - lastMouseTimeRef.current);
          inertiaVelRef.current = (lastMouseXRef.current - e.clientX) / dt;
          lastMouseXRef.current = e.clientX;
          lastMouseTimeRef.current = now;
          offsetRef.current = next;
          applyTransform(next);
          return;
        }
      }

      // Only hover-pause when cursor is physically touching a .review-card
      const card = e.target?.closest?.('.review-card');
      if (card && containerRef.current?.contains(card)) {
        hoveredCardElRef.current = card;
      } else if (hoveredCardElRef.current) {
        hoveredCardElRef.current = null;
      }
    };

    const handleWindowPointerUp = () => {
      if (mouseDownRef.current) {
        mouseDownRef.current = false;
        if (mouseDraggingRef.current) {
          mouseDraggingRef.current = false;
          setIsDraggingUi(false);
          // Re-evaluate whether pointer is still over a card after releasing drag
          syncHoverFromPoint(lastPointerPosRef.current.x, lastPointerPosRef.current.y);
        }
      }
    };

    // If user scrolls page vertically so cards move out from under cursor, immediately resume!
    const handleWindowScroll = () => {
      if (hoveredCardElRef.current && lastPointerPosRef.current.x >= 0) {
        syncHoverFromPoint(lastPointerPosRef.current.x, lastPointerPosRef.current.y);
      }
    };

    const handleWindowBlur = () => {
      hoveredCardElRef.current = null;
      mouseDownRef.current = false;
      mouseDraggingRef.current = false;
      setIsDraggingUi(false);
    };

    const handleWindowPointerDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      lastPointerPosRef.current = { x: e.clientX, y: e.clientY };
      // Right-click or clicking outside after a context menu should immediately sync hover state
      if (e.button !== 0 || !containerRef.current?.contains(e.target)) {
        syncHoverFromPoint(e.clientX, e.clientY);
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerdown', handleWindowPointerDown, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerUp, { passive: true });
    window.addEventListener('pointercancel', handleWindowPointerUp, { passive: true });
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerdown', handleWindowPointerDown);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
      window.removeEventListener('scroll', handleWindowScroll);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [isMobile, wrapOffset, applyTransform, syncHoverFromPoint]);

  // Desktop & Laptop Touchpad: Native horizontal 2-finger side-scroll & Shift+Wheel scrubbing
  useEffect(() => {
    const container = containerRef.current;
    if (!container || loading || reviews.length === 0) return;

    const handleWheel = (e) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      let delta = 0;
      if (absX > absY && absX > 0.5) {
        // Laptop touchpad 2-finger horizontal swipe
        delta = e.deltaX;
      } else if (e.shiftKey && absY > 0.5) {
        // Mouse wheel while holding Shift
        delta = e.deltaY;
      } else {
        // Normal vertical page scroll — leave 100% untouched!
        return;
      }

      e.preventDefault();
      inertiaVelRef.current = 0;
      offsetRef.current = wrapOffset(offsetRef.current + delta * 1.15);
      applyTransform(offsetRef.current);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [loading, reviews.length, wrapOffset, applyTransform]);

  // Mobile: Resume automatically when user scrolls vertically
  useEffect(() => {
    if (!isMobile || !mobilePaused) return;

    const handleWindowScroll = () => {
      if (performance.now() - mobilePausedAtTimeRef.current < 240) return;
      if (Math.abs(window.scrollY - mobilePausedAtWindowYRef.current) > 10) {
        setMobilePaused(false);
        setPausedCardKey(null);
      }
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, [isMobile, mobilePaused]);

  const handleTrackPointerDown = (e) => {
    if (isMobile) return;
    // Left-click drag only — right-click (button 2) NEVER freezes or initiates drag!
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    mouseDownRef.current = true;
    mouseDraggingRef.current = false;
    mouseStartXRef.current = e.clientX;
    lastMouseXRef.current = e.clientX;
    lastMouseTimeRef.current = performance.now();
    mouseStartOffsetRef.current = offsetRef.current;
    inertiaVelRef.current = 0;
  };

  const handleContainerPointerLeave = () => {
    if (!isMobile && !mouseDraggingRef.current) {
      hoveredCardElRef.current = null;
    }
  };

  const handleTouchStart = (e) => {
    if (!isMobile) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    touchDraggingRef.current = false;
    gestureAxisRef.current = null;
    touchMovedRef.current = false;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    touchStartOffsetRef.current = offsetRef.current;
    inertiaVelRef.current = 0;
  };

  const handleTouchMove = (e) => {
    if (!isMobile) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;

    if (!gestureAxisRef.current && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      gestureAxisRef.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (gestureAxisRef.current === 'x') {
        touchDraggingRef.current = true;
        touchMovedRef.current = true;
      }
    }

    if (gestureAxisRef.current === 'x') {
      const next = wrapOffset(touchStartOffsetRef.current - dx);
      offsetRef.current = next;
      applyTransform(next);
    }
  };

  const handleTouchEnd = () => {
    if (!isMobile) return;
    const wasHorizontalSwipe = gestureAxisRef.current === 'x';
    touchDraggingRef.current = false;
    gestureAxisRef.current = null;

    if (wasHorizontalSwipe) {
      speedFactorRef.current = 0.25;
      if (mobilePausedRef.current) {
        setMobilePaused(false);
        setPausedCardKey(null);
      }
    }
  };

  const handleCardClick = (cardKey) => {
    // Desktop clicks/right-clicks NEVER lock pause — only mobile tap toggles pause
    if (!isMobile) return;
    if (touchMovedRef.current) {
      touchMovedRef.current = false;
      return;
    }
    if (mobilePausedRef.current && pausedCardKey === cardKey) {
      setMobilePaused(false);
      setPausedCardKey(null);
    } else {
      mobilePausedAtTimeRef.current = performance.now();
      mobilePausedAtWindowYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
      speedFactorRef.current = 0;
      setMobilePaused(true);
      setPausedCardKey(cardKey);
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
          {/* Interactive Smooth Infinite Right-to-Left Marquee (Hover Card to Pause, Touchpad/Mouse Side-Scrollable) */}
          <div
            ref={containerRef}
            className={`reviews-marquee-container ${isMobile ? 'is-mobile-loop' : 'is-interactive-loop'} ${isDraggingUi ? 'is-dragging' : ''}`}
            onPointerDown={handleTrackPointerDown}
            onPointerLeave={handleContainerPointerLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            role="region"
            aria-label="Client Testimonials Continuous Feed"
          >
            <div ref={trackRef} className="reviews-marquee-track">
              {[0, 1].map((copyIdx) =>
                baseReviews.map((rev, idx) => {
                  const cardKey = `${copyIdx}-${rev.id}-${idx}`;
                  const isDup = copyIdx === 1 || idx >= reviews.length;
                  const isCardPaused = isMobile && mobilePaused && pausedCardKey === cardKey;
                  const cardRef =
                    copyIdx === 0 && idx === 0
                      ? firstCardRef
                      : copyIdx === 1 && idx === 0
                        ? secondCopyFirstCardRef
                        : undefined;
                  const starCount = Math.min(5, Math.max(1, parseInt(rev.stars, 10) || 5));

                  return (
                    <div
                      key={cardKey}
                      ref={cardRef}
                      className={`review-card ${isDup ? 'is-marquee-dup' : ''} ${isCardPaused ? 'is-card-paused' : ''}`}
                      aria-hidden={isDup ? 'true' : undefined}
                      onClick={() => handleCardClick(cardKey)}
                    >
                      <div>
                        {rev.project && <div className="project-pill">{rev.project}</div>}
                        <div className="review-stars" aria-label={`${starCount} out of 5 stars`}>
                          {'★'.repeat(starCount) + '☆'.repeat(5 - starCount)}
                        </div>
                        <blockquote className="review-quote">{rev.quote}</blockquote>
                      </div>
                      <div className="reviewer-meta">
                        <div className="reviewer-avatar" aria-hidden="true">
                          {rev.initials}
                        </div>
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
              <span className={`reviews-hint-dot ${mobilePaused ? 'is-paused' : ''}`} aria-hidden="true" />
              <span>{mobilePaused ? 'Paused — scroll to resume' : 'Tap any card to pause'}</span>
            </div>
          )}
        </>
      )}
    </section>
  );
}
