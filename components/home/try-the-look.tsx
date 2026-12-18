"use client";

import { useRef, useState, type CSSProperties, type TransitionEvent } from "react";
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
  if (event.target !== event.currentTarget || event.propertyName !== "left") return;
  const figure = event.currentTarget;
  const animation = figure.querySelector<SVGAnimateElement>("animate");
  const filter = animation?.closest("filter");
  const floor = figure.offsetParent;
  if (!animation || !filter || !floor) return;

  // Approximate a short horizontal camera exposure from the remaining screen travel.
  const distance = Math.abs(floor.clientWidth * destination / 100 - figure.offsetLeft);
  const peak = Math.min(8, distance * 11 / travelMs);
  animation.setAttribute("values", `0 0;${peak} 0;${peak * 0.35} 0;0 0;0 0`);
  figure.style.setProperty("--exposure", `url("#${filter.id}")`);
  animation.beginElement();
}

function finishExposure(event: TransitionEvent<HTMLDivElement>) {
  if (event.target === event.currentTarget && event.propertyName === "left") {
    event.currentTarget.style.removeProperty("--exposure");
  }
}

export function TryTheLook() {
  const [collection, setCollection] = useState<Collection>("Men");

  return (
    <section id="try-the-look" aria-labelledby="try-the-look-heading" className={styles.lookbook}>
      <div className={`container-x ${styles.header}`}>
        <div>
          <h2 id="try-the-look-heading" className="text-display-l">
            Try the <span className="text-editorial text-cobalt">Look.</span>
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
          <LookCarousel collection={name} visible={collection === name} />
        </div>
      ))}
    </section>
  );
}

function PiecePreview({ look, pin, onClose }: {
  look: CutoutLook;
  pin: CutoutLook["pins"][number];
  onClose: () => void;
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
    notify(`Added ${similar.name} (${size}) to bag`);
  }

  return (
    <div role="dialog" aria-label={pin.name}
      className="absolute top-1/2 left-1/2 z-30 w-[min(21rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-hairline bg-paper p-3 shadow-xl md:right-[5%] md:left-auto md:w-[min(20rem,34vw)] md:translate-x-0 lg:left-[calc(50%+125px)] lg:right-auto">
      <button type="button" onClick={onClose} aria-label="Close piece details"
        className="absolute top-1 right-1 z-10 grid size-9 place-items-center rounded-full hover:bg-sand">
        <X size={16} aria-hidden="true" />
      </button>
      <div className="flex items-center gap-3">
        <div className="relative h-36 w-[40%] shrink-0 overflow-hidden rounded-xl bg-cloud">
          <Image src={`/images/lookbook/${look.slug}.webp`} unoptimized
            width={look.width} height={look.height} alt={fullLook ? look.description : pin.name}
            className="absolute top-1/2 left-1/2 w-auto max-w-none"
            style={{
              height: fullLook ? "96%" : "250%",
              transform: fullLook ? "translate(-50%, -50%)" : `translate(-${pin.x}%, -${focusY}%)`,
            }}
          />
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
  const [inspecting, setInspecting] = useState(false);
  const [selectedPin, setSelectedPin] = useState<CutoutLook["pins"][number] | null>(null);
  const [figureFocused, setFigureFocused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const pinButton = useRef<HTMLButtonElement | null>(null);
  const pointer = useRef<{ id: number; x: number } | null>(null);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLElement>();
  const playing = playPreference ?? !reduced;
  const advancing = playing && visible && inView && !inspecting && !figureFocused;
  const index = position % looks.length;

  function move(delta: number) {
    if (stage.current?.contains(document.activeElement)) {
      stage.current.focus({ preventScroll: true });
    }
    setPosition((previous) => wrap(previous + delta, ring.length));
    setInspecting(false);
    setSelectedPin(null);
  }

  function closePiece() {
    setSelectedPin(null);
    pinButton.current?.focus();
  }

  return (
    <section ref={ref} aria-label={`${collection}'s looks`} aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (selectedPin) closePiece();
          else setInspecting(false);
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
          if ((event.target as HTMLElement).closest('[role="dialog"], [data-pin]')) return;
          pointer.current = { id: event.pointerId, x: event.clientX };
        }}
        onPointerMove={(event) => {
          if (pointer.current?.id !== event.pointerId) return;
          const delta = event.clientX - pointer.current.x;
          if (Math.abs(delta) < Math.max(36, event.currentTarget.clientWidth * 0.06)) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          suppressClick.current = true;
          pointer.current.x = event.clientX;
          move(delta > 0 ? -1 : 1);
        }}
        onPointerUp={() => { pointer.current = null; }}
        onPointerLeave={() => { if (!suppressClick.current) pointer.current = null; }}
        onPointerCancel={() => { pointer.current = null; }}
        onClickCapture={(event) => {
          if (event.detail && suppressClick.current) event.stopPropagation();
        }}
        onFocus={(event) => setFigureFocused(event.target !== event.currentTarget)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFigureFocused(false);
        }}
      >
        {ring.map((look, slot) => {
          const offset = wrap(slot - position + looks.length, ring.length) - looks.length;
          const depth = Math.abs(offset);
          const angle = (2 * Math.PI * offset) / ring.length;
          const centered = depth === 0;
          const back = depth > ring.length / 4;
          const destination = 50 + 46 * Math.sin(angle);
          const filterId = `look-motion-${collection}-${slot}`;
          return (
            <div key={slot} className={styles.figure} aria-hidden={!centered}
              onTransitionRun={(event) => startExposure(event, destination)}
              onTransitionEnd={finishExposure}
              onTransitionCancel={finishExposure}
              style={{
                left: `${destination}%`,
                bottom: `${6 + 4 * (1 - Math.cos(angle))}%`,
                aspectRatio: `${look.width} / ${look.height}`,
                transform: `translateX(-50%) scale(${0.875 ** depth})`,
                filter: `blur(${back ? 2.8 : depth * 0.95}px) brightness(${1 - Math.min(depth, 3) * 0.018})`,
                opacity: back ? 0.25 : 1,
                zIndex: 10 - depth,
                "--travel": `${travelMs}ms`,
                "--cutout": `url("/images/lookbook/${look.slug}.webp")`,
                "--shadow": `url("/images/lookbook/shadows/${look.slug}.webp")`,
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
              <div className={styles.exposure}>
                <button type="button" className={styles.model} tabIndex={centered ? 0 : -1}
                  aria-label={centered ? `Explore ${look.title}. ${look.description}` : look.title}
                  aria-expanded={centered ? inspecting : undefined}
                  onClick={() => {
                    if (centered) {
                      setInspecting(!inspecting);
                      setSelectedPin(null);
                    } else move(offset);
                  }}>
                  <Image src={`/images/lookbook/${look.slug}.webp`} alt="" fill unoptimized
                    draggable={false} className="pointer-events-none object-contain" />
                </button>
              </div>
              {centered && inspecting && look.pins.map((pin) => (
                <button key={pin.name} type="button" data-pin="" className={styles.pin}
                  aria-label={`Inspect ${pin.name}`}
                  aria-expanded={selectedPin === pin}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  onClick={(event) => {
                    pinButton.current = event.currentTarget;
                    setSelectedPin(selectedPin === pin ? null : pin);
                  }}>
                  <Plus size={14} aria-hidden="true" />
                </button>
              ))}
            </div>
          );
        })}
        {selectedPin && (
          <PiecePreview key={selectedPin.name} look={looks[index]} pin={selectedPin} onClose={closePiece} />
        )}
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
