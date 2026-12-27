"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useAetherOS, type FinishId } from "@/store/aetherOSStore";

const FINISHES: {
  id: FinishId;
  name: string;
  swatch: string;
  delta: number;
}[] = [
  {
    id: "titanium",
    name: "Natural Titanium",
    swatch: "#8e9299",
    delta: 0,
  },
  {
    id: "obsidian",
    name: "Space Black",
    swatch: "#1c1c1e",
    delta: 50,
  },
  {
    id: "silver",
    name: "Raw Silver",
    swatch: "#e5e5ea",
    delta: 0,
  },
];

const CHIPS = [
  {
    id: "s1",
    name: "Aether S1",
    subtitle: "3nm 8-Core CPU • Dedicated Neural Engine • Hardware ISP",
    delta: 0,
  },
  {
    id: "s1-pro",
    name: "Aether S1 Pro",
    subtitle: "3nm 10-Core CPU • Dual-Gain Raw Pipeline • 16-Core NPU",
    delta: 150,
  },
];

const STORAGES = [
  {
    id: "256",
    label: "256GB UFS 4.0 Storage",
    subtitle: "12GB LPDDR5X Unified Memory • 4.2 GB/s Sequential Read",
    shortLabel: "256GB",
    ramLabel: "12GB RAM",
    delta: 0,
  },
  {
    id: "512",
    label: "512GB UFS 4.0 Storage",
    subtitle: "16GB LPDDR5X Unified Memory • 4.2 GB/s Sequential Read",
    shortLabel: "512GB",
    ramLabel: "16GB RAM",
    delta: 120,
  },
  {
    id: "1tb",
    label: "1TB UFS 4.0 Storage",
    subtitle: "16GB LPDDR5X Unified Memory • Raw Capture Buffer",
    shortLabel: "1TB",
    ramLabel: "16GB RAM",
    delta: 240,
  },
];

