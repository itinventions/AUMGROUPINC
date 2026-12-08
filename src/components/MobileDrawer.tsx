import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_INFO, COLLECTION_SUBLINKS } from '../data/siteContent';
import { useStore } from '../context/StoreContext';
import { AccountIcon, ChevronDownIcon, CloseIcon, HeartIcon } from './Icons';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [collectionsExpanded, setCollectionsExpanded] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { wishlistCount } = useStore();

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`}
        aria-hidden={!isOpen}
        onClick={onClose}
      />

      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${isOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!isOpen}
      >
        <div className="drawer-top">
          <Link to="/" className="brand-lockup" onClick={onClose}>
            <img src="/assets/brand/aum-emblem.png" alt="" className="brand-emblem" />
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-wordmark">{BRAND_INFO.name}</span>
          </Link>

          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close-btn"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="drawer-nav" aria-label="Mobile Menu Links">
          <div className="drawer-stagger-item" style={{ '--stagger': '1' } as React.CSSProperties}>
            <NavLink
              to="/"
              end
              className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              Home
            </NavLink>
          </div>

          <div className="drawer-stagger-item" style={{ '--stagger': '2' } as React.CSSProperties}>
            <NavLink
              to="/about"
              className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              About
            </NavLink>
          </div>

          <div className="drawer-stagger-item" style={{ '--stagger': '3' } as React.CSSProperties}>
            <button
              type="button"
              className="drawer-accordion-btn"
              aria-expanded={collectionsExpanded}
              onClick={() => setCollectionsExpanded((prev) => !prev)}
            >
              <span>Collections</span>
              <ChevronDownIcon
                size={18}
                className={collectionsExpanded ? 'rotate-180' : ''}
              />
            </button>

            {collectionsExpanded && (
              <div className="drawer-sublist">
                {COLLECTION_SUBLINKS.map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    className="drawer-sublink"
                    onClick={onClose}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="drawer-stagger-item" style={{ '--stagger': '4' } as React.CSSProperties}>
            <NavLink
              to="/custom-jewellery"
              className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              Custom Jewellery
            </NavLink>
          </div>

          <div className="drawer-stagger-item" style={{ '--stagger': '5' } as React.CSSProperties}>
            <NavLink
              to="/contact"
              className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              Contact
            </NavLink>
          </div>
        </nav>

        <div className="drawer-utilities">
          <Link to="/account" className="drawer-util-link" onClick={onClose}>
            <AccountIcon size={18} />
            <span>Account</span>
          </Link>

          <Link to="/wishlist" className="drawer-util-link" onClick={onClose}>
            <HeartIcon size={18} />
            <span>Wishlist ({wishlistCount})</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
