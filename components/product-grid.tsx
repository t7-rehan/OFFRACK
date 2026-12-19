import { ProductCard } from "@/components/product-card";
import { EmptyState } from "@/components/empty-state";
import type { Product } from "@/data/products";

type ProductGridProps = {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
};

export function ProductGrid({
  products,
  emptyTitle = "No pieces match those filters.",
  emptyDescription = "Try clearing one or two filters to see more of the rack.",
  onResetFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={onResetFilters ? "Clear filters" : undefined}
        onAction={onResetFilters}
      />
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-2 gap-y-6 md:gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
