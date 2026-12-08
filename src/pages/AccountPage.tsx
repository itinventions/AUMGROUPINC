import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { useStore } from '../context/StoreContext';

export function AccountPage() {
  const { wishlistCount, bagCount } = useStore();

  return (
    <>
      <PageMeta
        title="Customer Account | AUM GROUP INC."
        description="Access your AUM GROUP INC. saved wishlist, shopping bag, and bespoke enquiry links."
        canonicalPath="/account"
      />

      <section className="page-hero-band">
        <div className="container">
          <h1 className="page-title">Customer Account</h1>
          <p className="page-subtitle">Your saved selections and concierge shortcuts.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container prose-container">
          <div className="form-notice-box" style={{ marginTop: 0, marginBottom: '28px' }}>
            Account sign-in and server-backed order history are not connected in this frontend
            prototype. Your wishlist and bag are saved locally in this browser.
          </div>

          <div className="form-grid-2">
            <div className="summary-box">
              <h2 style={{ fontSize: '24px', fontWeight: 400 }}>Saved Wishlist</h2>
              <p style={{ margin: '10px 0 18px', color: 'var(--text-secondary)' }}>
                {wishlistCount} saved {wishlistCount === 1 ? 'piece' : 'pieces'}
              </p>
              <Link to="/wishlist" className="btn-secondary-dark">
                View Wishlist
              </Link>
            </div>

            <div className="summary-box">
              <h2 style={{ fontSize: '24px', fontWeight: 400 }}>Shopping Bag</h2>
              <p style={{ margin: '10px 0 18px', color: 'var(--text-secondary)' }}>
                {bagCount} {bagCount === 1 ? 'item' : 'items'} in bag
              </p>
              <Link to="/bag" className="btn-primary">
                View Shopping Bag
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
