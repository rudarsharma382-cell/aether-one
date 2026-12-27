"use client";

import { ChevronLeft, RotateCcw } from "lucide-react";
import { useAetherOS, type WallpaperId } from "@/store/aetherOSStore";

const WALLPAPERS: { id: WallpaperId; label: string }[] = [
  { id: "titanium-pill", label: "Titanium Pill" },
  { id: "ink-horizon", label: "Ink Horizon" },
  { id: "glyph-wireframe", label: "Glyph Wire" },
  { id: "obsidian-matte", label: "Obsidian Matte" },
];

export function SettingsApp() {
  const {
    state,
    closeApp,
    setWallpaper,
    setMotionIntensity,
    setSoundEnabled,
    setHapticsEnabled,
    resetTour,
  } = useAetherOS();

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0C0F] px-4 py-3 select-none">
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
          SETTINGS
        </span>
      </div>

      <div className="my-2 space-y-3 overflow-y-auto pr-0.5">
        {/* Wallpaper Picker */}
        <div>
          <div className="mb-1.5 font-mono-tabular text-[9px] tracking-[0.14em] text-[#7A7F86] uppercase">
            WALLPAPER
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {WALLPAPERS.map((wp) => (
              <button
                key={wp.id}
                type="button"
                onClick={() => setWallpaper(wp.id)}
                className={`border px-2.5 py-2 text-left font-mono-tabular text-[10px] uppercase cursor-pointer ${
                  state.wallpaper === wp.id
                    ? "border-[#F4F6F8] bg-[#141518] text-[#F4F6F8]"
                    : "border-white/[0.08] bg-[#0A0A0C] text-[#7A7F86]"
                }`}
              >
                {wp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Motion Intensity */}
        <div>
          <div className="mb-1.5 font-mono-tabular text-[9px] tracking-[0.14em] text-[#7A7F86] uppercase">
            PARALLAX MOTION
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(["standard", "reduced"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMotionIntensity(m)}
                className={`border py-1.5 font-mono-tabular text-[10px] uppercase cursor-pointer ${
                  state.motionIntensity === m
                    ? "border-[#C8CCD0] bg-[#141518] text-[#F4F6F8]"
                    : "border-white/[0.08] bg-[#0A0A0C] text-[#7A7F86]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Sound & Haptics Toggles */}
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSoundEnabled(!state.soundEnabled)}
            className="flex w-full items-center justify-between border border-white/[0.08] bg-[#141518] px-3 py-2 font-mono-tabular text-[10px] uppercase cursor-pointer"
          >
            <span className="text-[#C8CCD0]">Audio Micro-Clicks</span>
            <span className="text-[#F4F6F8]">
              {state.soundEnabled ? "ON" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHapticsEnabled(!state.hapticsEnabled)}
            className="flex w-full items-center justify-between border border-white/[0.08] bg-[#141518] px-3 py-2 font-mono-tabular text-[10px] uppercase cursor-pointer"
          >
            <span className="text-[#C8CCD0]">Touch Haptics</span>
            <span className="text-[#F4F6F8]">
              {state.hapticsEnabled ? "ON" : "OFF"}
            </span>
          </button>
        </div>
      </div>

      {/* Reset Tour */}
      <button
        type="button"
        onClick={resetTour}
        className="flex w-full items-center justify-center gap-2 border border-[#D93829]/60 bg-[#141518] py-2 font-mono-tabular text-[10px] tracking-[0.14em] text-[#F4F6F8] uppercase hover:border-[#D93829] cursor-pointer"
      >
        <RotateCcw className="h-3 w-3 text-[#D93829]" />
        Reset Tour &amp; State
      </button>
    </div>
  );
}

