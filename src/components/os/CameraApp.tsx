"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";

const MODES = ["PHOTO", "PORTRAIT", "VIDEO"] as const;
type CameraMode = (typeof MODES)[number];

interface CameraAppProps {
  onBack: () => void;
}

export function CameraApp({ onBack }: CameraAppProps) {
  const [mode, setMode] = useState<CameraMode>("PHOTO");
  const [shutterCount, setShutterCount] = useState(0);
  const [recording, setRecording] = useState(false);
  const [flash, setFlash] = useState(false);

  const handleShutter = () => {
    if (mode === "VIDEO") {
      setRecording((v) => !v);
      return;
    }
    setShutterCount((c) => c + 1);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 140);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#08090B] px-4 py-3">
      {/* Top Optical Telemetry */}
      <div className="flex items-center justify-between font-mono-tabular text-[10px] text-[#C8CCD0]">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 uppercase hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Exit
        </button>
        <span>50MP · F/1.7 · RAW</span>
        <span>SHOTS: {shutterCount}</span>
      </div>

      {/* Viewfinder Frame */}
      <div className="relative my-3 flex-1 overflow-hidden border border-white/[0.12] bg-[#141518]">
        {/* Architectural Rule-of-Thirds Grid */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="border border-white/[0.05]" />
          ))}
        </div>

        {/* Center Reticle */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-16 w-16 border border-[#C8CCD0]/60">
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-[#C8CCD0]" />
          </div>
        </div>

        {recording && (
          <div className="absolute left-3 top-3 flex items-center gap-1.5 border border-white/15 bg-[#0A0A0C]/90 px-2 py-1 font-mono-tabular text-[10px] text-[#F4F6F8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D93829] signal-pulse" />
            REC 4K60
          </div>
        )}

        {/* Shutter Flash Overlay */}
        <div
          className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-150 ${
            flash ? "opacity-45" : "opacity-0"
          }`}
        />
      </div>

      {/* Mode Switcher & Shutter */}
      <div className="space-y-4 pb-1">
        <div className="flex justify-center gap-5 font-mono-tabular text-[10px] tracking-[0.16em]">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setRecording(false);
              }}
              className={`cursor-pointer transition-colors ${
                mode === m
                  ? "text-[#F4F6F8] underline underline-offset-4"
                  : "text-[#7A7F86] hover:text-[#C8CCD0]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center">
          <button
            type="button"
            aria-label="Capture"
            onClick={handleShutter}
            className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C8CCD0] p-1 cursor-pointer"
          >
            <span
              className={`h-full w-full rounded-full transition-colors ${
                mode === "VIDEO"
                  ? recording
                    ? "bg-[#D93829] scale-75 rounded-sm"
                    : "bg-[#D93829]"
                  : "bg-[#F4F6F8]"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

