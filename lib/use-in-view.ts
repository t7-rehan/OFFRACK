"use client";

import { useEffect, useRef, useState } from "react";

/** Tracks whether an element is near the viewport. `seen` latches true after the first intersection. */
export function useInView<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [state, setState] = useState({ inView: false, seen: false });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setState((prev) => ({
          inView: entry.isIntersecting,
          seen: prev.seen || entry.isIntersecting,
        })),
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, ...state };
}
