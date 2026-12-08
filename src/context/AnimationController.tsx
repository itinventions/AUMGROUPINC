import React, { createContext, useContext, useEffect, useState } from 'react';

interface AnimationControllerValue {
  isTabVisible: boolean;
  prefersReducedMotion: boolean;
  userPaused: boolean;
  isAmbientRunning: boolean;
  toggleAmbientPause: () => void;
}

const AnimationControllerContext = createContext<AnimationControllerValue | null>(null);

export function AnimationControllerProvider({ children }: { children: React.ReactNode }) {
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document !== 'undefined' ? !document.hidden : true,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const onVisibilityChange = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  const isAmbientRunning = isTabVisible && !prefersReducedMotion && !userPaused;

  useEffect(() => {
    document.documentElement.classList.toggle('ambient-paused', !isAmbientRunning);
  }, [isAmbientRunning]);

  const toggleAmbientPause = () => setUserPaused((p) => !p);

  return (
    <AnimationControllerContext.Provider
      value={{
        isTabVisible,
        prefersReducedMotion,
        userPaused,
        isAmbientRunning,
        toggleAmbientPause,
      }}
    >
      {children}
    </AnimationControllerContext.Provider>
  );
}

export function useAnimationController() {
  const ctx = useContext(AnimationControllerContext);
  if (!ctx) {
    throw new Error('useAnimationController must be used inside AnimationControllerProvider');
  }
  return ctx;
}

export function useInViewport(
  ref: React.RefObject<HTMLElement | null>,
  threshold = 0.05,
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold, rootMargin: '80px 0px 80px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}
