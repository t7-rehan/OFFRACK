"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { ProductGrid } from "@/components/product-grid";
import { shopCategories } from "@/data/categories";
import { popularSearches, productById, hasStock } from "@/data/products";
import { searchProducts } from "@/lib/search";

const RECENT_SEARCHES_KEY = "offrack.recent-searches.v1";

const suggestions = [
  "cobalt-puffer", "denim-set", "sculpt-dress", "heavy-jersey-tee",
  "wrap-shades", "stone-cargo", "heavy-hoodie", "field-coat",
].flatMap((id) => {
  const item = productById(id);
  return item && hasStock(item) ? [item] : [];
});

export function SearchLanding() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setRecentSearches(parsed.filter((item): item is string => typeof item === "string"));
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const saveRecentSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...recentSearches.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    setRecentSearches(next);
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      window.localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const results = useMemo(() => searchProducts(query), [query]);

  const close = () => {
    if (window.history.length > 1) router.back();
    else router.replace("/");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const clean = query.trim();
    if (!clean) return;
    saveRecentSearch(clean);
    router.push(`/search?q=${encodeURIComponent(clean)}`);
  };

  return (
    <div className="container-x py-5 md:py-8">
      <h1 className="sr-only">Search OFFRACK</h1>
      <form role="search" onSubmit={handleSubmit} className="flex items-center gap-3">
        <label htmlFor="site-search" className="sr-only">
          Search OFFRACK
        </label>
        <div className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full border bg-paper px-4 md:h-14 md:gap-3 md:px-5">
          <Search className="size-5 shrink-0" aria-hidden="true" />
          <input
            id="site-search"
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            onKeyDown={(event) => { if (event.key === "Escape" && !query) close(); }}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pieces"
            className="h-full w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted"
          />
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close search"
          className="flex size-12 md:size-14 shrink-0 items-center justify-center rounded-full bg-foreground text-background"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-5 pb-8 md:mt-8">
        {query.trim() === "" ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-10">
            <div className="min-w-0 space-y-5 md:col-span-7">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-caption">Recent searches</p>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="link-underline text-xs text-muted hover:text-foreground"
                    >
                      Clear
                    </button>
                  </div>
                  <ul className="shop-rail mt-2 flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => setQuery(term)}
                          className="h-10 rounded-full border bg-paper px-4 text-sm transition-colors hover:bg-foreground hover:text-background"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <p className="text-caption">Popular right now</p>
                <ul className="shop-rail mt-2 flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <li key={term}>
                      <button
                        type="button"
                        onClick={() => setQuery(term)}
                        className="h-11 rounded-full border bg-paper px-5 text-sm transition-colors hover:bg-foreground hover:text-background"
                      >
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5">
              <p className="text-caption">Suggested categories</p>
              <ul className="mt-3 grid grid-cols-2 gap-2.5">
                {shopCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={cat.href}
                      className="flex items-center justify-between rounded-2xl border border-hairline bg-paper px-4 py-3.5 text-sm font-medium transition-colors hover:border-foreground"
                    >
                      <span>{cat.title}</span>
                      <ArrowRight className="size-4 text-muted" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <section className="min-w-0 md:col-span-12" aria-labelledby="search-suggestions">
              <h2 id="search-suggestions" className="text-display-s mb-4">Featured pieces</h2>
              <ProductGrid products={suggestions} />
            </section>
          </div>
        ) : results.length === 0 ? (
          <div>
            <p role="status" className="text-body-l">
              Nothing matches &ldquo;{query}&rdquo;. Try a broader word like &ldquo;jacket&rdquo; or &ldquo;cobalt&rdquo;.
            </p>
            <div className="mt-6">
              <p className="text-caption">Popular searches</p>
              <ul className="shop-rail mt-2 flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      onClick={() => setQuery(term)}
                      className="h-10 rounded-full border bg-paper px-4 text-sm transition-colors hover:bg-foreground hover:text-background"
                    >
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="text-caption">
                {results.length} {results.length === 1 ? "result" : "results"}
              </p>
              <Link
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                onClick={() => saveRecentSearch(query)}
                className="link-underline inline-flex items-center gap-1.5 text-sm font-medium"
              >
                View all results <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4" onClick={(event) => {
              if ((event.target as Element).closest("a")) saveRecentSearch(query);
            }}>
              <ProductGrid products={results.slice(0, 8)} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
