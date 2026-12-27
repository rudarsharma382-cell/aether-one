"use client";

import { useEffect, useRef, type RefObject } from "react";
import { FRAME_MANIFEST, type ShotName } from "@/lib/frames";
import { getBestLoadedFrame } from "@/hooks/useFrameSequence";

export interface ScrubSegment {
  shot: ShotName;
  start: number;
  end: number;
  reverse?: boolean;
}

interface CanvasScrubberProps {
  segments: ScrubSegment[];
  progressRef: RefObject<number>;
  paused?: boolean;
  studioTone?: "dark" | "light";
  className?: string;
  onFrameChange?: (shot: ShotName, frame: number, total: number) => void;
}

export function CanvasScrubber({
  segments,
  progressRef,
  paused = false,
  studioTone = "dark",
  className = "",
  onFrameChange,
}: CanvasScrubberProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const smoothProgressRef = useRef<number | null>(null);
  const lastDrawnKeyRef = useRef<string>("");
  const visibleRef = useRef(true);
  const onFrameChangeRef = useRef(onFrameChange);
  onFrameChangeRef.current = onFrameChange;

  const segmentsKey = segments
    .map((s) => `${s.shot}:${s.start}:${s.end}:${s.reverse ? 1 : 0}`)
    .join("|");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let rafId: number | null = null;
    let disposed = false;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        lastDrawnKeyRef.current = "";
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    };

    const resolveTarget = (progress: number) => {
      const p = Math.max(0, Math.min(1, progress));
      let seg = segments[segments.length - 1];
      for (const candidate of segments) {
        if (p >= candidate.start && p <= candidate.end) {
          seg = candidate;
          break;
        }
      }
      const span = Math.max(0.0001, seg.end - seg.start);
      const local = Math.max(0, Math.min(1, (p - seg.start) / span));
      const effective = seg.reverse ? 1 - local : local;
      const total = FRAME_MANIFEST[seg.shot].count;
      const frame = Math.max(
        1,
        Math.min(total, Math.round(1 + effective * (total - 1)))
      );
      return { shot: seg.shot, frame, total };
    };

    const drawFrame = (img: HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;

      const canvasAspect = cw / ch;
      const imgAspect = iw / ih;

      // Exact aspect-preserved cover on landscape/wide viewports;
      // clean aspect-preserved contain on narrow portrait mobile so device never clips.
      const scale =
        canvasAspect >= 1.1
          ? Math.max(cw / iw, ch / ih)
          : canvasAspect > imgAspect
            ? cw / iw
            : Math.min(cw / iw, ch / ih);

      const dw = Math.round(iw * scale);
      const dh = Math.round(ih * scale);
      const dx = Math.round((cw - dw) * 0.5);
      const dy = Math.round((ch - dh) * 0.5);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = studioTone === "dark" ? "#36393c" : "#b8bcba";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, iw, ih, dx, dy, dw, dh);
    };

    const tick = () => {
      if (disposed || paused) {
        rafId = null;
        return;
      }

      if (visibleRef.current) {
        syncSize();
        const targetP = progressRef.current;
        if (smoothProgressRef.current === null) {
          smoothProgressRef.current = targetP;
        } else {
          const delta = targetP - smoothProgressRef.current;
          smoothProgressRef.current +=
            Math.abs(delta) < 0.0006 ? delta : delta * 0.18;
        }

        const { shot, frame, total } = resolveTarget(smoothProgressRef.current);
        const img = getBestLoadedFrame(shot, frame);
        if (img) {
          const drawKey = `${shot}:${frame}:${img.src}:${canvas.width}x${canvas.height}`;
          if (drawKey !== lastDrawnKeyRef.current) {
            lastDrawnKeyRef.current = drawKey;
            drawFrame(img);
            onFrameChangeRef.current?.(shot, frame, total);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onResize = () => {
      lastDrawnKeyRef.current = "";
    };
    window.addEventListener("resize", onResize, { passive: true });

    if (!paused) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.removeEventListener("resize", onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [paused, progressRef, segmentsKey, studioTone]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-hidden="true"
      />
      {/* Clean top & bottom seam transition into #070709 without radial banding */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #070709 0%, rgba(7,7,9,0) 10%, rgba(7,7,9,0) 90%, #070709 100%)",
        }}
      />
    </div>
  );
}
