"use client";

import * as React from "react";
import {
  AlarmClock,
  Bluetooth,
  FileText,
  Flashlight,
  Radio,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAetherOS } from "@/store/aetherOSStore";

interface LockScreenProps {
  onSwipeProgress?: (ratio: number) => void;
}

export function LockScreen({ onSwipeProgress }: LockScreenProps) {
  const {
    state,
    unlock,
    toggleTorch,
    toggleWifi,
    toggleGlyphEnabled,
    setSoundEnabled,
    openApp,
  } = useAetherOS();

  const [dragY, setDragY] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [clockDigits, setClockDigits] = React.useState("1020");
  const [dateLabel, setDateLabel] = React.useState("Sun, Dec 27");

  const dragRef = React.useRef<{
    id: number;
    startY: number;
    startTime: number;
  } | null>(null);

  React.useEffect(() => {
    const sync = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClockDigits(`${hh}${mm}`);
      setDateLabel(
        now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };
    sync();
    const id = window.setInterval(sync, 15000);
    return () => window.clearInterval(id);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = {
      id: e.pointerId,
      startY: e.clientY,
      startTime: performance.now(),
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.id !== e.pointerId) return;
    const dy = e.clientY - dragRef.current.startY;
    const nextY = dy < 0 ? dy : dy * 0.2;
    setDragY(nextY);
    onSwipeProgress?.(Math.max(0, Math.min(1, -nextY / 180)));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.id !== e.pointerId) return;
    const dy = e.clientY - dragRef.current.startY;
    const dt = Math.max(16, performance.now() - dragRef.current.startTime);
    const vy = dy / dt;
    dragRef.current = null;
    setDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (dy < -48 || vy < -0.35) {
      setDragY(0);
      onSwipeProgress?.(0);
      unlock();
    } else {
      setDragY(0);
      onSwipeProgress?.(0);
    }
  };

  const swipeRatio = Math.max(0, Math.min(1, -dragY / 220));
  const liveScale = 1 - swipeRatio * 0.04;

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative flex h-full w-full flex-col justify-between px-4 pt-3 pb-3 select-none touch-none"
      style={{
        transform: `translate3d(0, ${dragY.toFixed(1)}px, 0) scale(${liveScale.toFixed(4)})`,
        opacity: Math.max(0.15, 1 - swipeRatio * 0.85),
        transition: dragging
          ? "none"
          : "transform 280ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease",
        willChange: "transform, opacity",
      }}
    >
      {/* Top Centered Date + Alarm & Bold 4-Digit Dot-Matrix Clock */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#F4F6F8]/95 drop-shadow">
          <span>{dateLabel}</span>
          <span className="inline-flex items-center gap-1 opacity-85">
            <AlarmClock className="h-3 w-3" />
            <span>06:20</span>
          </span>
        </div>

        <div className="font-display-dot mt-1.5 text-[4.6rem] leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.55)]">
          {clockDigits}
        </div>

        {/* Center Lock Widget Cluster */}
        <div className="mt-6 flex w-full items-center justify-center gap-3">
          {/* Left 2 Circles */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              aria-label="Toggle Sound"
              onClick={() => setSoundEnabled(!state.soundEnabled)}
              className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
                state.soundEnabled
                  ? "bg-[#18191d]/92 text-[#F4F6F8]"
                  : "bg-[#2c2e35]/95 text-[#D93829]"
              }`}
            >
              {state.soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              aria-label="Toggle Glyph Ring"
              onClick={toggleGlyphEnabled}
              className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
                state.glyph.enabled
                  ? "bg-[#18191d]/92 text-[#F4F6F8]"
                  : "bg-[#18191d]/75 text-[#7A7F86]"
              }`}
            >
              <Radio
                className={`h-4 w-4 ${
                  state.glyph.enabled ? "text-[#D93829]" : ""
                }`}
              />
            </button>
          </div>

          {/* Center Square Dot-Matrix Telemetry Card */}
          <button
            type="button"
            onClick={() => openApp("thermals")}
            className="flex h-[108px] w-[108px] flex-col items-center justify-center rounded-[24px] bg-[#18191d]/92 p-3 shadow-xl transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="flex w-full items-center justify-between gap-1">
              <div className="flex flex-1 items-center gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-[3px] w-[3px] rounded-full ${
                      i < 7 ? "bg-[#C8CCD0]" : "bg-[#C8CCD0]/30"
                    }`}
                  />
                ))}
              </div>
              <svg
                width="20"
                height="24"
                viewBox="0 0 26 28"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle cx="13" cy="4" r="2" fill="#F4F6F8" />
                <circle cx="13" cy="9" r="1.8" fill="#F4F6F8" />
                <circle cx="9" cy="12" r="1.6" fill="#F4F6F8" />
                <circle cx="17" cy="12" r="1.6" fill="#F4F6F8" />
                <circle cx="13" cy="14" r="1.8" fill="#F4F6F8" />
                <circle cx="10" cy="19" r="1.6" fill="#F4F6F8" />
                <circle cx="16" cy="19" r="1.6" fill="#F4F6F8" />
                <circle cx="8" cy="24" r="1.6" fill="#F4F6F8" />
                <circle cx="18" cy="24" r="1.6" fill="#F4F6F8" />
              </svg>
            </div>
          </button>

          {/* Right 2 Circles */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              aria-label="Toggle Connectivity"
              onClick={toggleWifi}
              className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
                state.wifiOn
                  ? "bg-[#18191d]/92 text-[#F4F6F8]"
                  : "bg-[#18191d]/70 text-[#7A7F86]"
              }`}
            >
              <Bluetooth className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Toggle Flashlight"
              onClick={toggleTorch}
              className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                state.torchOn
                  ? "bg-[#F4F6F8] text-[#0A0A0C]"
                  : "bg-[#18191d]/92 text-[#F4F6F8]"
              }`}
            >
              <Flashlight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Fingerprint Ring + Sharp Shortcuts */}
      <div className="flex flex-col items-center gap-2.5">
        <div className="flex w-full items-center justify-between px-1">
          <button
            type="button"
            aria-label="Open Spec Pad"
            onClick={() => openApp("notes")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#18191d]/92 text-[#F4F6F8] shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <FileText className="h-4 w-4" />
          </button>

          {/* Center Fingerprint Unlock Ring (No blur!) */}
          <button
            type="button"
            aria-label="Unlock Aether OS"
            onClick={unlock}
            className="group flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/85 bg-black/35 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span className="h-10 w-10 rounded-full border border-white/30 transition-colors group-hover:border-white/70" />
          </button>

          <button
            type="button"
            aria-label="Open Optics Lab"
            onClick={() => openApp("optics")}
            className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#18191d]/92 shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <img
              src="/os/icons/camera.png"
              alt="Optics"
              className="h-full w-full object-cover"
            />
          </button>
        </div>

        <div className="font-mono-tabular text-[9px] tracking-[0.06em] text-[#F4F6F8]/85 drop-shadow">
          94% · Swipe up or tap ring
        </div>
      </div>
    </div>
  );
}
