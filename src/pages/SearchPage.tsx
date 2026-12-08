import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/catalog';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [input, setInput] = useState(initialQuery);

  const query = (searchParams.get('q') || '').trim().toLowerCase();

  const results = useMemo(() => {
    if (!query) return PRODUCTS;
    return PRODUCTS.filter((p) =>
      [p.name, p.department, p.category, p.metal, p.stoneSummary, p.description]
        .join(' ')
        .toLowerCase()
        .includes(query),
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(input.trim() ? { q: input.trim() } : {});
  };

  return (
    <>
      <PageMeta
        title={`Search${query ? `: ${query}` : ''} | AUM GROUP INC.`}
        description="Search AUM GROUP INC. jewellery collections by diamond, gold, silver, gemstone, or style."
        canonicalPath="/search"
      />

      <section className="page-hero-band">
        <div className="container">
          <h1 className="page-title">Search Collections</h1>
          <form
            onSubmit={handleSubmit}
            style={{ maxWidth: '600px', margin: '24px auto 0', display: 'flex', gap: '12px' }}
          >
            <label htmlFor="page-search-input" className="sr-only">
              Search jewellery
            </label>
            <input
              id="page-search-input"
              type="search"
              className="search-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search diamonds, gold, silver, emeralds..."
            />
            <button type="submit" className="btn-secondary">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <p style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>
            {query
              ? `Showing ${results.length} result${results.length === 1 ? '' : 's'} for "${searchParams.get('q')}"`
              : `Showing all ${results.length} curated pieces`}
          </p>

          {results.length === 0 ? (
            <div className="empty-state-box">
              <p>No creations matched your search.</p>
              <Link to="/collections" className="btn-primary" style={{ marginTop: '20px' }}>
                Explore All Collections
              </Link>
            </div>
          ) : (
            <div className="catalog-grid">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} variant="catalog" />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
