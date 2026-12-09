"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { shopCategories } from "@/data/categories";
import { popularSearches } from "@/data/products";
import { searchProducts } from "@/lib/search";

export function SearchResultsView() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const results = useMemo(() => searchProducts(q), [q]);

  return (
    <>
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      </div>

      <PageHeading
        title={q ? `Results for “${q}”` : "Search"}
        eyebrow="Catalogue Search"
        description={
          q
            ? `${results.length} ${results.length === 1 ? "piece" : "pieces"} matching your search across names, categories, colours and tags.`
            : "Search across all OFFRACK garments, accessories, colours and silhouettes."
        }
      />

      {results.length > 0 ? (
        <ShopCatalog products={results} />
      ) : (
        <div className="container-x py-12">
          <div className="rounded-3xl border border-hairline bg-paper p-8 md:p-12">
            <h2 className="text-display-s">
              {q ? `No pieces found for “${q}”.` : "Start with a keyword."}
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              Try searching for a silhouette, colour, or material—or jump straight into a category below.
            </p>

            <div className="mt-6">
              <p className="text-caption">Popular searches</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <Link
                    key={term}
                    href={`/search?q=${encodeURIComponent(term)}`}
                    className="inline-flex h-10 items-center rounded-full border border-hairline bg-cloud px-4 text-sm font-medium transition-colors hover:border-foreground"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-caption">Browse categories</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {shopCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className="inline-flex h-10 items-center rounded-full border border-hairline bg-paper px-4 text-sm font-medium transition-colors hover:border-foreground"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
