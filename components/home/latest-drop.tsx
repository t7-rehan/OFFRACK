"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { productById } from "@/data/products";

const filters = ["All", "Clothing", "Accessories", "Women", "Men"] as const;
type FilterId = (typeof filters)[number];

// Keep the campaign order and the styling of each photo across the filters.
const drop = [
  { id: "charcoal-overcoat", collection: "Women", photo: "charcoal-coat" },
  { id: "denim-set", collection: "Men" },
  { id: "wrap-shades", collection: "Women", photo: "tinted-shades" },
  { id: "heavy-jersey-tee", collection: "Men" },
  { id: "stone-cargo", collection: "Women" },
  { id: "washed-straight-jean", collection: "Men", photo: "washed-jeans" },
  { id: "track-jacket", collection: "Women" },
  { id: "sculpt-dress", collection: "Women" },
  { id: "loopback-sweatshirt", collection: "Men" },
].flatMap(({ id, collection, photo }) => {
  const product = productById(id);
  return product ? [{ product, collection, photo }] : [];
});

export function LatestDrop() {
  const [active, setActive] = useState<FilterId>("All");
  const visible = drop.filter(({ product, collection }) =>
    active === "All" || active === collection || active.toLowerCase() === product.category,
  );

  return (
    <section id="new-in" aria-labelledby="drop-heading" className="section-y">
      <div className="container-x">
        <div className="flex items-center justify-between gap-2 md:items-end">
          <div>
            <h2 id="drop-heading" className="text-display-l">
              Latest Drop
            </h2>
            <p className="mt-3 hidden max-w-md text-muted md:block">
              Fresh off the rail. Small runs that tend to sell through, so don&apos;t wait on a favourite.
            </p>
          </div>
          <Link
            href="/shop"
            className="link-underline inline-flex h-11 items-center gap-1.5 text-xs font-medium md:text-sm"
          >
            View All <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="group"
          aria-label="Filter products"
          className="shop-rail mt-3 flex gap-2 md:mt-8"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
              className={`h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors ${
                active === filter
                  ? "border-foreground bg-foreground text-background"
                  : "bg-paper hover:border-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <p role="status" className="sr-only">
          Showing {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-6 md:mt-8 md:grid-cols-3 md:gap-y-10 md:gap-x-5">
          {visible.map(({ product, photo }) => (
            <li key={product.id} className="last:odd:max-md:col-span-2">
              <ProductCard
                product={product}
                photo={photo && `/images/latest-drop/${photo}.jpg`}
                sizes={`(min-width: 1440px) 435px, (min-width: 768px) 31vw, ${visible.length % 2 && product === visible.at(-1)?.product ? "100vw" : "46vw"}`}
              />
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
