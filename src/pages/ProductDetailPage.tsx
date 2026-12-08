import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { HeartIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { getProductBySlug, PRODUCTS } from '../data/catalog';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToBag, isWishlisted, toggleWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [bagFeedback, setBagFeedback] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setZoomed(false);
    setBagFeedback(false);
    if (product) {
      setSelectedSize(product.sizes[0] || 'Standard');
    }
  }, [product]);

  if (!product) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state-box">
            <h1 className="page-title" style={{ color: 'var(--navy-primary)' }}>
              Piece Not Found
            </h1>
            <p style={{ marginTop: '12px' }}>
              The requested creation could not be located in our current catalogue.
            </p>
            <Link to="/collections" className="btn-primary" style={{ marginTop: '24px' }}>
              Browse All Collections
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const saved = isWishlisted(product.slug);
  const related = PRODUCTS.filter(
    (p) => p.department === product.department && p.slug !== product.slug,
  ).slice(0, 4);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleAddToBag = () => {
    addToBag(product.slug, selectedSize);
    setBagFeedback(true);
    setTimeout(() => setBagFeedback(false), 2600);
  };

  return (
    <>
      <PageMeta
        title={`${product.name} | AUM GROUP INC.`}
        description={product.description}
        canonicalPath={`/product/${product.slug}`}
      />

      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={`/collections/${product.department.toLowerCase()}`}>
                {product.department}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </div>
      </nav>

      <section className="page-section">
        <div className="container">
          <div className="pdp-layout">
            {/* Image Gallery + Click-to-Zoom */}
            <div className="pdp-gallery">
              <div
                className={`pdp-main-stage ${zoomed ? 'is-zoomed' : ''}`}
                onClick={() => setZoomed((z) => !z)}
                onMouseMove={handleMouseMove}
                role="button"
                tabIndex={0}
                aria-label={zoomed ? 'Reset image zoom' : 'Zoom in on jewellery photograph'}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setZoomed((z) => !z);
                  }
                }}
              >
                <img
                  src={product.gallery[activeImage] || product.primaryImage}
                  alt={product.name}
                  className="pdp-main-img"
                  style={zoomed ? { transformOrigin: zoomOrigin } : undefined}
                />
              </div>

              <div className="pdp-thumbs">
                {product.gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    className={`pdp-thumb-btn ${idx === activeImage ? 'is-active' : ''}`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    onClick={() => {
                      setActiveImage(idx);
                      setZoomed(false);
                    }}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              <p className="pdp-info-eyebrow">
                {product.department} &bull; {product.category}
              </p>
              <h1 className="pdp-title">{product.name}</h1>
              <p className="pdp-stone-summary">
                {product.metal} &mdash; {product.stoneSummary}
              </p>

              <div className="pdp-price-note">
                Pricing and stone specifications are shared directly upon personal consultation or
                enquiry with our Mumbai studio.
              </div>

              <p className="pdp-desc">{product.description}</p>

              <div className="pdp-size-block">
                <span className="pdp-label">Select Size / Specification</span>
                <div className="pdp-size-list">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`pdp-size-btn ${selectedSize === size ? 'is-active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pdp-actions">
                <button type="button" className="btn-primary" onClick={handleAddToBag}>
                  {bagFeedback ? 'Added to Bag' : 'Add to Shopping Bag'}
                </button>

                <button
                  type="button"
                  className="btn-secondary-dark"
                  onClick={() => toggleWishlist(product.slug)}
                >
                  <HeartIcon size={18} filled={saved} />
                  <span>{saved ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <Link to="/custom-jewellery" className="btn-navy-gold">
                  Enquire / Customise
                </Link>
              </div>

              <div className="pdp-specs">
                <h2 className="pdp-label" style={{ color: 'var(--navy-primary)' }}>
                  Craftsmanship Specifications
                </h2>
                <ul className="pdp-spec-list">
                  {product.specifications.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: '72px' }}>
              <h2 className="categories-heading" style={{ fontSize: 'var(--fs-secondary)' }}>
                From the {product.department} Collection
              </h2>
              <div className="catalog-grid">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} variant="catalog" />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
