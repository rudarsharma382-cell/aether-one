"use client";

import * as React from "react";
import { ChevronLeft, Pause, Play } from "lucide-react";
import { useAetherOS, type SynthPreset } from "@/store/aetherOSStore";

const PRESETS: { name: SynthPreset; hz: number }[] = [
  { name: "Titanium Sine", hz: 220 },
  { name: "Sub-Zero Pulse", hz: 146.8 },
  { name: "Glyph Harmonic", hz: 329.6 },
];

const BARS = [
  34, 62, 82, 48, 92, 68, 42, 86, 56, 72, 90, 46, 64, 80, 52, 74, 40, 62,
];

export function SynthDeckApp() {
  const { state, closeApp, updateSynth, feedback } = useAetherOS();

  // Gentle Web Audio ambient synth when playing & unmuted
  React.useEffect(() => {
    if (!state.synth.playing || !state.soundEnabled || typeof window === "undefined") {
      return;
    }
    const preset =
      PRESETS.find((p) => p.name === state.synth.preset) ?? PRESETS[0];

    let ctx: AudioContext | null = null;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return;
      ctx = new Ctx();
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc2.type = "triangle";
      osc.frequency.value = preset.hz;
      osc2.frequency.value = preset.hz * 1.5;

      filter.type = "lowpass";
      filter.frequency.value = 640;

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.025, ctx.currentTime + 0.15);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc2.start();

      return () => {
        try {
          osc.stop();
          osc2.stop();
          void ctx?.close();
        } catch {
          // Ignore cleanup errors
        }
      };
    } catch {
      return;
    }
  }, [state.synth.playing, state.synth.preset, state.soundEnabled]);

  React.useEffect(() => {
    if (!state.synth.playing) return;
    const id = window.setInterval(() => {
      updateSynth({
        position: state.synth.position >= 100 ? 0 : state.synth.position + 1,
      });
    }, 260);
    return () => window.clearInterval(id);
  }, [state.synth.playing, state.synth.position, updateSynth]);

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
          SYNTH DECK
        </span>
      </div>

      {/* Waveform Bars + Scrubber */}
      <div className="my-auto space-y-4">
        <div className="flex h-28 items-end justify-between gap-1 border border-white/[0.08] bg-[#141518] px-3 py-4">
          {BARS.map((h, i) => {
            const pct = (i / (BARS.length - 1)) * 100;
            const passed = pct <= state.synth.position;
            return (
              <span
                key={i}
                className="w-1.5 transition-all duration-150"
                style={{
                  height: `${h}%`,
                  backgroundColor: passed ? "#F4F6F8" : "#3F434A",
                }}
              />
            );
          })}
        </div>

        <input
          aria-label="Waveform scrubber"
          type="range"
          min={0}
          max={100}
          value={state.synth.position}
          onChange={(e) => updateSynth({ position: Number(e.target.value) })}
          className="w-full accent-[#C8CCD0] cursor-pointer"
        />

        {/* Sound Presets */}
        <div className="space-y-1.5">
          {PRESETS.map((p) => {
            const active = state.synth.preset === p.name;
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  feedback("tick");
                  updateSynth({ preset: p.name });
                }}
                className={`flex w-full items-center justify-between border px-3 py-2 font-mono-tabular text-[10px] uppercase cursor-pointer ${
                  active
                    ? "border-[#C8CCD0] bg-[#141518] text-[#F4F6F8]"
                    : "border-white/[0.07] bg-[#0A0A0C] text-[#7A7F86]"
                }`}
              >
                <span>{p.name}</span>
                <span>{p.hz} HZ</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between border-t hairline-border pt-3">
        <span className="font-mono-tabular text-[10px] text-[#7A7F86]">
          24-BIT / 96KHZ
        </span>
        <button
          type="button"
          aria-label={state.synth.playing ? "Pause synth" : "Play synth"}
          onClick={() => {
            feedback("tick");
            updateSynth({ playing: !state.synth.playing });
          }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F6F8] text-[#0A0A0C] hover:bg-white cursor-pointer"
        >
          {state.synth.playing ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
