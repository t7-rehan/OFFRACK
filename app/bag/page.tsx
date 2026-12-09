"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { useCart } from "@/components/cart-context";
import { effectivePrice, formatINR, primaryImage, productById } from "@/data/products";

export default function BagPage() {
  const { items, count, subtotal, updateQty, removeItem } = useCart();

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag" }]} />
      </div>

      <PageHeading
        title={`Your Bag (${count})`}
        eyebrow="Shopping Bag"
        description="Review your selected pieces before heading to our prototype checkout."
      />

      <div className="container-x py-10 md:py-14">
        {items.length === 0 ? (
          <EmptyState
            title="Your bag is empty."
            description="Add pieces from the rack and they will wait for you here."
            actionLabel="Continue shopping"
            actionHref="/shop"
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            <ul className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
              {items.map((line) => {
                const product = productById(line.productId);
                if (!product) return null;
                const unitPrice = effectivePrice(product);
                return (
                  <li key={line.key} className="flex gap-5 py-6">
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl bg-sand sm:w-28"
                    >
                      <Image src={primaryImage(product)} alt={product.name} fill sizes="112px" className="object-cover" />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link href={`/product/${product.slug}`} className="link-underline text-base font-medium">
                            {product.name}
                          </Link>
                          <p className="text-caption mt-1 text-muted">
                            {line.colour} · Size {line.size}
                          </p>
                          <p className="text-caption mt-1 text-muted tabular-nums">
                            Unit price: {formatINR(unitPrice)}
                          </p>
                        </div>
                        <p className="text-base font-medium tabular-nums">{formatINR(unitPrice * line.qty)}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-hairline bg-paper">
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, line.qty - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex size-10 items-center justify-center rounded-full hover:bg-sand"
                          >
                            <Minus className="size-4" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, line.qty + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex size-10 items-center justify-center rounded-full hover:bg-sand"
                          >
                            <Plus className="size-4" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(line.key)}
                          className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-muted transition-colors hover:bg-sand hover:text-foreground"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside aria-label="Order summary" className="lg:col-span-4">
              <div className="rounded-3xl border border-hairline bg-cloud p-6 md:p-8">
                <h2 className="text-display-s">Order summary</h2>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Subtotal</dt>
                    <dd className="font-medium tabular-nums">{formatINR(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Delivery</dt>
                    <dd className="text-muted">Calculated at checkout</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-hairline pt-3 text-base font-semibold">
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatINR(subtotal)}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/checkout"
                    className="flex h-13 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85"
                  >
                    Proceed to checkout
                  </Link>
                  <Link
                    href="/shop"
                    className="flex h-12 w-full items-center justify-center rounded-full border border-hairline bg-paper text-sm font-medium transition-colors hover:border-foreground"
                  >
                    Continue shopping
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
