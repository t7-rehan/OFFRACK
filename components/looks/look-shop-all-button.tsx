"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { useStore } from "@/components/store-provider";
import { effectivePrice, formatINR, primaryImage, type Product } from "@/data/products";

export function LookPieces({ lookTitle, items, stylingOnly }: { lookTitle: string; items: Product[]; stylingOnly: boolean }) {
  const { addItem } = useCart();
  const { notify, openPanel } = useStore();
  const [choices, setChoices] = useState<Record<string, { colour: string; size: string }>>({});
  const total = items.reduce((sum, item) => sum + effectivePrice(item), 0);
  const selections = items.map((item) => {
    const colour = item.variants.length === 1 ? item.variants[0].colour.name : choices[item.id]?.colour ?? "";
    const variant = item.variants.find((option) => option.colour.name === colour) ?? item.variants[0];
    const size = variant.sizes.length === 1 ? variant.sizes[0].size : choices[item.id]?.size ?? "";
    return { item, variant, colour, size };
  });
  const ready = selections.every(({ colour, variant, size }) =>
    colour && variant.sizes.some((option) => option.inStock && option.size === size)
  );

  function addLook() {
    for (const { item, variant, size } of selections) {
      addItem({ productId: item.id, colour: variant.colour.name, size });
    }
    notify(`Added ${items.length} pieces from ${lookTitle} to bag`);
    openPanel("bag");
  }

  return (
    <div className="mt-7">
      {selections.map(({ item, variant, colour, size }, index) => (
        <div key={item.id}>
          {(index === 0 || (index === 1 && !stylingOnly)) && (
            <h2 className="mt-5 mb-2 text-xs font-semibold tracking-wider uppercase">
              {stylingOnly ? "Shop similar pieces" : index === 0 ? "Featured piece" : "Style it with"}
            </h2>
          )}
          <div className="flex items-center gap-3 border-t border-hairline py-3 sm:gap-4">
            <Link href={`/product/${item.slug}`} tabIndex={-1} aria-hidden="true"
              className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-xl bg-cloud lg:w-20">
              <Image src={primaryImage(item)} fill sizes="80px" alt="" className="object-contain md:object-cover object-top" />
            </Link>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-x-2 text-sm">
                <Link href={`/product/${item.slug}`} className="font-semibold hover:underline">{item.name}</Link>
                <span>{formatINR(effectivePrice(item))}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                {item.variants.length > 1 ? (
                  <select aria-label={`Colour for ${item.name}`} value={colour}
                    className="h-11 rounded-full border bg-paper px-3 md:h-9"
                    onChange={(event) => setChoices({ ...choices, [item.id]: { colour: event.target.value, size } })}>
                    <option value="" disabled>Colour</option>
                    {item.variants.map((option) => (
                      <option key={option.colour.name} value={option.colour.name}>{option.colour.name}</option>
                    ))}
                  </select>
                ) : <span className="text-muted">{variant.colour.name}</span>}
                {variant.sizes.length > 1 ? (
                  <select aria-label={`Size for ${item.name}`} value={size}
                    className="h-11 rounded-full border bg-paper px-3 md:h-9"
                    onChange={(event) => setChoices({ ...choices, [item.id]: { colour, size: event.target.value } })}>
                    <option value="" disabled>Size</option>
                    {variant.sizes.map((option) => (
                      <option key={option.size} disabled={!option.inStock}>{option.size}</option>
                    ))}
                  </select>
                ) : <span className="text-muted">{variant.sizes[0].inStock ? "One size" : "Sold out"}</span>}
              </div>
            </div>
          </div>
        </div>
      ))}
      <button type="button" disabled={!ready} onClick={addLook}
        className="mt-4 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-foreground px-3 text-sm font-semibold text-background transition-colors enabled:hover:bg-cobalt disabled:opacity-60">
        <ShoppingBag size={17} aria-hidden="true" />
        {ready ? "Add all to bag" : "Choose options"} · {formatINR(total)}
      </button>
    </div>
  );
}
