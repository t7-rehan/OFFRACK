import { Suspense } from "react";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { SearchResultsView } from "@/components/search/search-results";

export const metadata = {
  title: "Search | OFFRACK",
  description: "Search the OFFRACK catalogue across clothing, accessories, colours and silhouettes.",
};

export default function SearchPage() {
  return (
    <main className="paper-grain flex-1">
      <Suspense
        fallback={
          <div className="container-x py-12">
            <ProductGridSkeleton />
          </div>
        }
      >
        <SearchResultsView />
      </Suspense>
    </main>
  );
}
