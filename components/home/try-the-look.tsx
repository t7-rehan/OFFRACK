"use client";

import { useId, useRef, useState, type CSSProperties, type TransitionEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { useStore } from "@/components/store-provider";
import { cutoutLooks, type CutoutLook } from "@/data/cutout-looks";
import { effectivePrice, formatINR, productById } from "@/data/products";
import { useInView } from "@/lib/use-in-view";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import styles from "./try-the-look.module.css";

const collections = ["Men", "Women"] as const;
type Collection = (typeof collections)[number];
const wrap = (index: number, count: number) => ((index % count) + count) % count;
const travelMs = 620;

function startExposure(event: TransitionEvent<HTMLDivElement>, destination: number) {
  if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
  const figure = event.currentTarget;
  if (figure.dataset.zoom || window.matchMedia("(max-width: 767px)").matches) return;
  const animation = figure.querySelector<SVGAnimateElement>("animate");
  const filter = animation?.closest("filter");
  const floor = figure.offsetParent;
  if (!animation || !filter || !floor) return;

  // Approximate a short horizontal camera exposure from the remaining screen travel.
  const distance = floor.clientWidth * Math.max(0.3, Math.abs(destination - 50) / 100);
  const peak = Math.min(8, distance * 11 / travelMs);
  animation.setAttribute("values", `0 0;${peak} 0;${peak * 0.35} 0;0 0;0 0`);
  figure.style.setProperty("--exposure", `url("#${filter.id}")`);
  animation.beginElement();
}

function finishExposure(event: TransitionEvent<HTMLDivElement>) {
  if (event.target === event.currentTarget && event.propertyName === "transform") {
    event.currentTarget.style.removeProperty("--exposure");
  }
}

export function TryTheLook() {
  const [collection, setCollection] = useState<Collection>("Men");
  const { ref, seen } = useInView<HTMLElement>("500px");

  return (
    <section ref={ref} id="try-the-look" aria-labelledby="try-the-look-heading" className={styles.lookbook}>
      <div className={`container-x ${styles.header}`}>
        <div>
          <h2 id="try-the-look-heading" className="text-display-l">
            Try the <span className="text-cobalt">Look.</span>
          </h2>
          <p>{cutoutLooks[collection].length} looks, styled head to toe. Select a look to explore the pieces.</p>
        </div>
        <div role="group" aria-label="Look collection" className={styles.collections}>
          {collections.map((name) => (
            <button key={name} type="button" aria-pressed={collection === name}
              aria-controls={`looks-${name}`} onClick={() => setCollection(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {collections.map((name) => (
        <div key={name} id={`looks-${name}`} hidden={collection !== name}>
          {seen && <LookCarousel collection={name} visible={collection === name} />}
        </div>
      ))}
    </section>
  );
}

function OutfitPhoto({ look, alt = "" }: { look: CutoutLook; alt?: string }) {
  const id = useId();
  const { studio, slug, width, height } = look;
  if (!studio) {
    return <Image src={`/images/lookbook/${slug}.webp`} alt={alt} fill unoptimized
      draggable={false} className="pointer-events-none object-contain" />;
  }

  // Use the same framing in the carousel and detail card, including on zoom.
  return (
    <svg viewBox={`${studio.left} ${studio.top} ${width} ${height}`}
      className="pointer-events-none size-full" role={alt ? "img" : undefined}
      aria-label={alt || undefined} aria-hidden={!alt}>
      <defs>
        <clipPath id={id}><path d={studio.outline} clipRule="evenodd" /></clipPath>
      </defs>
      <image href={`/images/editorial/${slug}.webp`} width="400" height={studio.photoHeight}
        preserveAspectRatio="none" clipPath={`url(#${id})`} />
    </svg>
  );
}

function PiecePreview({ look, pin, onClose, onAdded }: {
  look: CutoutLook;
  pin: CutoutLook["pins"][number];
  onClose: () => void;
  onAdded: () => void;
}) {
  const [fullLook, setFullLook] = useState(false);
  const { addItem } = useCart();
  const { notify } = useStore();
  const similar = pin.similarProductId ? productById(pin.similarProductId) : undefined;
  const focusY = Math.max(20, Math.min(80, pin.y));

  function addSimilarPiece() {
    if (!similar) return;
    const variant = similar.variants[0];
    const size = variant?.sizes.find((option) => option.inStock)?.size;
    if (!size) {
      notify(`${similar.name} is currently out of stock`);
      return;
    }
    addItem({ productId: similar.id, colour: variant.colour.name, size });
    onAdded();
    notify(`Added ${similar.name} (${size}) to bag`);
  }

  return (
    <div role="dialog" aria-label={pin.name}
      className="absolute bottom-4 left-1/2 z-30 max-h-[94%] w-[min(21rem,calc(100%-2rem))] -translate-x-1/2 overflow-y-auto rounded-2xl border border-hairline bg-paper p-3 shadow-xl md:top-1/2 md:right-[4%] md:bottom-auto md:left-auto md:w-[min(20rem,32vw)] md:translate-x-0 md:-translate-y-1/2">
      <button type="button" onClick={onClose} aria-label="Close piece details"
        className="absolute top-1 right-1 z-10 grid size-9 place-items-center rounded-full hover:bg-sand">
        <X size={16} aria-hidden="true" />
      </button>
      <div className="flex items-center gap-3">
        <div className="relative h-36 w-[40%] shrink-0 overflow-hidden rounded-xl bg-cloud">
          <div className="absolute top-1/2 left-1/2"
            style={{
              aspectRatio: `${look.width} / ${look.height}`,
              height: fullLook ? "96%" : "250%",
              transform: fullLook ? "translate(-50%, -50%)" : `translate(-${pin.x}%, -${focusY}%)`,
            }}>
            <OutfitPhoto look={look} alt={fullLook ? look.description : pin.name} />
          </div>
        </div>
        <div className="min-w-0">
          <p className="pr-5 text-xs text-muted">{look.title}</p>
          <h3 className="mt-1 font-display text-lg leading-tight font-semibold">{pin.name}</h3>
          <button type="button" className="mt-3 text-sm underline underline-offset-4"
            onClick={() => setFullLook(!fullLook)}>
            {fullLook ? "View detail" : "View full look"}
          </button>
        </div>
      </div>
      {similar && (
        <details className="mt-3 border-t border-hairline text-sm">
          <summary className="cursor-pointer pt-3 font-medium">Shop similar</summary>
          <div className="mt-2 flex items-center justify-between gap-2">
            <Link href={`/product/${similar.slug}`} className="underline underline-offset-2">
              {similar.name}
            </Link>
            <span>{formatINR(effectivePrice(similar))}</span>
          </div>
          <button type="button" onClick={addSimilarPiece}
            className="mt-2 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-foreground text-background">
            <ShoppingBag size={14} aria-hidden="true" /> Add to bag
          </button>
        </details>
      )}
    </div>
  );
}

function LookCarousel({ collection, visible }: { collection: Collection; visible: boolean }) {
  const looks = cutoutLooks[collection];
  // Repeat the collection around the back of the ring so both edges stay populated.
  const ring = [...looks, ...looks];
  const [position, setPosition] = useState(0);
  const [playPreference, setPlayPreference] = useState<boolean | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [pin, setPin] = useState<CutoutLook["pins"][number] | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [figureFocused, setFigureFocused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>();
  const playing = playPreference ?? !reduced;
  const advancing = playing && visible && inView && !zoomed && !figureFocused;
  const index = position % looks.length;

  function closeZoom() {
    setPin(null);
    setZoomed(false);
    stage.current?.focus({ preventScroll: true });
  }

  function closePiece() {
    setPin(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function move(delta: number) {
    setZoomed(false);
    setPin(null);
    if (stage.current?.contains(document.activeElement)) {
      stage.current.focus({ preventScroll: true });
    }
    setPosition((previous) => wrap(previous + delta, ring.length));
  }

  return (
    <section ref={ref} aria-label={`${collection}'s looks`} aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (pin) closePiece();
          else if (zoomed) closeZoom();
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div ref={stage} className={styles.stage} tabIndex={-1} role="group" aria-label="Outfit preview"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          suppressClick.current = false;
          if ((event.target as Element).closest('[role="dialog"], [data-control]')) return;
          pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        }}
        onPointerMove={(event) => {
          if (pointer.current?.id !== event.pointerId) return;
          const delta = event.clientX - pointer.current.x;
          if (Math.abs(delta) < Math.max(36, event.currentTarget.clientWidth * 0.06)) return;
          if (Math.abs(event.clientY - pointer.current.y) > Math.abs(delta)) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          suppressClick.current = true;
          pointer.current = null;
          move(delta > 0 ? -1 : 1);
        }}
        onPointerUp={() => { pointer.current = null; }}
        onPointerLeave={() => { if (!suppressClick.current) pointer.current = null; }}
        onPointerCancel={() => { pointer.current = null; }}
        onClickCapture={(event) => {
          if (event.detail && suppressClick.current) event.stopPropagation();
        }}
        onFocus={(event) => setFigureFocused(event.target !== event.currentTarget && event.target.matches(":focus-visible"))}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFigureFocused(false);
        }}
      >
        {ring.map((look, slot) => {
          const offset = wrap(slot - position + looks.length, ring.length) - looks.length;
          const depth = Math.abs(offset);
          if (depth > 3) return null;
          const { studio } = look;
          // Keep neighbours at the same distance as the collection grows.
          const angle = Math.max(-2, Math.min(2, offset)) * Math.PI / 4;
          const centered = depth === 0;
          const inspecting = centered && zoomed;
          const back = depth > 2;
          const destination = 50 + 46 * Math.sin(angle);
          const filterId = `look-motion-${collection}-${slot}`;
          return (
            <div key={slot} className={styles.figure} data-depth={depth} data-zoom={inspecting || undefined} aria-hidden={!centered}
              onTransitionRun={(event) => startExposure(event, destination)}
              onTransitionEnd={finishExposure}
              onTransitionCancel={finishExposure}
              style={{
                aspectRatio: `${look.width} / ${look.height}`,
                transform: `translate3d(calc(-50% + ${destination - 50}vw), ${inspecting ? 4.5 : -4 * (1 - Math.cos(angle)) / 0.87}%, 0) scale(${inspecting ? 1.14 : 0.875 ** depth})`,
                filter: `blur(${back ? 2.8 : depth * 0.95}px) brightness(${1 - Math.min(depth, 3) * 0.018})`,
                opacity: back ? 0 : zoomed && !centered ? 0.42 : 1,
                pointerEvents: back ? "none" : undefined,
                zIndex: 10 - depth,
                "--travel": `${travelMs}ms`,
                "--cutout": studio ? "none" : `url("/images/lookbook/${look.slug}.webp")`,
                "--shadow": studio ? "none" : `url("/images/lookbook/shadows/${look.slug}.webp")`,
              } as CSSProperties}>
              <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
                <defs>
                  <filter id={filterId} x="-25%" y="-5%" width="205%" height="115%" colorInterpolationFilters="sRGB">
                    <feGaussianBlur stdDeviation="0">
                      <animate attributeName="stdDeviation" begin="indefinite" dur={`${travelMs}ms`}
                        keyTimes="0;0.09;0.4;0.88;1" values="0 0;0 0;0 0;0 0;0 0" />
                    </feGaussianBlur>
                  </filter>
                </defs>
              </svg>
              <div className={styles.exposure} data-studio={!!studio || undefined}>
                {studio?.contacts.map(([x, y, radius]) => (
                  <span key={x} className={styles.contact} style={{
                    left: `${(x - studio.left) / look.width * 100}%`,
                    top: `${(y - studio.top) / look.height * 100}%`,
                    width: `${radius * 340 / look.width}%`,
                  }} />
                ))}
                <button type="button" className={styles.model} tabIndex={centered ? 0 : -1}
                  aria-label={inspecting ? "Zoom out" : centered ? `Explore ${look.title}. ${look.description}` : look.title}
                  aria-expanded={centered ? inspecting : undefined}
                  onClick={() => {
                    if (!centered) move(offset);
                    else if (zoomed) closeZoom();
                    else setZoomed(true);
                  }}>
                  <OutfitPhoto look={look} />
                </button>
              </div>
              {inspecting && look.pins.map((piece) => (
                <button key={piece.name} type="button" className={styles.pin} data-control=""
                  style={{ left: `${piece.x}%`, top: `${piece.y}%` }}
                  aria-label={`Inspect ${piece.name}`} aria-expanded={pin === piece}
                  onClick={(event) => {
                    trigger.current = event.currentTarget;
                    setPin(pin === piece ? null : piece);
                  }}>
                  <Plus size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
          );
        })}
        {zoomed && (
          <button type="button" data-control="" aria-label="Close outfit" onClick={closeZoom}
            className="absolute top-0 right-[var(--gutter)] z-20 grid size-11 place-items-center rounded-full border bg-paper hover:bg-butter">
            <X size={18} />
          </button>
        )}
        {pin && <PiecePreview key={pin.name} look={looks[index]} pin={pin} onClose={closePiece} onAdded={closeZoom} />}
      </div>

      <div className={`container-x ${styles.controls}`}>
        <button type="button" aria-label="Previous look" onClick={() => move(-1)}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <div className={styles.markers} role="group" aria-label="Select look">
          {looks.map((look, i) => {
            const active = index === i;
            const number = String(i + 1).padStart(2, "0");
            return (
              <button key={look.slug} type="button" aria-label={`Look ${number}, ${look.title}`}
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  const forward = wrap(i - index, looks.length);
                  move(forward > looks.length / 2 ? forward - looks.length : forward);
                }}>
                <span className={styles.track}>
                  {active && <span key={position} className={styles.progress}
                    style={{ animationPlayState: advancing ? "running" : "paused" }}
                    onAnimationEnd={() => move(1)} />}
                </span>
                <span className={styles.caption}>{number}{active && <span>{look.title}</span>}</span>
              </button>
            );
          })}
        </div>
        <button type="button" aria-label={playing ? "Pause autoplay" : "Play autoplay"}
          onClick={() => setPlayPreference(!playing)}>
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <button type="button" aria-label="Next look" onClick={() => move(1)}>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
