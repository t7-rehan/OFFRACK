import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { shopCategories, shopCategoryById } from "@/data/categories";
import { products } from "@/data/products";

export function generateStaticParams() {
  return shopCategories.flatMap((cat) =>
    cat.subcategories.map((sub) => ({
      gender: cat.id,
      subcategory: sub.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gender: string; subcategory: string }>;
}) {
  const { gender, subcategory } = await params;
  const category = shopCategoryById(gender);
  const sub = category?.subcategories.find((s) => s.slug === subcategory);
  if (!category || !sub) return {};
  return {
    title: `${sub.label} · ${category.title} | OFFRACK`,
    description: `${sub.label} in ${category.title} — ${category.description}`,
  };
}

export default async function ShopSubcategoryPage({
  params,
}: {
  params: Promise<{ gender: string; subcategory: string }>;
}) {
  const { gender, subcategory } = await params;
  const category = shopCategoryById(gender);
  const sub = category?.subcategories.find((s) => s.slug === subcategory);
  if (!category || !sub) notFound();

  const scopedProducts = products.filter((p) => {
    const matchesSegment =
      category.id === "accessories" ? p.category === "accessories" : p.gender === category.id && p.category === "clothing";
    return matchesSegment && p.subcategory === sub.slug;
  });

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-3 md:pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: category.title, href: category.href },
            { label: sub.label },
          ]}
        />
      </div>

      <PageHeading title={sub.label} eyebrow={category.title}>
        <div className="shop-rail flex flex-wrap gap-2" aria-label={`${category.title} subcategories`}>
          <Link
            href={category.href}
            className="inline-flex h-9 items-center rounded-full border border-hairline bg-paper px-4 text-xs font-medium transition-colors hover:border-foreground"
          >
            All {category.title}
          </Link>
          {category.subcategories.map((item) => {
            const active = item.slug === sub.slug;
            return (
              <Link
                key={item.slug}
                prefetch={false}
                href={`${category.href}/${item.slug}`}
                className={`inline-flex h-9 items-center rounded-full border px-4 text-xs font-medium transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-hairline bg-paper hover:border-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </PageHeading>

      <Suspense
        fallback={
          <div className="container-x py-12">
            <ProductGridSkeleton />
          </div>
        }
      >
        <ShopCatalog products={scopedProducts} hideGender hideCategory hideType />
      </Suspense>
    </main>
  );
}
