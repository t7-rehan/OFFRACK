"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import styles from "./product-zoom.module.css";

type Point = { x: number; y: number };
type View = Point & { scale: number };
type ProductZoomProps = {
  src: string;
  productName: string;
  initialScale: number;
  onClose: () => void;
  onNavigate?: (step: number) => void;
};

const center = { x: 0, y: 0 };
const maxZoom = 4;
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

// Keep the photo centred on axes where it fits. Otherwise stop at its edge.
function limit(offset: number, extent: number) {
  const edge = Math.max(0, extent / 2);
  return Math.max(-edge, Math.min(edge, offset));
}

export function ProductZoom({ src, productName, initialScale, onClose, onNavigate }: ProductZoomProps) {
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const moved = useRef(false);
  const [ratio, setRatio] = useState<number>();
  const [view, setView] = useState<View>({ ...center, scale: initialScale });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const frame = stage.current!;
    const image = photo.current!;
    const observer = new ResizeObserver(() => {
      const width = image.offsetWidth;
      const height = image.offsetHeight;
      const { clientWidth, clientHeight } = frame;
      setView((prev) => ({
        scale: prev.scale,
        x: limit(prev.x, width * prev.scale - clientWidth),
        y: limit(prev.y, height * prev.scale - clientHeight),
      }));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  function point({ clientX, clientY }: { clientX: number; clientY: number }): Point {
    const rect = stage.current!.getBoundingClientRect();
    return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
  }

  // Keep the same point of the garment under the cursor or pinch midpoint.
  function change(scale: number | ((previous: number) => number), from = center, to = from) {
    const frame = stage.current!;
    const image = photo.current!;
    const { offsetWidth, offsetHeight } = image;
    const { clientWidth, clientHeight } = frame;
    setView((prev) => {
      // Both fingers can move within one render. Accumulate each distance change.
      const requested = typeof scale === "function" ? scale(prev.scale) : scale;
      const next = Math.min(maxZoom, Math.max(1, requested));
      return {
        scale: next,
        x: limit(to.x + (prev.x - from.x) * next / prev.scale, offsetWidth * next - clientWidth),
        y: limit(to.y + (prev.y - from.y) * next / prev.scale, offsetHeight * next - clientHeight),
      };
    });
  }

  function start(event: PointerEvent<HTMLButtonElement>) {
    const active = pointers.current;
    if (event.button !== 0 || active.size === 2) return;
    moved.current = active.size > 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    active.set(event.pointerId, point(event));
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const active = pointers.current;
    const previous = active.get(event.pointerId);
    if (!previous) return;
    const current = point(event);
    if (!moved.current && distance(current, previous) < 4) return;
    moved.current = true;
    setDragging(true);
    const other = Array.from(active.values()).find((p) => p !== previous);
    if (other) {
      const factor = distance(current, other) / Math.max(1, distance(previous, other));
      change((scale) => scale * factor, midpoint(previous, other), midpoint(current, other));
    } else {
      change((scale) => scale, previous, current);
    }
    active.set(event.pointerId, current);
  }

  function end(event: PointerEvent<HTMLButtonElement>) {
    pointers.current.delete(event.pointerId);
    if (!pointers.current.size) setDragging(false);
  }

  const zoomed = view.scale > 1;
  return (
    <div className={styles.viewer}
      onKeyDown={(event) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        switch (event.key) {
          case "+": case "=": change(view.scale + 0.5); break;
          case "-": change(view.scale - 0.5); break;
          case "0": change(1); break;
          case "ArrowLeft": onNavigate?.(-1); break;
          case "ArrowRight": onNavigate?.(1); break;
          default: return;
        }
        event.preventDefault();
      }}>
      <button type="button" aria-label="Close zoom" onClick={onClose} className={styles.close}>
        <X size={20} />
      </button>

      <div ref={stage} className={styles.stage}
        onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
        onWheel={(event) => {
          if (event.ctrlKey || !event.deltaY) return;
          change((scale) => scale - Math.sign(event.deltaY) * 0.25, point(event));
        }}>
        <button ref={photo} type="button" className={styles.photo}
          aria-label={zoomed ? "Fit photo to screen" : "Magnify photo"}
          data-dragging={dragging || undefined}
          style={{
            width: `min(100%, ${100 * (ratio ?? 1)}cqh)`,
            aspectRatio: ratio ?? 1,
            cursor: dragging ? "grabbing" : zoomed ? "grab" : "zoom-in",
            transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
          }}
          onPointerDown={start} onPointerMove={move} onPointerUp={end}
          onPointerCancel={end} onLostPointerCapture={end}
          onClick={(event) => {
            if (event.detail && moved.current) return;
            change(zoomed ? 1 : 2, event.detail ? point(event) : center);
          }}>
          <Image src={src} alt={productName} fill unoptimized loading="eager" draggable={false}
            className="pointer-events-none object-contain"
            onLoad={({ currentTarget }) => setRatio(currentTarget.naturalWidth / currentTarget.naturalHeight)}
            data-ready={ratio ? true : undefined}
            data-magnified={initialScale > 1 || undefined} />
        </button>
      </div>

      {onNavigate && (
        <>
          <button type="button" aria-label="Previous image" className={styles.previous} onClick={() => onNavigate(-1)}>
            <ChevronLeft size={21} />
          </button>
          <button type="button" aria-label="Next image" className={styles.next} onClick={() => onNavigate(1)}>
            <ChevronRight size={21} />
          </button>
        </>
      )}

      <div className={styles.controls} role="group" aria-label="Image zoom">
        <button type="button" aria-label="Zoom out" disabled={!zoomed} onClick={() => change(view.scale - 0.5)}>
          <Minus size={19} />
        </button>
        <button type="button" aria-label="Reset zoom" title="Reset zoom" onClick={() => change(1)}>
          <span aria-live="polite">{Math.round(view.scale * 100)}%</span>
        </button>
        <button type="button" aria-label="Zoom in" disabled={view.scale >= maxZoom} onClick={() => change(view.scale + 0.5)}>
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
}
