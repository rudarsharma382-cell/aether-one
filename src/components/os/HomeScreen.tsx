"use client";

import * as React from "react";
import {
  Activity,
  FileText,
  Flashlight,
  Pause,
  Play,
  Radio,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import { useAetherOS, type OsAppId } from "@/store/aetherOSStore";

type FolderItem =
  | { id: OsAppId; label: string; imgSrc: string }
  | { id: OsAppId; label: string; icon: React.ReactNode };

const FOLDER_ITEMS: FolderItem[] = [
  { id: "optics", label: "Optics", imgSrc: "/os/icons/camera.png" },
  { id: "synth", label: "Synth", imgSrc: "/os/icons/music.png" },
  { id: "thermals", label: "Maps", imgSrc: "/os/icons/maps.png" },
  { id: "glyph", label: "Glyph", icon: <Radio className="h-3.5 w-3.5" /> },
  { id: "notes", label: "Notes", icon: <FileText className="h-3.5 w-3.5" /> },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings className="h-3.5 w-3.5" />,
  },
];

export function HomeScreen() {
  const {
    state,
    setHomePage,
    openApp,
    toggleGlyphEnabled,
    toggleTorch,
    updateSynth,
    lockDevice,
    setShadeOpen,
    feedback,
  } = useAetherOS();

  const [dragX, setDragX] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [clockText, setClockText] = React.useState("10:20");

  React.useEffect(() => {
    const sync = () => {
      const now = new Date();
      setClockText(
        `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes()
        ).padStart(2, "0")}`
      );
    };
    sync();
    const id = window.setInterval(sync, 15000);
    return () => window.clearInterval(id);
  }, []);

  const dragRef = React.useRef<{
    id: number;
    startX: number;
    startY: number;
    startTime: number;
    lockedAxis: "x" | "y" | null;
  } | null>(null);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      lockedAxis: null,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const info = dragRef.current;
    if (!info || info.id !== e.pointerId) return;

    const dx = e.clientX - info.startX;
    const dy = e.clientY - info.startY;

    if (!info.lockedAxis) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        info.lockedAxis = "x";
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(dy) > 10) {
        info.lockedAxis = "y";
      } else {
        return;
      }
    }

    if (info.lockedAxis === "x") {
      const atLeftBound = state.homePage === 0 && dx > 0;
      const atRightBound = state.homePage === 1 && dx < 0;
      setDragX(atLeftBound || atRightBound ? dx * 0.28 : dx);
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const info = dragRef.current;
    if (!info || info.id !== e.pointerId) return;

    const dx = e.clientX - info.startX;
    const dt = Math.max(16, performance.now() - info.startTime);
    const vx = dx / dt;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (info.lockedAxis === "x") {
      if (state.homePage === 0 && (dx < -52 || vx < -0.35)) {
        setHomePage(1);
      } else if (state.homePage === 1 && (dx > 52 || vx > 0.35)) {
        setHomePage(0);
      }
    }

    dragRef.current = null;
    setDragging(false);
    setDragX(0);
  };

  const trackOffsetPct = state.homePage === 0 ? 0 : -50;

  return (
    <div className="flex h-full w-full flex-col justify-between px-4 pt-2 pb-2 select-none">
      {/* Swipeable 2-Page Home Layout */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex-1 overflow-hidden touch-pan-y"
      >
        <div
          className="flex h-full w-[200%]"
          style={{
            transform: `translate3d(calc(${trackOffsetPct}% + ${(dragX * 0.5).toFixed(1)}px), 0, 0)`,
            transition: dragging
              ? "none"
              : "transform 300ms cubic-bezier(0.22,1,0.36,1)",
            willChange: "transform",
          }}
        >
          {/* PAGE 0: Crisp Widgets + Sharp Icon Folder */}
          <div className="flex h-full w-1/2 flex-col justify-between pr-1">
            {/* Top Telemetry & Maps Pill */}
            <button
              type="button"
              onClick={() => openApp("thermals")}
              className="flex items-center justify-between rounded-[24px] bg-[#16171a]/92 px-3.5 py-2.5 text-left shadow-lg transition-transform duration-200 active:scale-[0.98] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <img
                  src="/os/icons/maps.png"
                  alt="Telemetry"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-display-dot text-lg leading-none text-white">
                    18°C · CLEAR
                  </div>
                  <div className="mt-1 font-mono-tabular text-[9px] tracking-[0.12em] text-[#8e9299] uppercase">
                    H 40° / L 18° · SAN FRANCISCO
                  </div>
                </div>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#D93829] signal-pulse" />
            </button>

            {/* Middle 2-Column Widget Cluster */}
            <div className="my-auto grid grid-cols-2 gap-3 py-2">
              {/* Left Column */}
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-label="Glyph Studio"
                    onClick={() => openApp("glyph")}
                    className={`flex aspect-square items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                      state.glyph.enabled
                        ? "bg-[#16171a]/95 text-white"
                        : "bg-[#16171a]/80 text-[#7A7F86]"
                    }`}
                  >
                    <Radio
                      className={`h-5 w-5 ${
                        state.glyph.enabled ? "text-[#D93829]" : ""
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    aria-label="Toggle Glyph Torch"
                    onClick={toggleTorch}
                    className={`flex aspect-square items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                      state.torchOn
                        ? "bg-white text-black"
                        : "bg-[#16171a]/95 text-white"
                    }`}
                  >
                    <Flashlight className="h-5 w-5" />
                  </button>
                </div>

                {/* Dot-Matrix Digital Clock Pill */}
                <button
                  type="button"
                  onClick={lockDevice}
                  className="flex items-center justify-between rounded-[22px] bg-[#16171a]/92 px-4 py-3.5 text-left shadow-lg transition-transform duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <span className="font-display-dot text-[1.65rem] leading-none text-white">
                    {clockText}
                  </span>
                  <span className="font-mono-tabular text-[9px] tracking-[0.12em] text-[#8e9299] uppercase">
                    HOME
                  </span>
                </button>

                {/* 3x3 App Folder with Crisp Asset Icons */}
                <div className="grid grid-cols-3 gap-1.5 rounded-[26px] bg-[#16171a]/92 p-2.5 shadow-lg">
                  {FOLDER_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      title={item.label}
                      onClick={() => openApp(item.id)}
                      className="flex aspect-square items-center justify-center overflow-hidden rounded-full bg-[#24262b] text-[#f4f6f8] transition-transform hover:scale-105 cursor-pointer"
                    >
                      {"imgSrc" in item ? (
                        <img
                          src={item.imgSrc}
                          alt={item.label}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        item.icon
                      )}
                    </button>
                  ))}
                  <button
                    type="button"
                    title="Quick Shade"
                    onClick={() => setShadeOpen(true)}
                    className="flex aspect-square items-center justify-center rounded-full bg-[#24262b] text-[#f4f6f8] transition-colors hover:bg-white hover:text-black cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Glyph Toggle"
                    onClick={toggleGlyphEnabled}
                    className={`flex aspect-square items-center justify-center rounded-full transition-colors cursor-pointer ${
                      state.glyph.enabled
                        ? "bg-[#D93829] text-white"
                        : "bg-[#24262b] text-[#8e9299]"
                    }`}
                  >
                    <Activity className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Page 2"
                    onClick={() => setHomePage(1)}
                    className="flex aspect-square items-center justify-center rounded-full bg-[#24262b] text-[#8e9299] hover:text-white cursor-pointer"
                  >
                    <span className="grid grid-cols-2 gap-0.5">
                      <span className="h-1 w-1 rounded-full bg-current" />
                      <span className="h-1 w-1 rounded-full bg-current" />
                      <span className="h-1 w-1 rounded-full bg-current" />
                      <span className="h-1 w-1 rounded-full bg-current" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-3">
                {/* 2x2 Dot-Matrix Telemetry Widget */}
                <button
                  type="button"
                  onClick={() => openApp("thermals")}
                  className="flex aspect-square flex-col justify-between rounded-[26px] bg-[#16171a]/92 p-4 text-left shadow-lg transition-transform duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex items-center justify-between font-mono-tabular text-[9px] text-[#8e9299] uppercase">
                    <span>TELEMETRY</span>
                    <span className="text-[#D93829]">LIVE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg
                      width="26"
                      height="28"
                      viewBox="0 0 26 28"
                      aria-hidden="true"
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
                    <div className="flex flex-1 gap-1">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-1 w-1 rounded-full ${
                            i < 5 ? "bg-white" : "bg-white/25"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="font-display-dot text-lg text-white">
                    31.4°C
                  </div>
                </button>

                {/* REC / Synth Pill Widget */}
                <button
                  type="button"
                  onClick={() => {
                    feedback("tick");
                    updateSynth({ playing: !state.synth.playing });
                  }}
                  className="flex items-center justify-between rounded-full bg-[#16171a]/92 px-4 py-3.5 shadow-lg transition-transform duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-3.5 w-3.5 rounded-full bg-[#D93829] ${
                        state.synth.playing ? "signal-pulse" : ""
                      }`}
                    />
                    <span className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-white uppercase">
                      {state.synth.playing ? "PLAY" : "SYNTH"}
                    </span>
                  </div>
                  {state.synth.playing ? (
                    <Pause className="h-3.5 w-3.5 text-white" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-[#8e9299]" />
                  )}
                </button>

                {/* Bottom 2 Circular Quick Launchers */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-label="Spec Pad"
                    onClick={() => openApp("notes")}
                    className="flex aspect-square items-center justify-center rounded-full bg-[#16171a]/95 text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <FileText className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Settings"
                    onClick={() => openApp("settings")}
                    className="flex aspect-square items-center justify-center rounded-full bg-[#16171a]/95 text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Settings className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* PAGE 1: Synth Deck + Hardware Sync + Sharp 6-Icon Grid */}
          <div className="flex h-full w-1/2 flex-col justify-between pl-1">
            <div className="space-y-3">
              {/* Synth Deck Card with Sharp Music Icon */}
              <div className="flex items-center justify-between rounded-[24px] bg-[#16171a]/92 p-3.5 shadow-lg">
                <button
                  type="button"
                  onClick={() => openApp("synth")}
                  className="flex items-center gap-3 text-left cursor-pointer"
                >
                  <img
                    src="/os/icons/music.png"
                    alt="Synth"
                    className="h-12 w-12 rounded-2xl object-cover"
                  />
                  <div>
                    <div className="font-mono-tabular text-[9px] tracking-[0.14em] text-[#8e9299] uppercase">
                      AUDIO SYNTH
                    </div>
                    <div className="text-sm font-medium text-white">
                      {state.synth.preset}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  aria-label="Toggle synth"
                  onClick={() => {
                    feedback("tick");
                    updateSynth({ playing: !state.synth.playing });
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#24262b] text-white hover:bg-white hover:text-black cursor-pointer"
                >
                  {state.synth.playing ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="rounded-[24px] bg-[#16171a]/92 p-4 shadow-lg">
                <div className="flex items-center justify-between font-mono-tabular text-[9px] tracking-[0.14em] text-[#8e9299] uppercase">
                  <span>AETHER S1 · TI-6AL-4V</span>
                  <span className="text-[#D93829]">SYNCED</span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-white">
                  {state.finish.toUpperCase()} CHASSIS
                </div>
                <div className="mt-1 font-mono-tabular text-[10px] text-[#8e9299]">
                  Glyph:{" "}
                  {state.glyph.enabled
                    ? state.glyph.pattern.toUpperCase()
                    : "OFF"}{" "}
                  · {state.glyph.arcs.filter(Boolean).length}/4 arcs active
                </div>
              </div>
            </div>

            <div className="my-auto grid grid-cols-3 gap-3 py-2">
              {FOLDER_ITEMS.map((item) => (
                <button
                  key={`p1-${item.id}`}
                  type="button"
                  onClick={() => openApp(item.id)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer"
                >
                  <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#16171a]/95 text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
                    {"imgSrc" in item ? (
                      <img
                        src={item.imgSrc}
                        alt={item.label}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      item.icon
                    )}
                  </div>
                  <span className="font-mono-tabular text-[9px] text-white drop-shadow">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Page Indicator Dots */}
      <div className="my-1.5 flex items-center justify-center gap-2">
        {([0, 1] as const).map((page) => (
          <button
            key={page}
            type="button"
            aria-label={`Home page ${page + 1}`}
            onClick={() => setHomePage(page)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              state.homePage === page
                ? "w-5 bg-white"
                : "w-1.5 bg-white/35 hover:bg-white/65"
            }`}
          />
        ))}
      </div>

      {/* Pinned 4-Circle Bottom Dock Using High-Res Icons from assets/icon */}
      <div className="grid grid-cols-4 gap-3 pt-1 pb-1">
        <button
          type="button"
          aria-label="Optics Lab"
          onClick={() => openApp("optics")}
          className="flex aspect-square items-center justify-center overflow-hidden rounded-full bg-[#16171a]/95 shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <img
            src="/os/icons/camera.png"
            alt="Optics"
            className="h-full w-full object-cover"
          />
        </button>

        <button
          type="button"
          aria-label="Synth Deck"
          onClick={() => openApp("synth")}
          className="flex aspect-square items-center justify-center overflow-hidden rounded-full bg-[#16171a]/95 shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <img
            src="/os/icons/music.png"
            alt="Synth"
            className="h-full w-full object-cover"
          />
        </button>

        <button
          type="button"
          aria-label="Thermals & Maps"
          onClick={() => openApp("thermals")}
          className="flex aspect-square items-center justify-center overflow-hidden rounded-full bg-[#16171a]/95 shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <img
            src="/os/icons/maps.png"
            alt="Thermals"
            className="h-full w-full object-cover"
          />
        </button>

        <button
          type="button"
          aria-label="Lock Screen"
          onClick={lockDevice}
          className="flex aspect-square items-center justify-center overflow-hidden rounded-full bg-[#16171a]/95 shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <img
            src="/os/icons/clock.png"
            alt="Lock"
            className="h-full w-full object-cover"
          />
        </button>
      </div>
    </div>
  );
}
