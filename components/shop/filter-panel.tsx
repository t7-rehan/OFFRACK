"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { anySubcategoryLabel } from "@/data/categories";
import { formatINR } from "@/data/products";
import type { CatalogFacets, CatalogFilters } from "@/lib/catalog";

type FilterPanelProps = {
  facets: CatalogFacets;
  filters: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
  onReset: () => void;
  hideGender?: boolean;
  hideCategory?: boolean;
  hideType?: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  resultCount: number;
};

function toggleArrayItem(list: string[], item: string) {
  return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
}

export function FilterPanel({
  facets,
  filters,
  onChange,
  onReset,
  hideGender = false,
  hideCategory = false,
  hideType = false,
  mobileOpen,
  onCloseMobile,
  resultCount,
}: FilterPanelProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen, onCloseMobile]);

  const activeMaxPrice = filters.maxPrice ?? facets.maxPrice;

  const content = (
    <div className="flex flex-col gap-7">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="link-underline text-xs font-medium text-muted hover:text-foreground"
        >
          Clear all
        </button>
      </div>

      {!hideCategory && facets.categories.length > 1 && (
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-muted uppercase">Category</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {facets.categories.map((cat) => {
              const active = filters.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...filters, category: active ? undefined : cat })}
                  className={`h-9 rounded-full border px-4 text-xs font-medium capitalize transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-hairline bg-paper hover:border-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {!hideGender && facets.genders.length > 1 && (
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-muted uppercase">Gender</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {facets.genders.map((g) => {
              const active = filters.gender === g;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...filters, gender: active ? undefined : g })}
                  className={`h-9 rounded-full border px-4 text-xs font-medium capitalize transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-hairline bg-paper hover:border-foreground"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {!hideType && facets.subcategories.length > 1 && (
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-muted uppercase">Product type</legend>
          <div className="mt-3 flex max-h-48 flex-wrap gap-1.5 overflow-y-auto pr-1">
            {facets.subcategories.map((sub) => {
              const active = filters.type === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...filters, type: active ? undefined : sub })}
                  className={`h-8 rounded-full border px-3 text-xs font-medium transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-hairline bg-paper hover:border-foreground"
                  }`}
                >
                  {anySubcategoryLabel(sub)}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {facets.sizes.length > 0 && (
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-muted uppercase">Size</legend>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {facets.sizes.map((size) => {
              const active = filters.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...filters, sizes: toggleArrayItem(filters.sizes, size) })}
                  className={`h-8 min-w-10 rounded-full border px-3 text-xs font-medium transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-hairline bg-paper hover:border-foreground"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {facets.colours.length > 0 && (
        <fieldset>
          <legend className="text-xs font-semibold tracking-wider text-muted uppercase">Colour</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {facets.colours.map((colour) => {
              const active = filters.colours.includes(colour.name);
              return (
                <button
                  key={colour.name}
                  type="button"
                  aria-pressed={active}
                  aria-label={colour.name}
                  title={colour.name}
                  onClick={() => onChange({ ...filters, colours: toggleArrayItem(filters.colours, colour.name) })}
                  className={`flex items-center gap-1.5 rounded-full border py-1 pr-2.5 pl-1.5 text-xs transition-colors ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-hairline bg-paper hover:border-foreground"
                  }`}
                >
                  <span
                    className="size-3.5 rounded-full border border-foreground/20"
                    style={{ backgroundColor: colour.hex }}
                  />
                  <span>{colour.name}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="price-max-range" className="text-xs font-semibold tracking-wider text-muted uppercase">
            Max price
          </label>
          <span className="text-xs font-medium tabular-nums">{formatINR(activeMaxPrice)}</span>
        </div>
        <input
          id="price-max-range"
          type="range"
          min={facets.minPrice}
          max={facets.maxPrice}
          step={100}
          value={activeMaxPrice}
          onChange={(e) => {
            const val = Number(e.target.value);
            onChange({
              ...filters,
              maxPrice: val >= facets.maxPrice ? undefined : val,
            });
          }}
          className="mt-3 w-full accent-foreground"
        />
        <div className="mt-1 flex justify-between text-[11px] text-muted tabular-nums">
          <span>{formatINR(facets.minPrice)}</span>
          <span>{formatINR(facets.maxPrice)}</span>
        </div>
      </div>

      <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-hairline pt-4">
        <span className="text-sm font-medium">In stock only</span>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
          className="size-4 accent-foreground"
        />
      </label>
    </div>
  );

  return (
    <>
      <aside aria-label="Product filters" className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-28">{content}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-foreground/40 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col rounded-t-3xl border-t border-hairline bg-paper">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <span className="text-sm font-semibold">Filters</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="flex size-9 items-center justify-center rounded-full bg-sand"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{content}</div>
            <div className="border-t border-hairline px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background"
              >
                Show {resultCount} {resultCount === 1 ? "piece" : "pieces"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
