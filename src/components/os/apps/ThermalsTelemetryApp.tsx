"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import { useAetherOS } from "@/store/aetherOSStore";
import { FRAME_MANIFEST } from "@/lib/frames";

export function ThermalsTelemetryApp() {
  const { state, closeApp } = useAetherOS();
  const [fps, setFps] = React.useState(60);

  React.useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      frames++;
      if (now - last >= 500) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const totalFrames =
    FRAME_MANIFEST.exploded.count +
    FRAME_MANIFEST.orbit.count +
    FRAME_MANIFEST.showcase.count +
    FRAME_MANIFEST["lock-handoff"].count;

  const rows = [
    ["RUNTIME FPS", `${fps} Hz`],
    ["THERMAL CORE", "31.4 °C Nominal"],
    ["BATTERY", "94% · 5,200 mAh"],
    ["SEQUENCE FRAMES", `${totalFrames} WebP (1080p)`],
    ["CHASSIS", `${state.finish.toUpperCase()} Ti-6Al-4V`],
  ];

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
          THERMALS
        </span>
      </div>

      <div className="my-auto space-y-4">
        {/* Thermal Curve Sparkline */}
        <div className="border border-white/[0.08] bg-[#141518] p-3">
          <div className="flex items-center justify-between font-mono-tabular text-[10px]">
            <span className="text-[#7A7F86]">VAPOR CHAMBER LOAD</span>
            <span className="text-[#F4F6F8]">{fps} FPS</span>
          </div>
          <svg
            viewBox="0 0 240 58"
            className="mt-2 h-14 w-full"
            aria-hidden="true"
          >
            <polyline
              fill="none"
              stroke="#C8CCD0"
              strokeWidth="1.5"
              points="0,42 30,38 60,40 90,31 120,28 150,33 180,26 210,29 240,25"
            />
            <circle cx="240" cy="25" r="2.5" fill="#D93829" />
          </svg>
        </div>

        <dl className="divide-y divide-white/[0.08] border-y hairline-border font-mono-tabular text-[11px]">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between py-2">
              <dt className="text-[#7A7F86]">{k}</dt>
              <dd className="text-[#F4F6F8]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="font-mono-tabular text-[9px] tracking-[0.14em] text-[#7A7F86] uppercase">
        CANVAS SCRUB PAUSED WHILE OS ACTIVE
      </div>
    </div>
  );
}

