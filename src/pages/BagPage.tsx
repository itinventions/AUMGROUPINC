import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/siteContent';

export function BagPage() {
  const { bagItems, updateBagQty, removeFromBag, clearBag, bagCount } = useStore();

  const mailtoSummary = encodeURIComponent(
    `Shopping Bag Enquiry:\n\n` +
      bagItems
        .map(
          (item) =>
            `- ${item.name} (${item.department}) | Size: ${item.size} | Qty: ${item.quantity}`,
        )
        .join('\n'),
  );

  return (
    <>
      <PageMeta
        title="Shopping Bag | AUM GROUP INC."
        description="Review selected AUM GROUP INC. jewellery pieces and request pricing or purchase assistance."
        canonicalPath="/bag"
      />

      <section className="page-hero-band">
        <div className="container">
          <h1 className="page-title">Shopping Bag</h1>
          <p className="page-subtitle">
            {bagCount} {bagCount === 1 ? 'creation' : 'creations'} selected
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          {bagItems.length === 0 ? (
            <div className="empty-state-box">
              <p>Your shopping bag is currently empty.</p>
              <Link to="/collections" className="btn-primary" style={{ marginTop: '22px' }}>
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="bag-layout">
              <div>
                {bagItems.map((item) => (
                  <div key={`${item.slug}-${item.size}`} className="bag-item-row">
                    <img src={item.image} alt={item.name} className="bag-item-img" />

                    <div>
                      <p className="catalog-card-dept">{item.department}</p>
                      <h2 style={{ fontSize: '23px', fontWeight: 400 }}>
                        <Link to={`/product/${item.slug}`}>{item.name}</Link>
                      </h2>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                        Specification: {item.size}
                      </p>
                      <button
                        type="button"
                        className="text-link-underline"
                        style={{ marginTop: '4px' }}
                        onClick={() => removeFromBag(item.slug, item.size)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="qty-stepper">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateBagQty(item.slug, item.size, -1)}
                      >
                        &minus;
                      </button>
                      <span className="qty-val" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateBagQty(item.slug, item.size, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="text-link-underline"
                  style={{ marginTop: '16px' }}
                  onClick={clearBag}
                >
                  Clear Shopping Bag
                </button>
              </div>

              <aside className="summary-box">
                <h2 style={{ fontSize: '26px', fontWeight: 400, marginBottom: '12px' }}>
                  Selection Summary
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '18px' }}>
                  Total pieces: <strong>{bagCount}</strong>
                </p>

                <div className="form-notice-box" style={{ marginTop: 0, marginBottom: '20px' }}>
                  Online checkout and payment gateway integration are not connected in this
                  frontend prototype. Request a direct quote or invoice from our concierge below.
                </div>

                <a
                  href={`mailto:${BRAND_INFO.email}?subject=${encodeURIComponent('AUM GROUP INC. Selection Enquiry')}&body=${mailtoSummary}`}
                  className="btn-primary"
                  style={{ width: '100%' }}
                >
                  Request Concierge Quote
                </a>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
