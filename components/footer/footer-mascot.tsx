"use client";

import { useState } from "react";
import { Mascot } from "@/components/mascot";
import { useInView } from "@/lib/use-in-view";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Walks in from the left once when the footer scrolls into view, then stands still on the ground line. */
export function FooterMascot() {
  const reduced = useReducedMotion();
  const { ref, seen } = useInView<HTMLDivElement>();
  const [walking, setWalking] = useState(true);

  const entering = !reduced && seen;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute bottom-[12%] left-[8%] w-24 md:w-32 ${
        reduced ? "" : entering ? "mascot-enter" : "opacity-0"
      }`}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setWalking(false);
      }}
    >
      <Mascot moving={walking && !reduced} stride={0.55} className="w-full" />
    </div>
  );
}
