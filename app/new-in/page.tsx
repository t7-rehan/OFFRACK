import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { campaignOfTheMonth } from "@/data/campaigns";
import { products } from "@/data/products";

export const metadata = {
  title: "New In | OFFRACK",
  description: "Fresh additions. New perspectives. Explore the latest small-run arrivals from OFFRACK.",
};

const shortcuts = [
  { label: "Women's", href: "/new-in?gender=women" },
  { label: "Men's", href: "/new-in?gender=men" },
  { label: "Unisex", href: "/new-in?gender=unisex" },
  { label: "Accessories", href: "/new-in?category=accessories" },
];

export default function NewInPage() {
  const campaign = campaignOfTheMonth;

  return (
    <main className="paper-grain flex-1">
      <section className="border-b border-hairline bg-paper pt-6 pb-12 md:pb-16">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "New In" }]} />

          <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Latest arrivals</p>
              <h1 className="text-display-xl mt-2">New In</h1>
              <p className="text-editorial mt-4 text-2xl text-foreground md:text-3xl">
                Fresh additions. New perspectives.
              </p>
              <p className="text-body-l mt-4 max-w-md text-pretty text-muted">
                Every piece sorted by arrival date—small runs straight off the studio rail.
              </p>

              <div className="mt-7 flex flex-wrap gap-2" aria-label="Category shortcuts">
                <Link
                  href="/new-in"
                  className="inline-flex h-10 items-center rounded-full border border-foreground bg-foreground px-5 text-sm font-medium text-background"
                >
                  All New
                </Link>
                {shortcuts.map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    className="inline-flex h-10 items-center rounded-full border border-hairline bg-paper px-5 text-sm font-medium transition-colors hover:border-foreground"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-3 md:col-span-6">
              <div className="relative col-span-8 aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
                <Image
                  src="/images/collection/graphic-track-jacket.jpg"
                  alt="White zip-front track jacket with black sleeve stripes and a dragon print"
                  fill
                  preload
                  sizes="(min-width: 768px) 32vw, 66vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-3">
                <div className="relative flex-1 overflow-hidden rounded-2xl bg-sand">
                  <Image
                    src="/images/collection/racing-cap.jpg"
                    alt="Embroidered racing cap with contrast stitching"
                    fill
                    sizes="(min-width: 768px) 16vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative flex-1 overflow-hidden rounded-2xl bg-sand">
                  <Image
                    src="/images/collection/blue-lens-shades.jpg"
                    alt="Black rectangular sunglasses with blue lenses"
                    fill
                    sizes="(min-width: 768px) 16vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="container-x py-12">
            <ProductGridSkeleton />
          </div>
        }
      >
        <ShopCatalog products={products} defaultSort="newest" />
      </Suspense>

      <section aria-labelledby="featured-drop-heading" className="border-t border-hairline bg-cloud py-14 md:py-20">
        <div className="container-x grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl bg-sand">
              <Image
                src={campaign.image}
                alt={campaign.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-butter px-3.5 py-1 text-xs font-semibold tracking-[0.14em] uppercase">
              Featured Drop · Collection {campaign.collectionNumber}
            </p>
            <h2 id="featured-drop-heading" className="text-display-l mt-4 text-balance">
              {campaign.headline}
            </h2>
            <p className="text-body-l mt-4 max-w-lg text-pretty text-muted">{campaign.copy}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/collections/${campaign.slug}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                Explore Collection <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-1.5 rounded-full border border-hairline bg-paper px-6 text-sm font-medium transition-colors hover:border-foreground"
              >
                Shop full rack <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
