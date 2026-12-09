import { Suspense } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { shopCategories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata = {
  title: "Shop All | OFFRACK",
  description: "Explore the full OFFRACK catalogue across Women, Men, Unisex and Accessories.",
};

export default function ShopPage() {
  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      </div>

      <PageHeading
        title="Shop"
        eyebrow="Full Catalogue"
        description="Small-run garments, heavy outerwear, shared essentials and accessories—built to be worn together."
        image="/images/campaign.webp"
        imageAlt="OFFRACK Cobalt Hour campaign editorial"
        objectPosition="50% 25%"
      >
        <div className="flex flex-wrap gap-2" aria-label="Shop categories">
          <Link
            href="/shop"
            className="inline-flex h-10 items-center rounded-full border border-foreground bg-foreground px-5 text-sm font-medium text-background"
          >
            All
          </Link>
          {shopCategories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="inline-flex h-10 items-center rounded-full border border-hairline bg-paper px-5 text-sm font-medium transition-colors hover:border-foreground"
            >
              {cat.title}
            </Link>
          ))}
        </div>
      </PageHeading>

      <Suspense
        fallback={
          <div className="container-x py-12">
            <ProductGridSkeleton />
          </div>
        }
      >
        <ShopCatalog products={products} />
      </Suspense>
    </main>
  );
}
