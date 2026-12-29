"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { PanelDialog } from "@/components/panel-dialog";
import { useStore } from "@/components/store-provider";
import { useCart } from "@/components/cart-context";
import { effectivePrice, formatINR, primaryImage, productById } from "@/data/products";

export function BagDrawer() {
  const { panel, closePanel } = useStore();
  const { items: lines, count, subtotal, updateQty: setQty, removeItem: removeLine } = useCart();

  return (
    <PanelDialog
      open={panel === "bag"}
      onClose={closePanel}
      label="Shopping bag"
      variant="drawer"
      className="panel-rounded"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b px-4 py-3 md:px-6 md:py-5">
          <h2 className="text-display-s">
            Your bag <span className="text-muted tabular-nums">({count})</span>
          </h2>
          <button
            type="button"
            onClick={closePanel}
            aria-label="Close bag"
            className="flex size-11 items-center justify-center rounded-full bg-sand hover:bg-hairline"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-6">
            <p className="text-display-m text-balance">Nothing here yet.</p>
            <p className="text-muted">Add a piece or two and it will wait for you here.</p>
            <Link
              href="/new-in"
              onClick={closePanel}
              className="inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
            >
              Shop New In
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto overscroll-contain px-4 md:px-6">
              {lines.map((line) => {
                const product = productById(line.productId);
                if (!product) return null;
                return (
                  <li key={line.key} className="flex gap-3 py-4 md:gap-4 md:py-5">
                    <div className="relative h-24 w-[22%] shrink-0 md:w-24 overflow-hidden rounded-xl bg-sand">
                      <Image src={primaryImage(product)} alt="" fill sizes="96px" className="object-contain md:object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link href={`/product/${product.slug}`} onClick={closePanel} className="link-underline font-medium">
                            {product.name}
                          </Link>
                          <p className="text-caption">
                            {line.colour} / {line.size} · {formatINR(effectivePrice(product))} each
                          </p>
                        </div>
                        <p className="shrink-0 text-sm tabular-nums">{formatINR(effectivePrice(product) * line.qty)}</p>
                      </div>
                      <div className="mt-auto flex flex-wrap items-center justify-between">
                        <div className="flex items-center rounded-full border">
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex size-10 items-center justify-center rounded-full hover:bg-sand"
                          >
                            <Minus className="size-4" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex size-10 items-center justify-center rounded-full hover:bg-sand"
                          >
                            <Plus className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          className="link-underline h-10 text-sm text-muted hover:text-foreground"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t px-4 py-3 md:px-6 md:py-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Delivery</span>
                  <span className="text-muted">Calculated at checkout</span>
                </div>
                <div className="flex items-center justify-between border-t border-hairline pt-2 font-medium">
                  <span>Total</span>
                  <span className="text-display-s tabular-nums">{formatINR(subtotal)}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={closePanel}
                  className="flex h-13 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85"
                >
                  Proceed to checkout
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/bag"
                    onClick={closePanel}
                    className="flex h-11 items-center justify-center rounded-full border border-hairline bg-paper text-sm font-medium transition-colors hover:border-foreground"
                  >
                    View bag
                  </Link>
                  <Link
                    href="/shop"
                    onClick={closePanel}
                    className="flex h-11 items-center justify-center rounded-full border border-hairline bg-paper text-sm font-medium transition-colors hover:border-foreground"
                  >
                    Continue shopping
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </PanelDialog>
  );
}
