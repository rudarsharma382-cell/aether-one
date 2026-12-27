"use client";

import { ChevronLeft } from "lucide-react";
import {
  useAetherOS,
  type FinishId,
  type GlyphPattern,
} from "@/store/aetherOSStore";

const PATTERNS: GlyphPattern[] = ["pulse", "telemetry", "breath", "solid"];
const FINISHES: { id: FinishId; label: string }[] = [
  { id: "titanium", label: "Titanium" },
  { id: "obsidian", label: "Obsidian" },
  { id: "silver", label: "Silver" },
];

const ARC_LABELS = ["Top-L", "Top-R", "Ring", "Tail"] as const;

export function GlyphStudioApp() {
  const {
    state,
    closeApp,
    toggleGlyphEnabled,
    toggleGlyphArc,
    setGlyphPattern,
    setGlyphBrightness,
    setFinish,
  } = useAetherOS();

  const activeOpacity = state.glyph.enabled
    ? Math.max(0.2, state.glyph.brightness / 100)
    : 0.12;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0C0F] px-4 py-3 select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b hairline-border pb-2.5">
        <button
          type="button"
          onClick={closeApp}
          className="flex items-center gap-1 font-mono-tabular text-[10px] tracking-[0.14em] text-[#C8CCD0] uppercase hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Home
        </button>
        <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#7A7F86] uppercase">
          GLYPH STUDIO
        </span>
      </div>

      {/* Interactive Rear Glyph Matrix Preview */}
      <div className="my-2 flex items-center justify-between gap-3 border border-white/[0.08] bg-[#141518] p-3">
        <svg
          width="88"
          height="136"
          viewBox="0 0 88 136"
          className="shrink-0"
          aria-label="Rear Glyph Matrix Preview"
        >
          <rect
            x="4"
            y="4"
            width="80"
            height="128"
            rx="16"
            fill="#0A0A0C"
            stroke="#C8CCD0"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          {/* Camera Ring */}
          <circle
            cx="44"
            cy="36"
            r="16"
            fill="#141518"
            stroke="#7A7F86"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Arc 0: Top-Left */}
          <path
            d="M 16 26 A 24 24 0 0 1 30 14"
            fill="none"
            stroke={state.glyph.arcs[0] && state.glyph.enabled ? "#F4F6F8" : "#3A3D42"}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ opacity: state.glyph.arcs[0] ? activeOpacity : 0.2 }}
          />
          {/* Arc 1: Top-Right */}
          <path
            d="M 58 14 A 24 24 0 0 1 72 26"
            fill="none"
            stroke={state.glyph.arcs[1] && state.glyph.enabled ? "#F4F6F8" : "#3A3D42"}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ opacity: state.glyph.arcs[1] ? activeOpacity : 0.2 }}
          />
          {/* Arc 2: Center Ring */}
          <circle
            cx="44"
            cy="36"
            r="21"
            fill="none"
            stroke={state.glyph.arcs[2] && state.glyph.enabled ? "#F4F6F8" : "#3A3D42"}
            strokeWidth="2.5"
            strokeDasharray="24 44"
            style={{ opacity: state.glyph.arcs[2] ? activeOpacity : 0.2 }}
          />
          {/* Arc 3: Lower Tail */}
          <path
            d="M 44 74 V 104"
            fill="none"
            stroke={state.glyph.arcs[3] && state.glyph.enabled ? "#F4F6F8" : "#3A3D42"}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ opacity: state.glyph.arcs[3] ? activeOpacity : 0.2 }}
          />
          {/* Signal Red Tally */}
          <rect
            x="63"
            y="53"
            width="5"
            height="5"
            fill={state.glyph.enabled ? "#D93829" : "#3A3D42"}
          />
        </svg>

        {/* Arc Toggles + Master Switch */}
        <div className="flex flex-1 flex-col gap-2">
          <button
            type="button"
            onClick={toggleGlyphEnabled}
            className={`flex items-center justify-between border px-2.5 py-1.5 font-mono-tabular text-[10px] uppercase cursor-pointer ${
              state.glyph.enabled
                ? "border-[#D93829]/70 bg-[#0A0A0C] text-[#F4F6F8]"
                : "border-white/10 bg-[#0A0A0C] text-[#7A7F86]"
            }`}
          >
            <span>MASTER</span>
            <span>{state.glyph.enabled ? "ON" : "OFF"}</span>
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            {ARC_LABELS.map((label, idx) => {
              const i = idx as 0 | 1 | 2 | 3;
              const on = state.glyph.arcs[i];
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggleGlyphArc(i)}
                  className={`border py-1.5 font-mono-tabular text-[9px] uppercase cursor-pointer ${
                    on
                      ? "border-[#C8CCD0]/50 bg-[#0A0A0C] text-[#F4F6F8]"
                      : "border-white/[0.06] bg-[#0A0A0C]/60 text-[#7A7F86]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="space-y-1 pt-1">
            <div className="flex justify-between font-mono-tabular text-[9px] text-[#7A7F86]">
              <span>LUM</span>
              <span>{state.glyph.brightness}%</span>
            </div>
            <input
              aria-label="Glyph brightness"
              type="range"
              min={20}
              max={100}
              value={state.glyph.brightness}
              onChange={(e) => setGlyphBrightness(Number(e.target.value))}
              className="w-full accent-[#C8CCD0] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Pulse Pattern + Dot-Matrix Waveform Preview */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {PATTERNS.map((pat) => (
            <button
              key={pat}
              type="button"
              onClick={() => setGlyphPattern(pat)}
              className={`border py-1.5 font-mono-tabular text-[9px] uppercase cursor-pointer ${
                state.glyph.pattern === pat
                  ? "border-[#F4F6F8] bg-[#F4F6F8] text-[#0A0A0C]"
                  : "border-white/[0.08] bg-[#141518] text-[#7A7F86]"
              }`}
            >
              {pat}
            </button>
          ))}
        </div>

        {/* Sync Finish (Feeds Configurator) */}
        <div className="border border-white/[0.08] bg-[#141518] p-2.5">
          <div className="mb-1.5 flex justify-between font-mono-tabular text-[9px] text-[#7A7F86] uppercase">
            <span>REAR FINISH SYNC</span>
            <span className="text-[#C8CCD0]">CONFIGURATOR LINKED</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {FINISHES.map((fin) => (
              <button
                key={fin.id}
                type="button"
                onClick={() => setFinish(fin.id)}
                className={`border py-1.5 font-mono-tabular text-[9px] uppercase cursor-pointer ${
                  state.finish === fin.id
                    ? "border-[#C8CCD0] bg-[#0A0A0C] text-[#F4F6F8]"
                    : "border-white/[0.06] bg-[#0A0A0C]/50 text-[#7A7F86]"
                }`}
              >
                {fin.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

