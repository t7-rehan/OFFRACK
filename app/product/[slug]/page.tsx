import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductDetail } from "@/components/product/product-detail";
import { anySubcategoryLabel, shopCategoryById } from "@/data/categories";
import { productBySlug, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | OFFRACK`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const segmentId = product.category === "accessories" ? "accessories" : product.gender;
  const segment = shopCategoryById(segmentId);
  const subLabel = anySubcategoryLabel(product.subcategory);

  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category && p.gender === product.gender),
    )
    .slice(0, 4);

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(segment ? [{ label: segment.title, href: segment.href }] : []),
            { label: subLabel, href: segment ? `${segment.href}/${product.subcategory}` : "/shop" },
            { label: product.name },
          ]}
        />
      </div>

      <ProductDetail product={product} related={related} />
    </main>
  );
}
