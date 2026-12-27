"use client";

import { useCallback, useRef, useState } from "react";
import { CanvasScrubber, type ScrubSegment } from "./CanvasScrubber";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { type ShotName } from "@/lib/frames";

interface ScrollSequenceSectionProps {
  id: string;
  shot: ShotName;
  studioTone: "dark" | "light";
  reverse?: boolean;
  heightClass?: string;
  watermarkText?: string;
  paused?: boolean;
}

export function ScrollSequenceSection({
  id,
  shot,
  studioTone,
  reverse = false,
  heightClass = "h-[300vh]",
  watermarkText,
  paused = false,
}: ScrollSequenceSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  const segments: ScrubSegment[] = [{ shot, start: 0, end: 1, reverse }];

  const handleMilestone = useCallback((p: number) => {
    setProgress((prev) => (Math.abs(prev - p) < 0.01 ? prev : p));
  }, []);

  const progressRef = useScrollProgress(containerRef, handleMilestone);

  // Smooth scroll-linked entrance for Orbital 360° AETHER ONE typography,
  // with center mask & softened opacity where text crosses over the phone.
  const watermarkProgress = Math.max(
    0,
    Math.min(1, (progress - 0.06) / 0.34)
  );
  const watermarkEase = 1 - Math.pow(1 - watermarkProgress, 3);
  const watermarkScale = 0.8 + watermarkEase * 0.24;
  const watermarkBlur = (1 - watermarkEase) * 20;

  return (
    <section
      id={id}
      ref={containerRef}
      className={`relative ${heightClass} bg-[#070709]`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Clean Unobstructed Hardware Frame Scrubber */}
        <CanvasScrubber
          segments={segments}
          progressRef={progressRef}
          paused={paused}
          studioTone={studioTone}
        />

        {/* Orbital 360° Typography (fades softly where it crosses the centered phone) */}
        {watermarkText && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center select-none"
            style={{
              opacity: watermarkEase * 0.52,
              transform: `scale(${watermarkScale.toFixed(4)})`,
              filter: `blur(${watermarkBlur.toFixed(1)}px)`,
              maskImage:
                "radial-gradient(ellipse 32% 76% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.65) 52%, rgba(0,0,0,1) 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 32% 76% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.65) 52%, rgba(0,0,0,1) 100%)",
              willChange: "transform, opacity, filter",
            }}
          >
            <span
              className="font-display-dot text-center text-[clamp(4.2rem,14vw,13.5rem)] leading-[0.95] tracking-[-0.04em] uppercase"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.26) 0%, rgba(200,204,208,0.04) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 32px rgba(0, 229, 255, 0.14))",
              }}
            >
              {watermarkText}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
