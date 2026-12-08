import React, { createContext, useContext, useEffect, useState } from 'react';
import { getProductBySlug } from '../data/catalog';

export interface BagLineItem {
  productId: string;
  slug: string;
  name: string;
  department: string;
  image: string;
  size: string;
  quantity: number;
}

interface StoreContextValue {
  wishlistSlugs: string[];
  bagItems: BagLineItem[];
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  addToBag: (slug: string, size?: string) => void;
  updateBagQty: (slug: string, size: string, delta: number) => void;
  removeFromBag: (slug: string, size: string) => void;
  clearBag: () => void;
  bagCount: number;
  wishlistCount: number;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const WISHLIST_KEY = 'aum_wishlist_v1';
const BAG_KEY = 'aum_bag_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bagItems, setBagItems] = useState<BagLineItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistSlugs));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistSlugs]);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bagItems));
    } catch {
      // ignore storage quota errors
    }
  }, [bagItems]);

  const toggleWishlist = (slug: string) => {
    setWishlistSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const isWishlisted = (slug: string) => wishlistSlugs.includes(slug);

  const addToBag = (slug: string, size?: string) => {
    const product = getProductBySlug(slug);
    if (!product) return;
    const chosenSize = size || product.sizes[0] || 'Standard';
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.slug === slug && item.size === chosenSize,
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          department: product.department,
          image: product.primaryImage,
          size: chosenSize,
          quantity: 1,
        },
      ];
    });
  };

  const updateBagQty = (slug: string, size: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.slug === slug && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromBag = (slug: string, size: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.slug === slug && item.size === size)),
    );
  };

  const clearBag = () => setBagItems([]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistSlugs.length;

  return (
    <StoreContext.Provider
      value={{
        wishlistSlugs,
        bagItems,
        toggleWishlist,
        isWishlisted,
        addToBag,
        updateBagQty,
        removeFromBag,
        clearBag,
        bagCount,
        wishlistCount,
        searchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
