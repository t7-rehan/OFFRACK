"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { useCart } from "@/components/cart-context";
import { useStore } from "@/components/store-provider";
import { useWishlist } from "@/components/wishlist-context";
import { effectivePrice, formatINR, hasStock, primaryImage, productById, type Product } from "@/data/products";

function WishlistItemCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggle } = useWishlist();
  const { notify, openPanel } = useStore();

  const [selectedColour, setSelectedColour] = useState(product.variants[0]?.colour.name ?? "Default");
  const activeVariant = product.variants.find((v) => v.colour.name === selectedColour) ?? product.variants[0];
  const [selectedSize, setSelectedSize] = useState(
    () => activeVariant?.sizes.find((s) => s.inStock)?.size ?? activeVariant?.sizes[0]?.size ?? "",
  );
  const inStock = hasStock(product);

  const handleColourChange = (colourName: string) => {
    setSelectedColour(colourName);
    const nextVariant = product.variants.find((v) => v.colour.name === colourName);
    const currentValid = nextVariant?.sizes.find((s) => s.size === selectedSize && s.inStock);
    if (!currentValid) {
      setSelectedSize(nextVariant?.sizes.find((s) => s.inStock)?.size ?? nextVariant?.sizes[0]?.size ?? "");
    }
  };

  const handleAddToBag = () => {
    if (!selectedSize) return;
    addItem({ productId: product.id, colour: selectedColour, size: selectedSize });
    notify(`Added ${product.name} (${selectedSize}) to bag`);
    openPanel("bag");
  };

  return (
    <article className="flex flex-col rounded-3xl border border-hairline bg-paper p-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
        <Link href={`/product/${product.slug}`} className="absolute inset-0">
          <Image
            src={primaryImage(product)}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
            className="object-contain md:object-cover"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-label={`Remove ${product.name} from wishlist`}
          className="absolute top-2.5 right-2.5 flex size-9 items-center justify-center rounded-full bg-paper/90 backdrop-blur transition-colors hover:bg-paper"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex-1">
        <Link href={`/product/${product.slug}`} className="link-underline text-[15px] font-medium">
          {product.name}
        </Link>
        <p className="text-caption mt-0.5 tabular-nums">{formatINR(effectivePrice(product))}</p>

        {product.variants.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={`Colour for ${product.name}`}>
            {product.variants.map((v) => {
              const active = v.colour.name === selectedColour;
              return (
                <button
                  key={v.colour.name}
                  type="button"
                  onClick={() => handleColourChange(v.colour.name)}
                  aria-pressed={active}
                  aria-label={v.colour.name}
                  title={v.colour.name}
                  className={`size-5 rounded-full border transition-transform ${
                    active ? "scale-110 ring-2 ring-foreground ring-offset-1" : "border-foreground/25"
                  }`}
                  style={{ backgroundColor: v.colour.hex }}
                />
              );
            })}
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-1" role="group" aria-label={`Size for ${product.name}`}>
          {(activeVariant?.sizes ?? []).map((s) => {
            const active = s.size === selectedSize;
            return (
              <button
                key={s.size}
                type="button"
                disabled={!s.inStock}
                onClick={() => setSelectedSize(s.size)}
                aria-pressed={active}
                className={`h-7 min-w-8 rounded-full border px-2.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-hairline bg-paper hover:border-foreground"
                } disabled:cursor-not-allowed disabled:opacity-35 disabled:line-through`}
              >
                {s.size}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        disabled={!inStock || !selectedSize}
        onClick={handleAddToBag}
        className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:cursor-not-allowed disabled:opacity-45"
      >
        {inStock ? "Add to bag" : "Sold out"}
      </button>
    </article>
  );
}

export default function WishlistPage() {
  const { ids, count } = useWishlist();
  const savedProducts = ids.map((id) => productById(id)).filter((p): p is Product => Boolean(p));

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      </div>

      <PageHeading
        title={`Wishlist (${count})`}
        eyebrow="Saved Pieces"
        description="Your saved shortlist—pick a colour and size to move any piece straight into your bag."
      />

      <div className="container-x py-10 md:py-14">
        {savedProducts.length === 0 ? (
          <EmptyState
            title="Nothing saved yet."
            description="Tap the heart on any piece while browsing and it will stay here."
            actionLabel="Explore the rack"
            actionHref="/shop"
          />
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <li key={product.id}>
                <WishlistItemCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
