"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/lib/catalog-data";

const STORAGE_KEY = "lazitos-cart";

type CartItem = {
  id: string;
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: Product["size"];
};

type CartContextValue = {
  items: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, selectedColor?: string, selectedSize?: Product["size"]) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  itemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ── Hydration guard ──────────────────────────────────────────────────
  // Prevents the sync effect from overwriting localStorage with the
  // empty initial state before we've had a chance to read from it.
  const isHydrated = useRef(false);

  // Read from localStorage once, after mount (client-only).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: CartItem[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      }
    } catch {
      // Corrupted or unavailable storage – start fresh.
    }
    isHydrated.current = true;
  }, []);

  // Persist to localStorage on every change *after* hydration.
  useEffect(() => {
    if (!isHydrated.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or unavailable – fail silently.
    }
  }, [items]);

  const addToCart = (product: Product, selectedColor?: string, selectedSize?: Product["size"]) => {
    const color = selectedColor ?? product.colors[0] ?? "Único";
    const size = selectedSize ?? product.size;
    const id = `${product.slug}-${color}-${size}`;
    setItems((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { id, product, quantity: 1, selectedColor: color, selectedSize: size }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const itemCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items],
  );
  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [items],
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        toggleCart: () => setIsCartOpen((value) => !value),
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}


