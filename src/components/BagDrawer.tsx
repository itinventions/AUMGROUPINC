import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CloseIcon } from './Icons';

interface BagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BagDrawer({ isOpen, onClose }: BagDrawerProps) {
  const { bagItems, bagCount, updateBagQty, removeFromBag } = useStore();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="drawer-backdrop open" aria-hidden="true" onClick={onClose} />
      <aside className="bag-side-drawer" aria-label="Shopping Bag Drawer">
        <div className="bag-drawer-header">
          <h2 className="bag-drawer-title">Shopping Bag ({bagCount})</h2>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close shopping bag"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="bag-drawer-body">
          {bagItems.length === 0 ? (
            <div className="bag-drawer-empty">
              <p>Your shopping bag is currently empty.</p>
              <Link to="/collections" className="btn-secondary" onClick={onClose} style={{ marginTop: '16px' }}>
                Explore Collections
              </Link>
            </div>
          ) : (
            <ul className="bag-drawer-list">
              {bagItems.map((item) => (
                <li key={`${item.slug}-${item.size}`} className="bag-drawer-item">
                  <img src={item.image} alt={item.name} className="bag-drawer-img" />
                  <div className="bag-drawer-meta">
                    <span className="bag-drawer-dept">{item.department}</span>
                    <Link to={`/product/${item.slug}`} className="bag-drawer-name" onClick={onClose}>
                      {item.name}
                    </Link>
                    <span className="bag-drawer-size">{item.size}</span>
                    <div className="bag-drawer-controls">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateBagQty(item.slug, item.size, -1)}
                      >
                        &minus;
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateBagQty(item.slug, item.size, 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="bag-drawer-remove"
                        onClick={() => removeFromBag(item.slug, item.size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {bagItems.length > 0 && (
          <div className="bag-drawer-footer">
            <Link to="/bag" className="btn-primary" style={{ width: '100%' }} onClick={onClose}>
              View Full Bag &amp; Enquire
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
