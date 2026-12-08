import { useEffect, useState } from 'react';
import { BRAND_INFO } from '../data/siteContent';

const OPENING_SESSION_KEY = 'aum_opening_seen_v1';

export function OpeningCurtain() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      if (window.location.pathname !== '/') return false;
      return !sessionStorage.getItem(OPENING_SESSION_KEY);
    } catch {
      return false;
    }
  });

  const [exiting, setExiting] = useState(false);

  const dismissNow = () => {
    try {
      sessionStorage.setItem(OPENING_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setExiting(true);
    window.setTimeout(() => setVisible(false), 450);
  };

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(OPENING_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 1050);
    const removeTimer = window.setTimeout(() => setVisible(false), 1520);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`opening-curtain ${exiting ? 'is-exiting' : ''}`}
      aria-hidden="true"
      onClick={dismissNow}
    >
      <div className="opening-curtain-inner">
        <div className="opening-logo-wrap">
          <img
            src="/assets/brand/aum-emblem.png"
            alt=""
            className="opening-emblem"
            width={92}
            height={63}
          />
          <span className="opening-light-sheen" />
        </div>
        <span className="opening-gold-line" />
        <p className="opening-brand-title">{BRAND_INFO.name}</p>
      </div>
    </div>
  );
}
