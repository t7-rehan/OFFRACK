import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LookShopAllButton } from "@/components/looks/look-shop-all-button";
import { ProductGrid } from "@/components/product-grid";
import { lookBySlug, looks } from "@/data/looks";
import { productById, type Product } from "@/data/products";

export function generateStaticParams() {
  return looks.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = lookBySlug(slug);
  if (!look) return {};
  return {
    title: `${look.title} · Look ${look.number} | OFFRACK`,
    description: look.description,
  };
}

export default async function LookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = lookBySlug(slug);
  if (!look) notFound();

  const items = look.productIds
    .map((id) => productById(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Looks", href: "/looks" },
            { label: look.title },
          ]}
        />
      </div>

      <section className="container-x py-10 md:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
              <Image
                src={look.image}
                alt={look.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Look {look.number}</p>
            <h1 className="text-display-xl mt-2">{look.title}</h1>
            <p className="text-body-l mt-4 max-w-lg text-pretty text-muted">{look.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LookShopAllButton lookTitle={look.title} productIds={look.productIds} />
              <Link
                href="/looks"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-hairline bg-paper px-5 text-sm font-medium transition-colors hover:border-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                All looks
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-12">
          <h2 className="text-display-m mb-8">Pieces in this look</h2>
          <ProductGrid products={items} />
        </div>
      </section>
    </main>
  );
}
