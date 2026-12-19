"use client";

import type { ProductVariant } from "@/data/products";

type VariantSelectorsProps = {
  variants: ProductVariant[];
  selectedColour: string;
  selectedSize: string;
  onSelectColour: (colourName: string) => void;
  onSelectSize: (size: string) => void;
};

export function VariantSelectors({
  variants,
  selectedColour,
  selectedSize,
  onSelectColour,
  onSelectSize,
}: VariantSelectorsProps) {
  const activeVariant = variants.find((v) => v.colour.name === selectedColour) ?? variants[0];
  const sizes = activeVariant?.sizes ?? [];

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div>
        <p className="text-xs font-semibold tracking-wider uppercase">
          Colour: <span className="font-normal text-muted">{selectedColour}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2.5" role="group" aria-label="Colour options">
          {variants.map((variant) => {
            const active = variant.colour.name === selectedColour;
            return (
              <button
                key={variant.colour.name}
                type="button"
                onClick={() => onSelectColour(variant.colour.name)}
                aria-pressed={active}
                aria-label={variant.colour.name}
                title={variant.colour.name}
                className={`size-11 md:size-9 rounded-full border transition-transform ${
                  active ? "scale-105 ring-2 ring-foreground ring-offset-2" : "border-foreground/25 hover:scale-105"
                }`}
                style={{ backgroundColor: variant.colour.hex }}
              />
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold tracking-wider uppercase">
          Size: <span className="font-normal text-muted">{selectedSize || "Select"}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Size options">
          {sizes.map((option) => {
            const active = option.size === selectedSize;
            return (
              <button
                key={option.size}
                type="button"
                disabled={!option.inStock}
                onClick={() => onSelectSize(option.size)}
                aria-pressed={active}
                className={`h-11 min-w-11 rounded-full border px-3 md:min-w-12 md:px-4 text-sm font-medium transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-hairline bg-paper hover:border-foreground"
                } disabled:cursor-not-allowed disabled:opacity-35 disabled:line-through`}
              >
                {option.size}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
