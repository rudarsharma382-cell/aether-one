"use client";

import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { LockScreen } from "./LockScreen";
import { HomeScreen } from "./HomeScreen";
import { AudioApp } from "./AudioApp";
import { CameraApp } from "./CameraApp";
import { SystemApp } from "./SystemApp";

export type OsRoute = "lock" | "home" | "audio" | "camera" | "system";

interface AetherOsProps {
  onExit: () => void;
  onContinueConfigure: () => void;
}

export function AetherOs({ onExit, onContinueConfigure }: AetherOsProps) {
  const [route, setRoute] = useState<OsRoute>("lock");
  const [glyphActive, setGlyphActive] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0A0A0C] text-[#C8CCD0]">
      {/* Persistent Escape Hatch Top Bar */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b hairline-border px-4 sm:px-8">
        <div className="flex items-center gap-3 font-mono-tabular text-[11px] tracking-[0.16em] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D93829] signal-pulse" />
          <span className="text-[#F4F6F8]">AETHER OS 1.0</span>
          <span className="hidden sm:inline text-[#7A7F86]">
            · DOM RUNTIME · CANVAS PAUSED
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onContinueConfigure}
            className="hidden sm:flex items-center gap-1.5 border border-white/[0.1] bg-[#141518] px-3 py-1.5 font-mono-tabular text-[10px] tracking-[0.14em] text-[#C8CCD0] uppercase transition-colors hover:border-[#C8CCD0] hover:text-white cursor-pointer"
          >
            Configure
            <ArrowRight className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={onExit}
            className="flex items-center gap-1.5 border border-white/[0.16] bg-[#141518] px-3 py-1.5 font-mono-tabular text-[10px] tracking-[0.14em] text-[#F4F6F8] uppercase transition-colors hover:border-[#D93829] cursor-pointer"
          >
            <X className="h-3 w-3 text-[#D93829]" />
            Exit OS
            <span className="hidden md:inline text-[#7A7F86]">[ESC]</span>
          </button>
        </div>
      </div>

      {/* Centered Monochrome Phone Chassis */}
      <div className="flex flex-1 items-center justify-center overflow-hidden px-4 py-4">
        <div className="relative flex h-[min(760px,calc(100vh-128px))] w-full max-w-[370px] flex-col overflow-hidden rounded-[40px] border border-[#C8CCD0]/30 bg-[#0A0A0C] p-2.5">
          {/* Inner Bezel Screen */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[31px] border border-white/[0.08] bg-[#111215]">
            {/* Status Bar + Camera Cutout */}
            <div className="relative z-20 flex h-9 shrink-0 items-center justify-between px-6 pt-1 font-mono-tabular text-[10px] text-[#C8CCD0]">
              <span>10:20</span>
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full border border-white/10 bg-[#050507]"
              />
              <div className="flex items-center gap-1.5">
                {glyphActive && (
                  <span
                    title="Glyph Matrix Active"
                    className="h-1.5 w-1.5 rounded-full bg-[#D93829]"
                  />
                )}
                <span>5G</span>
                <span>94%</span>
              </div>
            </div>

            {/* Active OS Screen View */}
            <div className="relative flex-1 overflow-hidden">
              {route === "lock" && (
                <LockScreen
                  onUnlock={() => setRoute("home")}
                  onOpenCamera={() => setRoute("camera")}
                />
              )}
              {route === "home" && (
                <HomeScreen
                  glyphActive={glyphActive}
                  isPlaying={isPlaying}
                  onToggleGlyph={() => setGlyphActive((v) => !v)}
                  onTogglePlay={() => setIsPlaying((v) => !v)}
                  onNavigate={setRoute}
                />
              )}
              {route === "audio" && (
                <AudioApp
                  isPlaying={isPlaying}
                  onTogglePlay={() => setIsPlaying((v) => !v)}
                  onBack={() => setRoute("home")}
                />
              )}
              {route === "camera" && (
                <CameraApp onBack={() => setRoute("home")} />
              )}
              {route === "system" && (
                <SystemApp
                  glyphActive={glyphActive}
                  onToggleGlyph={() => setGlyphActive((v) => !v)}
                  onBack={() => setRoute("home")}
                />
              )}
            </div>

            {/* Bottom Home Indicator / Back Gesture */}
            <div className="relative z-20 flex h-6 shrink-0 items-center justify-center">
              <button
                type="button"
                aria-label={route === "lock" ? "Unlock device" : "Return to home screen"}
                onClick={() => setRoute(route === "lock" ? "home" : "home")}
                className="h-1 w-24 rounded-full bg-white/30 transition-colors hover:bg-white/70 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom OS Escape / Route Strip */}
      <div className="flex h-10 shrink-0 items-center justify-between border-t hairline-border px-4 sm:px-8 font-mono-tabular text-[10px] tracking-[0.14em] text-[#7A7F86] uppercase">
        <span>
          VIEW: {route.toUpperCase()} · GPU TRANSFORM/OPACITY ONLY
        </span>
        <button
          type="button"
          onClick={onExit}
          className="text-[#C8CCD0] hover:text-white cursor-pointer"
        >
          Return to Scroll ↑
        </button>
      </div>
    </div>
  );
}

