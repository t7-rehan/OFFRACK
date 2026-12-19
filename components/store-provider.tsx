"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CartProvider } from "@/components/cart-context";
import { WishlistProvider } from "@/components/wishlist-context";

export type Panel = "search" | "bag" | "menu" | null;

type UIContextValue = {
  panel: Panel;
  openPanel: (panel: Exclude<Panel, null>) => void;
  closePanel: () => void;
  notify: (message: string) => void;
};

const UIContext = createContext<UIContextValue | null>(null);

/**
 * Mounts the shared cart and wishlist providers, plus the UI state the shell
 * needs (which panel is open, and the "added to bag" toast).
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <UIProvider>{children}</UIProvider>
      </WishlistProvider>
    </CartProvider>
  );
}

function UIProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = useCallback((message: string) => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const openPanel = useCallback((next: Exclude<Panel, null>) => {
    clearTimeout(toastTimer.current);
    setToast(null);
    setPanel(next);
  }, []);

  const value = useMemo<UIContextValue>(
    () => ({ panel, openPanel, closePanel: () => setPanel(null), notify }),
    [panel, notify, openPanel],
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-[90] flex justify-center px-4"
      >
        {toast && (
          <p
            key={toast.id}
            className="reveal pointer-events-auto flex items-center gap-3 rounded-full bg-foreground py-3 pr-5 pl-3 text-sm font-medium text-background shadow-[0_12px_32px_-12px_rgb(23_23_23/0.5)]"
          >
            <span aria-hidden="true" className="size-2.5 rounded-full bg-butter" />
            {toast.message}
            <button type="button" onClick={() => openPanel("bag")} className="link-underline ml-1 shrink-0 text-butter">
              View bag
            </button>
          </p>
        )}
      </div>
    </UIContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
