import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND_INFO,
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_SUPPORT_LINKS,
} from '../data/siteContent';
import {
  ChevronDownIcon,
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  YouTubeIcon,
} from './Icons';
import { RevealOnScroll } from './RevealOnScroll';

export function Footer() {
  const [openGroup, setOpenGroup] = useState<'quick' | 'support' | 'contact' | null>(null);

  const toggleGroup = (group: 'quick' | 'support' | 'contact') => {
    setOpenGroup((prev) => (prev === group ? null : group));
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <RevealOnScroll>
          <div className="footer-grid">
            {/* Column 1 — Brand Information */}
            <div className="footer-col footer-col-stagger">
              <Link to="/" className="brand-lockup" aria-label={`${BRAND_INFO.name} Home`}>
                <img src="/assets/brand/aum-emblem.png" alt="" className="brand-emblem" />
                <span className="brand-divider" aria-hidden="true" />
                <span className="brand-wordmark">{BRAND_INFO.name}</span>
              </Link>

              <p className="footer-tagline">{BRAND_INFO.tagline}</p>

              <div className="footer-socials" aria-label="Social Channels">
                <Link
                  to="/contact"
                  className="footer-social-link"
                  aria-label="AUM GROUP INC. Facebook enquiry"
                  title="Facebook"
                >
                  <FacebookIcon />
                </Link>
                <Link
                  to="/contact"
                  className="footer-social-link"
                  aria-label="AUM GROUP INC. Instagram enquiry"
                  title="Instagram"
                >
                  <InstagramIcon />
                </Link>
                <Link
                  to="/contact"
                  className="footer-social-link"
                  aria-label="AUM GROUP INC. YouTube enquiry"
                  title="YouTube"
                >
                  <YouTubeIcon />
                </Link>
                <Link
                  to="/contact"
                  className="footer-social-link"
                  aria-label="AUM GROUP INC. Pinterest enquiry"
                  title="Pinterest"
                >
                  <PinterestIcon />
                </Link>
              </div>

              <p className="footer-materials">
                {BRAND_INFO.categoriesSummaryLine1}
                <br />
                {BRAND_INFO.categoriesSummaryLine2}
              </p>
            </div>

            {/* Column 2 — Quick Links */}
            <div className="footer-col footer-col-bordered footer-col-stagger">
              <h3 className="footer-heading footer-heading-desktop">QUICK LINKS</h3>
              <button
                type="button"
                className="footer-heading-btn"
                aria-expanded={openGroup === 'quick'}
                onClick={() => toggleGroup('quick')}
              >
                <span>QUICK LINKS</span>
                <ChevronDownIcon size={18} />
              </button>

              <ul className={`footer-links-list ${openGroup === 'quick' ? '' : 'is-collapsed'}`}>
                {FOOTER_QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Support */}
            <div className="footer-col footer-col-bordered footer-col-stagger">
              <h3 className="footer-heading footer-heading-desktop">SUPPORT</h3>
              <button
                type="button"
                className="footer-heading-btn"
                aria-expanded={openGroup === 'support'}
                onClick={() => toggleGroup('support')}
              >
                <span>SUPPORT</span>
                <ChevronDownIcon size={18} />
              </button>

              <ul className={`footer-links-list ${openGroup === 'support' ? '' : 'is-collapsed'}`}>
                {FOOTER_SUPPORT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 — Get in Touch */}
            <div className="footer-col footer-col-bordered footer-col-stagger">
              <h3 className="footer-heading footer-heading-desktop">GET IN TOUCH</h3>
              <button
                type="button"
                className="footer-heading-btn"
                aria-expanded={openGroup === 'contact'}
                onClick={() => toggleGroup('contact')}
              >
                <span>GET IN TOUCH</span>
                <ChevronDownIcon size={18} />
              </button>

              <ul className={`footer-links-list ${openGroup === 'contact' ? '' : 'is-collapsed'}`}>
                <li>
                  <a href={BRAND_INFO.phoneHref} className="footer-link">
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={BRAND_INFO.emailHref} className="footer-link">
                    {BRAND_INFO.email}
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="footer-link">
                    {BRAND_INFO.location}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Legal Bar */}
          <div className="footer-bottom">
            <p>{BRAND_INFO.copyright}</p>

            <nav className="footer-legal-links" aria-label="Legal Navigation">
              {FOOTER_LEGAL_LINKS.map((item, idx) => (
                <span key={item.to} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <Link to={item.to}>{item.label}</Link>
                </span>
              ))}
            </nav>
          </div>
        </RevealOnScroll>
      </div>
    </footer>
  );
}
