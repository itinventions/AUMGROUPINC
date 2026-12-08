import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimationController, useInViewport } from '../../context/AnimationController';

gsap.registerPlugin(ScrollTrigger);

export function EditorialModelBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pictureRef = useRef<HTMLElement | null>(null);
  const { isAmbientRunning } = useAnimationController();
  const inView = useInViewport(sectionRef);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (pictureRef.current) {
        gsap.fromTo(
          pictureRef.current,
          { clipPath: 'inset(0 5% 0 5%)' },
          {
            clipPath: 'inset(0 0% 0 0%)',
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`editorial-model-section ${
        isAmbientRunning && inView ? 'is-living-active' : 'is-living-paused'
      }`}
      aria-label="Editorial Diamond Jewellery Portrait"
    >
      <picture ref={pictureRef} className="editorial-model-picture">
        <source
          media="(max-width: 767px)"
          srcSet="/assets/home/editorial-model-mobile-768w.webp 768w, /assets/home/editorial-model-mobile.webp 2918w"
          sizes="100vw"
        />
        <img
          src="/assets/home/editorial-model-1920w.webp"
          srcSet="/assets/home/editorial-model-768w.webp 768w, /assets/home/editorial-model-1280w.webp 1280w, /assets/home/editorial-model-1920w.webp 1920w"
          sizes="100vw"
          alt="Model wearing a pavé diamond ring and tennis bracelet in midnight navy attire"
          className="editorial-model-img editorial-living-camera"
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div className="editorial-ambient-light" aria-hidden="true" />
    </section>
  );
}
