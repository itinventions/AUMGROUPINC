import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CloseIcon } from './Icons';

const QUICK_TERMS = ['Diamond', 'Gold', 'Silver', 'Emerald', 'Ring', 'Necklace'];

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const liveMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      [p.name, p.department, p.category, p.metal, p.stoneSummary]
        .join(' ')
        .toLowerCase()
        .includes(q),
    ).slice(0, 4);
  }, [query]);

  if (!searchOpen) return null;

  const submitSearch = (term: string) => {
    const cleaned = term.trim();
    setSearchOpen(false);
    navigate(cleaned ? `/search?q=${encodeURIComponent(cleaned)}` : '/search');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSearch(query);
  };

  return (
    <div
      className="search-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="search-modal-panel">
        <div className="search-modal-header">
          <h2 id="search-dialog-title" className="search-modal-title">
            Search Jewellery &amp; Collections
          </h2>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close search dialog"
            onClick={() => setSearchOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="search-form-row">
          <label htmlFor="global-search-input" className="sr-only">
            Search jewellery by stone, metal, or category
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            className="search-input"
            placeholder="Search diamond rings, gold bracelets, emeralds..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn-secondary">
            Search
          </button>
        </form>

        <div className="search-quick-tags" aria-label="Popular searches">
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              className="search-quick-tag"
              onClick={() => submitSearch(term)}
            >
              {term}
            </button>
          ))}
        </div>

        {query.trim().length > 0 && (
          <div className="search-live-results" aria-live="polite">
            {liveMatches.length === 0 ? (
              <p className="search-live-empty">No matching pieces found for &ldquo;{query}&rdquo;.</p>
            ) : (
              <div className="search-live-grid">
                {liveMatches.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    className="search-live-card"
                    onClick={() => setSearchOpen(false)}
                  >
                    <img src={item.primaryImage} alt={item.name} />
                    <div>
                      <span className="search-live-dept">{item.department}</span>
                      <p className="search-live-name">{item.name}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
