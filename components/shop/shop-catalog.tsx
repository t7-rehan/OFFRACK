"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { FilterPanel } from "@/components/shop/filter-panel";
import { SortSelect } from "@/components/shop/sort-select";
import { ProductGrid } from "@/components/product-grid";
import { anySubcategoryLabel } from "@/data/categories";
import { formatINR, type Product } from "@/data/products";
import {
  DEFAULT_FILTERS,
  extractFacets,
  filterAndSortProducts,
  parseFiltersFromParams,
  serializeFiltersToParams,
  type CatalogFilters,
  type SortOption,
} from "@/lib/catalog";

type ShopCatalogProps = {
  products: Product[];
  hideGender?: boolean;
  hideCategory?: boolean;
  hideType?: boolean;
  defaultSort?: SortOption;
};

export function ShopCatalog({
  products,
  hideGender = false,
  hideCategory = false,
  hideType = false,
  defaultSort = "featured",
}: ShopCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const filters = useMemo(() => parseFiltersFromParams(searchParams, defaultSort), [searchParams, defaultSort]);
  const facets = useMemo(() => extractFacets(products), [products]);
  const filteredProducts = useMemo(() => filterAndSortProducts(products, filters), [products, filters]);

  const updateFilters = useCallback(
    (next: CatalogFilters) => {
      const nextParams = serializeFiltersToParams(next);
      const q = searchParams.get("q");
      if (q) nextParams.set("q", q);
      const qs = nextParams.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const resetFilters = useCallback(() => {
    updateFilters(DEFAULT_FILTERS);
  }, [updateFilters]);

  const activeFilterCount =
    (filters.category ? 1 : 0) +
    (filters.gender ? 1 : 0) +
    (filters.type ? 1 : 0) +
    filters.sizes.length +
    filters.colours.length +
    (filters.maxPrice !== undefined ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  return (
    <div className="container-x py-10 md:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline bg-paper px-4 text-sm font-medium transition-colors hover:border-foreground lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-butter text-xs font-semibold text-foreground tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>

          <p role="status" className="text-sm text-muted tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
          </p>
        </div>

        <SortSelect
          value={filters.sort}
          onChange={(sort) => updateFilters({ ...filters, sort })}
          showPopularity={facets.hasPopularity}
        />
      </div>

      {activeFilterCount > 0 && (
        <div aria-label="Active filters" className="mb-6 flex flex-wrap items-center gap-2">
          {filters.category && (
            <button
              type="button"
              onClick={() => updateFilters({ ...filters, category: undefined })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium capitalize hover:border-foreground"
            >
              <span>Category: {filters.category}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {filters.gender && (
            <button
              type="button"
              onClick={() => updateFilters({ ...filters, gender: undefined })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium capitalize hover:border-foreground"
            >
              <span>Gender: {filters.gender}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {filters.type && (
            <button
              type="button"
              onClick={() => updateFilters({ ...filters, type: undefined })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium hover:border-foreground"
            >
              <span>Type: {anySubcategoryLabel(filters.type)}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {filters.sizes.map((size) => (
            <button
              key={`size-${size}`}
              type="button"
              onClick={() => updateFilters({ ...filters, sizes: filters.sizes.filter((s) => s !== size) })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium hover:border-foreground"
            >
              <span>Size: {size}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ))}
          {filters.colours.map((colour) => (
            <button
              key={`colour-${colour}`}
              type="button"
              onClick={() => updateFilters({ ...filters, colours: filters.colours.filter((c) => c !== colour) })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium hover:border-foreground"
            >
              <span>Colour: {colour}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ))}
          {filters.maxPrice !== undefined && (
            <button
              type="button"
              onClick={() => updateFilters({ ...filters, maxPrice: undefined })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium tabular-nums hover:border-foreground"
            >
              <span>Up to {formatINR(filters.maxPrice)}</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {filters.inStockOnly && (
            <button
              type="button"
              onClick={() => updateFilters({ ...filters, inStockOnly: false })}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-sand px-3 text-xs font-medium hover:border-foreground"
            >
              <span>In stock only</span>
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={resetFilters}
            className="link-underline ml-1 h-8 px-2 text-xs font-medium text-muted hover:text-foreground"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="flex items-start gap-10">
        <FilterPanel
          facets={facets}
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
          hideGender={hideGender}
          hideCategory={hideCategory}
          hideType={hideType}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          resultCount={filteredProducts.length}
        />

        <div className="min-w-0 flex-1">
          <ProductGrid products={filteredProducts} onResetFilters={activeFilterCount > 0 ? resetFilters : undefined} />
        </div>
      </div>
    </div>
  );
}
