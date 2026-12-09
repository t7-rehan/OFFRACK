"use client";

import type { CSSProperties } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type MascotProps = {
  className?: string;
  /** Walk cycle on. Ignored under prefers-reduced-motion, which shows a static pose. */
  moving?: boolean;
  /** Seconds per full stride. */
  stride?: number;
};

const INK = "#171717";
const FAR = "#4a4a4c";
const ACCENT = "#F4E64D";

/**
 * OFFRACK triceratops, drawn in the logo's language: solid ink, square-cut ends, a single yellow accent.
 * Split into layers so the legs, head and body can move independently via CSS keyframes.
 */
export function Mascot({ className = "", moving = true, stride = 0.7 }: MascotProps) {
  const reduced = useReducedMotion();
  const animate = moving && !reduced;

  return (
    <svg
      viewBox="0 0 180 110"
      role="img"
      aria-label="OFFRACK triceratops mascot"
      shapeRendering="geometricPrecision"
      style={{ "--stride": `${stride}s` } as CSSProperties}
      className={`${animate ? "mascot-walk " : ""}${className}`}
    >
      <g className="mascot-bob">
        {/* far legs */}
        <path
          d="M104 74h14v26a4 4 0 0 1-4 4h-13a4 4 0 0 1 4-4z"
          fill={FAR}
          className="mascot-leg-a"
        />
        <path
          d="M52 74h14v26a4 4 0 0 1-4 4H49a4 4 0 0 1 4-4z"
          fill={FAR}
          className="mascot-leg-b"
        />

        {/* tail */}
        <path
          d="M36 52C24 52 12 58 3 70c11-2 22-3 35-3z"
          fill={INK}
          className="mascot-tail"
        />

        {/* body */}
        <path
          d="M30 56c0-18 22-28 50-28 28 0 42 10 42 26 0 12-10 22-24 22H48c-11 0-18-8-18-20z"
          fill={INK}
        />
        <rect x="58" y="36" width="5" height="5" fill={ACCENT} />
        <rect x="74" y="32" width="5" height="5" fill={ACCENT} />
        <rect x="90" y="34" width="5" height="5" fill={ACCENT} />

        {/* near legs */}
        <path
          d="M94 74h16v26a4 4 0 0 1-4 4H90a4 4 0 0 1 4-4z"
          fill={INK}
          className="mascot-leg-b"
        />
        <path
          d="M42 74h16v26a4 4 0 0 1-4 4H38a4 4 0 0 1 4-4z"
          fill={INK}
          className="mascot-leg-a"
        />

        {/* head: frill, brow horns, nose horn, beak */}
        <g className="mascot-head">
          <path d="M112 44C108 22 126 6 146 10c10 8 12 28 4 42l-14 6z" fill={INK} />
          <circle cx="126" cy="20" r="3" fill={ACCENT} />
          <circle cx="138" cy="18" r="3" fill={ACCENT} />
          <circle cx="146" cy="27" r="3" fill={ACCENT} />
          <path d="M118 46c14-6 34-4 42 8 3 6 0 14-8 16l-30 2z" fill={INK} />
          <path d="M146 46l22-18-10 26z" fill={INK} />
          <path d="M134 44l-6-16 14 14z" fill={INK} />
          <path d="M160 58l10 10-14 2z" fill={INK} />
          <rect x="136" y="50" width="5" height="5" fill={ACCENT} />
        </g>
      </g>
    </svg>
  );
}
