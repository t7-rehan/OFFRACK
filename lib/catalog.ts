import {
  effectivePrice,
  hasStock,
  type Product,
  type ProductCategory,
  type ProductColour,
  type ProductGender,
} from "@/data/products";

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc" | "popularity";

export type CatalogFilters = {
  category?: ProductCategory;
  gender?: ProductGender;
  type?: string;
  sizes: string[];
  colours: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly: boolean;
  sort: SortOption;
};

export const DEFAULT_FILTERS: CatalogFilters = {
  sizes: [],
  colours: [],
  inStockOnly: false,
  sort: "featured",
};

export function parseFiltersFromParams(
  params: URLSearchParams,
  defaultSort: SortOption = "featured",
): CatalogFilters {
  const categoryParam = params.get("category");
  const genderParam = params.get("gender");
  const typeParam = params.get("type");
  const sizesParam = params.get("size");
  const coloursParam = params.get("colour");
  const minPriceParam = params.get("minPrice");
  const maxPriceParam = params.get("maxPrice");
  const inStockParam = params.get("inStock");
  const sortParam = params.get("sort");

  const validSort: SortOption[] = ["featured", "newest", "price-asc", "price-desc", "popularity"];

  return {
    category: categoryParam === "clothing" || categoryParam === "accessories" ? categoryParam : undefined,
    gender:
      genderParam === "women" || genderParam === "men" || genderParam === "unisex" ? genderParam : undefined,
    type: typeParam || undefined,
    sizes: sizesParam ? sizesParam.split(",").filter(Boolean) : [],
    colours: coloursParam ? coloursParam.split(",").filter(Boolean) : [],
    minPrice: minPriceParam && !Number.isNaN(Number(minPriceParam)) ? Number(minPriceParam) : undefined,
    maxPrice: maxPriceParam && !Number.isNaN(Number(maxPriceParam)) ? Number(maxPriceParam) : undefined,
    inStockOnly: inStockParam === "1" || inStockParam === "true",
    sort: validSort.includes(sortParam as SortOption) ? (sortParam as SortOption) : defaultSort,
  };
}

export function serializeFiltersToParams(filters: CatalogFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.gender) params.set("gender", filters.gender);
  if (filters.type) params.set("type", filters.type);
  if (filters.sizes.length > 0) params.set("size", filters.sizes.join(","));
  if (filters.colours.length > 0) params.set("colour", filters.colours.join(","));
  if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
  if (filters.inStockOnly) params.set("inStock", "1");
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  return params;
}

export function filterAndSortProducts(list: Product[], filters: CatalogFilters): Product[] {
  const filtered = list.filter((p) => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.gender && p.gender !== filters.gender) return false;
    if (filters.type && p.subcategory !== filters.type) return false;

    const price = effectivePrice(p);
    if (filters.minPrice !== undefined && price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && price > filters.maxPrice) return false;

    if (filters.inStockOnly && !hasStock(p)) return false;

    if (filters.colours.length > 0) {
      const hasColour = p.variants.some((v) => filters.colours.includes(v.colour.name));
      if (!hasColour) return false;
    }

    if (filters.sizes.length > 0) {
      const hasSize = p.variants.some((v) =>
        v.sizes.some((s) => filters.sizes.includes(s.size) && (!filters.inStockOnly || s.inStock)),
      );
      if (!hasSize) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case "newest":
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case "price-asc":
      sorted.sort((a, b) => effectivePrice(a) - effectivePrice(b));
      break;
    case "price-desc":
      sorted.sort((a, b) => effectivePrice(b) - effectivePrice(a));
      break;
    case "popularity":
      sorted.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
      break;
    case "featured":
    default:
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
      break;
  }
  return sorted;
}

export type CatalogFacets = {
  categories: ProductCategory[];
  genders: ProductGender[];
  subcategories: string[];
  sizes: string[];
  colours: ProductColour[];
  minPrice: number;
  maxPrice: number;
  hasPopularity: boolean;
};

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "S/M", "L/XL", "28", "30", "32", "34", "6", "7", "8", "9", "10", "11", "One size"];

export function extractFacets(list: Product[]): CatalogFacets {
  const categories = new Set<ProductCategory>();
  const genders = new Set<ProductGender>();
  const subcategories = new Set<string>();
  const sizes = new Set<string>();
  const colourMap = new Map<string, ProductColour>();
  let minPrice = Infinity;
  let maxPrice = 0;
  let hasPopularity = false;

  for (const p of list) {
    categories.add(p.category);
    genders.add(p.gender);
    subcategories.add(p.subcategory);
    const price = effectivePrice(p);
    if (price < minPrice) minPrice = price;
    if (price > maxPrice) maxPrice = price;
    if (typeof p.popularity === "number") hasPopularity = true;
    for (const v of p.variants) {
      colourMap.set(v.colour.name, v.colour);
      for (const s of v.sizes) {
        sizes.add(s.size);
      }
    }
  }

  return {
    categories: Array.from(categories),
    genders: Array.from(genders),
    subcategories: Array.from(subcategories).sort(),
    sizes: Array.from(sizes).sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a);
      const ib = SIZE_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    }),
    colours: Array.from(colourMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
    minPrice: minPrice === Infinity ? 0 : minPrice,
    maxPrice: maxPrice === 0 ? 30000 : maxPrice,
    hasPopularity,
  };
}
