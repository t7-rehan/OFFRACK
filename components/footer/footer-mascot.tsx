"use client";

import Image from "next/image";
import { useInView } from "@/lib/use-in-view";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function FooterMascot() {
  const reduced = useReducedMotion();
  const { ref, seen } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute bottom-[11%] left-[8%] aspect-[1.72] w-24 overflow-hidden mix-blend-multiply md:w-32 ${
        reduced ? "" : seen ? "mascot-enter" : "opacity-0"
      }`}
    >
      {/* The top of the square logo contains the triceratops. */}
      <Image src="/brand/offrack-official-logo.jpg" alt="" width={1024} height={1024}
        sizes="220px" className="absolute top-[-73%] left-[-34%] w-[164%] max-w-none" />
    </div>
  );
}
