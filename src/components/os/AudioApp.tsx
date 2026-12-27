"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, Pause, Play, SkipBack, SkipForward } from "lucide-react";

const TRACKS = [
  { title: "Starlight", artist: "Aether Acoustics", duration: 224 },
  { title: "Titanium Echo", artist: "Studio 01", duration: 198 },
  { title: "Sub-Zero Pulse", artist: "Monolith Ensemble", duration: 252 },
];

const BAR_HEIGHTS = [
  38, 65, 84, 52, 95, 70, 44, 88, 60, 74, 92, 48, 68, 82, 56, 76, 42, 66,
];

interface AudioAppProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onBack: () => void;
}

export function AudioApp({ isPlaying, onTogglePlay, onBack }: AudioAppProps) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [elapsed, setElapsed] = useState(74);

  const track = TRACKS[trackIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= track.duration ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, track.duration]);

  const fmt = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const stepTrack = (dir: -1 | 1) => {
    setTrackIdx((i) => (i + dir + TRACKS.length) % TRACKS.length);
    setElapsed(0);
  };

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0E0F12] px-5 py-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b hairline-border pb-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 font-mono-tabular text-[10px] tracking-[0.14em] text-[#C8CCD0] uppercase hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Home
        </button>
        <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#7A7F86] uppercase">
          24-BIT / 96KHZ
        </span>
      </div>

      {/* Waveform Visualizer */}
      <div className="my-auto space-y-6">
        <div className="flex h-36 items-end justify-between gap-1.5 border border-white/[0.08] bg-[#141518] px-4 py-6">
          {BAR_HEIGHTS.map((height, i) => (
            <span
              key={i}
              className={`w-1.5 bg-[#C8CCD0] ${
                isPlaying ? "waveform-bar" : ""
              }`}
              style={{
                height: `${height}%`,
                animationDelay: `${(i % 6) * 0.14}s`,
                opacity: isPlaying ? 0.9 : 0.35,
              }}
            />
          ))}
        </div>

        <div>
          <div className="text-xl font-medium tracking-[-0.02em] text-[#F4F6F8]">
            {track.title}
          </div>
          <div className="mt-1 font-mono-tabular text-xs text-[#7A7F86]">
            {track.artist}
          </div>
        </div>

        {/* Progress Scrubber */}
        <div>
          <input
            aria-label="Audio progress"
            type="range"
            min={0}
            max={track.duration}
            value={elapsed}
            onChange={(e) => setElapsed(Number(e.target.value))}
            className="w-full accent-[#C8CCD0] cursor-pointer"
          />
          <div className="mt-1 flex justify-between font-mono-tabular text-[10px] text-[#7A7F86]">
            <span>{fmt(elapsed)}</span>
            <span>{fmt(track.duration)}</span>
          </div>
        </div>
      </div>

      {/* Transport Controls */}
      <div className="flex items-center justify-center gap-6 border-t hairline-border pt-4">
        <button
          type="button"
          aria-label="Previous track"
          onClick={() => stepTrack(-1)}
          className="p-2 text-[#C8CCD0] hover:text-white cursor-pointer"
        >
          <SkipBack className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={onTogglePlay}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C8CCD0] bg-[#C8CCD0] text-[#0A0A0C] hover:bg-white cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </button>

        <button
          type="button"
          aria-label="Next track"
          onClick={() => stepTrack(1)}
          className="p-2 text-[#C8CCD0] hover:text-white cursor-pointer"
        >
          <SkipForward className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

