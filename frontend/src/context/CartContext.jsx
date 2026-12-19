import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getEffectiveUnitPrice, getOriginalUnitPrice, getProductById } from '../data/products';

const CartContext = createContext(null);

export const getCartItemUnitPrice = (product, size) => getEffectiveUnitPrice(product, size);
export const getCartItemOriginalPrice = (product, size) => getOriginalUnitPrice(product, size);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [synced, setSynced] = useState(false);

  // Load cart from localStorage and refresh image/price references from local catalog
  useEffect(() => {
    const savedCart = localStorage.getItem('kk_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          const hydrated = parsed
            .filter(item => item && item.product)
            .map(item => {
              const latest = getProductById(item.product.id);
              return latest ? { ...item, product: latest } : item;
            });
          setItems(hydrated);
        }
      } catch {
        localStorage.removeItem('kk_cart');
      }
    }
    setSynced(true);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (synced) {
      localStorage.setItem('kk_cart', JSON.stringify(items));
    }
  }, [items, synced]);

  const addToCart = useCallback(async (product, quantity = 1, size = '18x18') => {
    setLoading(true);
    try {
      const targetSize = product?.sizes?.some(s => s.value === size)
        ? size
        : (product?.sizes?.[0]?.value || '18x18');
      const qtyToAdd = Math.max(1, Number(quantity) || 1);

      setItems(prev => {
        const existingIndex = prev.findIndex(
          item => item.product.id === product.id && item.size === targetSize
        );

        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + qtyToAdd }
              : item
          );
        }

        return [
          ...prev,
          {
            id: `${product.id}-${targetSize}-${Date.now()}`,
            product,
            quantity: qtyToAdd,
            size: targetSize,
            addedAt: new Date().toISOString(),
          },
        ];
      });
      return true;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId, quantity) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(item => item.id !== itemId));
      return;
    }
    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    ));
  }, []);

  const updateSize = useCallback((itemId, newSize) => {
    setItems(prev => {
      const target = prev.find(item => item.id === itemId);
      if (!target || target.size === newSize) return prev;
      const duplicate = prev.find(
        item => item.id !== itemId && item.product.id === target.product.id && item.size === newSize
      );
      if (duplicate) {
        return prev
          .filter(item => item.id !== itemId)
          .map(item =>
            item.id === duplicate.id
              ? { ...item, quantity: item.quantity + target.quantity }
              : item
          );
      }
      return prev.map(item =>
        item.id === itemId ? { ...item, size: newSize } : item
      );
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const getSubtotal = useCallback(() => {
    return items.reduce((sum, item) => sum + getEffectiveUnitPrice(item.product, item.size) * item.quantity, 0);
  }, [items]);

  const getCartData = useCallback(() => {
    return items.map(item => ({
      productId: item.product.id,
      designNumber: item.product.designNumber,
      quantity: item.quantity,
      size: item.size,
      price: getEffectiveUnitPrice(item.product, item.size),
      originalPrice: getOriginalUnitPrice(item.product, item.size),
      name: item.product.name,
      image: item.product.image || item.product.gallery?.[0] || '',
    }));
  }, [items]);

  // Safe no-op in standalone mode; preserved for API compatibility
  const syncWithBackend = useCallback(async () => true, []);

  const value = {
    items,
    loading,
    addToCart,
    updateQuantity,
    updateSize,
    removeFromCart,
    clearCart,
    getItemCount,
    getSubtotal,
    getCartData,
    getUnitPrice: getCartItemUnitPrice,
    getOriginalPrice: getCartItemOriginalPrice,
    syncWithBackend,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
