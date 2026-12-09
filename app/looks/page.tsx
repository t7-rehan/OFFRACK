import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { LookShopAllButton } from "@/components/looks/look-shop-all-button";
import { looks } from "@/data/looks";
import { effectivePrice, formatINR, primaryImage, productById, type Product } from "@/data/products";

export const metadata = {
  title: "Looks | OFFRACK",
  description: "Styled editorial looks photographed on set. Shop individual pieces or the full outfit.",
};

export default function LooksPage() {
  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Looks" }]} />
      </div>

      <PageHeading
        title="Looks"
        eyebrow="Editorial Lookbook"
        description="Six styled uniforms photographed on set. Every frame breaks down into the exact pieces from the rack."
      />

      <div className="container-x divide-y divide-hairline">
        {looks.map((look, index) => {
          const items = look.productIds
            .map((id) => productById(id))
            .filter((p): p is Product => Boolean(p));
          const reverse = index % 2 === 1;

          return (
            <section
              key={look.slug}
              id={look.slug}
              aria-labelledby={`look-${look.slug}`}
              className="py-12 md:py-16"
            >
              <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                  <Link
                    href={`/looks/${look.slug}`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-sand"
                  >
                    <Image
                      src={look.image}
                      alt={look.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-paper/90 px-3.5 py-1 text-xs font-semibold tracking-widest tabular-nums backdrop-blur">
                      LOOK {look.number}
                    </span>
                  </Link>
                </div>

                <div className={`flex flex-col lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                      Look {look.number}
                    </span>
                    <Link
                      href={`/looks/${look.slug}`}
                      className="link-underline inline-flex items-center gap-1 text-xs font-medium"
                    >
                      Open editorial <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <h2 id={`look-${look.slug}`} className="text-display-l mt-2">
                    {look.title}
                  </h2>
                  <p className="text-body-l mt-3 max-w-lg text-pretty text-muted">{look.description}</p>

                  <div className="mt-6">
                    <LookShopAllButton lookTitle={look.title} productIds={look.productIds} />
                  </div>

                  <div className="mt-8 border-t border-hairline pt-6">
                    <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                      In this frame ({items.length})
                    </p>
                    <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
                      {items.map((product) => (
                        <li key={product.id} className="flex items-center gap-4 py-3.5">
                          <Link
                            href={`/product/${product.slug}`}
                            className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-xl bg-sand"
                          >
                            <Image
                              src={primaryImage(product)}
                              alt={product.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link href={`/product/${product.slug}`} className="link-underline block truncate text-sm font-medium">
                              {product.name}
                            </Link>
                            <p className="text-caption mt-0.5 text-muted tabular-nums">
                              {formatINR(effectivePrice(product))}
                            </p>
                          </div>
                          <Link
                            href={`/product/${product.slug}`}
                            className="inline-flex h-9 shrink-0 items-center rounded-full border border-hairline bg-paper px-4 text-xs font-medium transition-colors hover:border-foreground"
                          >
                            Shop
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
