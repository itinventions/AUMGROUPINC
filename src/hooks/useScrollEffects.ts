import { useEffect } from 'react';

/**
 * Lightweight 60fps passive scroll observer that sets:
 * - `--scroll-progress` (0..1) on documentElement for the header hairline
 * - `--hero-p` (0..1) for subtle hero scroll depth
 * - `--px` (-1..1) on `[data-parallax]` containers relative to viewport center
 */
export function useScrollEffects() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const docEl = document.documentElement;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      docEl.style.setProperty('--scroll-progress', progress.toFixed(4));
      docEl.style.setProperty('--hero-p', Math.min(1, scrollY / 720).toFixed(4));

      const vh = window.innerHeight || 1;
      const nodes = document.querySelectorAll<HTMLElement>('[data-parallax]');
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        node.style.setProperty('--px', clamped.toFixed(4));
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);
}
