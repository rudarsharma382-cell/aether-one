"use client";

import { useState } from "react";

type TierKey = "one" | "pro";

const SPEC_ROWS = [
  {
    feature: "Compute Core Architecture",
    one: "Aether S1 · 3nm · 12 GB LPDDR5X",
    pro: "Aether S1 Pro · 3nm · 16 GB LPDDR5X",
  },
  {
    feature: "Display Output Engine",
    one: "6.78\" LTPO OLED (1–120 Hz · 2,600 nits)",
    pro: "6.78\" LTPO OLED (Calibrated Raw Reference)",
  },
  {
    feature: "Optical Array",
    one: "50 MP 1-inch Primary + 50 MP Periscope",
    pro: "50 MP 1-inch Primary + Dual-Gain Raw Pipeline",
  },
  {
    feature: "Chassis Weight & Profile",
    one: "189 g // 7.8 mm Titanium Rail",
    pro: "194 g // 7.8 mm DLC Obsidian Rail",
  },
];

export function ComparisonSection() {
  const [tier, setTier] = useState<TierKey>("one");

  return (
    <section className="relative z-20 mx-auto max-w-[1100px] px-6 py-28 sm:py-36">
      <div className="mb-14 text-center">
        <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#00e5ff] uppercase drop-shadow-[0_0_10px_rgba(0,229,255,0.4)]">
          COMPARISON MATRIX
        </span>
        <h2 className="arc-gradient-title text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.05] font-black tracking-[-0.04em]">
          Choose Your Power.
        </h2>
      </div>

      {/* ARC Pill Toggle */}
      <div className="mb-12 flex justify-center">
        <div className="flex gap-1 rounded-full border border-white/10 bg-[rgba(14,16,22,0.8)] p-1">
          <button
            type="button"
            onClick={() => setTier("one")}
            className={`rounded-full px-7 py-2.5 text-sm transition-all duration-300 cursor-pointer ${
              tier === "one"
                ? "bg-gradient-to-br from-[#00e5ff] to-[#0077fe] font-bold text-black shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                : "font-semibold text-[#94a3b8] hover:text-white"
            }`}
          >
            AETHER ONE
          </button>
          <button
            type="button"
            onClick={() => setTier("pro")}
            className={`rounded-full px-7 py-2.5 text-sm transition-all duration-300 cursor-pointer ${
              tier === "pro"
                ? "bg-gradient-to-br from-[#00e5ff] to-[#0077fe] font-bold text-black shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                : "font-semibold text-[#94a3b8] hover:text-white"
            }`}
          >
            AETHER ONE PRO
          </button>
        </div>
      </div>

      {/* ARC Rounded-28px Frosted Spec Table */}
      <div className="overflow-x-auto rounded-[28px] border border-white/[0.08] bg-[rgba(20,22,29,0.65)] shadow-[0_30px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-[40px]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="px-8 py-6 text-[1.05rem] font-extrabold text-white">
                Specification
              </th>
              <th className="px-8 py-6 text-[1.05rem] font-extrabold text-white">
                Standard Config
              </th>
              <th className="px-8 py-6 text-[1.05rem] font-extrabold text-white">
                Batch 01 Pro
              </th>
            </tr>
          </thead>
          <tbody>
            {SPEC_ROWS.map((row) => (
              <tr
                key={row.feature}
                className="border-b border-white/[0.05] last:border-b-0"
              >
                <td className="px-8 py-6 text-[1rem] font-bold text-white">
                  {row.feature}
                </td>
                <td
                  className={`px-8 py-6 text-[0.98rem] transition-colors ${
                    tier === "one" ? "font-semibold text-white" : "text-[#94a3b8]"
                  }`}
                >
                  {row.one}
                </td>
                <td
                  className={`px-8 py-6 text-[0.98rem] transition-colors ${
                    tier === "pro" ? "font-semibold text-white" : "text-[#94a3b8]"
                  }`}
                >
                  {row.pro}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
