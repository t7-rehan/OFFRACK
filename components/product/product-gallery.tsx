"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import { PanelDialog } from "@/components/panel-dialog";
import { ProductZoom } from "@/components/product/product-zoom";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [initialZoom, setInitialZoom] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setActiveIndex((prev) => (prev + 1) % images.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const imagesKey = images.join("|");
  const [prevImagesKey, setPrevImagesKey] = useState(imagesKey);
  if (imagesKey !== prevImagesKey) {
    setPrevImagesKey(imagesKey);
    setActiveIndex(0);
  }

  const current = images[activeIndex] ?? images[0] ?? "";

  return (
    <div className="flex flex-col gap-3">
      <div
        className="group relative mx-auto w-fit max-w-full md:aspect-[4/5] md:w-full touch-pan-y overflow-hidden rounded-2xl md:rounded-3xl bg-sand"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {current && (
          <button
            type="button"
            onClick={() => setInitialZoom(1)}
            aria-haspopup="dialog"
            aria-label={`Zoom ${productName} image`}
            className="relative block max-w-full cursor-zoom-in md:size-full"
          >
            <Image
              src={current}
              alt={`${productName} — view ${activeIndex + 1}`}
              width={1200}
              height={1500}
              preload
              sizes="(min-width: 1024px) 48vw, calc(100vw - 32px)"
              className="h-auto max-h-[66svh] w-auto max-w-full object-contain transition-transform duration-500 ease-out md:absolute md:inset-0 md:size-full md:max-h-none md:object-cover md:group-hover:scale-[1.02]"
            />
          </button>
        )}

        <button
          type="button"
          onClick={() => setInitialZoom(2)}
          aria-haspopup="dialog"
          className="absolute right-3 bottom-3 md:top-4 md:right-4 md:bottom-auto inline-flex h-11 items-center gap-2 rounded-full bg-paper/95 px-4 text-sm font-medium shadow-sm transition-colors hover:bg-butter"
        >
          <ZoomIn className="size-4" aria-hidden="true" />
          Zoom in
        </button>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1} of ${productName}`}
              aria-pressed={idx === activeIndex}
              className={`relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl border transition-all ${
                idx === activeIndex
                  ? "border-foreground ring-2 ring-foreground/20"
                  : "border-hairline opacity-75 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-contain" />
            </button>
          ))}
        </div>
      )}

      {initialZoom !== null && current && (
        <PanelDialog open variant="full" label={`${productName} zoomed view`}
          className="overflow-hidden bg-transparent! pb-0!"
          onClose={() => setInitialZoom(null)}>
          <ProductZoom
            key={current}
            src={current}
            productName={productName}
            initialScale={initialZoom}
            onClose={() => setInitialZoom(null)}
            onNavigate={images.length > 1 ? (step) => {
              setInitialZoom(1);
              setActiveIndex((index) => (index + step + images.length) % images.length);
            } : undefined}
          />
        </PanelDialog>
      )}
    </div>
  );
}
