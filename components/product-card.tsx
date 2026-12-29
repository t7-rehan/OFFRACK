"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useState } from "react";
import { Plus, X } from "lucide-react";
import { PanelDialog } from "@/components/panel-dialog";
import { VariantSelectors } from "@/components/product/variant-selectors";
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

export const ProductCard = memo(function ProductCard({
  product,
  photo,
  sizes: imageSizes = "(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw",
}: { product: Product; photo?: string; sizes?: string }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const primary = photo ?? primaryImage(product);
  const secondary = secondaryImage(product);
  const onSale = isOnSale(product);
  const inStock = hasStock(product);

  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand md:rounded-3xl">
        <Link
          prefetch={false}
          href={`/product/${product.slug}`}
          className="absolute inset-0"
          aria-label={`${product.name}, ${formatINR(effectivePrice(product))}`}
        >
          <Image
            src={primary}
            alt={product.name}
            fill
            sizes={imageSizes}
            className={`object-contain transition-[opacity,transform] duration-500 ease-out md:object-cover md:group-hover:scale-[1.04] ${
              primary.startsWith("/images/latest-drop/") || primary.startsWith("/images/editorial/") ? "md:object-[50%_23%]" : ""
            } ${
              secondary ? "group-hover:opacity-0" : ""
            }`}
          />
          {secondary && (
            <Image
              src={secondary}
              alt=""
              fill
              sizes={imageSizes}
              className="object-contain md:object-cover opacity-0 transition-all duration-500 ease-out md:group-hover:scale-[1.04] group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-2 left-2 md:top-3 md:left-3 flex flex-wrap gap-1.5">
          {onSale && (
            <span className="rounded-full bg-tomato px-2 py-0.5 text-[10px] md:px-3 md:py-1 md:text-xs font-semibold tracking-wide text-paper uppercase">
              Sale
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-butter px-2 py-0.5 text-[10px] md:px-3 md:py-1 md:text-xs font-semibold tracking-wide text-foreground uppercase">
              New
            </span>
          )}
        </div>

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="absolute top-0 right-0 md:top-2 md:right-2 max-md:bg-transparent max-md:backdrop-blur-none max-md:before:absolute max-md:before:inset-1.5 max-md:before:rounded-full max-md:before:bg-paper/95 max-md:[&>svg]:relative max-md:[&>svg]:size-4"
        />

        <button
          type="button"
          disabled={!inStock}
          onClick={() => setPickerOpen(true)}
          aria-haspopup="dialog"
          aria-label={inStock ? `Quick add ${product.name} to bag` : `${product.name} is sold out`}
          className="absolute right-1 bottom-1 flex h-11 items-center justify-center gap-2 rounded-full text-sm font-medium text-background outline-offset-[-2px] max-lg:disabled:bg-foreground/70 max-lg:disabled:px-3 lg:inset-x-3 lg:bottom-3 lg:bg-foreground lg:transition-opacity lg:hover:bg-foreground/85 lg:disabled:bg-foreground/60 lg:pointer-fine:opacity-0 lg:pointer-fine:group-hover:opacity-100 lg:pointer-fine:focus-visible:opacity-100"
        >
          {inStock ? (
            <>
              <span className="grid size-11 place-items-center rounded-full max-lg:border-4 max-lg:border-transparent max-lg:bg-foreground max-lg:bg-clip-padding lg:size-auto">
                <Plus className="size-5 lg:size-4" aria-hidden="true" />
              </span>
              <span className="hidden lg:inline">Quick add</span>
            </>
          ) : "Sold out"}
        </button>
      </div>
      {pickerOpen && <QuickAdd product={product} onClose={() => setPickerOpen(false)} />}

      <div className="mt-2 flex flex-col items-start justify-between gap-1.5 md:mt-4 xl:flex-row xl:gap-3">
        <div className="min-w-0">
          <h3 className="text-[13px] leading-tight font-medium md:text-[15px]">
            <Link prefetch={false} href={`/product/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <p className="text-caption mt-0.5 flex items-center gap-2 tabular-nums">
            <span className={onSale ? "font-semibold text-tomato" : ""}>{formatINR(effectivePrice(product))}</span>
            {onSale && <span className="text-muted line-through">{formatINR(product.priceINR)}</span>}
          </p>
        </div>
        <ul aria-label="Available colours" className="flex shrink-0 items-center gap-1 md:mt-1 md:gap-1.5">
          {productColours(product).map((colour) => (
            <li key={colour.name}>
              <span
                title={colour.name}
                className="block size-3 md:size-3.5 rounded-full border border-foreground/20"
                style={{ backgroundColor: colour.hex }}
              />
              <span className="sr-only">{colour.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
});

function QuickAdd({ product, onClose }: { product: Product; onClose: () => void }) {
  const { notify } = useStore();
  const { addItem } = useCart();
  const [variant, setVariant] = useState(product.variants[0]);
  const [size, setSize] = useState(variant.sizes.length === 1 ? variant.sizes[0].size : "");
  const available = variant.sizes.some((option) => option.size === size && option.inStock);

  return (
    <PanelDialog open label={`Quick add ${product.name}`} variant="sheet" onClose={onClose}>
      <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <div className="mb-5 flex items-center gap-3 border-b pb-4">
          <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl">
            <Image src={variant.images[0]} alt="" fill sizes="64px" className="object-contain" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-lg leading-tight font-semibold">{product.name}</h3>
            <p className="mt-1 text-sm">{formatINR(effectivePrice(product))}</p>
          </div>
          <button type="button" aria-label="Close quick add" onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-sand">
            <X size={18} />
          </button>
        </div>
        <VariantSelectors variants={product.variants} selectedColour={variant.colour.name}
          selectedSize={size} onSelectSize={setSize} onSelectColour={(colour) => {
            const next = product.variants.find((v) => v.colour.name === colour);
            if (!next) return;
            setVariant(next);
            if (!next.sizes.some((s) => s.size === size && s.inStock)) setSize("");
          }} />
        <button type="button" disabled={!available}
          onClick={() => {
            addItem({ productId: product.id, colour: variant.colour.name, size });
            onClose();
            notify(`Added ${product.name} (${size}) to bag`);
          }}
          className="mt-6 h-13 w-full rounded-full bg-foreground text-sm font-semibold text-background disabled:opacity-50">
          {available ? `Add to Bag · ${formatINR(effectivePrice(product))}` : "Select a size"}
        </button>
      </div>
    </PanelDialog>
  );
}