export function ConfigureSection() {
  const { state: osState, setFinish } = useAetherOS();
  const finishId = osState.finish;
  const [chipId, setChipId] = useState("s1");
  const [storageId, setStorageId] = useState("512");
  const [reserved, setReserved] = useState(false);

  const selectedFinish =
    FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  const selectedChip = CHIPS.find((c) => c.id === chipId) ?? CHIPS[0];
  const selectedStorage =
    STORAGES.find((s) => s.id === storageId) ?? STORAGES[1];

  const basePrice = 899;
  const totalPrice =
    basePrice +
    selectedFinish.delta +
    selectedChip.delta +
    selectedStorage.delta;

  return (
    <section
      id="configure"
      className="relative z-20 w-full border-t border-white/[0.08] bg-black px-6 py-28 sm:py-36 select-none"
    >
      <div className="mx-auto max-w-[1080px]">
        <div className="mb-14">
          <span className="mb-2 block text-[0.85rem] font-semibold tracking-[0.12em] text-[#86868b] uppercase">
            CUSTOMIZE YOUR DEVICE
          </span>
          <h2 className="text-[clamp(2.4rem,4vw,3.8rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#f5f5f7]">
            Select your hardware specs.
          </h2>
        </div>

        <div className="mb-16 flex flex-col gap-12">
          {/* 1. Finish Swatches (ARC-inspired) */}
          <div className="flex flex-col">
            <div className="mb-5 flex items-baseline justify-between">
              <span className="text-[1.35rem] font-semibold tracking-[-0.01em] text-[#f5f5f7]">
                Finish
              </span>
              <span className="text-[0.9rem] text-[#86868b]">
                {selectedFinish.name}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-10 py-2">
              {FINISHES.map((finish) => {
                const active = finish.id === finishId;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => {
                      setFinish(finish.id);
                      setReserved(false);
                    }}
                    className="flex flex-col items-center gap-3.5 bg-transparent border-0 outline-none cursor-pointer"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 ${
                        active
                          ? "outline-2 outline-[#0071e3] outline-offset-4"
                          : "outline-2 outline-transparent outline-offset-4"
                      }`}
                    >
                      <div
                        className="h-9 w-9 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.5)]"
                        style={{ background: finish.swatch }}
                      />
                    </div>
                    <span className="text-[0.95rem] font-medium text-[#f5f5f7]">
                      {finish.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Processor Architecture */}
          <div className="flex flex-col">
            <div className="mb-5 flex items-baseline justify-between">
              <span className="text-[1.35rem] font-semibold tracking-[-0.01em] text-[#f5f5f7]">
                Processor
              </span>
              <span className="text-[0.9rem] text-[#86868b]">
                Aether Silicon Architecture
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {CHIPS.map((chip) => {
                const active = chip.id === chipId;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      setChipId(chip.id);
                      setReserved(false);
                    }}
                    className={`flex items-center justify-between rounded-[18px] px-8 py-7 text-left backdrop-blur-[20px] transition-all duration-200 cursor-pointer ${
                      active
                        ? "border-2 border-[#0071e3] bg-[rgba(44,44,46,0.85)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                        : "border border-white/[0.08] bg-[rgba(28,28,30,0.65)] hover:border-white/20 hover:bg-[rgba(38,38,42,0.85)]"
                    }`}
                  >
                    <div>
                      <div className="mb-1.5 text-[1.25rem] font-semibold tracking-[-0.015em] text-white">
                        {chip.name}
                      </div>
                      <div className="text-[0.95rem] leading-[1.4] text-[#86868b]">
                        {chip.subtitle}
                      </div>
                    </div>
                    <div className="ml-6 whitespace-nowrap text-[1.1rem] font-medium text-[#f5f5f7]">
                      {chip.delta === 0 ? "Included" : `+$${chip.delta}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Memory & Storage */}
          <div className="flex flex-col">
            <div className="mb-5 flex items-baseline justify-between">
              <span className="text-[1.35rem] font-semibold tracking-[-0.01em] text-[#f5f5f7]">
                Storage & Memory
              </span>
              <span className="text-[0.9rem] text-[#86868b]">
                Unified LPDDR5X + UFS 4.0
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {STORAGES.map((tier) => {
                const active = tier.id === storageId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      setStorageId(tier.id);
                      setReserved(false);
                    }}
                    className={`flex items-center justify-between rounded-[18px] px-8 py-7 text-left backdrop-blur-[20px] transition-all duration-200 cursor-pointer ${
                      active
                        ? "border-2 border-[#0071e3] bg-[rgba(44,44,46,0.85)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                        : "border border-white/[0.08] bg-[rgba(28,28,30,0.65)] hover:border-white/20 hover:bg-[rgba(38,38,42,0.85)]"
                    }`}
                  >
                    <div>
                      <div className="mb-1.5 text-[1.25rem] font-semibold tracking-[-0.015em] text-white">
                        {tier.label}
                      </div>
                      <div className="text-[0.95rem] leading-[1.4] text-[#86868b]">
                        {tier.subtitle}
                      </div>
                    </div>
                    <div className="ml-6 whitespace-nowrap text-[1.1rem] font-medium text-[#f5f5f7]">
                      {tier.delta === 0 ? "Included" : `+$${tier.delta}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ARC Floating Summary Bar */}
        <div className="flex flex-col items-center justify-between gap-6 rounded-[24px] border border-white/10 bg-[rgba(20,20,22,0.85)] px-8 py-6 text-center shadow-[0_30px_60px_rgba(0,0,0,0.7)] backdrop-blur-[30px] md:flex-row md:px-10 md:text-left">
          <div className="flex flex-col gap-1.5">
            <div className="text-[1.15rem] font-semibold tracking-[-0.01em] text-white">
              {selectedChip.name} • {selectedStorage.ramLabel} •{" "}
              {selectedStorage.shortLabel} • {selectedFinish.name}
            </div>
            <div className="text-[0.85rem] text-[#86868b]">
              {reserved
                ? "Batch 01 allocation locked. Estimated dispatch Q2."
                : `Synced with Aether OS · Glyph ${
                    osState.glyph.enabled
                      ? `${osState.glyph.pattern.toUpperCase()} (${osState.glyph.arcs.filter(Boolean).length}/4 arcs)`
                      : "OFF"
                  }`}
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="text-[2.2rem] font-bold tracking-[-0.03em] text-white tabular-nums">
              ${totalPrice.toLocaleString()}
            </div>
            <button
              type="button"
              onClick={() => setReserved((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full px-9 py-3.5 text-base font-semibold text-white transition-all duration-200 cursor-pointer ${
                reserved
                  ? "bg-[#1c1c1e] border border-[#00e5ff] text-white"
                  : "bg-[#0071e3] hover:scale-[1.02] hover:bg-[#0077ed]"
              }`}
            >
              {reserved ? (
                <>
                  <Check className="h-4 w-4 text-[#00e5ff]" />
                  Reserved
                </>
              ) : (
                "Pre-Order"
              )}
            </button>
          </div>
        </div>

        {/* ARC-style Minimal Footer */}
        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-10 text-[0.85rem] text-[#8e8e8e] sm:flex-row">
          <div>© 2026 Aether Hardware Labs. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#overview" className="transition-colors hover:text-[#00e5ff]">
              Overview
            </a>
            <a href="#teardown" className="transition-colors hover:text-[#00e5ff]">
              Architecture
            </a>
            <a href="#orbit" className="transition-colors hover:text-[#00e5ff]">
              360° Orbit
            </a>
            <a href="#configure" className="transition-colors hover:text-[#00e5ff]">
              Configure
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
