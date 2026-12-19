import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    const savedWishlist = localStorage.getItem('kk_wishlist');
    if (savedWishlist) {
      try {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setItems(parsed);
      } catch {
        localStorage.removeItem('kk_wishlist');
      }
    }
    setSynced(true);
  }, []);

  useEffect(() => {
    if (synced) {
      localStorage.setItem('kk_wishlist', JSON.stringify(items));
    }
  }, [items, synced]);

  const toggleWishlist = useCallback((product) => {
    const exists = items.some(item => item.id === product.id);
    setItems(prev => {
      const alreadyIn = prev.some(item => item.id === product.id);
      if (alreadyIn) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, { id: product.id, addedAt: new Date().toISOString() }];
    });
    return !exists;
  }, [items]);

  const isInWishlist = useCallback((productId) => {
    return items.some(item => item.id === productId);
  }, [items]);

  const getWishlistIds = useCallback(() => {
    return items.map(item => item.id);
  }, [items]);

  const getWishlistCount = useCallback(() => {
    return items.length;
  }, [items]);

  const clearWishlist = useCallback(() => {
    setItems([]);
  }, []);

  const value = {
    items,
    toggleWishlist,
    isInWishlist,
    getWishlistIds,
    getWishlistCount,
    clearWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
