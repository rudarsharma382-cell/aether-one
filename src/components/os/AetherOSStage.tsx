"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Component as IPhoneFrame } from "@/components/ui/iphone";
import { useAetherOS } from "@/store/aetherOSStore";
import { WallpaperLayer } from "./wallpapers/WallpaperLayer";
import { LockScreen } from "./LockScreen";
import { HomeScreen } from "./HomeScreen";
import { QuickShade } from "./QuickShade";
import { GlyphStudioApp } from "./apps/GlyphStudioApp";
import { OpticsLabApp } from "./apps/OpticsLabApp";
import { ThermalsTelemetryApp } from "./apps/ThermalsTelemetryApp";
import { SynthDeckApp } from "./apps/SynthDeckApp";
import { SpecPadApp } from "./apps/SpecPadApp";
import { SettingsApp } from "./apps/SettingsApp";

export function AetherOSStage() {
  const [parallax, setParallax] = React.useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [lockSwipeRatio, setLockSwipeRatio] = React.useState(0);
  const [edgeDragX, setEdgeDragX] = React.useState(0);
  const [edgeDragging, setEdgeDragging] = React.useState(false);

  const edgeGestureRef = React.useRef<{
    id: number;
    kind: "back" | "shade";
    startX: number;
    startY: number;
    startTime: number;
  } | null>(null);

  const {
    state,
    enterOS,
    closeApp,
    setShadeOpen,
    lockDevice,
    unlock,
    resetTour,
  } = useAetherOS();

  React.useEffect(() => {
    if (state.mode === "docked") {
      enterOS("locked");
    }
  }, [state.mode, enterOS]);

  const onDevicePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (state.motionIntensity === "reduced") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setParallax({ x: -nx * 6, y: -ny * 6 });

    const gesture = edgeGestureRef.current;
    if (!gesture || gesture.id !== e.pointerId) return;
    if (gesture.kind === "back") {
      const dx = Math.max(0, e.clientX - gesture.startX);
      setEdgeDragX(dx);
    }
  };

  const onDevicePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    if (localY < 56 && !state.shadeOpen) {
      edgeGestureRef.current = {
        id: e.pointerId,
        kind: "shade",
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    if (state.mode === "app" && localX < 28 && !state.shadeOpen) {
      edgeGestureRef.current = {
        id: e.pointerId,
        kind: "back",
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
      };
      setEdgeDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const onDevicePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const gesture = edgeGestureRef.current;
    if (!gesture || gesture.id !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const dt = Math.max(16, performance.now() - gesture.startTime);
    if (gesture.kind === "shade") {
      const dy = e.clientY - gesture.startY;
      if (dy > 38) setShadeOpen(true);
    } else if (gesture.kind === "back") {
      const dx = e.clientX - gesture.startX;
      const vx = dx / dt;
      setEdgeDragging(false);
      setEdgeDragX(0);
      if (dx > 50 || vx > 0.35) {
        closeApp();
      }
    }

    edgeGestureRef.current = null;
  };

  const renderActiveApp = () => {
    switch (state.activeApp) {
      case "glyph":
        return <GlyphStudioApp />;
      case "optics":
        return <OpticsLabApp />;
      case "thermals":
        return <ThermalsTelemetryApp />;
      case "synth":
        return <SynthDeckApp />;
      case "notes":
        return <SpecPadApp />;
      case "settings":
        return <SettingsApp />;
      default:
        return null;
    }
  };

  const activeView = state.mode === "docked" ? "locked" : state.mode;

  const frameThemeClass =
    state.finish === "obsidian"
      ? "from-[#25272c] to-[#111215]"
      : state.finish === "titanium"
        ? "from-[#a69a8a] to-[#7c7368]"
        : "from-gray-100 to-gray-200";

  return (
    <section
      id="os"
      className="relative z-20 w-full border-y hairline-border bg-[#070709] px-4 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="mb-4 text-xs font-bold tracking-[0.18em] text-[#00e5ff] uppercase">
            AETHER OS 1.0 // INTERACTIVE DEVICE
          </span>
          <h2 className="arc-gradient-title text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.06] font-black tracking-[-0.035em]">
            Monochrome OS, zero bloat.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#86868b] sm:text-base">
            Tap the fingerprint ring or swipe up to unlock, drag across pages,
            pull the top bar for Quick Shade, and sync chassis &amp; Glyph
            choices directly with the configurator below.
          </p>
        </div>

        {/* Centered New iPhone Mockup Frame */}
        <div className="flex flex-col items-center">
          <IPhoneFrame
            className={`h-[clamp(620px,80vh,750px)] w-[clamp(320px,42vw,366px)] rounded-[2.6rem] border-[5px] border-[#050507] shadow-[0_32px_90px_rgba(0,0,0,0.85)] ${frameThemeClass}`}
          >
            <div
              onPointerMove={onDevicePointerMove}
              onPointerLeave={() => setParallax({ x: 0, y: 0 })}
              onPointerDown={onDevicePointerDown}
              onPointerUp={onDevicePointerUp}
              onPointerCancel={onDevicePointerUp}
              className="relative flex h-full w-full flex-col overflow-hidden bg-black pt-2 pb-1.5"
            >
              {/* Same crisp wallpaper across Lock Screen and Home Screen */}
              <WallpaperLayer
                wallpaper={state.wallpaper}
                parallaxX={parallax.x}
                parallaxY={parallax.y}
                torchOn={state.torchOn}
                dimmed={activeView !== "locked"}
              />

              {/* Subtle Top Status Bar / Quick Shade Trigger */}
              <button
                type="button"
                aria-label="Open Quick Shade"
                onClick={() => setShadeOpen(!state.shadeOpen)}
                className="relative z-20 flex h-8 w-full shrink-0 items-center justify-between px-5 font-mono-tabular text-[10px] font-semibold text-[#F4F6F8] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {/* Subtle punch-hole camera accent matching Lock UI reference */}
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-white/15 bg-black"
                  />
                  <span>10:20</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {state.glyph.enabled && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D93829] signal-pulse" />
                  )}
                  <span>{state.wifiOn ? "5G" : "OFF"}</span>
                  <span>94%</span>
                </div>
              </button>

              {/* Main OS Screen Content — crisp zero-blur swipe-up layer reveal */}
              <div className="relative z-10 flex-1 overflow-hidden">
                {/* Home Screen sits underneath & springs cleanly into scale 1 on unlock */}
                <div
                  className="absolute inset-0"
                  style={{
                    transform:
                      activeView === "home"
                        ? "scale(1) translate3d(0,0,0)"
                        : activeView === "locked"
                          ? `scale(${(0.92 + lockSwipeRatio * 0.08).toFixed(4)}) translate3d(0, ${(18 * (1 - lockSwipeRatio)).toFixed(1)}px, 0)`
                          : "scale(0.95) translate3d(0,0,0)",
                    opacity:
                      activeView === "home"
                        ? 1
                        : activeView === "locked"
                          ? lockSwipeRatio
                          : 0,
                    pointerEvents: activeView === "home" ? "auto" : "none",
                    transition:
                      lockSwipeRatio > 0
                        ? "none"
                        : "transform 300ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease",
                    willChange: "transform, opacity",
                  }}
                >
                  <HomeScreen />
                </div>

                {/* Lock Screen slides up cleanly without blur */}
                <div
                  className="absolute inset-0"
                  style={{
                    transform:
                      activeView === "locked"
                        ? "translate3d(0,0,0)"
                        : "translate3d(0,-100%,0)",
                    opacity: activeView === "locked" ? 1 : 0,
                    pointerEvents: activeView === "locked" ? "auto" : "none",
                    transition:
                      "transform 300ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease",
                    willChange: "transform, opacity",
                  }}
                >
                  <LockScreen onSwipeProgress={setLockSwipeRatio} />
                </div>

                {/* Active App Screen (zero-blur GPU slide/scale) */}
                {activeView === "app" && (
                  <div
                    className="absolute inset-0"
                    style={{
                      transform: `translate3d(${edgeDragX.toFixed(1)}px, 0, 0)`,
                      opacity: Math.max(0.45, 1 - edgeDragX / 260),
                      transition: edgeDragging
                        ? "none"
                        : "transform 240ms cubic-bezier(0.22,1,0.36,1), opacity 200ms ease",
                      willChange: "transform, opacity",
                    }}
                  >
                    {renderActiveApp()}
                  </div>
                )}
              </div>

              {/* Quick Shade Overlay */}
              <QuickShade onExitOS={resetTour} />

              {/* Interactive Home Indicator */}
              {activeView !== "locked" && (
                <div className="relative z-20 flex h-4 shrink-0 items-center justify-center">
                  <button
                    type="button"
                    aria-label="Home indicator"
                    onClick={() => {
                      if (state.shadeOpen) {
                        setShadeOpen(false);
                      } else if (activeView === "app") {
                        closeApp();
                      } else if (activeView === "home") {
                        lockDevice();
                      }
                    }}
                    className="h-[4px] w-28 rounded-full bg-white/55 transition-colors hover:bg-white cursor-pointer"
                  />
                </div>
              )}
            </div>
          </IPhoneFrame>

          {/* Subtle Control Strip Below Mockup */}
          <div className="mt-8 flex items-center gap-4 font-mono-tabular text-[10px] tracking-[0.14em] text-[#7A7F86] uppercase">
            <span>CHASSIS: {state.finish}</span>
            <span>·</span>
            <span>VIEW: {activeView}</span>
            <span>·</span>
            <button
              type="button"
              onClick={resetTour}
              className="inline-flex items-center gap-1.5 text-[#C8CCD0] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset OS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
