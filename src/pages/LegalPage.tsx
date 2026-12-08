import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { BRAND_INFO, COLLECTION_SUBLINKS } from '../data/siteContent';

interface LegalPageProps {
  mode: 'privacy' | 'terms' | 'shipping' | 'track' | 'sitemap';
}

export function LegalPage({ mode }: LegalPageProps) {
  if (mode === 'sitemap') {
    return (
      <>
        <PageMeta
          title="Sitemap | AUM GROUP INC."
          description="Complete page directory for AUM GROUP INC."
          canonicalPath="/sitemap"
        />
        <section className="page-hero-band">
          <div className="container">
            <h1 className="page-title">Sitemap</h1>
          </div>
        </section>
        <section className="page-section">
          <div className="container prose-container">
            <h2>Primary Pages</h2>
            <ul className="pdp-spec-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/custom-jewellery">Custom Jewellery</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/account">Customer Account</Link></li>
            </ul>

            <h2>Collections</h2>
            <ul className="pdp-spec-list">
              {COLLECTION_SUBLINKS.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>

            <h2>Support &amp; Policies</h2>
            <ul className="pdp-spec-list">
              <li><Link to="/faq">Frequently Asked Questions</Link></li>
              <li><Link to="/shipping-and-returns">Shipping &amp; Returns</Link></li>
              <li><Link to="/track-order">Track Order</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </section>
      </>
    );
  }

  if (mode === 'track') {
    return (
      <>
        <PageMeta
          title="Track Order | AUM GROUP INC."
          description="Check order status with AUM GROUP INC. concierge assistance."
          canonicalPath="/track-order"
        />
        <section className="page-hero-band">
          <div className="container">
            <h1 className="page-title">Track Order</h1>
            <p className="page-subtitle">Personalised dispatch updates from our Mumbai studio.</p>
          </div>
        </section>
        <section className="page-section">
          <div className="container prose-container">
            <div className="form-notice-box" style={{ marginTop: 0 }}>
              Live automated parcel tracking requires integration with our fulfilment carrier API.
              For real-time status on an active or bespoke commission, please contact our team
              directly with your order reference.
            </div>
            <p style={{ marginTop: '24px' }}>
              Email <a href={BRAND_INFO.emailHref}>{BRAND_INFO.email}</a> or call{' '}
              <a href={BRAND_INFO.phoneHref}>{BRAND_INFO.phoneDisplay}</a>.
            </p>
            <Link to="/contact" className="btn-primary" style={{ marginTop: '14px' }}>
              Contact Concierge
            </Link>
          </div>
        </section>
      </>
    );
  }

  if (mode === 'shipping') {
    return (
      <>
        <PageMeta
          title="Shipping & Returns | AUM GROUP INC."
          description="Shipping, delivery coordination, and returns guidance for AUM GROUP INC."
          canonicalPath="/shipping-and-returns"
        />
        <section className="page-hero-band">
          <div className="container">
            <h1 className="page-title">Shipping &amp; Returns</h1>
          </div>
        </section>
        <section className="page-section">
          <div className="container prose-container">
            <h2>Dispatch &amp; Delivery Coordination</h2>
            <p>
              Delivery timelines, insured courier arrangements, and handover verification are
              confirmed individually in writing prior to order confirmation, based on whether a
              piece is selected from existing inventory or crafted as a custom commission.
            </p>

            <h2 id="returns">Returns &amp; Alterations</h2>
            <p>
              Return eligibility, sizing adjustments, and inspection terms are outlined on your order
              confirmation agreement. Bespoke commissions crafted to individual specification are
              subject to tailored consultation terms.
            </p>

            <Link to="/contact" className="btn-secondary-dark" style={{ marginTop: '16px' }}>
              Speak With Customer Care
            </Link>
          </div>
        </section>
      </>
    );
  }

  if (mode === 'terms') {
    return (
      <>
        <PageMeta
          title="Terms & Conditions | AUM GROUP INC."
          description="Terms and conditions governing use of the AUM GROUP INC. website and enquiry services."
          canonicalPath="/terms-and-conditions"
        />
        <section className="page-hero-band">
          <div className="container">
            <h1 className="page-title">Terms &amp; Conditions</h1>
          </div>
        </section>
        <section className="page-section">
          <div className="container prose-container">
            <h2>1. General Information</h2>
            <p>
              This website presents the jewellery collections and bespoke studio services of{' '}
              {BRAND_INFO.name} ({BRAND_INFO.location}). Product descriptions and images are for
              informational and consultation purposes; exact stone specifications and weights are
              confirmed in writing at the time of order.
            </p>
            <h2>2. Enquiries &amp; Custom Commissions</h2>
            <p>
              Submitting a custom jewellery or product enquiry does not constitute a binding order
              until specifications, pricing, and timelines are formally confirmed by our studio.
            </p>
            <h2>3. Intellectual Property</h2>
            <p>
              All brand marks, photography, and design sketches displayed on this website remain the
              property of their respective owners.
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title="Privacy Policy | AUM GROUP INC."
        description="Privacy practices for enquiries and browsing on AUM GROUP INC."
        canonicalPath="/privacy-policy"
      />
      <section className="page-hero-band">
        <div className="container">
          <h1 className="page-title">Privacy Policy</h1>
        </div>
      </section>
      <section className="page-section">
        <div className="container prose-container">
          <h2>Information We Collect</h2>
          <p>
            When you submit a contact or custom jewellery enquiry, we collect only the contact and
            design details you choose to provide so our team can respond to your request.
          </p>
          <h2>Local Browser Storage</h2>
          <p>
            Your Wishlist and Shopping Bag selections are stored locally in your browser so your
            curated items remain accessible during your visit.
          </p>
          <h2>Contact Regarding Privacy</h2>
          <p>
            Questions regarding your information may be directed to{' '}
            <a href={BRAND_INFO.emailHref}>{BRAND_INFO.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
