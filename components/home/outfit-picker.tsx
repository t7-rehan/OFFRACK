"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import { MaterialBackdrop } from "@/components/ui/material";
import { outfitCatalog, type OutfitItem } from "@/data/outfit-picker";
import { formatINR } from "@/data/products";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type FitFilter = "women" | "men";
type RowKey = "tops" | "bottoms" | "shoes";

const ROWS: { key: RowKey; label: string; defaultName: string; top: string; height: string; z: number }[] = [
  { key: "tops", label: "Tops", defaultName: "Cable crewneck", top: "4%", height: "31%", z: 3 },
  { key: "bottoms", label: "Bottoms", defaultName: "Cuffed suit trousers", top: "35%", height: "38%", z: 2 },
  { key: "shoes", label: "Shoes", defaultName: "Suede loafer", top: "74%", height: "14%", z: 1 },
];

const MOODS = [
  { name: "Sand", bg: "radial-gradient(ellipse at center, #fffdf9 0%, #eae4d9 82%)", ink: "#ded6c7" },
  { name: "Butter", bg: "radial-gradient(ellipse at center, #fffdf9 0%, #f7efb0 82%)", ink: "#e8dd8d" },
  { name: "Cobalt", bg: "radial-gradient(ellipse at center, #fffdf9 0%, #dce0fc 82%)", ink: "#c3caf8" },
  { name: "Lilac", bg: "radial-gradient(ellipse at center, #fffdf9 0%, #ebe4fc 82%)", ink: "#d6cbf8" },
  { name: "Tomato", bg: "radial-gradient(ellipse at center, #fffdf9 0%, #fcded8 82%)", ink: "#f7c4ba" },
] as const;

