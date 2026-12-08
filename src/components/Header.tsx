import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_INFO, HOMEPAGE_CATEGORIES, PRIMARY_NAV } from '../data/siteContent';
import { useStore } from '../context/StoreContext';
import { BagDrawer } from './BagDrawer';
import { AccountIcon, BagIcon, HeartIcon, MenuIcon, SearchIcon } from './Icons';
import { MobileDrawer } from './MobileDrawer';
import { SearchModal } from './SearchModal';

export function Header() {
  const { bagCount, wishlistCount, setSearchOpen } = useStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaPreviewIdx, setMegaPreviewIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [bagPulse, setBagPulse] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (bagCount === 0) return;
    setBagPulse(true);
    const t = window.setTimeout(() => setBagPulse(false), 450);
    return () => window.clearTimeout(t);
  }, [bagCount]);

  const activeCategory = HOMEPAGE_CATEGORIES[megaPreviewIdx] || HOMEPAGE_CATEGORIES[0];

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
        role="banner"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="container header-inner">
          {/* Mobile Left Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button
              type="button"
              className="mobile-menu-trigger"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </button>

            {/* Desktop Left Navigation */}
            <nav className="header-nav-left" aria-label="Primary Navigation">
              {PRIMARY_NAV.map((item, idx) => {
                const isCollections = item.to === '/collections';
                return (
                  <div
                    key={item.to}
                    className="header-nav-item-wrap"
                    onMouseEnter={() => {
                      if (isCollections) setMegaOpen(true);
                      else setMegaOpen(false);
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className={({ isActive }) =>
                        `header-nav-link header-nav-stagger ${isActive ? 'active' : ''}`
                      }
                      onFocus={() => {
                        if (isCollections) setMegaOpen(true);
                      }}
                    >
                      {item.label}
                    </NavLink>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Center Brand Logo (Exact PDF Lockup) */}
          <Link to="/" className="brand-lockup" aria-label={`${BRAND_INFO.name} Home`}>
            <img
              src="/assets/brand/aum-emblem.png"
              alt=""
              className="brand-emblem"
              width={48}
              height={33}
            />
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-wordmark">{BRAND_INFO.name}</span>
          </Link>

          {/* Right Utility Icons */}
          <div className="header-actions-right">
            <button
              type="button"
              className="header-icon-btn"
              aria-label="Search jewellery"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>

            <Link
              to="/account"
              className="header-icon-btn header-desktop-only-icon"
              aria-label="Customer account"
            >
              <AccountIcon />
            </Link>

            <Link
              to="/wishlist"
              className="header-icon-btn header-desktop-only-icon"
              aria-label={`Wishlist (${wishlistCount} saved)`}
            >
              <HeartIcon />
              {wishlistCount > 0 && <span className="header-badge-count">{wishlistCount}</span>}
            </Link>

            <button
              type="button"
              className="header-icon-btn"
              aria-label={`Open shopping bag (${bagCount} items)`}
              onClick={() => setBagDrawerOpen(true)}
            >
              <BagIcon />
              {bagCount > 0 && (
                <span className={`header-badge-count ${bagPulse ? 'is-pulsing' : ''}`}>
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Editorial Collections Mega Menu */}
        {megaOpen && (
          <div className="collections-mega-menu" role="region" aria-label="Collections Preview">
            <div className="container mega-menu-grid">
              <div className="mega-menu-links">
                <p className="mega-menu-eyebrow">EXPLORE COLLECTIONS</p>
                {HOMEPAGE_CATEGORIES.map((cat, idx) => (
                  <Link
                    key={cat.id}
                    to={cat.to}
                    className={`mega-cat-link ${idx === megaPreviewIdx ? 'is-hovered' : ''}`}
                    onMouseEnter={() => setMegaPreviewIdx(idx)}
                    onFocus={() => setMegaPreviewIdx(idx)}
                    onClick={() => setMegaOpen(false)}
                  >
                    <span>{cat.name}</span>
                  </Link>
                ))}
                <Link
                  to="/collections"
                  className="mega-all-link"
                  onClick={() => setMegaOpen(false)}
                >
                  View All Collections &rarr;
                </Link>
              </div>

              <div className="mega-menu-preview">
                <img
                  key={activeCategory.image}
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  className="mega-preview-img"
                />
                <span className="mega-preview-caption">{activeCategory.name} Collection</span>
              </div>
            </div>
          </div>
        )}

        <div className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-bar" />
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <BagDrawer isOpen={bagDrawerOpen} onClose={() => setBagDrawerOpen(false)} />
      <SearchModal />
    </>
  );
}
