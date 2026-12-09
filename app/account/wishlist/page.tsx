"use client";

import { AccountShell } from "@/components/account/account-shell";
import { EmptyState } from "@/components/empty-state";
import { ProductGrid } from "@/components/product-grid";
import { useWishlist } from "@/components/wishlist-context";
import { productById, type Product } from "@/data/products";

export default function AccountWishlistPage() {
  const { ids, count } = useWishlist();
  const saved = ids.map((id) => productById(id)).filter((p): p is Product => Boolean(p));

  return (
    <AccountShell
      title={`Wishlist (${count})`}
      description="Your saved pieces, synced to your account."
      activeHref="/account/wishlist"
    >
      {saved.length === 0 ? (
        <EmptyState
          title="No saved pieces yet."
          description="Tap the heart icon on any piece while browsing to save it to your account."
          actionLabel="Explore the rack"
          actionHref="/shop"
        />
      ) : (
        <ProductGrid products={saved} />
      )}
    </AccountShell>
  );
}
