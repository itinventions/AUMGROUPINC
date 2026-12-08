import { useRef, useState } from 'react';
import { getBestsellers, ProductItem, PRODUCTS } from '../../data/catalog';
import { useAnimationController, useInViewport } from '../../context/AnimationController';
import { ArrowLeftIcon, ArrowRightIcon, DiamondOutlineIcon } from '../Icons';
import { MagneticLink } from '../MagneticButton';
import { ProductCard } from '../ProductCard';
import { QuickViewModal } from '../QuickViewModal';
import { RevealOnScroll } from '../RevealOnScroll';

export function BestsellersSection() {
  const bestsellers = getBestsellers();
  const marqueePieces = PRODUCTS.slice(0, 8);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [stripPaused, setStripPaused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackViewportRef = useRef<HTMLDivElement | null>(null);
  const { isAmbientRunning } = useAnimationController();
  const inView = useInViewport(sectionRef);

  const nudgeStrip = (direction: -1 | 1) => {
    const el = trackViewportRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className={`bestsellers-section ${
        isAmbientRunning && inView && !stripPaused ? 'is-living-active' : 'is-living-paused'
      }`}
      aria-labelledby="bestsellers-heading"
    >
      <div className="container">
        <RevealOnScroll>
          <div className="bestsellers-header">
            <div className="bestsellers-motif" aria-hidden="true">
              <span className="bestsellers-motif-line" />
              <DiamondOutlineIcon size={34} />
              <span className="bestsellers-motif-line" />
            </div>
            <h2 id="bestsellers-heading" className="bestsellers-heading">
              BESTSELLERS
            </h2>
          </div>

          <div className="bestsellers-grid">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="bestseller"
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>

          {/* Infinite Horizontal Luxury Jewellery Showcase (inside existing Bestsellers section) */}
          <div
            className="infinite-showcase-wrap"
            aria-label="Curated Jewellery Sequence"
            onMouseEnter={() => setStripPaused(true)}
            onMouseLeave={() => setStripPaused(false)}
          >
            <div className="infinite-showcase-header">
              <span className="infinite-showcase-eyebrow">CURATED ATELIER HIGHLIGHTS</span>
              <div className="infinite-showcase-controls">
                <button
                  type="button"
                  className="showcase-nudge-btn"
                  aria-label="Scroll curated pieces left"
                  onClick={() => nudgeStrip(-1)}
                >
                  <ArrowLeftIcon size={15} />
                </button>
                <button
                  type="button"
                  className="showcase-nudge-btn"
                  aria-label="Scroll curated pieces right"
                  onClick={() => nudgeStrip(1)}
                >
                  <ArrowRightIcon size={15} />
                </button>
              </div>
            </div>

            <div ref={trackViewportRef} className="infinite-showcase-viewport">
              <div className="infinite-showcase-track">
                {[...marqueePieces, ...marqueePieces].map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    className="infinite-showcase-item"
                    onClick={() => setQuickViewProduct(item)}
                    aria-label={`Quick view ${item.name}`}
                  >
                    <div className="infinite-showcase-thumb">
                      <img
                        src={item.primaryImage}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="infinite-showcase-name">{item.name}</span>
                    <span className="infinite-showcase-dept">{item.department}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="section-cta-center">
            <MagneticLink to="/collections" className="btn-primary bestsellers-cta-btn">
              <span>EXPLORE FULL COLLECTION</span>
              <ArrowRightIcon size={18} />
            </MagneticLink>
          </div>
        </RevealOnScroll>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
