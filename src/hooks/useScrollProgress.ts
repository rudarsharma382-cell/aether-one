"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Tracks normalized scroll progress [0, 1] across a sticky container
 * without triggering React re-renders on every scroll tick.
 */
export function useScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  onMilestone?: (progress: number) => void
) {
  const progressRef = useRef(0);
  const milestoneCbRef = useRef(onMilestone);
  milestoneCbRef.current = onMilestone;

  useEffect(() => {
    let rafId: number | null = null;

    const measure = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      progressRef.current = clamped;
      milestoneCbRef.current?.(clamped);
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return progressRef;
}

