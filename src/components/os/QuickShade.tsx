"use client";

import {
  ChevronUp,
  Flashlight,
  Lock,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Volume2,
  VolumeX,
  Wifi,
} from "lucide-react";
import { useAetherOS } from "@/store/aetherOSStore";

interface QuickShadeProps {
  onExitOS: () => void;
}

export function QuickShade({ onExitOS }: QuickShadeProps) {
  const {
    state,
    setShadeOpen,
    toggleTorch,
    toggleWifi,
    setSoundEnabled,
    toggleGlyphEnabled,
    setGlyphBrightness,
    updateSynth,
    lockDevice,
    feedback,
  } = useAetherOS();

  return (
    <div
      aria-hidden={!state.shadeOpen}
      className={`absolute inset-0 z-30 flex flex-col justify-between bg-[#0B0C0F]/96 px-4 pt-[46px] pb-4 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        state.shadeOpen
          ? "pointer-events-auto opacity-100 translate-y-0"
          : "pointer-events-none opacity-0 -translate-y-4"
      }`}
    >
      <div className="space-y-3">
        {/* Clean Header Below Dynamic Island */}
        <div className="flex items-center justify-between px-1 font-mono-tabular text-[10px] tracking-[0.16em] text-[#8e9299] uppercase">
          <span>QUICK SHADE</span>
          <span>AETHER OS 1.0</span>
        </div>

        {/* 2x2 Rounded Control Pills */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={toggleTorch}
            className={`flex h-20 flex-col justify-between rounded-[22px] p-3.5 text-left transition-colors cursor-pointer ${
              state.torchOn
                ? "bg-[#f4f6f8] text-[#0A0A0C]"
                : "border border-white/[0.08] bg-[#16171a] text-[#C8CCD0]"
            }`}
          >
            <Flashlight className="h-4 w-4" />
            <span className="font-mono-tabular text-[10px] uppercase">
              Torch · {state.torchOn ? "ON" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleWifi}
            className={`flex h-20 flex-col justify-between rounded-[22px] p-3.5 text-left transition-colors cursor-pointer ${
              state.wifiOn
                ? "border border-white/20 bg-[#1c1e22] text-[#F4F6F8]"
                : "border border-white/[0.08] bg-[#111215] text-[#7A7F86]"
            }`}
          >
            <Wifi className="h-4 w-4" />
            <span className="font-mono-tabular text-[10px] uppercase">
              Wi-Fi · {state.wifiOn ? "6E" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled(!state.soundEnabled)}
            className={`flex h-20 flex-col justify-between rounded-[22px] p-3.5 text-left transition-colors cursor-pointer ${
              state.soundEnabled
                ? "border border-white/20 bg-[#1c1e22] text-[#F4F6F8]"
                : "border border-white/[0.08] bg-[#111215] text-[#7A7F86]"
            }`}
          >
            {state.soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
            <span className="font-mono-tabular text-[10px] uppercase">
              Audio · {state.soundEnabled ? "ON" : "MUTED"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleGlyphEnabled}
            className={`flex h-20 flex-col justify-between rounded-[22px] p-3.5 text-left transition-colors cursor-pointer ${
              state.glyph.enabled
                ? "border border-[#D93829]/70 bg-[#1c1e22] text-[#F4F6F8]"
                : "border border-white/[0.08] bg-[#111215] text-[#7A7F86]"
            }`}
          >
            <Radio className="h-4 w-4" />
            <span className="font-mono-tabular text-[10px] uppercase">
              Glyph · {state.glyph.enabled ? "ARMED" : "OFF"}
            </span>
          </button>
        </div>

        {/* Glyph Brightness Slider Pill */}
        <div className="rounded-[22px] border border-white/[0.08] bg-[#16171a] px-4 py-3">
          <div className="mb-2 flex justify-between font-mono-tabular text-[10px] text-[#8e9299] uppercase">
            <span>Glyph Luminance</span>
            <span className="text-white">{state.glyph.brightness}%</span>
          </div>
          <input
            aria-label="Quick Shade Glyph luminance"
            type="range"
            min={20}
            max={100}
            value={state.glyph.brightness}
            onChange={(e) => setGlyphBrightness(Number(e.target.value))}
            className="w-full accent-white cursor-pointer"
          />
        </div>

        {/* Synth Quick Control */}
        <div className="flex items-center justify-between rounded-[22px] border border-white/[0.08] bg-[#16171a] px-4 py-3">
          <div>
            <div className="font-mono-tabular text-[9px] text-[#8e9299] uppercase">
              SYNTH DECK
            </div>
            <div className="text-xs font-medium text-white">
              {state.synth.preset}
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle playback"
            onClick={() => {
              feedback("tick");
              updateSynth({ playing: !state.synth.playing });
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black cursor-pointer"
          >
            {state.synth.playing ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Utility Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={lockDevice}
            className="flex items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-[#16171a] py-2.5 font-mono-tabular text-[10px] tracking-[0.12em] text-[#C8CCD0] uppercase hover:border-white/30 cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5" />
            Lock
          </button>

          <button
            type="button"
            onClick={onExitOS}
            className="flex items-center justify-center gap-2 rounded-full border border-[#D93829]/60 bg-[#16171a] py-2.5 font-mono-tabular text-[10px] tracking-[0.12em] text-[#F4F6F8] uppercase hover:border-[#D93829] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#D93829]" />
            Reset OS
          </button>
        </div>
      </div>

      {/* Close Handle */}
      <button
        type="button"
        onClick={() => setShadeOpen(false)}
        className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-[#16171a] py-2.5 font-mono-tabular text-[10px] tracking-[0.14em] text-[#C8CCD0] uppercase hover:text-white cursor-pointer"
      >
        <ChevronUp className="h-3.5 w-3.5" />
        Close Shade
      </button>
    </div>
  );
}
