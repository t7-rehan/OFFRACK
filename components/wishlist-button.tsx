"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/components/wishlist-context";

type WishlistButtonProps = {
  productId: string;
  productName: string;
  className?: string;
};

export function WishlistButton({ productId, productName, className = "" }: WishlistButtonProps) {
  const { has, toggle } = useWishlist();
  const wishlisted = has(productId);

  return (
    <button
      type="button"
      onClick={() => toggle(productId)}
      aria-pressed={wishlisted}
      aria-label={wishlisted ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      className={`flex size-11 items-center justify-center rounded-full bg-paper/90 backdrop-blur transition-colors hover:bg-paper ${className}`}
    >
      <Heart
        className={`size-5 transition-colors ${wishlisted ? "fill-tomato stroke-tomato" : ""}`}
        aria-hidden="true"
      />
    </button>
  );
}
