import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { NewInShortcuts } from "@/components/shop/new-in-shortcuts";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { campaignOfTheMonth } from "@/data/campaigns";
import { products } from "@/data/products";

export const metadata = {
  title: "New In | OFFRACK",
  description: "Fresh additions. New perspectives. Explore the latest small-run arrivals from OFFRACK.",
};

export default function NewInPage() {
  const campaign = campaignOfTheMonth;

  return (
    <main className="paper-grain flex-1">
      <section className="border-b border-hairline bg-paper pt-4 pb-2 md:pt-6 md:pb-16">
        <div className="container-x">
          <Breadcrumbs className="hidden md:block" items={[{ label: "Home", href: "/" }, { label: "New In" }]} />

          <div className="relative grid grid-cols-1 items-center md:mt-8 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-6">
              <p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase md:text-xs">Latest arrivals</p>
              <h1 className="text-display-xl mt-2">New In</h1>
              <p className="text-editorial mt-4 hidden md:block md:text-2xl text-foreground md:text-3xl">
                Fresh additions. New perspectives.
              </p>
              <p className="text-body-l mt-4 hidden md:block max-w-md text-pretty text-muted">
                Every piece sorted by arrival date—small runs straight off the studio rail.
              </p>

              <Suspense fallback={<div className="mt-4 h-[50px] md:mt-7 md:h-10" />}>
                <NewInShortcuts />
              </Suspense>
            </div>

            <div className="absolute top-0 right-0 grid w-[min(43vw,174px)] grid-cols-3 gap-1 md:static md:col-span-6 md:w-auto md:grid-cols-12 md:gap-3">
              <div className="relative aspect-[2/3] md:aspect-[4/5] overflow-hidden rounded-lg bg-sand md:col-span-8 md:rounded-3xl">
                <Image
                  src="/images/editorial/track-jacket.webp"
                  alt="A red track jacket with white stripes and a black beanie"
                  fill
                  preload
                  sizes="(min-width: 768px) 32vw, 14vw"
                  className="object-contain md:object-cover"
                />
              </div>
              <div className="contents md:col-span-4 md:flex md:flex-col md:gap-3">
                <div className="relative flex-1 overflow-hidden rounded-lg bg-sand md:rounded-2xl">
                  <Image
                    src="/images/collection/racing-cap.jpg"
                    alt="Embroidered racing cap with contrast stitching"
                    fill
                    sizes="(min-width: 768px) 16vw, 14vw"
                    className="object-contain md:object-cover"
                  />
                </div>
                <div className="relative flex-1 overflow-hidden rounded-lg bg-sand md:rounded-2xl">
                  <Image
                    src="/images/editorial/wrap-shades.webp"
                    alt="Dark wraparound shades with a white hoodie"
                    fill
                    sizes="(min-width: 768px) 16vw, 14vw"
                    className="object-contain md:object-cover"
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
            <div className="relative aspect-[2/3] md:aspect-[16/11] overflow-hidden rounded-3xl bg-sand">
              <Image
                src={campaign.image}
                alt={campaign.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-contain md:object-cover object-top"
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
