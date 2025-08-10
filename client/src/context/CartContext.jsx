import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const Ctx = createContext(null);

// Keys for localStorage
const CART_KEY = 'shopswift_cart';
const WISH_KEY = 'shopswift_wishlist';

export function CartProvider({ children }) {
  // --- Cart ---
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  });

  // --- Wishlist ---
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem(WISH_KEY)) || []; }
    catch { return []; }
  });

  // Persist cart & wishlist
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  // Helpers to normalize id
  const pid = (p) => (p?._id ?? p?.id);

  // ----- Cart API -----
  const addToCart = (product, qty = 1) => {
    const id = pid(product);
    if (!id) return;

    setCart((prev) => {
      const idx = prev.findIndex((i) => pid(i) === id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => pid(i) !== id));
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev.map((i) => (pid(i) === id ? { ...i, qty: Math.max(1, qty) } : i))
    );
  };

  const clearCart = () => setCart([]);

  // ----- Wishlist API -----
  const isWished = (id) => wishlist.some((w) => pid(w) === id);

  const addToWishlist = (product) => {
    const id = pid(product);
    if (!id) return;
    setWishlist((prev) => (prev.some((p) => pid(p) === id) ? prev : [...prev, product]));
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((p) => pid(p) !== id));
  };

  const clearWishlist = () => setWishlist([]);

  const value = useMemo(
    () => ({
      // cart
      cart,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      // wishlist
      wishlist,
      isWished,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
    }),
    [cart, wishlist]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
