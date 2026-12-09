"use client";

import type { SortOption } from "@/lib/catalog";

type SortSelectProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
  showPopularity?: boolean;
};

export function SortSelect({ value, onChange, showPopularity = true }: SortSelectProps) {
  return (
    <div className="flex items-center gap-2.5">
      <label htmlFor="catalog-sort" className="text-xs font-semibold tracking-wider text-muted uppercase">
        Sort
      </label>
      <select
        id="catalog-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="h-11 rounded-full border border-hairline bg-paper px-4 pr-8 py-0 text-base leading-11 font-medium text-foreground transition-colors hover:border-foreground md:h-10 md:text-sm md:leading-10"
      >
        <option value="featured">Featured</option>
        <option value="newest">Newest</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        {showPopularity && <option value="popularity">Popularity</option>}
      </select>
    </div>
  );
}
