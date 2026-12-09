"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { effectivePrice, productById } from "@/data/products";

export type CartItem = {
  /** productId + colour + size. */
  key: string;
  productId: string;
  colour: string;
  size: string;
  qty: number;
};

export type AddItemInput = { productId: string; colour: string; size: string; qty?: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (input: AddItemInput) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "offrack.cart.v1";
const MAX_QTY = 9;

const CartContext = createContext<CartContextValue | null>(null);

export const cartKey = (productId: string, colour: string, size: string) => `${productId}|${colour}|${size}`;

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.key === "string" &&
    typeof v.productId === "string" &&
    typeof v.colour === "string" &&
    typeof v.size === "string" &&
    typeof v.qty === "number" &&
    productById(v.productId) !== undefined
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) setItems(parsed.filter(isCartItem));
        }
      } catch {
        // Corrupt or unavailable storage: start with an empty bag.
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage full or blocked: the bag still works for this session.
    }
  }, [items, hydrated]);

  const addItem = useCallback(({ productId, colour, size, qty = 1 }: AddItemInput) => {
    const key = cartKey(productId, colour, size);
    setItems((prev) => {
      const index = prev.findIndex((item) => item.key === key);
      if (index >= 0) {
        const next = [...prev];
        next[index] = { ...next[index], qty: Math.min(next[index].qty + qty, MAX_QTY) };
        return next;
      }
      return [...prev, { key, productId, colour, size, qty: Math.min(qty, MAX_QTY) }];
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) => (item.key === key ? { ...item, qty: Math.min(qty, MAX_QTY) } : item)),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => {
      const product = productById(item.productId);
      return sum + (product ? effectivePrice(product) : 0) * item.qty;
    }, 0);
    return { items, count, subtotal, addItem, updateQty, removeItem, clear };
  }, [items, addItem, updateQty, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