export function OutfitPicker() {
  const reduced = useReducedMotion();
  const [fit, setFit] = useState<FitFilter>("men");
  const [moodIdx, setMoodIdx] = useState(0);
  const [isNarrow, setIsNarrow] = useState(false);

  const lists = useMemo<Record<RowKey, OutfitItem[]>>(
    () => ({
      tops: outfitCatalog.tops.filter((i) => i.fit === fit || i.fit === "any"),
      bottoms: outfitCatalog.bottoms.filter((i) => i.fit === fit || i.fit === "any"),
      shoes: outfitCatalog.shoes.filter((i) => i.fit === fit || i.fit === "any"),
    }),
    [fit],
  );

  const defaultSelection = useCallback(
    (nextLists: Record<RowKey, OutfitItem[]>) =>
      ROWS.map((r) => Math.max(0, nextLists[r.key].findIndex((i) => i.name === r.defaultName))),
    [],
  );

  const [selected, setSelected] = useState<number[]>(() => defaultSelection(lists));

  useEffect(() => {
    const update = () => setIsNarrow(window.innerWidth < window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const changeFit = (nextFit: FitFilter) => {
    const nextLists: Record<RowKey, OutfitItem[]> = {
      tops: outfitCatalog.tops.filter((i) => i.fit === nextFit || i.fit === "any"),
      bottoms: outfitCatalog.bottoms.filter((i) => i.fit === nextFit || i.fit === "any"),
      shoes: outfitCatalog.shoes.filter((i) => i.fit === nextFit || i.fit === "any"),
    };
    setFit(nextFit);
    setSelected(defaultSelection(nextLists));
  };

  const step = useCallback(
    (rowIdx: number, delta: number) => {
      const len = lists[ROWS[rowIdx].key].length;
      if (len === 0) return;
      setSelected((prev) => prev.map((val, idx) => (idx === rowIdx ? (val + delta + len) % len : val)));
    },
    [lists],
  );

  const shuffle = () => {
    setSelected((prev) =>
      ROWS.map((r, idx) => {
        const len = lists[r.key].length;
        if (len <= 1) return 0;
        return (prev[idx] + 1 + Math.floor(Math.random() * (len - 1))) % len;
      }),
    );
    setMoodIdx((i) => (i + 1) % MOODS.length);
  };

  const dragRef = useRef<{ row: number; startX: number; dragged: boolean } | null>(null);
  const wheelTimeRef = useRef(0);

  const total = ROWS.reduce((sum, r, idx) => {
    const items = lists[r.key];
    return sum + (items[selected[idx]]?.priceINR ?? 0);
  }, 0);

  const mood = MOODS[moodIdx];

  return (
    <section
      id="outfit-picker"
      aria-labelledby="outfit-picker-heading"
      className="section-y relative overflow-hidden border-y border-hairline"
      style={{ background: mood.bg }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <MaterialBackdrop material="canvas" />
      </div>

      <div className="container-x relative z-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-muted">The Fitting Room</p>
          <h2 id="outfit-picker-heading" className="text-display-l mt-2">
            Build the Look
          </h2>
        </div>
        <p className="text-editorial text-lg text-muted md:text-xl">
          Drag, click, or shuffle three layers.
        </p>
      </div>

      <div className="relative mx-auto mt-6 h-[560px] max-w-[1600px] select-none overflow-hidden md:h-[680px]">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-[38%] left-0 w-full -translate-y-1/2 text-center font-display text-[clamp(4.5rem,17vw,14rem)] leading-none font-bold tracking-[-0.06em] transition-colors duration-500"
          style={{ color: mood.ink }}
        >
          {mood.name}
        </p>

        {ROWS.map((row, rIdx) => {
          const items = lists[row.key];
          const size = items.length;
          const activeIndex = selected[rIdx] ?? 0;
          const activeItem = items[activeIndex];

          return (
            <div
              key={row.key}
              role="region"
              aria-label={row.label}
              tabIndex={0}
              className="absolute w-full cursor-grab touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:cursor-grabbing"
              style={{ top: row.top, height: row.height, zIndex: row.z }}
              onPointerDown={(e) => {
                dragRef.current = { row: rIdx, startX: e.clientX, dragged: false };
              }}
              onPointerMove={(e) => {
                const state = dragRef.current;
                if (!state || state.row !== rIdx || !e.buttons) return;
                const delta = e.clientX - state.startX;
                const threshold = Math.max(30, window.innerWidth * 0.05);
                if (Math.abs(delta) > threshold) {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  state.dragged = true;
                  state.startX = e.clientX;
                  step(rIdx, -Math.sign(delta));
                }
              }}
              onPointerUp={() => {
                if (dragRef.current?.row === rIdx) {
                  const wasDragged = dragRef.current.dragged;
                  setTimeout(() => {
                    if (dragRef.current?.row === rIdx) dragRef.current = null;
                  }, wasDragged ? 50 : 0);
                }
              }}
              onPointerCancel={() => {
                dragRef.current = null;
              }}
              onWheel={(e) => {
                if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) return;
                e.preventDefault();
                if (Date.now() - wheelTimeRef.current > 160) {
                  step(rIdx, Math.sign(e.deltaX));
                  wheelTimeRef.current = Date.now();
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  step(rIdx, e.key === "ArrowLeft" ? -1 : 1);
                }
              }}
            >
              {items.map((item, i) => {
                const d = ((i - activeIndex + size + Math.floor(size / 2)) % size) - Math.floor(size / 2);
                const depth = Math.abs(d);
                const scale = 1 / (1 + 0.26 * depth);
                const x = Math.sign(d) * (1 - Math.pow(0.83, depth)) * (isNarrow ? 160 : 84);
                const opacity = Math.max(0, 1 - 0.19 * depth);

                return (
                  <button
                    key={item.name}
                    type="button"
                    tabIndex={-1}
                    aria-label={item.name}
                    onClick={() => {
                      if (dragRef.current?.dragged) return;
                      setSelected((prev) => prev.map((v, idx) => (idx === rIdx ? i : v)));
                    }}
                    className={`absolute top-0 left-1/2 h-full w-[44%] border-0 bg-transparent p-0 md:w-[18%] ${
                      reduced ? "" : "transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                    }`}
                    style={{
                      transform: `translateX(calc(-50% + ${x}vw)) scale(${scale})`,
                      opacity,
                      filter: `blur(${depth * 0.65}px)`,
                      zIndex: 8 - depth,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt=""
                      draggable={false}
                      className="pointer-events-none h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(23,23,23,0.16)]"
                    />
                  </button>
                );
              })}

              {activeItem && (
                <span className="pointer-events-none absolute top-1/2 left-[57%] z-10 -translate-y-1/2 whitespace-nowrap rounded-full border border-hairline bg-paper/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs backdrop-blur-sm">
                  {activeItem.name}
                  <strong className="ml-2 font-semibold">{formatINR(activeItem.priceINR)}</strong>
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="container-x relative z-10 mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={shuffle}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
        >
          <Shuffle className="size-4" aria-hidden="true" />
          Shuffle
        </button>

        <div
          role="group"
          aria-label="Filter fit"
          className="flex items-center rounded-full border border-hairline bg-paper/90 p-1 backdrop-blur-sm"
        >
          {(["women", "men"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={fit === option}
              onClick={() => changeFit(option)}
              className={`h-9 rounded-full px-4 text-sm font-medium capitalize transition-colors ${
                fit === option ? "bg-foreground text-background" : "text-foreground hover:text-muted"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="ml-auto text-right" aria-live="polite">
          <span className="text-caption block">The look</span>
          <strong className="font-display text-2xl font-bold tracking-tight">
            {formatINR(total)}
          </strong>
        </div>
      </div>
    </section>
  );
}
