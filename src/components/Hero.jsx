import React, { useRef, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../utils/motion';
import { getSiteHero } from '../services/publicContentService';

const HERO_VIDEO_URL =
  'https://res.cloudinary.com/hmot4fv1/video/upload/v1797613924/leovantage-intro.mp4';

const formatVideoTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const normalizeHeroRoute = (rawRoute, fallback) => {
  const cleaned = String(rawRoute || '').replace(/^#?\/+/, '').trim();
  return /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/i.test(cleaned) ? cleaned : fallback;
};

export default function Hero({ navigate }) {
  const heroRef = useRef(null);
  const cursorFollowerRef = useRef(null);
  const stageRef = useRef(null);
  const mockupRef = useRef(null);
  const videoWrapRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBottomHover, setIsBottomHover] = useState(false);
  const isPlayingRef = useRef(false);
  const prefersReduced = usePrefersReducedMotion();
  const [isLoaded, setIsLoaded] = useState(prefersReduced);
  const [customHero, setCustomHero] = useState(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setIsLoaded(true));
    let isMounted = true;
    getSiteHero().then((h) => {
      if (isMounted && h) setCustomHero(h);
    });
    return () => {
      isMounted = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    const mockup = mockupRef.current;
    if (mockup) {
      if (isPlaying || prefersReduced) {
        mockup.style.transform = 'none';
      } else {
        mockup.style.transform = 'rotateX(16deg) rotateY(-8deg) rotateZ(3deg)';
      }
    }
  }, [isPlaying, prefersReduced]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReduced) return;

    let targetCursorX = window.innerWidth / 2;
    let targetCursorY = 320;
    let currentCursorX = targetCursorX;
    let currentCursorY = targetCursorY;
    let isHovering = false;
    let animId = null;

    let isHeroVisible = true;
    let scrollTicking = false;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible = entry.isIntersecting;
        hero.classList.toggle('is-offscreen', !isHeroVisible);
        if (!isHeroVisible && animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { rootMargin: '120px 0px' }
    );
    heroObserver.observe(hero);

    const handleMouseMove = (e) => {
      if (!isHeroVisible) return;
      const rect = hero.getBoundingClientRect();
      targetCursorX = e.clientX - rect.left;
      targetCursorY = e.clientY - rect.top;
      if (!isHovering) {
        isHovering = true;
        if (cursorFollowerRef.current) {
          cursorFollowerRef.current.style.opacity = '0.72';
        }
      }

      if (!animId) {
        animId = requestAnimationFrame(updatePhysics);
      }

      // Synchronize 3D laptop tilt if over/near mockup stage (only when not playing video)
      if (isPlayingRef.current) return;
      const stage = stageRef.current;
      const mockup = mockupRef.current;
      if (stage && mockup && window.innerWidth >= 768) {
        const stageRect = stage.getBoundingClientRect();
        const stageCenterX = stageRect.left + stageRect.width / 2;
        const stageCenterY = stageRect.top + stageRect.height / 2;
        const diffX = e.clientX - stageCenterX;
        const diffY = e.clientY - stageCenterY;

        const rotateX = -(diffY / stageRect.height) * 16 + 14;
        const rotateY = (diffX / stageRect.width) * 16 - 8;
        mockup.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(2deg)`;
      }
    };

    const handleMouseLeave = () => {
      isHovering = false;
      if (cursorFollowerRef.current) {
        cursorFollowerRef.current.style.opacity = '0.25';
      }
      if (isPlayingRef.current) return;
      const mockup = mockupRef.current;
      if (mockup) {
        mockup.style.transform = `rotateX(16deg) rotateY(-8deg) rotateZ(3deg)`;
      }
    };

    // Direct compositor transform on cursor follower (zero parent CSS variable invalidation!)
    const updatePhysics = () => {
      if (!isHeroVisible) {
        animId = null;
        return;
      }

      const dx = targetCursorX - currentCursorX;
      const dy = targetCursorY - currentCursorY;
      currentCursorX += dx * 0.1;
      currentCursorY += dy * 0.1;

      if (cursorFollowerRef.current) {
        cursorFollowerRef.current.style.transform = `translate3d(${(currentCursorX - 260).toFixed(1)}px, ${(currentCursorY - 260).toFixed(1)}px, 0)`;
      }

      // Stop rAF as soon as target settles (even while cursor sits still inside Hero!)
      if (Math.abs(dx) < 0.35 && Math.abs(dy) < 0.35) {
        animId = null;
        return;
      }

      animId = requestAnimationFrame(updatePhysics);
    };

    if (cursorFollowerRef.current) {
      cursorFollowerRef.current.style.transform = `translate3d(${(currentCursorX - 260).toFixed(1)}px, ${(currentCursorY - 260).toFixed(1)}px, 0)`;
      cursorFollowerRef.current.style.opacity = '0.25';
    }
    hero.addEventListener('mousemove', handleMouseMove, { passive: true });
    hero.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    const updateScrollTilt = () => {
      if (isPlayingRef.current || !isHeroVisible || window.innerWidth < 768) {
        scrollTicking = false;
        return;
      }
      const scrollY = window.scrollY;
      const mockup = mockupRef.current;
      if (mockup && scrollY < 600) {
        const factor = Math.min(scrollY / 500, 1);
        const currentTiltX = 16 - 16 * factor;
        const currentTiltY = -8 + 8 * factor;
        const scale = 1 + 0.04 * factor;
        mockup.style.transform = `rotateX(${currentTiltX}deg) rotateY(${currentTiltY}deg) scale(${scale})`;
      }
      scrollTicking = false;
    };

    const handleResize = () => {
      if (window.innerWidth < 768 && mockupRef.current) {
        mockupRef.current.style.transform = '';
      }
    };

    const handleScroll = () => {
      if (!isHeroVisible || isPlayingRef.current) return;
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollTilt);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      heroObserver.disconnect();
      hero.removeEventListener('mousemove', handleMouseMove);
      hero.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReduced]);

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: 'smooth'
    });
  };

  const handleOpenVideo = () => {
    setIsVideoPaused(false);
    setIsBottomHover(false);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleVideoMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / rect.height;
    setIsBottomHover(relY >= 0.72);
  };

  const handleCloseVideo = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  };

  const togglePlayPause = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      setVolume(0.5);
      if (vid) vid.volume = 0.5;
    }
    if (vid) {
      vid.muted = nextMuted;
    }
  };

  const handleVolumeChange = (e) => {
    e.stopPropagation();
    const nextVolume = parseFloat(e.target.value);
    setVolume(nextVolume);
    const shouldMute = nextVolume === 0;
    setIsMuted(shouldMute);
    if (videoRef.current) {
      videoRef.current.volume = nextVolume;
      videoRef.current.muted = shouldMute;
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    const container = videoWrapRef.current;
    const vid = videoRef.current;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (container?.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else if (vid?.webkitEnterFullscreen) {
      vid.webkitEnterFullscreen();
    }
  };

  return (
    <section className={`hero-section ${isLoaded ? 'hero-revealed' : ''}`} id="heroSection" ref={heroRef}>
      {/* Dynamic Ambient Purple Glow Atmosphere */}
      <div className="hero-mesh-backdrop" aria-hidden="true">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-glow hero-glow-3" />
        <div className="hero-glow hero-glow-4" />
      </div>

      {/* Interactive Cursor Spotlight Follower (Toned down & balanced lighting) */}
      <div className="hero-cursor-follower" ref={cursorFollowerRef} aria-hidden="true" />

      {/* Subtle organic film grain texture to eliminate banding and give silk tactile feel */}
      <div className="hero-noise-texture" aria-hidden="true" />

      {/* Background fluted lines texture */}
      <div className="hero-fluted-grid" />

      {/* Large faint background watermark typography */}
      <div className="hero-bg-text-top">SOFTWARE DEVELOPMENT</div>
      <div className="hero-bg-text-bottom">UI/UX DESIGN STUDIO</div>

      <div className="container hero-content">
        {/* Availability Pill */}
        <div className="status-pill">
          <span className="pulse-dot" />
          <span>
            {customHero?.badge && !customHero.badge.includes('Impactful Work')
              ? customHero.badge
              : 'Available for New Projects'}
          </span>
        </div>

        {/* Giant Headline */}
        <h1 className="headline-mega">
          {customHero?.headlinePart1 && !customHero.headlinePart1.includes('DESIGN. DEVELOP.') ? (
            <>
              {customHero.headlinePart1}<br />
              <span style={{ color: 'var(--brand-lime)' }}>
                {customHero.headlinePart2 && !customHero.headlinePart2.includes('DELIVER.') ? customHero.headlinePart2 : 'LAUNCH.'}
              </span>
            </>
          ) : (
            <>
              PLAN. BUILD.<br />
              <span style={{ color: 'var(--brand-lime)' }}>LAUNCH.</span>
            </>
          )}
        </h1>

        {/* Sub-copy */}
        <p className="hero-subcopy">
          {customHero?.subcopy && !customHero.subcopy.includes('Future-proof web solutions')
            ? customHero.subcopy
            : 'We design and build websites and apps that are easy to use and built around your business goals.'}
        </p>

        {/* Action Buttons */}
        <div className="hero-cta-group">
          {(() => {
            const primaryRoute = normalizeHeroRoute(customHero?.primaryCtaLink, 'services');
            const secondaryRoute = normalizeHeroRoute(customHero?.secondaryCtaLink, 'work');
            return (
              <>
                <a
                  href={`/${primaryRoute}`}
                  className="btn-pill-dark"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate(primaryRoute);
                  }}
                >
                  <span>
                    {customHero?.primaryCtaText && !customHero.primaryCtaText.includes('SEE MORE')
                      ? customHero.primaryCtaText
                      : 'EXPLORE SERVICES'}
                  </span>
                  <span className="btn-arrow">↗</span>
                </a>
                <a
                  href={`/${secondaryRoute}`}
                  className="btn-pill-outline"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate(secondaryRoute);
                  }}
                >
                  {customHero?.secondaryCtaText && !customHero.secondaryCtaText.includes('SEE PORTFOLIO')
                    ? customHero.secondaryCtaText
                    : 'VIEW OUR WORK'}
                </a>
              </>
            );
          })()}
        </div>
      </div>

      {/* 3D Tilted Perspective Mockup Stage */}
      <div className="hero-stage-container" ref={stageRef}>
        <div className={`mockup-3d-wrap ${isPlaying ? 'is-video-active' : ''}`} ref={mockupRef}>
          {/* Laptop Screen Chassis */}
          <div className="laptop-chassis">
            {/* Camera Notch */}
            <div className="laptop-notch">
              <div className="camera-lens" />
              <div className="sensor-dot" />
            </div>

            {/* Display Screen */}
            <div className="laptop-screen">
              {isPlaying ? (
                <div
                  className="embedded-video-wrap"
                  ref={videoWrapRef}
                  onMouseMove={handleVideoMouseMove}
                  onMouseLeave={() => setIsBottomHover(false)}
                  onTouchStart={() => setIsBottomHover(true)}
                >
                  <video
                    ref={videoRef}
                    className="laptop-video-player"
                    src={HERO_VIDEO_URL}
                    poster="/hero-video-thumbnail.webp"
                    autoPlay
                    playsInline
                    muted={isMuted}
                    preload="metadata"
                    onClick={togglePlayPause}
                    onPlay={() => setIsVideoPaused(false)}
                    onPause={() => setIsVideoPaused(true)}
                    onLoadedMetadata={(e) => {
                      const vid = e.currentTarget;
                      vid.volume = volume;
                      setDuration(vid.duration || 0);
                    }}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                    onEnded={() => setIsVideoPaused(true)}
                  />
                  <button
                    type="button"
                    className={`btn-close-video ${isVideoPaused ? 'is-visible' : ''}`}
                    onClick={handleCloseVideo}
                    title="Close Video"
                    aria-label="Close video"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>

                  <div
                    className={`video-controls-bar ${isBottomHover || isVideoPaused ? 'is-visible' : ''}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="vc-btn"
                      onClick={togglePlayPause}
                      title={isVideoPaused ? 'Play' : 'Pause'}
                      aria-label={isVideoPaused ? 'Play video' : 'Pause video'}
                    >
                      {isVideoPaused ? (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <polygon points="6,4 20,12 6,20" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <rect x="6" y="4" width="4" height="16" rx="1" />
                          <rect x="14" y="4" width="4" height="16" rx="1" />
                        </svg>
                      )}
                    </button>

                    <span className="vc-time">
                      {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
                    </span>

                    <input
                      type="range"
                      className="vc-seek-slider"
                      min={0}
                      max={duration || 0}
                      step="0.1"
                      value={currentTime}
                      onChange={handleSeek}
                      style={{
                        '--progress': `${duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0}%`
                      }}
                      aria-label="Seek video"
                    />

                    <div className="vc-volume-group">
                      <button
                        type="button"
                        className="vc-btn"
                        onClick={toggleMute}
                        title={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
                        aria-label={isMuted || volume === 0 ? 'Unmute video' : 'Mute video'}
                      >
                        {isMuted || volume === 0 ? (
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
                            <line x1="23" y1="9" x2="17" y2="15" />
                            <line x1="17" y1="9" x2="23" y2="15" />
                          </svg>
                        ) : volume < 0.5 ? (
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                          </svg>
                        )}
                      </button>

                      <input
                        type="range"
                        className="vc-volume-slider"
                        min={0}
                        max={1}
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        style={{
                          '--progress': `${(isMuted ? 0 : volume) * 100}%`
                        }}
                        aria-label="Volume"
                        title={`Volume: ${Math.round((isMuted ? 0 : volume) * 100)}%`}
                      />
                    </div>

                    <button
                      type="button"
                      className="vc-btn"
                      onClick={handleFullscreen}
                      title="Fullscreen"
                      aria-label="Toggle fullscreen"
                    >
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 3 21 3 21 9" />
                        <polyline points="9 21 3 21 3 15" />
                        <line x1="21" y1="3" x2="14" y2="10" />
                        <line x1="3" y1="21" x2="10" y2="14" />
                      </svg>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src="/hero-video-thumbnail.webp"
                    alt="LeoVantage Web Studio — Agency Intro Video Preview"
                    className="mock-thumbnail-img"
                    loading="eager"
                    decoding="async"
                  />

                  {/* Video Overlay Preview State */}
                  <div
                    className="mock-video-overlay"
                    onClick={handleOpenVideo}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleOpenVideo();
                      }
                    }}
                    aria-label="Play video showreel"
                  >
                    <div className="play-btn-wrapper">
                      <div className="play-btn-glow-ring" />
                      <button
                        type="button"
                        className="mock-play-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenVideo();
                        }}
                        title="Watch Video"
                        aria-label="Play video with sound"
                      >
                        <svg viewBox="0 0 24 24">
                          <polygon points="6,3 20,12 6,21" />
                        </svg>
                      </button>
                    </div>
                    <span className="play-btn-text">PLAY VIDEO</span>
                  </div>
                </>
              )}
            </div>

            {/* Bottom chassis hinge/edge illusion */}
            <div className="laptop-base-edge" />
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar */}
      <div className="hero-footer-bar">
        <a
          href="/work"
          className="hero-portfolio-link"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            navigate('work');
          }}
        >
          <span>VIEW OUR WORK</span>
          <span>→</span>
        </a>

        {/* Circular Scroll Down Button */}
        <button
          type="button"
          className="btn-scroll-down"
          onClick={handleScrollDown}
          aria-label="Scroll down to content"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 4v16m0 0l-6-6m6 6l6-6" />
          </svg>
          <span>SCROLL</span>
        </button>
      </div>

      {/* Smooth fade to white gradient */}
      <div className="hero-bottom-fade" />
    </section>
  );
}
