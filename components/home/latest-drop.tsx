"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products, type Product } from "@/data/products";

const filters = [
  { id: "all", label: "All", test: () => true },
  { id: "clothing", label: "Clothing", test: (p: Product) => p.category === "clothing" },
  { id: "accessories", label: "Accessories", test: (p: Product) => p.category === "accessories" },
  { id: "women", label: "Women", test: (p: Product) => p.gender === "women" },
  { id: "men", label: "Men", test: (p: Product) => p.gender === "men" },
] as const;

type FilterId = (typeof filters)[number]["id"];

const MAX_VISIBLE = 12;

export function LatestDrop() {
  const [active, setActive] = useState<FilterId>("all");

  const visible = useMemo(() => {
    const filter = filters.find((f) => f.id === active) ?? filters[0];
    return [...products]
      .sort((a, b) => Number(b.isNew) - Number(a.isNew))
      .filter(filter.test)
      .slice(0, MAX_VISIBLE);
  }, [active]);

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
              key={filter.id}
              type="button"
              aria-pressed={active === filter.id}
              onClick={() => setActive(filter.id)}
              className={`h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors ${
                active === filter.id
                  ? "border-foreground bg-foreground text-background"
                  : "bg-paper hover:border-foreground"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p role="status" className="sr-only">
          Showing {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {visible.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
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
