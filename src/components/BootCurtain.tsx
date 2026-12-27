"use client";

import { useEffect, useState } from "react";
import {
  preloadAllPriorityKeyframes,
  startBackgroundFrameFill,
} from "@/hooks/useFrameSequence";

export function BootCurtain() {
  const [progress, setProgress] = useState(14);
  const [status, setStatus] = useState("INITIALIZING SYSTEM ARCHITECTURE...");
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let mounted = true;
    let finished = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const complete = () => {
      if (!mounted || finished) return;
      finished = true;
      setProgress(100);
      setStatus("ALL SYSTEMS OPERATIONAL");
      startBackgroundFrameFill();

      window.setTimeout(() => {
        if (!mounted) return;
        setExiting(true);
        document.body.style.overflow = prevOverflow;
        window.setTimeout(() => {
          if (mounted) setHidden(true);
        }, 700);
      }, 200);
    };

    const safetyTimer = window.setTimeout(complete, 2200);

    preloadAllPriorityKeyframes((ratio) => {
      if (!mounted || finished) return;
      const pct = Math.min(96, Math.round(18 + ratio * 78));
      setProgress(pct);
      setStatus(
        ratio > 0.65
          ? "CALIBRATING 3D FRAME SEQUENCES"
          : "DECODING INTRA-FRAME ASSETS"
      );
    }).then(complete);

    return () => {
      mounted = false;
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#070709] select-none transition-[opacity,transform,filter] duration-700 ease-in-out ${
        exiting
          ? "pointer-events-none opacity-0 scale-[1.04] blur-xl"
          : "opacity-100 scale-100 blur-0"
      }`}
    >
      <div className="flex w-[min(90vw,360px)] flex-col items-center gap-8">
        {/* Brand Emblem (ARC-inspired) */}
        <div className="relative flex flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(217,56,41,0.12)_0%,rgba(255,255,255,0.06)_45%,transparent_70%)] blur-xl"
          />
          <img
            src="/logo-full.png"
            alt="Aether One"
            className="relative h-24 w-auto object-contain drop-shadow-[0_0_18px_rgba(255,255,255,0.22)]"
          />
        </div>

        {/* Hairline Progress Track */}
        <div className="w-full space-y-3">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8E8E93] to-white shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-[width] duration-250 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[0.65rem] font-semibold tracking-[0.12em] text-[#6e6e73] uppercase">
            <span>{status}</span>
            <span className="font-mono-tabular text-[#a1a1a6]">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
