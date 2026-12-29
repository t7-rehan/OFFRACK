"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mascot } from "@/components/mascot";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import styles from "./page-loader.module.css";

export function PageLoader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  // Query changes such as sorting and filtering keep the same instance.
  return reduced ? null : <LoadingRun key={pathname} />;
}

function LoadingRun() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const skip = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDone(true);
    };
    const fallback = setTimeout(() => setDone(true), 1250);
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(fallback);
      window.removeEventListener("keydown", skip);
    };
  }, [done]);

  if (done) return null;
  return (
    <div role="status" aria-label="Loading"
      className={`${styles.screen} fixed inset-0 z-[100] grid place-items-center bg-background px-6`}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setDone(true);
      }}>
      <div className="flex w-full max-w-sm flex-col items-center gap-5">
        <Image src="/brand/offrack-wordmark.svg" alt="" width={460} height={64}
          unoptimized className={`${styles.wordmark} h-7 w-auto`} />
        <div className="w-full border-b-[3px] border-foreground" aria-hidden="true">
          <div className={styles.track}>
            <Mascot className="w-24" stride={0.35} />
          </div>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand">
          <div className={`${styles.progress} h-full bg-butter`} />
        </div>
        <button type="button" onClick={() => setDone(true)} className="link-underline h-11 px-4 text-sm">Skip</button>
      </div>
    </div>
  );
}
