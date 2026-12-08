import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDITORIAL_SHOWCASE_CONTENT } from '../../data/siteContent';
import { useAnimationController, useInViewport } from '../../context/AnimationController';
import { DiamondOutlineIcon } from '../Icons';
import { MagneticLink } from '../MagneticButton';
import { RevealOnScroll } from '../RevealOnScroll';

gsap.registerPlugin(ScrollTrigger);

const TOP_RIGHT_ALTS = [
  {
    src: EDITORIAL_SHOWCASE_CONTENT.topRightImage,
    alt: EDITORIAL_SHOWCASE_CONTENT.topRightAlt,
  },
  {
    src: '/assets/about/about-heritage.webp',
    alt: 'Master setter inspecting bespoke ring mount in the studio',
  },
];

const BOTTOM_RIGHT_ALTS = [
  {
    src: EDITORIAL_SHOWCASE_CONTENT.bottomRightImage,
    alt: EDITORIAL_SHOWCASE_CONTENT.bottomRightAlt,
  },
  {
    src: '/assets/catalog/prod-4-a.webp',
    alt: 'Pair of diamond halo drop earrings crafted in fine white metal',
  },
];

export function EditorialShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  const { isAmbientRunning } = useAnimationController();
  const inView = useInViewport(sectionRef);
  const [altFrameIdx, setAltFrameIdx] = useState(0);

  // Occasional subtle crossfade on supporting frames while visible
  useEffect(() => {
    if (!isAmbientRunning || !inView) return;
    const timer = window.setInterval(() => {
      setAltFrameIdx((prev) => (prev + 1) % 2);
    }, 9500);
    return () => window.clearInterval(timer);
  }, [isAmbientRunning, inView]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(min-width: 961px)').matches) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current,
          { y: 24 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      if (centerRef.current) {
        gsap.fromTo(
          centerRef.current,
          { y: -12 },
          {
            y: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current,
          { y: 28 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const line1Words = EDITORIAL_SHOWCASE_CONTENT.headingLine1.split(' ');

  return (
    <section
      ref={sectionRef}
      className={`showcase-section ${
        isAmbientRunning && inView ? 'is-living-active' : 'is-living-paused'
      }`}
      aria-label="Luxury Collection Editorial Showcase"
    >
      <div className="container">
        <RevealOnScroll>
          <div className="showcase-collage">
            {/* Left Portrait Frame — independent slow vertical drift */}
            <div ref={leftRef} className="showcase-left-wrap">
              <div className="showcase-frame showcase-left-frame showcase-ambient-left">
                <img
                  src={EDITORIAL_SHOWCASE_CONTENT.leftImage}
                  alt={EDITORIAL_SHOWCASE_CONTENT.leftAlt}
                  className="showcase-frame-img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="living-metallic-sweep" aria-hidden="true" />
                <span className="showcase-gold-trace" aria-hidden="true" />
              </div>
            </div>

            {/* Center Feature Frame — independent slow camera breath & word reveal */}
            <div ref={centerRef} className="showcase-frame showcase-center-frame showcase-ambient-center">
              <img
                src={EDITORIAL_SHOWCASE_CONTENT.centerImage}
                alt={EDITORIAL_SHOWCASE_CONTENT.centerAlt}
                className="showcase-frame-img"
                loading="lazy"
                decoding="async"
              />
              <span className="living-metallic-sweep" aria-hidden="true" />
              <span className="showcase-gold-trace" aria-hidden="true" />

              <div className="showcase-center-overlay">
                <div className="showcase-center-motif" aria-hidden="true">
                  <span className="showcase-motif-line" />
                  <DiamondOutlineIcon size={28} />
                  <span className="showcase-motif-line" />
                </div>

                <h2 className="showcase-title-top">
                  {line1Words.map((word, idx) => (
                    <span key={`${word}-${idx}`} className="showcase-word-wrap">
                      <span
                        className="showcase-word"
                        style={{ transitionDelay: `${180 + idx * 80}ms` }}
                      >
                        {word}&nbsp;
                      </span>
                    </span>
                  ))}
                </h2>

                <p className="showcase-title-gold">
                  <span className="showcase-word-wrap">
                    <span className="showcase-word" style={{ transitionDelay: '420ms' }}>
                      {EDITORIAL_SHOWCASE_CONTENT.headingLine2}
                    </span>
                  </span>
                </p>

                <span className="showcase-center-divider" aria-hidden="true" />

                <p className="showcase-sublabel">{EDITORIAL_SHOWCASE_CONTENT.sublabel}</p>

                <MagneticLink
                  to={EDITORIAL_SHOWCASE_CONTENT.ctaTo}
                  className="showcase-cta-btn"
                >
                  {EDITORIAL_SHOWCASE_CONTENT.ctaLabel}
                </MagneticLink>
              </div>
            </div>

            {/* Right Dual Stacked Frames — independent float & occasional crossfade */}
            <div ref={rightRef} className="showcase-right-stack">
              <div className="showcase-frame showcase-right-top showcase-ambient-top">
                {TOP_RIGHT_ALTS.map((item, idx) => (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    className={`showcase-frame-img showcase-crossfade-img ${
                      idx === altFrameIdx ? 'is-frame-visible' : 'is-frame-hidden'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
                <span className="living-metallic-sweep" aria-hidden="true" />
                <span className="showcase-gold-trace" aria-hidden="true" />
              </div>

              <div className="showcase-frame showcase-right-bottom showcase-ambient-bottom">
                {BOTTOM_RIGHT_ALTS.map((item, idx) => (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    className={`showcase-frame-img showcase-crossfade-img ${
                      idx === altFrameIdx ? 'is-frame-visible' : 'is-frame-hidden'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                ))}
                <span className="living-metallic-sweep" aria-hidden="true" />
                <span className="showcase-gold-trace" aria-hidden="true" />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
