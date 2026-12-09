"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useUser } from "@/components/auth/auth-provider";

type WishlistContextValue = {
  ids: string[];
  count: number;
  has: (productId: string) => boolean;
  toggle: (productId: string) => void;
};

const STORAGE_KEY = "offrack.wishlist.v1";

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user, configured } = useUser();
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const syncedUserId = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) setIds(parsed.filter((id): id is string => typeof id === "string"));
        }
      } catch {
        // Corrupt or unavailable storage: start with an empty wishlist.
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      } catch {
        // Storage full or blocked.
      }
    }
  }, [ids, hydrated, user]);

  useEffect(() => {
    if (!hydrated || !configured || !user) {
      if (!user) syncedUserId.current = null;
      return;
    }
    if (syncedUserId.current === user.id) return;
    syncedUserId.current = user.id;

    let localIds: string[] = [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) localIds = parsed.filter((id): id is string => typeof id === "string");
      }
    } catch {
      // Ignore
    }

    fetch("/api/account/wishlist", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productIds: localIds }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.ids)) {
          setIds(data.ids);
          try {
            window.localStorage.removeItem(STORAGE_KEY);
          } catch {
            // Ignore
          }
        }
      })
      .catch(() => {
        // Keep local state if network fails
      });
  }, [user, configured, hydrated]);

  const toggle = useCallback(
    (productId: string) => {
      setIds((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
      if (configured && user) {
        fetch("/api/account/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        }).catch(() => {
          // Ignore network error; optimistic state already updated
        });
      }
    },
    [configured, user],
  );

  const value = useMemo<WishlistContextValue>(
    () => ({ ids, count: ids.length, has: (productId) => ids.includes(productId), toggle }),
    [ids, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
