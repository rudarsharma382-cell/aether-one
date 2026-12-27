"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import { useAetherOS, type FocalLength } from "@/store/aetherOSStore";

const FOCALS: { id: FocalLength; spec: string; scale: number }[] = [
  { id: "24mm", spec: "F/1.7 · 1-INCH", scale: 1 },
  { id: "50mm", spec: "F/2.0 · PORTRAIT", scale: 1.28 },
  { id: "120mm", spec: "F/2.6 · PERISCOPE", scale: 1.6 },
];

export function OpticsLabApp() {
  const { state, closeApp, updateOptics, triggerShutter } = useAetherOS();
  const [flash, setFlash] = React.useState(false);

  const activeFocal =
    FOCALS.find((f) => f.id === state.optics.focal) ?? FOCALS[0];

  const handleCapture = () => {
    triggerShutter();
    setFlash(true);
    window.setTimeout(() => setFlash(false), 140);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#08090B] px-4 py-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between font-mono-tabular text-[10px] text-[#C8CCD0]">
        <button
          type="button"
          onClick={closeApp}
          className="flex items-center gap-1 uppercase hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Home
        </button>
        <span>{activeFocal.spec}</span>
        <span>RAW: {state.optics.shots}</span>
      </div>

      {/* Calibrated Viewfinder */}
      <div className="relative my-2.5 flex-1 overflow-hidden border border-white/[0.12] bg-[#141518]">
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${activeFocal.scale})`,
            filter: state.optics.monoLut ? "grayscale(1)" : "none",
          }}
        >
          {/* Architectural Horizon Target */}
          <svg
            viewBox="0 0 300 320"
            className="h-full w-full opacity-55"
            aria-hidden="true"
          >
            <rect width="300" height="320" fill="#181A1E" />
            <circle cx="150" cy="120" r="46" fill="#C8CCD0" opacity="0.18" />
            <path
              d="M0 220 L85 155 L155 198 L225 142 L300 210 V320 H0 Z"
              fill="#0C0D10"
            />
          </svg>
        </div>

        {/* Rule of Thirds + Reticle */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="border border-white/[0.05]" />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-16 w-16 border border-[#C8CCD0]/65">
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37]" />
          </div>
        </div>

        {state.optics.filmGrain && (
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.45) 0.6px, transparent 0.6px)",
              backgroundSize: "4px 4px",
            }}
          />
        )}

        <div
          className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-150 ${
            flash ? "opacity-45" : "opacity-0"
          }`}
        />
      </div>

      {/* Focal Switcher, Toggles & Shutter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {FOCALS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => updateOptics({ focal: f.id })}
                className={`border px-2.5 py-1 font-mono-tabular text-[9px] uppercase cursor-pointer ${
                  state.optics.focal === f.id
                    ? "border-[#F4F6F8] bg-[#F4F6F8] text-[#0A0A0C]"
                    : "border-white/[0.1] bg-[#141518] text-[#7A7F86]"
                }`}
              >
                {f.id}
              </button>
            ))}
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateOptics({ monoLut: !state.optics.monoLut })}
              className={`border px-2 py-1 font-mono-tabular text-[9px] uppercase cursor-pointer ${
                state.optics.monoLut
                  ? "border-[#C8CCD0] text-[#F4F6F8]"
                  : "border-white/[0.08] text-[#7A7F86]"
              }`}
            >
              MONO
            </button>
            <button
              type="button"
              onClick={() =>
                updateOptics({ filmGrain: !state.optics.filmGrain })
              }
              className={`border px-2 py-1 font-mono-tabular text-[9px] uppercase cursor-pointer ${
                state.optics.filmGrain
                  ? "border-[#C8CCD0] text-[#F4F6F8]"
                  : "border-white/[0.08] text-[#7A7F86]"
              }`}
            >
              GRAIN
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            aria-label="Capture RAW frame"
            onClick={handleCapture}
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C8CCD0] p-1 cursor-pointer"
          >
            <span className="h-full w-full rounded-full bg-[#F4F6F8] transition-transform active:scale-90" />
          </button>
        </div>
      </div>
    </div>
  );
}

