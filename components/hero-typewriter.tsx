"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/use-in-view";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const SENTENCES = [
  "Wear What Moves You.",
  "Make Your Own Rules.",
  "Never Just Another Outfit.",
  "Outside the Rack.",
];

const LONGEST = SENTENCES.reduce((a, b) => (b.length > a.length ? b : a));

const TYPE_MS = 45;
const DELETE_MS = 25;
const HOLD_MS = 1200;
const GAP_MS = 250;

const highlight = "highlight-butter -ml-2 px-2 md:-ml-3 md:px-3";

export function HeroTypewriter() {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduced || !inView) return;
    let index = 0;
    let length = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const sentence = SENTENCES[index];
      if (!deleting) {
        length += 1;
        setText(sentence.slice(0, length));
        if (length === sentence.length) {
          deleting = true;
          timer = setTimeout(tick, HOLD_MS);
          return;
        }
        timer = setTimeout(tick, TYPE_MS);
        return;
      }
      length -= 1;
      setText(sentence.slice(0, length));
      if (length === 0) {
        deleting = false;
        index = (index + 1) % SENTENCES.length;
        timer = setTimeout(tick, GAP_MS);
        return;
      }
      timer = setTimeout(tick, DELETE_MS);
    };

    timer = setTimeout(tick, 700);
    return () => clearTimeout(timer);
  }, [reduced, inView]);

  const shown = reduced ? SENTENCES[0] : text;

  return (
    <span ref={ref} className="relative mt-1 block w-full max-w-full">
      <span className="sr-only">{SENTENCES.join(" ")}</span>
      {/* Reserves the height of the longest sentence so nothing shifts while typing. */}
      <span aria-hidden="true" className="invisible block text-balance break-words">
        <span className={highlight}>{LONGEST}</span>
      </span>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 block break-words text-balance">
        <span className={shown ? highlight : undefined}>
          {shown}
          <span className={`hero-cursor ${reduced ? "hero-cursor-static" : ""}`} />
        </span>
      </span>
    </span>
  );
}
