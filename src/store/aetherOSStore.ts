"use client";

import * as React from "react";

export type OsMode = "docked" | "locked" | "home" | "app";
export type OsAppId =
  | "glyph"
  | "optics"
  | "thermals"
  | "synth"
  | "notes"
  | "settings";

export type WallpaperId =
  | "titanium-pill"
  | "ink-horizon"
  | "glyph-wireframe"
  | "obsidian-matte";

export type FinishId = "titanium" | "obsidian" | "silver";
export type GlyphPattern = "pulse" | "telemetry" | "breath" | "solid";
export type FocalLength = "24mm" | "50mm" | "120mm";
export type SynthPreset = "Titanium Sine" | "Sub-Zero Pulse" | "Glyph Harmonic";

export interface PersistedOsPrefs {
  wallpaper: WallpaperId;
  finish: FinishId;
  glyph: {
    enabled: boolean;
    arcs: [boolean, boolean, boolean, boolean];
    pattern: GlyphPattern;
    brightness: number;
  };
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  motionIntensity: "standard" | "reduced";
  notes: string;
  optics: {
    focal: FocalLength;
    monoLut: boolean;
    filmGrain: boolean;
    shots: number;
  };
  synth: {
    preset: SynthPreset;
    playing: boolean;
    position: number;
  };
}

export interface AetherOSState extends PersistedOsPrefs {
  mode: OsMode;
  homePage: 0 | 1;
  activeApp: OsAppId | null;
  shadeOpen: boolean;
  torchOn: boolean;
  wifiOn: boolean;
}

const STORAGE_KEY = "aether_os_state_v3";

export const DEFAULT_OS_PREFS: PersistedOsPrefs = {
  wallpaper: "ink-horizon",
  finish: "titanium",
  glyph: {
    enabled: true,
    arcs: [true, true, true, true],
    pattern: "pulse",
    brightness: 88,
  },
  soundEnabled: true,
  hapticsEnabled: true,
  motionIntensity: "standard",
  notes:
    "AETHER ONE // EVT-03\n- Ti-6Al-4V rail chamfer tolerance: 0.001mm\n- Rear sapphire AR stack verified at 99.4% transmission\n- Glyph ring Zone 02 tuned for camera tally",
  optics: {
    focal: "24mm",
    monoLut: true,
    filmGrain: false,
    shots: 12,
  },
  synth: {
    preset: "Titanium Sine",
    playing: false,
    position: 36,
  },
};

function readStoredPrefs(): Partial<PersistedOsPrefs> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedOsPrefs>;
  } catch {
    return {};
  }
}

let sharedAudioCtx: AudioContext | null = null;

function triggerMicroFeedback(
  kind: "tick" | "unlock" | "shutter" | "back",
  soundEnabled: boolean,
  hapticsEnabled: boolean
) {
  if (hapticsEnabled && typeof navigator !== "undefined" && navigator.vibrate) {
    try {
      navigator.vibrate(kind === "unlock" ? [10, 18, 12] : 8);
    } catch {
      // Ignore unsupported environments
    }
  }

  if (!soundEnabled || typeof window === "undefined") return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new Ctx();
    }
    if (sharedAudioCtx.state === "suspended") {
      void sharedAudioCtx.resume();
    }

    const now = sharedAudioCtx.currentTime;
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();
    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);

    if (kind === "unlock") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.055);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.085);
    } else if (kind === "shutter") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.035);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.045);
    } else if (kind === "back") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.03);
      gain.gain.setValueAtTime(0.024, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.start(now);
      osc.stop(now + 0.04);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(680, now);
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
      osc.start(now);
      osc.stop(now + 0.022);
    }
  } catch {
    // Ignore blocked audio context
  }
}

interface AetherOSContextValue {
  state: AetherOSState;
  enterOS: (initialMode?: "locked" | "home") => void;
  exitOS: () => void;
  unlock: () => void;
  lockDevice: () => void;
  setHomePage: (page: 0 | 1) => void;
  openApp: (app: OsAppId) => void;
  closeApp: () => void;
  setShadeOpen: (open: boolean) => void;
  toggleTorch: () => void;
  toggleWifi: () => void;
  setWallpaper: (wp: WallpaperId) => void;
  setFinish: (finish: FinishId) => void;
  toggleGlyphEnabled: () => void;
  toggleGlyphArc: (index: 0 | 1 | 2 | 3) => void;
  setGlyphPattern: (pattern: GlyphPattern) => void;
  setGlyphBrightness: (brightness: number) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setMotionIntensity: (intensity: "standard" | "reduced") => void;
  setNotes: (notes: string) => void;
  updateOptics: (patch: Partial<PersistedOsPrefs["optics"]>) => void;
  triggerShutter: () => void;
  updateSynth: (patch: Partial<PersistedOsPrefs["synth"]>) => void;
  resetTour: () => void;
  feedback: (kind?: "tick" | "unlock" | "shutter" | "back") => void;
}

const AetherOSContext = React.createContext<AetherOSContextValue | null>(null);

