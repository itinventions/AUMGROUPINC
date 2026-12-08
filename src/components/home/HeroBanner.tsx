import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../../data/siteContent';
import { useAnimationController, useInViewport } from '../../context/AnimationController';

const SLIDE_INTERVAL_MS = 7000;

export function HeroBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { isAmbientRunning } = useAnimationController();
  const inView = useInViewport(sectionRef, 0.1);

  const [activeIdx, setActiveIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const isRunning = isAmbientRunning && inView;
  const currentSlide = HERO_SLIDES[activeIdx];

  const goTo = (index: number) => {
    setActiveIdx((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => goTo(activeIdx + 1);
  const goPrev = () => goTo(activeIdx - 1);

  // Preload upcoming slide image cleanly to avoid flashes
  useEffect(() => {
    const nextSlide = HERO_SLIDES[(activeIdx + 1) % HERO_SLIDES.length];
    const img = new Image();
    img.src = nextSlide.image;
    if (nextSlide.mobileImage) {
      const mob = new Image();
      mob.src = nextSlide.mobileImage;
    }
  }, [activeIdx]);

  // Continuous 7s loop while hero is visible & unpaused
  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 45) goPrev();
    if (diff < -45) goNext();
    setTouchStartX(null);
  };

  const line1Words = currentSlide.headingLine1.split(' ');
  const line2Words = currentSlide.headingLine2.split(' ');

  return (
    <section
      ref={sectionRef}
      className={`hero-section ${isAmbientRunning && inView ? 'is-ambient-active' : 'is-ambient-paused'}`}
      aria-label="AUM GROUP INC. Signature Campaign Carousel"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-desktop-canvas">
        {/* Stacked Cinematic Slide Media Layers */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`hero-slide-layer ${isActive ? 'is-slide-active' : ''}`}
              aria-hidden={!isActive}
            >
              {slide.isMultilayerSilk ? (
                <>
                  <img
                    src="/assets/home/hero-silk-bg.webp"
                    srcSet="/assets/home/hero-silk-bg-1200w.webp 1200w, /assets/home/hero-silk-bg.webp 1599w"
                    sizes="100vw"
                    alt={slide.imageAlt}
                    className="hero-layer-silk"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="hero-layer-ring hero-layer-ring-left" aria-hidden="true">
                    <img
                      src="/assets/home/hero-ring-left-layer.webp"
                      alt=""
                      className="hero-ring-cutout"
                      decoding="async"
                    />
                    <span className="hero-ring-glint hero-ring-glint-left" />
                  </div>
                  <div className="hero-layer-ring hero-layer-ring-right" aria-hidden="true">
                    <img
                      src="/assets/home/hero-ring-right-layer.webp"
                      alt=""
                      className="hero-ring-cutout"
                      decoding="async"
                    />
                    <span className="hero-ring-glint hero-ring-glint-right" />
                  </div>
                </>
              ) : (
                <picture className="hero-slide-picture">
                  {slide.mobileImage && (
                    <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                  )}
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className={`hero-slide-bg hero-slide-tone-${slide.tone}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </picture>
              )}
              <div className="hero-slide-scrim" aria-hidden="true" />
            </div>
          );
        })}

        {/* Shared Soft Studio Lighting & Metallic Sweep Layers */}
        <div className="hero-layer-lighting" aria-hidden="true" />
        <div className="hero-layer-reflection" aria-hidden="true" />

        {/* Central Animated Typography (re-triggered smoothly per slide via key) */}
        <div key={currentSlide.id} className="hero-center-copy">
          <div className="hero-eyebrow-row">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span className="hero-eyebrow-text">{currentSlide.eyebrow}</span>
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </div>

          <h1 className="hero-title">
            <span className="hero-word-line">
              {line1Words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="word-mask">
                  <span
                    className="word-mask-inner"
                    style={{ animationDelay: `${0.14 + idx * 0.08}s` }}
                  >
                    {word}&nbsp;
                  </span>
                </span>
              ))}
            </span>
            <span className="hero-word-line">
              {line2Words.map((word, idx) => (
                <span key={`${word}-${idx}`} className="word-mask">
                  <span
                    className="word-mask-inner"
                    style={{ animationDelay: `${0.34 + idx * 0.08}s` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <p className="hero-subtitle">{currentSlide.subtitle}</p>

          {activeIdx > 0 && (
            <div className="hero-slide-cta-wrap">
              <Link to={currentSlide.ctaTo} className="btn-secondary">
                {currentSlide.ctaLabel}
              </Link>
            </div>
          )}
        </div>

        {/* Minimal Art-Directed Mobile Slide Visuals */}
        {currentSlide.isMultilayerSilk && (
          <div className="hero-mobile-rings">
            <img
              src="/assets/home/hero-ring-left.webp"
              alt="Gold diamond solitaire ring left showcase"
              className="hero-mobile-ring-img"
              decoding="async"
            />
            <img
              src="/assets/home/hero-ring-right.webp"
              alt="Gold diamond solitaire ring right showcase"
              className="hero-mobile-ring-img"
              decoding="async"
            />
          </div>
        )}

        {/* Subtle Bottom Scroll Indicator */}
        <a href="#brand-intro" className="hero-scroll-indicator" aria-label="Scroll to discover">
          <span className="hero-scroll-label">Scroll</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
