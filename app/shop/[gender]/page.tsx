import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CategoryHeader } from "@/components/shop/category-header";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { shopCategories, shopCategoryById } from "@/data/categories";
import { products } from "@/data/products";

export function generateStaticParams() {
  return shopCategories.map((cat) => ({ gender: cat.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ gender: string }> }) {
  const { gender } = await params;
  const category = shopCategoryById(gender);
  if (!category) return {};
  return {
    title: `${category.title} | OFFRACK`,
    description: category.description,
  };
}

export default async function ShopGenderPage({ params }: { params: Promise<{ gender: string }> }) {
  const { gender } = await params;
  const category = shopCategoryById(gender);
  if (!category) notFound();

  const scopedProducts =
    category.id === "accessories"
      ? products.filter((p) => p.category === "accessories")
      : products.filter((p) => p.gender === category.id && p.category === "clothing");

  return (
    <main className="paper-grain flex-1">
      <CategoryHeader category={category} productCount={scopedProducts.length} />

      <Suspense
        fallback={
          <div className="container-x py-12">
            <ProductGridSkeleton />
          </div>
        }
      >
        <ShopCatalog
          products={scopedProducts}
          hideGender={category.id !== "accessories"}
          hideCategory={category.id === "accessories"}
        />
      </Suspense>
    </main>
  );
}
