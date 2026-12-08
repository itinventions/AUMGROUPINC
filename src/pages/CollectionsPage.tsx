import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { PRODUCTS, CollectionDepartment, JewelleryCategoryType, ProductItem } from '../data/catalog';
import { HOMEPAGE_CATEGORIES } from '../data/siteContent';

interface CollectionsPageProps {
  department?: CollectionDepartment;
}

const CAMPAIGNS = [
  {
    id: 'diamond',
    eyebrow: 'DIAMOND BRILLIANCE',
    image: '/assets/home/hero-silk-bg.webp',
    alt: 'Diamond brilliance on midnight navy silk',
  },
  {
    id: 'gold',
    eyebrow: 'GOLDEN HERITAGE',
    image: '/assets/home/hero-golden-heritage.webp',
    alt: 'Golden heritage halo ring, pendant, and bangle',
  },
  {
    id: 'silver',
    eyebrow: 'SILVER ELEGANCE',
    image: '/assets/home/collage-left-necklace.webp',
    alt: 'Silver and diamond necklace in editorial lighting',
  },
  {
    id: 'gems',
    eyebrow: 'GEMSTONE ARTISTRY',
    image: '/assets/home/precision-emerald-set.webp',
    alt: 'Emerald and diamond suite on dark velvet',
  },
];

const DEPARTMENT_INFO: Record<
  'All' | CollectionDepartment,
  { title: string; subtitle: string; path: string }
> = {
  All: {
    title: 'All Collections',
    subtitle: 'Jewellery that transcends time, crafted to celebrate individuality.',
    path: '/collections',
  },
  Diamond: {
    title: 'Diamond Collection',
    subtitle: 'Brilliant-cut solitaires, rivière necklaces, and timeless diamond silhouettes.',
    path: '/collections/diamond',
  },
  Gold: {
    title: 'Gold Collection',
    subtitle: 'Sculpted yellow gold rings, botanical bracelets, and modern heirloom pieces.',
    path: '/collections/gold',
  },
  Silver: {
    title: 'Silver Collection',
    subtitle: 'Luminous fine sterling silver rings, drop earrings, and minimalist chains.',
    path: '/collections/silver',
  },
  Gems: {
    title: 'Gems Collection',
    subtitle: 'Vivid emeralds, royal blue sapphires, and high-jewellery gemstone suites.',
    path: '/collections/gems',
  },
};

const PIECE_TYPES: ('All' | JewelleryCategoryType)[] = [
  'All',
  'Ring',
  'Earrings',
  'Bracelets',
  'Necklace',
];

