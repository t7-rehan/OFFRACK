"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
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
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [draft, setDraft] = useState<CatalogFilters | null>(null);
  const catalog = useRef<HTMLDivElement>(null);

  const filters = useMemo(() => parseFiltersFromParams(searchParams, defaultSort), [searchParams, defaultSort]);
  const facets = useMemo(() => extractFacets(products), [products]);
  const filteredProducts = useMemo(() => filterAndSortProducts(products, filters), [products, filters]);

  const updateFilters = useCallback(
    (next: CatalogFilters) => {
      const nextParams = serializeFiltersToParams(next);
      if (next.sort !== defaultSort) nextParams.set("sort", next.sort);
      const q = searchParams.get("q");
      if (q) nextParams.set("q", q);
      const qs = nextParams.toString();
      window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
    },
    [pathname, defaultSort, searchParams],
  );

  const scrollToResults = () => {
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => catalog.current?.scrollIntoView({ block: "start", behavior: "instant" }));
    }
  };

  const resetFilters = useCallback(() => {
    updateFilters({ ...DEFAULT_FILTERS, sort: filters.sort });
  }, [updateFilters, filters.sort]);

  const activeFilterCount =
    (filters.category ? 1 : 0) +
    (filters.gender ? 1 : 0) +
    (filters.type ? 1 : 0) +
    filters.sizes.length +
    filters.colours.length +
    (filters.maxPrice !== undefined ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  return (
    <div ref={catalog} className="container-x pb-10 md:py-12">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-hairline max-md:sticky max-md:top-[60px] max-md:z-20 max-md:bg-background max-md:py-1 md:mb-8 md:gap-4 md:pb-4">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setDraft(filters)}
          className="inline-flex h-11 items-center gap-2 rounded-full md:h-10 md:border md:border-hairline md:bg-paper md:px-4 text-sm font-medium transition-colors hover:border-foreground"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-butter text-xs font-semibold text-foreground tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </button>

        <p role="status" className="text-xs text-muted tabular-nums md:order-first md:mr-auto md:text-sm">
          {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
        </p>

        <SortSelect
          value={filters.sort}
          onChange={(sort) => {
            updateFilters({ ...filters, sort });
            scrollToResults();
          }}
          showPopularity={facets.hasPopularity}
        />
      </div>

      {activeFilterCount > 0 && (
        <div aria-label="Active filters" className="shop-rail mb-3 flex flex-wrap items-center gap-2 md:mb-6">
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

      {draft && (
        <FilterPanel
          facets={facets}
          filters={draft}
          onChange={setDraft}
          onReset={() => setDraft({ ...DEFAULT_FILTERS, sort: draft.sort })}
          hideGender={hideGender}
          hideCategory={hideCategory}
          hideType={hideType}
          onClose={() => setDraft(null)}
          onApply={() => {
            updateFilters(draft);
            setDraft(null);
            scrollToResults();
          }}
          resultCount={filterAndSortProducts(products, draft).length}
        />
      )}

      <ProductGrid products={filteredProducts} onResetFilters={activeFilterCount > 0 ? resetFilters : undefined} />
    </div>
  );
}
