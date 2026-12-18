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
  { id: "charcoal-overcoat", collection: "Women" },
  { id: "heavy-jersey-tee", collection: "Men" },
  { id: "wrap-shades", collection: "Women" },
  { id: "straight-trouser", collection: "Men" },
  { id: "stone-cargo", collection: "Women" },
  { id: "washed-straight-jean", collection: "Men" },
  { id: "shell-jacket", collection: "Women" },
  { id: "core-tee", collection: "Men" },
  { id: "loopback-sweatshirt", collection: "Men" },
].flatMap(({ id, collection }) => {
  const product = productById(id);
  return product ? [{ product, collection }] : [];
});

export function LatestDrop() {
  const [active, setActive] = useState<FilterId>("All");
  const visible = drop.filter(({ product, collection }) =>
    active === "All" || active === collection || active.toLowerCase() === product.category,
  );

  return (
    <section id="new-in" aria-labelledby="drop-heading" className="section-y">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="drop-heading" className="text-display-l">
              Latest Drop
            </h2>
            <p className="mt-3 max-w-md text-muted">
              Fresh off the rail. Small runs that tend to sell through, so don&apos;t wait on a favourite.
            </p>
          </div>
          <Link
            href="/shop"
            className="link-underline hidden h-11 items-center gap-1.5 text-sm font-medium md:inline-flex"
          >
            View All <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="group"
          aria-label="Filter products"
          className="scrollbar-none -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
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

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5">
          {visible.map(({ product }) => (
            <li key={product.id}>
              <ProductCard product={product} sizes="(min-width: 1440px) 435px, (min-width: 768px) 31vw, 46vw" />
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center md:hidden">
          <Link
            href="/shop"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground px-8 text-sm font-medium"
          >
            View All <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
