"use client";

import {
  Activity,
  Camera,
  CloudSun,
  Lock,
  Music,
  Pause,
  Play,
  Radio,
} from "lucide-react";
import type { OsRoute } from "./AetherOs";

interface HomeScreenProps {
  glyphActive: boolean;
  isPlaying: boolean;
  onToggleGlyph: () => void;
  onTogglePlay: () => void;
  onNavigate: (route: OsRoute) => void;
}

export function HomeScreen({
  glyphActive,
  isPlaying,
  onToggleGlyph,
  onTogglePlay,
  onNavigate,
}: HomeScreenProps) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#141518] px-4 py-3">
      {/* Monochrome Widget Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Weather Widget */}
        <div className="flex flex-col justify-between border border-white/[0.08] bg-[#0A0A0C] p-3.5 h-32">
          <div className="flex items-center justify-between text-[#C8CCD0]">
            <CloudSun className="h-5 w-5 stroke-[1.5]" />
            <span className="font-mono-tabular text-[9px] tracking-[0.14em] text-[#7A7F86] uppercase">
              SFO
            </span>
          </div>
          <div>
            <div className="font-mono-tabular text-2xl text-[#F4F6F8]">40°</div>
            <div className="font-mono-tabular text-[10px] text-[#7A7F86]">
              H 40° / L 10°
            </div>
          </div>
        </div>

        {/* Minimalist Clock Widget */}
        <div className="flex flex-col items-center justify-center border border-white/[0.08] bg-[#0A0A0C] p-3.5 h-32">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/15">
            <span className="absolute top-1.5 font-mono-tabular text-[8px] text-[#7A7F86]">
              12
            </span>
            <span className="absolute right-2 font-mono-tabular text-[8px] text-[#7A7F86]">
              3
            </span>
            <span className="absolute bottom-1.5 font-mono-tabular text-[8px] text-[#7A7F86]">
              6
            </span>
            <span className="absolute left-2 font-mono-tabular text-[8px] text-[#7A7F86]">
              9
            </span>
            {/* Hour & Minute Hands */}
            <div className="h-5 w-[1.5px] -translate-y-2 -rotate-45 origin-bottom bg-[#F4F6F8]" />
            <div className="absolute h-7 w-[1px] -translate-y-3 rotate-[120deg] origin-bottom bg-[#C8CCD0]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
          </div>
        </div>

        {/* Audio Player Mini-Widget */}
        <div className="col-span-2 flex items-center justify-between border border-white/[0.08] bg-[#0A0A0C] px-3.5 py-3">
          <button
            type="button"
            onClick={() => onNavigate("audio")}
            className="text-left cursor-pointer"
          >
            <div className="font-mono-tabular text-[9px] tracking-[0.14em] text-[#7A7F86] uppercase">
              AUDIO DECK
            </div>
            <div className="mt-0.5 text-sm font-medium text-[#F4F6F8]">
              Starlight
            </div>
            <div className="font-mono-tabular text-[10px] text-[#7A7F86]">
              Aether Acoustics · 24-bit
            </div>
          </button>

          <button
            type="button"
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            onClick={onTogglePlay}
            className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#141518] text-[#F4F6F8] hover:border-[#C8CCD0] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Hardware Glyph Toggle */}
        <button
          type="button"
          onClick={onToggleGlyph}
          className="flex flex-col justify-between border border-white/[0.08] bg-[#0A0A0C] p-3.5 text-left transition-colors hover:border-white/25 cursor-pointer h-24"
        >
          <div className="flex w-full items-center justify-between">
            <Radio className="h-4 w-4 text-[#C8CCD0]" />
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                glyphActive ? "bg-[#D93829] signal-pulse" : "bg-[#7A7F86]"
              }`}
            />
          </div>
          <div className="font-mono-tabular text-[10px] tracking-[0.12em] text-[#C8CCD0] uppercase">
            GLYPH {glyphActive ? "ON" : "OFF"}
          </div>
        </button>

        {/* System Diagnostics Shortcut */}
        <button
          type="button"
          onClick={() => onNavigate("system")}
          className="flex flex-col justify-between border border-white/[0.08] bg-[#0A0A0C] p-3.5 text-left transition-colors hover:border-white/25 cursor-pointer h-24"
        >
          <div className="flex w-full items-center justify-between">
            <Activity className="h-4 w-4 text-[#C8CCD0]" />
            <span className="font-mono-tabular text-[9px] text-[#7A7F86]">
              3NM
            </span>
          </div>
          <div className="font-mono-tabular text-[10px] tracking-[0.12em] text-[#C8CCD0] uppercase">
            TELEMETRY
          </div>
        </button>
      </div>

      {/* 4-App Bottom Dock */}
      <div className="grid grid-cols-4 gap-2 border-t hairline-border pt-3">
        <button
          type="button"
          onClick={() => onNavigate("system")}
          className="flex flex-col items-center gap-1 border border-white/[0.08] bg-[#0A0A0C] py-2.5 text-[#C8CCD0] hover:border-white/25 cursor-pointer"
        >
          <Activity className="h-4 w-4" />
          <span className="font-mono-tabular text-[8px] uppercase">Sys</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("audio")}
          className="flex flex-col items-center gap-1 border border-white/[0.08] bg-[#0A0A0C] py-2.5 text-[#C8CCD0] hover:border-white/25 cursor-pointer"
        >
          <Music className="h-4 w-4" />
          <span className="font-mono-tabular text-[8px] uppercase">Audio</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("camera")}
          className="flex flex-col items-center gap-1 border border-white/[0.08] bg-[#0A0A0C] py-2.5 text-[#C8CCD0] hover:border-white/25 cursor-pointer"
        >
          <Camera className="h-4 w-4" />
          <span className="font-mono-tabular text-[8px] uppercase">Cam</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("lock")}
          className="flex flex-col items-center gap-1 border border-white/[0.08] bg-[#0A0A0C] py-2.5 text-[#C8CCD0] hover:border-white/25 cursor-pointer"
        >
          <Lock className="h-4 w-4" />
          <span className="font-mono-tabular text-[8px] uppercase">Lock</span>
        </button>
      </div>
    </div>
  );
}

