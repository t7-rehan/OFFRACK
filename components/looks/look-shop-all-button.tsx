"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { useStore } from "@/components/store-provider";
import { productById } from "@/data/products";

type LookShopAllButtonProps = {
  lookTitle: string;
  productIds: string[];
};

export function LookShopAllButton({ lookTitle, productIds }: LookShopAllButtonProps) {
  const { addItem } = useCart();
  const { notify, openPanel } = useStore();

  const handleShopAll = () => {
    let addedCount = 0;
    for (const id of productIds) {
      const product = productById(id);
      if (!product) continue;
      const variant = product.variants[0];
      const availableSize = variant?.sizes.find((s) => s.inStock)?.size;
      if (!variant || !availableSize) continue;
      addItem({
        productId: product.id,
        colour: variant.colour.name,
        size: availableSize,
      });
      addedCount += 1;
    }
    if (addedCount > 0) {
      notify(`Added ${addedCount} ${addedCount === 1 ? "piece" : "pieces"} from ${lookTitle} to bag`);
      openPanel("bag");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShopAll}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
    >
      <ShoppingBag className="size-4" aria-hidden="true" />
      Shop all in this look
    </button>
  );
}
