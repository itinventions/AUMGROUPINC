import { Link } from 'react-router-dom';
import { ProductItem } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { HeartIcon } from './Icons';
import { LivingPhoto, LightingTone } from './LivingPhoto';

interface ProductCardProps {
  product: ProductItem;
  variant?: 'bestseller' | 'catalog';
  onQuickView?: (product: ProductItem) => void;
}

const DEPT_LIGHTING: Record<string, LightingTone> = {
  Diamond: 'diamond',
  Gold: 'gold',
  Silver: 'silver',
  Gems: 'emerald',
};

export function ProductCard({
  product,
  variant = 'catalog',
  onQuickView,
}: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToBag } = useStore();
  const saved = isWishlisted(product.slug);
  const tone = DEPT_LIGHTING[product.department] || 'spotlight';

  if (variant === 'bestseller') {
    return (
      <article className="bestseller-card">
        <div className="bestseller-media-wrap">
          <Link to={`/product/${product.slug}`} className="bestseller-link">
            <LivingPhoto
              src={product.primaryImage}
              alt={`${product.name} — ${product.department}`}
              altHoverSrc={product.secondaryImage}
              lighting={tone}
              cameraMode="float"
              className="bestseller-living-box"
              imgClassName="bestseller-img"
            />
          </Link>

          <button
            type="button"
            className={`card-wishlist-btn ${saved ? 'is-active' : ''}`}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            onClick={() => toggleWishlist(product.slug)}
          >
            <HeartIcon size={19} filled={saved} />
          </button>

          {onQuickView && (
            <button
              type="button"
              className="card-quickview-btn"
              onClick={() => onQuickView(product)}
            >
              Quick View
            </button>
          )}
        </div>

        <h3 className="bestseller-title">
          <Link to={`/product/${product.slug}`}>
            {product.bestsellerLabel || product.category}
          </Link>
        </h3>

        <div className="bestseller-subline">
          <span className="bestseller-sub-dash" aria-hidden="true" />
          <span>{product.department}</span>
          <span className="bestseller-sub-dash" aria-hidden="true" />
        </div>
      </article>
    );
  }

  return (
    <article className="catalog-card">
      <div className="catalog-card-media">
        <Link to={`/product/${product.slug}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          <LivingPhoto
            src={product.primaryImage}
            alt={product.name}
            altHoverSrc={product.secondaryImage}
            lighting={tone}
            cameraMode="none"
            className="bestseller-living-box"
            imgClassName="catalog-card-img"
          />
        </Link>

        <button
          type="button"
          className={`card-wishlist-btn ${saved ? 'is-active' : ''}`}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.slug)}
          style={{ opacity: 1 }}
        >
          <HeartIcon size={18} filled={saved} />
        </button>

        {onQuickView && (
          <button
            type="button"
            className="card-quickview-btn"
            onClick={() => onQuickView(product)}
          >
            Quick View
          </button>
        )}
      </div>

      <div className="catalog-card-body">
        <span className="catalog-card-dept">{product.department}</span>
        <h3 className="catalog-card-title">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="catalog-card-meta">{product.metal}</p>
        <p className="catalog-card-stone">{product.stoneSummary}</p>

        <div className="catalog-card-actions">
          <Link to={`/product/${product.slug}`} className="btn-secondary-dark catalog-btn-view">
            View Details
          </Link>
          <button
            type="button"
            className="btn-navy-gold catalog-btn-bag"
            onClick={() => addToBag(product.slug)}
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}
