import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';

export function WishlistPage() {
  const { wishlistSlugs } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlistSlugs.includes(p.slug));

  return (
    <>
      <PageMeta
        title="Wishlist | AUM GROUP INC."
        description="Your saved AUM GROUP INC. luxury jewellery pieces."
        canonicalPath="/wishlist"
      />

      <section className="page-hero-band">
        <div className="container">
          <h1 className="page-title">Your Wishlist</h1>
          <p className="page-subtitle">Saved creations curated for private review and enquiry.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          {savedProducts.length === 0 ? (
            <div className="empty-state-box">
              <p>Your wishlist is currently empty.</p>
              <Link to="/collections" className="btn-primary" style={{ marginTop: '22px' }}>
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="catalog-grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} variant="catalog" />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
