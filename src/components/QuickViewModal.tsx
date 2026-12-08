import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductItem } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ArrowRightIcon, CloseIcon, HeartIcon } from './Icons';

interface QuickViewModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToBag, isWishlisted, toggleWishlist } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setAddedFeedback(false);
    setZoomed(false);
    setSelectedSize(product.sizes[0] || 'Standard');
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const saved = isWishlisted(product.slug);

  const handleAdd = () => {
    addToBag(product.slug, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <div
      className="quickview-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="quickview-panel">
        <button
          ref={closeBtnRef}
          type="button"
          className="quickview-close-btn"
          aria-label="Close Quick View"
          onClick={onClose}
        >
          <CloseIcon size={20} />
        </button>

        <div className="quickview-grid">
          {/* Gallery with Click-to-Zoom */}
          <div className="quickview-media-col">
            <div
              className={`quickview-main-box ${zoomed ? 'is-zoomed' : ''}`}
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={(e) => {
                if (!zoomed) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomOrigin(`${x}% ${y}%`);
              }}
              role="button"
              tabIndex={0}
              aria-label={zoomed ? 'Reset zoom' : 'Click to inspect gemstone details'}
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
                className="quickview-main-img"
                style={zoomed ? { transformOrigin: zoomOrigin } : undefined}
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="quickview-thumbs">
                {product.gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    className={`pdp-thumb-btn ${idx === activeImage ? 'is-active' : ''}`}
                    aria-label={`View angle ${idx + 1} of ${product.name}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="quickview-info-col">
            <p className="pdp-info-eyebrow">
              {product.department} &bull; {product.category}
            </p>
            <h2 id="quickview-title" className="quickview-title">
              {product.name}
            </h2>
            <p className="pdp-stone-summary">
              {product.metal} &mdash; {product.stoneSummary}
            </p>

            <p className="quickview-desc">{product.description}</p>

            <div className="pdp-size-block">
              <span className="pdp-label">Available Options / Sizing</span>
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

            <ul className="pdp-spec-list" style={{ marginTop: '18px' }}>
              {product.specifications.slice(0, 3).map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>

            <div className="quickview-actions">
              <button type="button" className="btn-primary" onClick={handleAdd}>
                {addedFeedback ? 'Added to Bag' : 'Add to Bag'}
              </button>

              <button
                type="button"
                className="btn-secondary-dark"
                onClick={() => toggleWishlist(product.slug)}
              >
                <HeartIcon size={18} filled={saved} />
                <span>{saved ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              className="text-link-underline"
              style={{ marginTop: '14px' }}
              onClick={onClose}
            >
              <span>View Full Piece Details &amp; Enquire</span>
              <ArrowRightIcon size={15} className="link-arrow-glide" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
