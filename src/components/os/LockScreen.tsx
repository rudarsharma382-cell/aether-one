"use client";

import { useState } from "react";
import { Camera, Flashlight, Lock, Unlock } from "lucide-react";

interface LockScreenProps {
  onUnlock: () => void;
  onOpenCamera: () => void;
}

export function LockScreen({ onUnlock, onOpenCamera }: LockScreenProps) {
  const [torchOn, setTorchOn] = useState(false);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0D0E10] px-5 pb-4 pt-3">
      {/* Monochrome Ink-Wash Wallpaper Matching Lock-Handoff Video */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 640"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1D20" />
            <stop offset="55%" stopColor="#3B3F44" />
            <stop offset="100%" stopColor="#0E0F12" />
          </linearGradient>
        </defs>
        <rect width="360" height="640" fill="url(#sky)" />
        {/* Vertical Mist Bands */}
        <rect x="34" y="0" width="44" height="440" fill="#FFFFFF" opacity="0.06" />
        <rect x="112" y="0" width="60" height="460" fill="#FFFFFF" opacity="0.05" />
        <rect x="240" y="0" width="48" height="440" fill="#FFFFFF" opacity="0.05" />
        {/* Moon */}
        <circle cx="205" cy="145" r="24" fill="#E4E7EA" opacity="0.88" />
        {/* Distant Mountain & Pagoda Silhouette */}
        <path
          d="M0 400 Q70 340 140 380 T290 350 L360 390 L360 460 L0 460 Z"
          fill="#16181B"
        />
        <path
          d="M235 350 L275 350 L265 322 L245 322 Z M240 322 L270 322 L262 296 L248 296 Z M244 296 L266 296 L255 268 Z"
          fill="#0B0C0E"
        />
        {/* Lake Horizon & Boat */}
        <rect x="0" y="458" width="360" height="182" fill="#0B0C0E" />
        <ellipse cx="176" cy="482" rx="46" ry="5" fill="#1F2226" />
        <path d="M130 478 Q176 490 222 478 L210 484 L142 484 Z" fill="#050607" />
        <circle cx="176" cy="454" r="4" fill="#050607" />
        <path d="M170 458 L182 458 L184 478 L168 478 Z" fill="#050607" />
        {/* Water Ripple Lines */}
        <line x1="120" y1="505" x2="232" y2="505" stroke="#C8CCD0" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="145" y1="520" x2="210" y2="520" stroke="#C8CCD0" strokeOpacity="0.14" strokeWidth="1" />
      </svg>

      {/* Subtle Torch Edge Feedback */}
      <div
        className={`pointer-events-none absolute inset-0 border-2 border-[#F4F6F8]/60 transition-opacity duration-200 ${
          torchOn ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Lock Clock */}
      <div className="relative z-10 mt-4">
        <div className="flex items-center gap-2 font-mono-tabular text-[10px] tracking-[0.16em] text-[#C8CCD0] uppercase">
          <Lock className="h-3 w-3" />
          <span>Sun · Dec 27</span>
        </div>
        <div className="mt-1 font-mono-tabular text-6xl font-normal tracking-[-0.04em] text-[#F4F6F8]">
          10:20
        </div>
        <div className="mt-2 inline-flex items-center gap-2 border border-white/[0.12] bg-[#0A0A0C]/85 px-2.5 py-1 font-mono-tabular text-[10px] text-[#C8CCD0]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
          40° CLEAR · GLYPH STANDBY
        </div>
      </div>

      {/* Unlock Action & Bottom Shortcuts */}
      <div className="relative z-10 space-y-4">
        <button
          type="button"
          onClick={onUnlock}
          className="group flex w-full items-center justify-between border border-white/20 bg-[#0A0A0C]/85 px-4 py-3 font-mono-tabular text-[11px] tracking-[0.16em] text-[#F4F6F8] uppercase transition-colors hover:border-[#C8CCD0] cursor-pointer"
        >
          <span>Tap to Unlock</span>
          <Unlock className="h-3.5 w-3.5 text-[#C8CCD0] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>

        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Toggle flashlight"
            onClick={() => setTorchOn((v) => !v)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              torchOn
                ? "border-[#F4F6F8] bg-[#F4F6F8] text-[#0A0A0C]"
                : "border-white/20 bg-[#0A0A0C]/80 text-[#C8CCD0] hover:border-white/40"
            }`}
          >
            <Flashlight className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Open camera"
            onClick={onOpenCamera}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0C]/80 text-[#C8CCD0] transition-colors hover:border-white/40 cursor-pointer"
          >
            <Camera className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

