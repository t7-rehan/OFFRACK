"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { hasStock, productById, products } from "@/data/products";

const filters = ["All", "Clothing", "Accessories", "Women", "Men"] as const;
type FilterId = (typeof filters)[number];

// Keep the campaign order and the styling of each photo across the filters.
const drop = [
  { id: "charcoal-overcoat", collection: "Women", photo: "charcoal-coat" },
  { id: "denim-set", collection: "Men" },
  { id: "wrap-shades", collection: "Women", photo: "tinted-shades" },
  { id: "heavy-jersey-tee", collection: "Men" },
  { id: "night-bag", collection: "Unisex" },
  { id: "stone-cargo", collection: "Women" },
  { id: "merino-beanie", collection: "Unisex" },
  { id: "washed-straight-jean", collection: "Men", photo: "washed-jeans" },
  { id: "track-jacket", collection: "Women" },
  { id: "sculpt-dress", collection: "Women" },
  { id: "loopback-sweatshirt", collection: "Men" },
  { id: "curb-bracelet", collection: "Unisex" },
].flatMap(({ id, collection, photo }) => {
  const product = productById(id);
  return product ? [{ product, collection, photo }] : [];
});

const newest = products.filter(hasStock).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

// Keep the campaign styling first. Multiples of six fill both the two- and three-column grids.
function fillTab(tab: Exclude<FilterId, "All">, count: number) {
  const byCollection = tab === "Women" || tab === "Men";
  const key = tab.toLowerCase();
  const featured = drop.filter(({ product, collection }) =>
    hasStock(product) && (byCollection ? collection === tab : product.category === key),
  );
  const ids = new Set(featured.map(({ product }) => product.id));
  const extra = newest.filter((product) =>
    !ids.has(product.id) && (byCollection ? product.gender === key : product.category === key),
  );
  return [...featured, ...extra.map((product) => ({ product, photo: undefined }))].slice(0, count);
}

const selections = {
  All: drop,
  Clothing: fillTab("Clothing", 12),
  Accessories: fillTab("Accessories", 12),
  Women: fillTab("Women", 6),
  Men: fillTab("Men", 6),
};

export function LatestDrop() {
  const [active, setActive] = useState<FilterId>("All");
  const visible = selections[active];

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
            href={active === "All" || active === "Clothing" ? "/shop" : `/shop/${active.toLowerCase()}`}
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
