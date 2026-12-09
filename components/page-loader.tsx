"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mascot } from "@/components/mascot";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const MIN_VISIBLE_MS = 650;
const MAX_CAP_MS = 1400;
const FAILSAFE_MS = 1600;
const REVEAL_MS = 200;
const FADE_MS = 200;
const MASCOT_W = 96;

type Phase = "run" | "reveal" | "fade" | "done";

export function PageLoader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  // Visible by default in SSR HTML so there is no flash of unloaded content.
  const [phase, setPhase] = useState<Phase>("run");
  const [runId, setRunId] = useState(0);

  const prevPathRef = useRef<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  const finish = useCallback(() => {
    setPhase((current) => (current === "fade" || current === "done" ? current : "fade"));
  }, []);

  const triggerRun = useCallback(() => {
    setPhase("run");
    setRunId((n) => n + 1);
  }, []);

  // Trigger on client-side pathname changes only (ignore query/hash/re-renders).
  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      triggerRun();
    }
  }, [pathname, triggerRun]);

  // Handle back/forward bfcache restoration.
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        triggerRun();
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [triggerRun]);

  const active = phase !== "done";

  // Lock body scroll only while visible and restore on hide/unmount.
  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [active]);

  // Animate mascot & progress bar; wait for min duration + route render (+ window load on initial load), capped at MAX_CAP_MS.
  useEffect(() => {
    if (phase !== "run") return;

    let cancelled = false;
    const start = performance.now();
    let frame = 0;
    let minElapsed = false;
    let routeReady = false;
    let windowLoaded = typeof document === "undefined" ? true : document.readyState === "complete";

    const tryAdvance = () => {
      if (cancelled) return;
      if (minElapsed && routeReady && windowLoaded) {
        setPhase("reveal");
      }
    };

    const minTimer = setTimeout(() => {
      minElapsed = true;
      tryAdvance();
    }, MIN_VISIBLE_MS);

    const capTimer = setTimeout(() => {
      if (!cancelled) setPhase("reveal");
    }, MAX_CAP_MS);

    const failsafeTimer = setTimeout(() => {
      if (!cancelled) setPhase("done");
    }, FAILSAFE_MS);

    const onLoad = () => {
      windowLoaded = true;
      tryAdvance();
    };
    if (!windowLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Confirm the new route has painted via double requestAnimationFrame.
    const rafReady = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        routeReady = true;
        tryAdvance();
      });
    });

    const animDuration = reduced ? MIN_VISIBLE_MS : 1100;
    const render = (now: number) => {
      if (cancelled) return;
      const t = Math.min((now - start) / animDuration, 1);
      if (barRef.current) barRef.current.style.transform = `scaleX(${t})`;
      const track = trackRef.current;
      if (track && mascotRef.current && !reduced) {
        mascotRef.current.style.transform = `translateX(${t * (track.clientWidth - MASCOT_W)}px)`;
      }
      if (t < 1) {
        frame = requestAnimationFrame(render);
      }
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      clearTimeout(minTimer);
      clearTimeout(capTimer);
      clearTimeout(failsafeTimer);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(rafReady);
      window.removeEventListener("load", onLoad);
    };
  }, [phase, runId, reduced]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const timer = setTimeout(finish, REVEAL_MS);
    return () => clearTimeout(timer);
  }, [phase, finish]);

  useEffect(() => {
    if (phase !== "fade") return;
    const timer = setTimeout(() => setPhase("done"), FADE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, finish]);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-background px-6 transition-opacity ease-out ${
        phase === "fade" ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <span className="sr-only">Loading</span>

      <div className="flex w-full max-w-[26rem] flex-col items-center gap-6">
        <div className="relative flex h-14 w-full items-center justify-center" aria-hidden="true">
          <Image
            src="/brand/offrack-wordmark.svg"
            alt=""
            width={460}
            height={64}
            unoptimized
            className="h-8 w-auto transition-[clip-path,opacity] duration-200 ease-out"
            style={{
              opacity: phase === "run" ? 0 : 1,
              clipPath: phase === "run" ? "inset(0 100% 0 0)" : "inset(0 0 0 0)",
            }}
          />
        </div>

        <div ref={trackRef} className="relative h-16 w-full" aria-hidden="true">
          <div
            ref={mascotRef}
            className={`absolute bottom-[3px] left-0 ${reduced ? "left-1/2 -translate-x-1/2" : ""}`}
            style={{ width: MASCOT_W }}
          >
            <Mascot moving={!reduced && phase === "run"} stride={0.45} className="w-full" />
          </div>
          <span className="absolute inset-x-0 bottom-0 block h-[3px] bg-foreground" />
        </div>

        <span className="block h-1.5 w-full overflow-hidden rounded-full bg-sand" aria-hidden="true">
          <span
            ref={barRef}
            className="block h-full origin-left rounded-full bg-butter"
            style={{ transform: "scaleX(0)" }}
          />
        </span>
      </div>

      <button
        type="button"
        onClick={finish}
        className="link-underline inline-flex h-11 items-center px-3 text-sm font-medium"
      >
        Skip
      </button>
    </div>
  );
}
