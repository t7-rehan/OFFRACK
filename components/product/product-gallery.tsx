"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type ProductGalleryProps = {
  images: string[];
  productName: string;
};

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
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

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightboxOpen, images.length]);

  const current = images[activeIndex] ?? images[0] ?? "";

  return (
    <div className="flex flex-col gap-3">
      <div
        className="group relative aspect-[4/5] max-h-[50svh] touch-pan-y overflow-hidden rounded-2xl md:max-h-none md:rounded-3xl bg-sand"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {current && (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zoom ${productName} image`}
            className="relative block size-full cursor-zoom-in"
          >
            <Image
              src={current}
              alt={`${productName} — view ${activeIndex + 1}`}
              fill
              preload
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </button>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open full-screen image zoom"
          className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-paper/90 backdrop-blur transition-colors hover:bg-paper"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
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
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && current && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} zoomed view`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom"
            className="absolute top-5 right-5 z-10 flex size-11 items-center justify-center rounded-full bg-paper text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
                }}
                aria-label="Previous image"
                className="absolute left-5 z-10 flex size-11 items-center justify-center rounded-full bg-paper text-foreground"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) => (prev + 1) % images.length);
                }}
                aria-label="Next image"
                className="absolute right-5 z-10 flex size-11 items-center justify-center rounded-full bg-paper text-foreground"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="relative h-[82dvh] w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={current} alt={productName} fill sizes="90vw" className="object-contain" />
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
