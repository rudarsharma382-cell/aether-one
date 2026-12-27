"use client";

import type { WallpaperId } from "@/store/aetherOSStore";

interface WallpaperLayerProps {
  wallpaper: WallpaperId;
  parallaxX?: number;
  parallaxY?: number;
  torchOn?: boolean;
  dimmed?: boolean;
}

export function WallpaperLayer({
  wallpaper,
  parallaxX = 0,
  parallaxY = 0,
  torchOn = false,
  dimmed = false,
}: WallpaperLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0A0C]">
      <div
        className="absolute -inset-3 transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${parallaxX.toFixed(2)}px, ${parallaxY.toFixed(2)}px, 0)`,
          willChange: "transform",
        }}
      >
        {wallpaper === "titanium-pill" && (
          <div
            className="h-full w-full"
            style={{
              backgroundColor: "#26282c",
              backgroundImage: [
                "radial-gradient(ellipse 90% 55% at 50% 45%, rgba(255,255,255,0.22) 0%, rgba(160,164,170,0.08) 45%, rgba(10,10,12,0.55) 100%)",
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.03) 3px, rgba(12,13,16,0.42) 8px, rgba(220,224,230,0.14) 13px, rgba(18,20,24,0.35) 18px)",
                "linear-gradient(180deg, #1b1d21 0%, #7d828a 38%, #4b4f56 68%, #141518 100%)",
              ].join(", "),
              backgroundBlendMode: "screen, overlay, normal",
            }}
          />
        )}

        {wallpaper === "ink-horizon" && (
          <img
            src="/os/lock-wallpaper.jpg"
            alt=""
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
        )}

        {wallpaper === "glyph-wireframe" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 360 640"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            <rect width="360" height="640" fill="#0B0C0F" />
            <circle
              cx="180"
              cy="220"
              r="110"
              fill="none"
              stroke="#C8CCD0"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            <circle
              cx="180"
              cy="220"
              r="86"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.24"
              strokeDasharray="60 28 95 28"
              strokeWidth="2.2"
            />
            <circle cx="248" cy="296" r="4.5" fill="#D93829" opacity="0.9" />
            <path
              d="M90 360 H210 Q245 360 245 395 V490 Q245 520 215 520 H140"
              fill="none"
              stroke="#C8CCD0"
              strokeOpacity="0.14"
              strokeWidth="1.2"
            />
          </svg>
        )}

        {wallpaper === "obsidian-matte" && (
          <div
            className="h-full w-full bg-[#0A0A0C]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
        )}
      </div>

      {/* Crisp contrast scrim without blurring the artwork */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-250 ${
          dimmed ? "opacity-20" : "opacity-10"
        }`}
      />

      {/* Glyph Torch Edge Illumination */}
      <div
        className={`absolute inset-0 border-[3px] border-[#F4F6F8]/80 shadow-[inset_0_0_28px_rgba(255,255,255,0.35)] transition-opacity duration-200 ${
          torchOn ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