export function CollectionsPage({ department }: CollectionsPageProps) {
  const [selectedType, setSelectedType] = useState<'All' | JewelleryCategoryType>('All');
  const [sortBy, setSortBy] = useState<'curated' | 'name-asc' | 'name-desc'>('curated');
  const [viewMode, setViewMode] = useState<'editorial' | 'grid'>('editorial');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [campaignIdx, setCampaignIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const meta = department ? DEPARTMENT_INFO[department] : DEPARTMENT_INFO.All;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCampaignIdx((prev) => (prev + 1) % CAMPAIGNS.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => {
      if (department && p.department !== department) return false;
      if (selectedType !== 'All' && p.category !== selectedType) return false;
      return true;
    });

    if (sortBy === 'name-asc') return [...base].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') return [...base].sort((a, b) => b.name.localeCompare(a.name));
    return base;
  }, [department, selectedType, sortBy]);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 45) setCampaignIdx((prev) => (prev - 1 + CAMPAIGNS.length) % CAMPAIGNS.length);
    if (diff < -45) setCampaignIdx((prev) => (prev + 1) % CAMPAIGNS.length);
    setTouchStartX(null);
  };

  const hasActiveFilters = selectedType !== 'All' || sortBy !== 'curated';

  return (
    <>
      <PageMeta
        title={`${meta.title} | AUM GROUP INC.`}
        description={meta.subtitle}
        canonicalPath={meta.path}
      />

      {/* 1. Cinematic Collections Campaign Hero */}
      <section
        className={`collections-cinematic-hero ${
          department ? `collection-atmosphere-${department.toLowerCase()}` : ''
        }`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {CAMPAIGNS.map((camp, idx) => (
          <div
            key={camp.id}
            className={`collections-hero-slide ${idx === campaignIdx ? 'is-active' : ''}`}
            aria-hidden={idx !== campaignIdx}
          >
            <img src={camp.image} alt={camp.alt} className="collections-hero-img" />
            <div className="collections-hero-scrim" />
          </div>
        ))}

        <div className="container collections-hero-content">
          <p className="page-eyebrow">
            <span className="page-eyebrow-line" aria-hidden="true" />
            <span>{CAMPAIGNS[campaignIdx].eyebrow}</span>
            <span className="page-eyebrow-line" aria-hidden="true" />
          </p>
          <h1 className="page-title">Discover the Extraordinary</h1>
          <p className="collections-hero-semantic">{meta.title}</p>
          <p className="page-subtitle">{meta.subtitle}</p>
        </div>
      </section>

      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb-list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/collections">Collections</Link></li>
            {department && (
              <>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{department}</li>
              </>
            )}
          </ol>
        </div>
      </nav>

      {/* 2. Visual Photographic Category Selector */}
      <section className="page-section" style={{ paddingBottom: '24px' }}>
        <div className="container">
          <div className="visual-category-strip" aria-label="Visual Collection Categories">
            <Link
              to="/collections"
              className={`visual-cat-card ${!department ? 'is-selected' : ''}`}
            >
              <div className="visual-cat-thumb">
                <img src="/assets/home/cat-all-white.webp" alt="All Collections" />
              </div>
              <span className="visual-cat-label">All</span>
            </Link>

            {HOMEPAGE_CATEGORIES.map((cat) => {
              const active = department === cat.name;
              const whiteImg = `/assets/home/cat-${cat.id}-white.webp`;
              return (
                <Link
                  key={cat.id}
                  to={cat.to}
                  className={`visual-cat-card ${active ? 'is-selected' : ''}`}
                >
                  <div className="visual-cat-thumb">
                    <img src={whiteImg} alt={cat.name} />
                  </div>
                  <span className="visual-cat-label">{cat.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Sticky Filter & View-Mode Toolbar + Catalogue */}
      <section className="page-section" style={{ paddingTop: '12px' }}>
        <div className="container">
          <div className="collections-sticky-bar">
            <div className="collections-bar-left">
              <button
                type="button"
                className="mobile-filter-toggle"
                onClick={() => setMobileFiltersOpen((o) => !o)}
                aria-expanded={mobileFiltersOpen}
              >
                Filter &amp; Sort ({filteredProducts.length})
              </button>

              <div className={`filter-pills desktop-filter-pills ${mobileFiltersOpen ? 'is-open' : ''}`}>
                {PIECE_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`filter-pill ${selectedType === type ? 'is-active' : ''}`}
                    onClick={() => setSelectedType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="collections-bar-right">
              <span className="collections-result-count">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Creation' : 'Creations'}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="text-link-underline"
                  style={{ minHeight: '36px', fontSize: '15px' }}
                  onClick={() => {
                    setSelectedType('All');
                    setSortBy('curated');
                  }}
                >
                  Clear Filters
                </button>
              )}

              <select
                id="collection-sort"
                aria-label="Sort pieces"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'curated' | 'name-asc' | 'name-desc')}
              >
                <option value="curated">Curated Order</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>

              <div className="view-mode-switch" role="group" aria-label="Browsing layout mode">
                <button
                  type="button"
                  className={`view-mode-btn ${viewMode === 'editorial' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('editorial')}
                >
                  Editorial
                </button>
                <button
                  type="button"
                  className={`view-mode-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </button>
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state-box">
              <p>No pieces match your selected filter in this department.</p>
              <button
                type="button"
                className="btn-secondary-dark"
                style={{ marginTop: '18px' }}
                onClick={() => setSelectedType('All')}
              >
                Reset Type Filter
              </button>
            </div>
          ) : viewMode === 'editorial' ? (
            <div className="editorial-catalogue-grid">
              {filteredProducts.map((product, idx) => {
                const isFeatured = idx === 0 || idx === 5 || idx === 11;
                return (
                  <div
                    key={product.id}
                    className={`editorial-catalogue-slot ${isFeatured ? 'is-featured-slot' : ''}`}
                  >
                    <ProductCard
                      product={product}
                      variant="catalog"
                      onQuickView={setQuickViewProduct}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="catalog"
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
