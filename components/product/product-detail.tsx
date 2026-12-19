"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Minus, Plus, Ruler } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { useCart } from "@/components/cart-context";
import { WishlistButton } from "@/components/wishlist-button";
import { ProductGallery } from "@/components/product/product-gallery";
import { VariantSelectors } from "@/components/product/variant-selectors";
import { ProductGrid } from "@/components/product-grid";
import {
  effectivePrice,
  formatINR,
  hasStock,
  isOnSale,
  productById,
  type Product,
} from "@/data/products";

const RECENT_KEY = "offrack.recent.v1";

type ProductDetailProps = {
  product: Product;
  related: Product[];
};

export function ProductDetail({ product, related }: ProductDetailProps) {
  const { openPanel } = useStore();
  const { addItem } = useCart();

  const [selectedColour, setSelectedColour] = useState(product.variants[0]?.colour.name ?? "Default");
  const [selectedSize, setSelectedSize] = useState(
    product.variants[0]?.sizes.length === 1 ? product.variants[0].sizes[0].size : "",
  );
  const options = useRef<HTMLDivElement>(null);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("details");
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  const activeVariant = useMemo(
    () => product.variants.find((v) => v.colour.name === selectedColour) ?? product.variants[0],
    [product.variants, selectedColour],
  );

  const selectedSizeObj = activeVariant?.sizes.find((s) => s.size === selectedSize);
  const productInStock = hasStock(product);
  const canAdd = Boolean(selectedSize && selectedSizeObj?.inStock);
  const onSale = isOnSale(product);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(RECENT_KEY);
        const parsed: string[] = raw ? JSON.parse(raw) : [];
        const others = parsed
          .filter((id) => id !== product.id)
          .map((id) => productById(id))
          .filter((p): p is Product => Boolean(p))
          .slice(0, 4);
        setRecentProducts(others);

        const next = [product.id, ...parsed.filter((id) => id !== product.id)].slice(0, 8);
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, [product.id]);

  const handleColourSelect = (colourName: string) => {
    setSelectedColour(colourName);
    const nextVariant = product.variants.find((v) => v.colour.name === colourName);
    if (selectedSize) {
      const stillAvailable = nextVariant?.sizes.find((s) => s.size === selectedSize && s.inStock);
      if (!stillAvailable) setSelectedSize("");
    }
  };

  const handleAddToBag = () => {
    if (!canAdd) return;
    addItem({ productId: product.id, colour: selectedColour, size: selectedSize, qty });
    openPanel("bag");
  };

  const accordions = [
    {
      id: "details",
      title: "Product details",
      body: (
        <div className="space-y-2 text-sm text-muted">
          <p>{product.description}</p>
          <p className="capitalize">
            Category: {product.gender} · {product.subcategory.replace(/-/g, " ")}
          </p>
        </div>
      ),
    },
    {
      id: "materials",
      title: "Materials and care",
      body: (
        <div className="space-y-2 text-sm text-muted">
          <p>{product.materials}</p>
          <p>{product.care}</p>
        </div>
      ),
    },
    {
      id: "shipping",
      title: "Shipping and returns",
      body: (
        <p className="text-sm text-muted">
          Delivery information (editable placeholder): Standard dispatch and return window details can be configured
          here. See{" "}
          <Link href="/shipping-returns" className="link-underline text-foreground">
            Shipping &amp; Returns
          </Link>
          .
        </p>
      ),
    },
    {
      id: "sizing",
      title: "Size information",
      body: (
        <p className="text-sm text-muted">
          Cut for an effortless everyday silhouette. Check measurements on the{" "}
          <Link href="/size-guide" className="link-underline text-foreground">
            Size Guide
          </Link>
          .
        </p>
      ),
    },
  ];

  return (
    <div className="container-x pt-3 pb-8 md:py-12">
      <div className="grid grid-cols-1 gap-5 md:gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <ProductGallery images={activeVariant?.images ?? []} productName={product.name} />
        </div>

        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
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
            <span className="text-xs font-medium tracking-wider text-muted uppercase">
              {product.gender} · {product.subcategory.replace(/-/g, " ")}
            </span>
          </div>

          <h1 className="text-display-l mt-2 md:mt-3">{product.name}</h1>

          <p className="mt-2 flex items-baseline gap-3 text-lg md:mt-3 md:text-xl font-semibold tabular-nums">
            <span className={onSale ? "text-tomato" : ""}>{formatINR(effectivePrice(product))}</span>
            {onSale && <span className="text-base font-normal text-muted line-through">{formatINR(product.priceINR)}</span>}
          </p>

          <p className="text-body-l mt-5 hidden text-pretty text-muted md:block">{product.description}</p>

          <div ref={options} className="mt-4 scroll-mt-4 border-t border-hairline pt-4 md:mt-8 md:pt-6">
            <VariantSelectors
              variants={product.variants}
              selectedColour={selectedColour}
              selectedSize={selectedSize}
              onSelectColour={handleColourSelect}
              onSelectSize={setSelectedSize}
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/size-guide"
                className="link-underline inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
              >
                <Ruler className="size-3.5" aria-hidden="true" />
                Size guide
              </Link>

              <p className="text-xs font-medium text-muted" role="status">
                {!productInStock
                  ? "Out of stock"
                  : selectedSize
                    ? selectedSizeObj?.inStock
                      ? "In stock"
                      : "Selected size out of stock"
                    : "Select a size to check availability"}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 max-md:sticky max-md:bottom-0 max-md:z-10 max-md:-mx-4 max-md:border-t max-md:bg-background max-md:px-4 max-md:pt-3 max-md:pb-[calc(.75rem+env(safe-area-inset-bottom))] md:mt-6 md:gap-3">
            <div className="flex h-12 items-center rounded-full border border-hairline bg-paper md:h-13 md:px-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex size-10 items-center justify-center rounded-full hover:bg-sand"
              >
                <Minus className="size-4" aria-hidden="true" />
              </button>
              <span className="w-4 text-center text-sm font-medium tabular-nums md:w-8" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                aria-label="Increase quantity"
                className="flex size-10 items-center justify-center rounded-full hover:bg-sand"
              >
                <Plus className="size-4" aria-hidden="true" />
              </button>
            </div>

            {!canAdd && productInStock && (
              <button type="button" disabled className="hidden h-13 flex-1 rounded-full bg-foreground px-8 text-sm font-medium text-background opacity-45 md:block">
                Select a size
              </button>
            )}
            <button
              type="button"
              disabled={!productInStock}
              onClick={() => {
                if (canAdd) handleAddToBag();
                else {
                  options.current?.scrollIntoView({ block: "center" });
                  options.current?.querySelector<HTMLButtonElement>('[aria-label="Size options"] button:enabled')?.focus({ preventScroll: true });
                }
              }}
              className={`flex h-12 flex-1 items-center justify-center rounded-full bg-foreground px-2 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-45 md:h-13 md:px-8 ${!canAdd && productInStock ? "md:hidden" : ""}`}
            >
              {!productInStock
                ? "Sold out"
                : selectedSize
                  ? <>Add to Bag<span className="hidden md:inline">&nbsp;· {formatINR(effectivePrice(product) * qty)}</span></>
                  : "Select a size"}
            </button>

            <WishlistButton productId={product.id} productName={product.name} className="border border-hairline md:size-13" />
          </div>

          <div className="mt-5 rounded-2xl border border-hairline bg-cloud px-4 py-3 text-xs text-muted">
            Delivery information (editable placeholder): Dispatch and estimated delivery details for your address can be
            configured here.
          </div>

          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {accordions.map((item) => {
              const isOpen = openAccordion === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between py-4 text-left text-sm font-medium"
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && <div className="pb-4">{item.body}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-20 border-t border-hairline pt-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 id="related-heading" className="text-display-m">
              Complete the selection
            </h2>
            <Link href="/shop" className="link-underline text-sm font-medium">
              View all
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}

      {recentProducts.length > 0 && (
        <section aria-labelledby="recent-heading" className="mt-16 border-t border-hairline pt-12">
          <h2 id="recent-heading" className="text-display-m mb-8">
            Recently viewed
          </h2>
          <ProductGrid products={recentProducts} />
        </section>
      )}
    </div>
  );
}
