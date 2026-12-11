"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { useStore } from "@/components/store-provider";
import { MaterialBackdrop } from "@/components/ui/material";
import { looks, type LookPin } from "@/data/looks";
import { effectivePrice, formatINR, productById } from "@/data/products";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const AUTOPLAY_MS = 6000;

export function TryTheLook() {
  const reduced = useReducedMotion();
  const { addItem } = useCart();
  const { notify } = useStore();

  const [activeIndex, setActiveIndex] = useState(2); // Start on 03 Studio Day
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const dragRef = useRef<{ startX: number; dragged: boolean } | null>(null);

  const totalLooks = looks.length;
  const activeLook = looks[activeIndex];
  const autoAdvanceActive = isPlaying && !reduced && !isPausedByHover && selectedPinId === null;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % totalLooks) + totalLooks) % totalLooks);
      setSelectedPinId(null);
    },
    [totalLooks],
  );

  const step = useCallback(
    (delta: number) => {
      goTo(activeIndex + delta);
    },
    [activeIndex, goTo],
  );

  useEffect(() => {
    if (!autoAdvanceActive) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalLooks);
      setSelectedPinId(null);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoAdvanceActive, totalLooks]);

  const activePin: LookPin | undefined = activeLook.pins.find((p) => p.productId === selectedPinId);
  const activeProduct = activePin ? productById(activePin.productId) : undefined;

  const handleAddPiece = (productId: string) => {
    const product = productById(productId);
    if (!product) return;
    const variant = product.variants[0];
    const availableSize = variant?.sizes.find((s) => s.inStock)?.size;
    if (!variant || !availableSize) {
      notify(`${product.name} is currently out of stock`);
      return;
    }
    addItem({
      productId: product.id,
      colour: variant.colour.name,
      size: availableSize,
    });
    notify(`Added ${product.name} (${availableSize}) to bag`);
  };

  return (
    <section
      id="try-the-look"
      aria-labelledby="try-the-look-heading"
      className="section-y relative overflow-hidden border-y border-hairline bg-paper"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && selectedPinId) {
          setSelectedPinId(null);
        }
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <MaterialBackdrop material="canvas" />
      </div>

      {/* Header */}
      <div className="container-x relative z-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-muted">Editorial Lookbook</p>
          <h2 id="try-the-look-heading" className="text-display-l mt-2">
            Try the Look.
          </h2>
          <p className="text-editorial mt-2 text-lg text-muted md:text-xl">
            Six looks, styled head to toe. Tap a pin to see the piece.
          </p>
        </div>

        <Link
          href={`/looks/${activeLook.slug}`}
          className="link-underline inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground"
        >
          Shop Look {activeLook.number} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {/* 3D Depth Carousel Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Styled looks"
        tabIndex={0}
        className="relative mx-auto mt-8 h-[460px] max-w-[1600px] select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:h-[520px] md:mt-10 md:h-[600px]"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button, a")) return;
          dragRef.current = { startX: e.clientX, dragged: false };
        }}
        onPointerMove={(e) => {
          const state = dragRef.current;
          if (!state || !e.buttons) return;
          const delta = e.clientX - state.startX;
          if (Math.abs(delta) > 40) {
            state.dragged = true;
            state.startX = e.clientX;
            step(delta < 0 ? 1 : -1);
          }
        }}
        onPointerUp={() => {
          if (dragRef.current) {
            const wasDragged = dragRef.current.dragged;
            window.setTimeout(() => {
              dragRef.current = null;
            }, wasDragged ? 50 : 0);
          }
        }}
        onPointerCancel={() => {
          dragRef.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          }
        }}
      >
        {looks.map((look, i) => {
          // Shortest signed circular distance in [-2, 3]
          const raw = i - activeIndex;
          const d = ((raw + totalLooks + Math.floor(totalLooks / 2)) % totalLooks) - Math.floor(totalLooks / 2);
          const depth = Math.abs(d);
          const isCenter = d === 0;

          const scale = depth === 0 ? 1 : depth === 1 ? 0.8 : depth === 2 ? 0.62 : 0.46;
          const translatePercent = d === 0 ? 0 : d * (depth === 1 ? 84 : depth === 2 ? 152 : 190);
          const opacity = depth === 0 ? 1 : depth === 1 ? 0.86 : depth === 2 ? 0.52 : 0.14;
          const blurPx = depth === 0 ? 0 : depth === 1 ? 1.5 : depth === 2 ? 3.5 : 6;
          const zIndex = 20 - depth * 5;

          return (
            <div
              key={look.slug}
              aria-hidden={!isCenter}
              className={`absolute top-2 left-1/2 h-[410px] w-[250px] sm:h-[465px] sm:w-[290px] md:h-[540px] md:w-[340px] ${
                reduced ? "" : "transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
              }`}
              style={{
                transform: `translateX(calc(-50% + ${translatePercent}%)) scale(${scale})`,
                opacity,
                filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
                zIndex,
              }}
            >
              {/* Ground shadow under each model frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 left-1/2 h-7 w-[82%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(23,23,23,0.22)_0%,transparent_72%)]"
              />

              <div
                className={`relative h-full w-full overflow-hidden rounded-3xl border bg-sand ${
                  isCenter ? "border-foreground/15 shadow-lg" : "border-hairline cursor-pointer"
                }`}
                onClick={() => {
                  if (dragRef.current?.dragged) return;
                  if (!isCenter) {
                    goTo(i);
                  } else if (selectedPinId) {
                    setSelectedPinId(null);
                  }
                }}
              >
                <Image
                  src={look.image}
                  alt={look.imageAlt}
                  fill
                  sizes="(min-width: 768px) 340px, 260px"
                  className="object-cover object-top"
                  priority={isCenter}
                />

                {/* Subtle top number badge on center look */}
                {isCenter && (
                  <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-paper/90 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-foreground backdrop-blur-sm">
                    Look {look.number}
                  </span>
                )}

                {/* Interactive Pins (only on active center look) */}
                {isCenter &&
                  look.pins.map((pin) => {
                    const piece = productById(pin.productId);
                    if (!piece) return null;
                    const isPinOpen = selectedPinId === pin.productId;

                    return (
                      <button
                        key={pin.productId}
                        type="button"
                        aria-label={`Inspect ${piece.name}`}
                        aria-expanded={isPinOpen}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPinId((prev) => (prev === pin.productId ? null : pin.productId));
                        }}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`group absolute z-20 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border shadow-md transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                          isPinOpen
                            ? "border-foreground bg-foreground text-background scale-110"
                            : "border-foreground/20 bg-paper/95 text-foreground backdrop-blur-sm"
                        }`}
                      >
                        {!isPinOpen && !reduced && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 animate-ping rounded-full bg-paper/70 opacity-60"
                          />
                        )}
                        <Plus
                          className={`relative size-3.5 transition-transform duration-200 ${
                            isPinOpen ? "rotate-45" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
              </div>
            </div>
          );
        })}

        {/* Active Piece Popover Card */}
        {activeProduct && activePin && (
          <div
            role="dialog"
            aria-label={activeProduct.name}
            className="absolute bottom-4 left-1/2 z-30 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-hairline bg-paper/95 p-3.5 shadow-xl backdrop-blur-md md:bottom-auto md:top-1/2 md:left-[calc(50%+190px)] md:w-72 md:translate-x-0 md:-translate-y-1/2"
          >
            <div className="flex items-start gap-3">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                <Image
                  src={activeProduct.variants[0]?.images[0] ?? "/images/placeholder.webp"}
                  alt={activeProduct.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted">
                    {activeProduct.subcategory}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPinId(null)}
                    aria-label="Close piece details"
                    className="-mr-1 -mt-1 rounded-full p-1 text-muted transition-colors hover:bg-sand hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="font-display text-base font-semibold leading-tight text-foreground truncate">
                  {activeProduct.name}
                </h3>

                <p className="mt-1 text-sm font-semibold text-foreground">
                  {formatINR(effectivePrice(activeProduct))}
                </p>

                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddPiece(activeProduct.id)}
                    className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground px-3 text-xs font-medium text-background transition-colors hover:bg-foreground/85"
                  >
                    <ShoppingBag className="size-3" aria-hidden="true" />
                    Add to bag
                  </button>
                  <Link
                    href={`/product/${activeProduct.slug}`}
                    className="inline-flex h-8 items-center justify-center rounded-full border border-hairline bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-sand"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls Bar */}
      <div className="container-x relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3 md:gap-5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous look"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>

          <div role="tablist" aria-label="Select look" className="flex items-start gap-2 md:gap-3">
            {looks.map((look, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={look.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Look ${look.number}: ${look.title}`}
                  onClick={() => goTo(i)}
                  className={`group flex flex-col items-start text-left transition-all duration-300 ${
                    isActive ? "w-36 sm:w-44 md:w-52" : "w-7 sm:w-9 md:w-12"
                  }`}
                >
                  <span className="relative block h-[2px] w-full overflow-hidden bg-hairline">
                    {isActive && (
                      <span
                        key={`${look.slug}-${autoAdvanceActive ? "play" : "pause"}`}
                        className={`block h-full bg-foreground ${
                          autoAdvanceActive ? "animate-[progress_6s_linear_forwards]" : "w-full"
                        }`}
                      />
                    )}
                  </span>
                  <span
                    className={`mt-2 block truncate text-xs transition-colors ${
                      isActive
                        ? "font-medium text-foreground"
                        : "text-muted group-hover:text-foreground"
                    }`}
                  >
                    <span className="tabular-nums">{look.number}</span>
                    {isActive && <span className="ml-2">{look.title}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause lookbook autoplay" : "Play lookbook autoplay"}
            className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand"
          >
            {isPlaying && !reduced ? (
              <Pause className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next look"
            className="inline-flex size-10 items-center justify-center rounded-full border border-hairline bg-paper text-foreground transition-colors hover:bg-sand"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
