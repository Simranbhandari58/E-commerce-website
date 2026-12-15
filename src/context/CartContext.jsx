import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "../data/products";

const CART_STORAGE_KEY = "kesar_cart_v1";
const CartContext = createContext(null);

function loadStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(""), 2400);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  const addItem = useCallback((productOrId, sizeIndex = 1, qty = 1, options = {}) => {
    const product =
      typeof productOrId === "object" && productOrId !== null
        ? productOrId
        : PRODUCTS.find((p) => p.id === productOrId);
    if (!product) return;
    const size = product.sizes[sizeIndex] || product.sizes[0];

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.id === product.id && item.sizeLabel === size.label
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          designNumber: product.designNumber,
          image: product.image,
          sizeLabel: size.label,
          price: size.price,
          qty
        }
      ];
    });

    if (options.openDrawer) {
      setToastMessage("");
      setIsDrawerOpen(true);
    } else {
      setToastMessage(`Added "${product.name}" (${size.label}) to your bag`);
    }
  }, []);

  const updateQty = useCallback((index, delta) => {
    setItems((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((index) => {
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => {
    setToastMessage("");
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const openCheckout = useCallback(() => {
    setIsDrawerOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotal,
      isDrawerOpen,
      isCheckoutOpen,
      toastMessage,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      openCheckout,
      closeCheckout,
      showToast
    }),
    [
      items,
      totalCount,
      subtotal,
      isDrawerOpen,
      isCheckoutOpen,
      toastMessage,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      openCheckout,
      closeCheckout,
      showToast
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
