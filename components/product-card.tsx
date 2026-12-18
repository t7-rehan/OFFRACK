"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { useCart } from "@/components/cart-context";
import { WishlistButton } from "@/components/wishlist-button";
import {
  effectivePrice,
  formatINR,
  hasStock,
  isOnSale,
  primaryImage,
  productColours,
  secondaryImage,
  type Product,
} from "@/data/products";

export function ProductCard({
  product,
  sizes: imageSizes = "(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw",
}: { product: Product; sizes?: string }) {
  const { notify } = useStore();
  const { addItem } = useCart();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedColour, setSelectedColour] = useState(product.variants[0]?.colour.name ?? "Default");
  const [selectedSize, setSelectedSize] = useState(
    () => product.variants[0]?.sizes.find((s) => s.inStock)?.size ?? product.variants[0]?.sizes[0]?.size ?? "",
  );
  const [justAdded, setJustAdded] = useState(false);

  const primary = primaryImage(product);
  const secondary = secondaryImage(product);
  const onSale = isOnSale(product);
  const inStock = hasStock(product);
  const activeVariant = product.variants.find((v) => v.colour.name === selectedColour) ?? product.variants[0];
  const sizes = activeVariant?.sizes ?? [];

  const handleColourChange = (colourName: string) => {
    setSelectedColour(colourName);
    const variant = product.variants.find((v) => v.colour.name === colourName);
    const currentAvailable = variant?.sizes.find((s) => s.size === selectedSize && s.inStock);
    if (!currentAvailable) {
      const firstAvailable = variant?.sizes.find((s) => s.inStock)?.size ?? variant?.sizes[0]?.size ?? "";
      setSelectedSize(firstAvailable);
    }
  };

  const handleConfirmAdd = () => {
    if (!selectedSize) return;
    addItem({ productId: product.id, colour: selectedColour, size: selectedSize });
    notify(`Added ${product.name} (${selectedSize}) to bag`);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setPickerOpen(false);
    }, 650);
  };

  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand md:rounded-3xl">
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0"
          aria-label={`${product.name}, ${formatINR(effectivePrice(product))}`}
        >
          <Image
            src={primary}
            alt={product.name}
            fill
            sizes={imageSizes}
            style={{ objectPosition: primary.startsWith("/images/latest-drop/") ? "50% 23%" : undefined }}
            className={`object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
              secondary ? "group-hover:opacity-0" : ""
            }`}
          />
          {secondary && (
            <Image
              src={secondary}
              alt=""
              fill
              sizes={imageSizes}
              className="object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {onSale && (
            <span className="rounded-full bg-tomato px-3 py-1 text-xs font-semibold tracking-wide text-paper uppercase">
              Sale
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold tracking-wide text-foreground uppercase">
              New
            </span>
          )}
        </div>

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute top-2 right-2"
        />

        {!pickerOpen ? (
          <button
            type="button"
            disabled={!inStock}
            onClick={() => setPickerOpen(true)}
            aria-label={inStock ? `Quick add ${product.name} to bag` : `${product.name} is sold out`}
            className="absolute right-3 bottom-3 left-3 flex h-11 items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background transition-all hover:bg-foreground/85 focus-visible:translate-y-0 focus-visible:opacity-100 disabled:cursor-not-allowed disabled:bg-foreground/60 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
          >
            {inStock ? (
              <>
                <Plus className="size-4" aria-hidden="true" />
                Quick add
              </>
            ) : (
              "Sold out"
            )}
          </button>
        ) : (
          <div
            role="dialog"
            aria-label={`Select options for ${product.name}`}
            className="absolute inset-x-2.5 bottom-2.5 z-10 rounded-2xl border border-hairline bg-paper p-3 shadow-lg"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wide uppercase">Quick add</span>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Close quick add"
                className="flex size-9 items-center justify-center rounded-full hover:bg-sand"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {product.variants.length > 1 && (
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Select colour">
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

            <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label="Select size">
              {sizes.map((s) => {
                const active = s.size === selectedSize;
                return (
                  <button
                    key={s.size}
                    type="button"
                    disabled={!s.inStock}
                    onClick={() => setSelectedSize(s.size)}
                    aria-pressed={active}
                    className={`h-8 min-w-9 rounded-full border px-2 text-xs font-medium transition-colors ${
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

            <button
              type="button"
              onClick={handleConfirmAdd}
              disabled={!selectedSize}
              className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-foreground text-xs font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-45"
            >
              {justAdded ? (
                <>
                  <Check className="size-3.5" aria-hidden="true" />
                  Added
                </>
              ) : (
                `Add · ${formatINR(effectivePrice(product))}`
              )}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-medium">
            <Link href={`/product/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <p className="text-caption mt-0.5 flex items-center gap-2 tabular-nums">
            <span className={onSale ? "font-semibold text-tomato" : ""}>{formatINR(effectivePrice(product))}</span>
            {onSale && <span className="text-muted line-through">{formatINR(product.priceINR)}</span>}
          </p>
        </div>
        <ul aria-label="Available colours" className="mt-1 flex shrink-0 items-center gap-1.5">
          {productColours(product).map((colour) => (
            <li key={colour.name}>
              <span
                title={colour.name}
                className="block size-3.5 rounded-full border border-foreground/20"
                style={{ backgroundColor: colour.hex }}
              />
              <span className="sr-only">{colour.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
