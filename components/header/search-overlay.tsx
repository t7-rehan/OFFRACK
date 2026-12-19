"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { PanelDialog } from "@/components/panel-dialog";
import { useStore } from "@/components/store-provider";
import { shopCategories } from "@/data/categories";
import { effectivePrice, formatINR, popularSearches, primaryImage } from "@/data/products";
import { searchProducts } from "@/lib/search";

const RECENT_SEARCHES_KEY = "offrack.recent-searches.v1";

export function SearchOverlay() {
  const router = useRouter();
  const { panel, closePanel } = useStore();
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const open = panel === "search";

  useEffect(() => {
    if (!open) return;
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
  }, [open]);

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
    setQuery("");
    closePanel();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const clean = query.trim();
    if (!clean) return;
    saveRecentSearch(clean);
    close();
    router.push(`/search?q=${encodeURIComponent(clean)}`);
  };

  return (
    <PanelDialog open={open} onClose={close} label="Search" variant="full">
      <div className="container-x flex h-full flex-col py-5 md:py-8">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <label htmlFor="site-search" className="sr-only">
            Search OFFRACK
          </label>
          <div className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full border bg-paper px-4 md:h-14 md:gap-3 md:px-5">
            <Search className="size-5 shrink-0" aria-hidden="true" />
            <input
              id="site-search"
              type="search"
              autoComplete="off"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search bombers, knits, colours, bags"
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

        <div className="mt-8 flex-1 overflow-y-auto pb-8">
          {query.trim() === "" ? (
            <div className="grid gap-10 md:grid-cols-12">
              <div className="space-y-8 md:col-span-7">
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
                    <ul className="mt-3 flex flex-wrap gap-2">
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
                  <ul className="mt-3 flex flex-wrap gap-2">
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
                        onClick={close}
                        className="flex items-center justify-between rounded-2xl border border-hairline bg-paper px-4 py-3.5 text-sm font-medium transition-colors hover:border-foreground"
                      >
                        <span>{cat.title}</span>
                        <ArrowRight className="size-4 text-muted" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div>
              <p role="status" className="text-body-l">
                Nothing matches &ldquo;{query}&rdquo;. Try a broader word like &ldquo;jacket&rdquo; or &ldquo;cobalt&rdquo;.
              </p>
              <div className="mt-6">
                <p className="text-caption">Popular searches</p>
                <ul className="mt-3 flex flex-wrap gap-2">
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
                  onClick={() => {
                    saveRecentSearch(query);
                    close();
                  }}
                  className="link-underline inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  View all results <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:grid-cols-5">
                {results.slice(0, 10).map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={() => {
                        saveRecentSearch(query);
                        close();
                      }}
                      className="group block"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                        <Image
                          src={primaryImage(product)}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 18vw, 45vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className="mt-3 text-sm font-medium">{product.name}</p>
                      <p className="text-caption">{formatINR(effectivePrice(product))}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </PanelDialog>
  );
}
