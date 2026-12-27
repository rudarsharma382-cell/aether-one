"use client";

import { ChevronLeft } from "lucide-react";

interface SystemAppProps {
  glyphActive: boolean;
  onToggleGlyph: () => void;
  onBack: () => void;
}

const TELEMETRY_ROWS = [
  ["SOC", "Aether S1 · 3nm"],
  ["MEMORY", "16 GB LPDDR5X"],
  ["CHASSIS", "Grade-5 Titanium"],
  ["BATTERY", "94% · 5,200 mAh"],
  ["THERMAL", "31.4 °C Nominal"],
];

export function SystemApp({
  glyphActive,
  onToggleGlyph,
  onBack,
}: SystemAppProps) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0E0F12] px-5 py-4">
      <div className="flex items-center justify-between border-b hairline-border pb-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 font-mono-tabular text-[10px] tracking-[0.14em] text-[#C8CCD0] uppercase hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Home
        </button>
        <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#7A7F86] uppercase">
          DIAGNOSTICS
        </span>
      </div>

      <div className="my-auto space-y-5">
        <div className="border border-white/[0.08] bg-[#141518] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-tabular text-[11px] tracking-[0.14em] text-[#F4F6F8] uppercase">
              Rear Glyph Array
            </span>
            <button
              type="button"
              onClick={onToggleGlyph}
              className="border border-white/15 bg-[#0A0A0C] px-2.5 py-1 font-mono-tabular text-[10px] text-[#F4F6F8] uppercase cursor-pointer"
            >
              {glyphActive ? "Disable" : "Enable"}
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 font-mono-tabular text-[10px] text-[#7A7F86]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                glyphActive ? "bg-[#D93829] signal-pulse" : "bg-[#7A7F86]"
              }`}
            />
            {glyphActive
              ? "Signal LED active · 12-zone ring armed"
              : "Array standby"}
          </div>
        </div>

        <dl className="divide-y divide-white/[0.08] border-y hairline-border font-mono-tabular text-[11px]">
          {TELEMETRY_ROWS.map(([key, val]) => (
            <div key={key} className="flex justify-between py-2.5">
              <dt className="text-[#7A7F86]">{key}</dt>
              <dd className="text-[#C8CCD0]">{val}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="font-mono-tabular text-[9px] tracking-[0.14em] text-[#7A7F86] uppercase">
        AETHER OS 1.0 · VERIFIED BUILD
      </div>
    </div>
  );
}