export function AetherOSProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = React.useState(false);
  const [state, setState] = React.useState<AetherOSState>(() => ({
    ...DEFAULT_OS_PREFS,
    mode: "docked",
    homePage: 0,
    activeApp: null,
    shadeOpen: false,
    torchOn: false,
    wifiOn: true,
  }));

  // Hydrate persisted preferences client-side after mount to prevent hydration mismatch
  React.useEffect(() => {
    const stored = readStoredPrefs();
    if (Object.keys(stored).length > 0) {
      setState((prev) => ({
        ...prev,
        ...stored,
        glyph: {
          ...prev.glyph,
          ...(stored.glyph ?? {}),
        },
        optics: {
          ...prev.optics,
          ...(stored.optics ?? {}),
        },
        synth: {
          ...prev.synth,
          ...(stored.synth ?? {}),
          playing: false,
        },
      }));
    }
    setHydrated(true);
  }, []);

  // Persist user choices to localStorage
  React.useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    const prefs: PersistedOsPrefs = {
      wallpaper: state.wallpaper,
      finish: state.finish,
      glyph: state.glyph,
      soundEnabled: state.soundEnabled,
      hapticsEnabled: state.hapticsEnabled,
      motionIntensity: state.motionIntensity,
      notes: state.notes,
      optics: state.optics,
      synth: state.synth,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore quota errors
    }
  }, [
    hydrated,
    state.wallpaper,
    state.finish,
    state.glyph,
    state.soundEnabled,
    state.hapticsEnabled,
    state.motionIntensity,
    state.notes,
    state.optics,
    state.synth,
  ]);

  const feedback = React.useCallback(
    (kind: "tick" | "unlock" | "shutter" | "back" = "tick") => {
      triggerMicroFeedback(kind, state.soundEnabled, state.hapticsEnabled);
    },
    [state.soundEnabled, state.hapticsEnabled]
  );

  const value = React.useMemo<AetherOSContextValue>(
    () => ({
      state,
      feedback,
      enterOS: (initialMode = "locked") => {
        setState((prev) => ({
          ...prev,
          mode: initialMode,
          activeApp: null,
          shadeOpen: false,
        }));
      },
      exitOS: () => {
        setState((prev) => ({
          ...prev,
          mode: "docked",
          activeApp: null,
          shadeOpen: false,
          synth: { ...prev.synth, playing: false },
        }));
      },
      unlock: () => {
        feedback("unlock");
        setState((prev) => ({
          ...prev,
          mode: "home",
          activeApp: null,
          shadeOpen: false,
        }));
      },
      lockDevice: () => {
        feedback("back");
        setState((prev) => ({
          ...prev,
          mode: "locked",
          activeApp: null,
          shadeOpen: false,
        }));
      },
      setHomePage: (page) => {
        feedback("tick");
        setState((prev) => ({ ...prev, homePage: page }));
      },
      openApp: (app) => {
        feedback("tick");
        setState((prev) => ({
          ...prev,
          mode: "app",
          activeApp: app,
          shadeOpen: false,
        }));
      },
      closeApp: () => {
        feedback("back");
        setState((prev) => ({
          ...prev,
          mode: "home",
          activeApp: null,
          shadeOpen: false,
        }));
      },
      setShadeOpen: (open) => {
        feedback("tick");
        setState((prev) => ({ ...prev, shadeOpen: open }));
      },
      toggleTorch: () => {
        feedback("tick");
        setState((prev) => ({ ...prev, torchOn: !prev.torchOn }));
      },
      toggleWifi: () => {
        feedback("tick");
        setState((prev) => ({ ...prev, wifiOn: !prev.wifiOn }));
      },
      setWallpaper: (wallpaper) => {
        feedback("tick");
        setState((prev) => ({ ...prev, wallpaper }));
      },
      setFinish: (finish) => {
        feedback("tick");
        setState((prev) => ({ ...prev, finish }));
      },
      toggleGlyphEnabled: () => {
        feedback("tick");
        setState((prev) => ({
          ...prev,
          glyph: { ...prev.glyph, enabled: !prev.glyph.enabled },
        }));
      },
      toggleGlyphArc: (index) => {
        feedback("tick");
        setState((prev) => {
          const next: [boolean, boolean, boolean, boolean] = [
            ...prev.glyph.arcs,
          ];
          next[index] = !next[index];
          return {
            ...prev,
            glyph: { ...prev.glyph, arcs: next },
          };
        });
      },
      setGlyphPattern: (pattern) => {
        feedback("tick");
        setState((prev) => ({
          ...prev,
          glyph: { ...prev.glyph, pattern },
        }));
      },
      setGlyphBrightness: (brightness) => {
        setState((prev) => ({
          ...prev,
          glyph: { ...prev.glyph, brightness },
        }));
      },
      setSoundEnabled: (soundEnabled) => {
        setState((prev) => ({ ...prev, soundEnabled }));
      },
      setHapticsEnabled: (hapticsEnabled) => {
        setState((prev) => ({ ...prev, hapticsEnabled }));
      },
      setMotionIntensity: (motionIntensity) => {
        feedback("tick");
        setState((prev) => ({ ...prev, motionIntensity }));
      },
      setNotes: (notes) => {
        setState((prev) => ({ ...prev, notes }));
      },
      updateOptics: (patch) => {
        feedback("tick");
        setState((prev) => ({
          ...prev,
          optics: { ...prev.optics, ...patch },
        }));
      },
      triggerShutter: () => {
        feedback("shutter");
        setState((prev) => ({
          ...prev,
          optics: { ...prev.optics, shots: prev.optics.shots + 1 },
        }));
      },
      updateSynth: (patch) => {
        setState((prev) => ({
          ...prev,
          synth: { ...prev.synth, ...patch },
        }));
      },
      resetTour: () => {
        feedback("back");
        if (typeof window !== "undefined") {
          window.localStorage.removeItem(STORAGE_KEY);
        }
        setState({
          ...DEFAULT_OS_PREFS,
          mode: "locked",
          homePage: 0,
          activeApp: null,
          shadeOpen: false,
          torchOn: false,
          wifiOn: true,
        });
      },
    }),
    [state, feedback]
  );

  return React.createElement(AetherOSContext.Provider, { value }, children);
}

export function useAetherOS() {
  const ctx = React.useContext(AetherOSContext);
  if (!ctx) {
    throw new Error("useAetherOS must be used within AetherOSProvider");
  }
  return ctx;
}
