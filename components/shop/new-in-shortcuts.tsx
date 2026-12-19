"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

const shortcuts = [
  { label: "All New", query: "" },
  { label: "Women", query: "gender=women" },
  { label: "Men", query: "gender=men" },
  { label: "Unisex", query: "gender=unisex" },
  { label: "Accessories", query: "category=accessories" },
];

export function NewInShortcuts() {
  const params = useSearchParams();
  const gender = params.get("gender");
  const current = params.get("category") === "accessories" ? "category=accessories" : gender ? `gender=${gender}` : "";

  return (
    <nav className="shop-rail mt-4 flex flex-wrap gap-2 md:mt-7" aria-label="Category shortcuts">
      {shortcuts.map(({ query, label }) => (
        <Link key={label} href={query ? `/new-in?${query}` : "/new-in"} scroll={false}
          aria-current={current === query ? "page" : undefined}
          className="inline-flex h-10 items-center rounded-full border border-hairline bg-paper px-4 text-sm font-medium hover:border-foreground aria-[current=page]:border-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background md:px-5">
          {label}
        </Link>
      ))}
    </nav>
  );
}
