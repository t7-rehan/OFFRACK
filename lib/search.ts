import { anySubcategoryLabel } from "@/data/categories";
import { products, type Product } from "@/data/products";

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  return products.filter((p) => {
    const haystack = [
      p.name,
      p.category,
      p.subcategory,
      anySubcategoryLabel(p.subcategory),
      p.gender,
      p.description,
      ...p.tags,
      ...p.variants.map((v) => v.colour.name),
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}
