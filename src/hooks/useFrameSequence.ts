"use client";

import { useEffect, useRef, useState } from "react";
import { FRAME_MANIFEST, getFrameUrl, type ShotName } from "@/lib/frames";

interface CacheEntry {
  img: HTMLImageElement;
  ready: boolean;
}

const globalFrameCache = new Map<string, CacheEntry>();
const inflightUrls = new Map<string, Promise<void>>();
let backgroundPreloadStarted = false;

function loadSingleFrame(url: string): Promise<void> {
  const existing = globalFrameCache.get(url);
  if (existing?.ready) return Promise.resolve();

  const inflight = inflightUrls.get(url);
  if (inflight) return inflight;

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.src = url;

    const finish = (ok: boolean) => {
      inflightUrls.delete(url);
      if (ok) {
        globalFrameCache.set(url, { img, ready: true });
      }
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(() => finish(true))
          .catch(() => finish(true));
      } else {
        finish(true);
      }
    };
    img.onerror = () => finish(false);
  });

  inflightUrls.set(url, promise);
  return promise;
}

export function getBestLoadedFrame(
  shot: ShotName,
  targetOneBasedIndex: number
): HTMLImageElement | null {
  const { count } = FRAME_MANIFEST[shot];
  const target = Math.max(1, Math.min(count, Math.round(targetOneBasedIndex)));

  const exact = globalFrameCache.get(getFrameUrl(shot, target));
  if (exact?.ready) return exact.img;

  for (let offset = 1; offset < count; offset++) {
    const down = target - offset;
    if (down >= 1) {
      const entry = globalFrameCache.get(getFrameUrl(shot, down));
      if (entry?.ready) return entry.img;
    }
    const up = target + offset;
    if (up <= count) {
      const entry = globalFrameCache.get(getFrameUrl(shot, up));
      if (entry?.ready) return entry.img;
    }
  }

  return null;
}

function collectUrls(shots: ShotName[], priorityOnly: boolean): string[] {
  const urls: string[] = [];
  for (const shot of shots) {
    const { count } = FRAME_MANIFEST[shot];
    for (let i = 1; i <= count; i++) {
      const isPriority = i === 1 || i === count || i % 8 === 1;
      if (priorityOnly === isPriority) {
        urls.push(getFrameUrl(shot, i));
      }
    }
  }
  return urls;
}

async function runBatches(
  urls: string[],
  batchSize: number,
  onStep?: (done: number, total: number) => void
) {
  let done = 0;
  for (let i = 0; i < urls.length; i += batchSize) {
    const chunk = urls.slice(i, i + batchSize);
    await Promise.all(chunk.map(loadSingleFrame));
    done += chunk.length;
    onStep?.(done, urls.length);
  }
}

const ALL_SHOTS: ShotName[] = ["exploded", "orbit", "showcase", "lock-handoff"];

/**
 * Preloads keyframes across all 4 shots for the initial boot curtain,
 * then streams the remaining intermediate frames in the background.
 */
export async function preloadAllPriorityKeyframes(
  onProgress?: (ratio: number) => void
): Promise<void> {
  const priorityUrls = collectUrls(ALL_SHOTS, true);
  if (priorityUrls.length === 0) {
    onProgress?.(1);
    return;
  }

  await runBatches(priorityUrls, 10, (done, total) => {
    onProgress?.(done / total);
  });
}

export function startBackgroundFrameFill(): void {
  if (backgroundPreloadStarted) return;
  backgroundPreloadStarted = true;
  const fillUrls = collectUrls(ALL_SHOTS, false);
  void runBatches(fillUrls, 12);
}

/**
 * Progressive per-section preloader (safe alongside global boot preload).
 */
export function useFramePreloader(
  shots: ShotName[],
  enabled: boolean = true
) {
  const [loadedRatio, setLoadedRatio] = useState(0);
  const cancelledRef = useRef(false);
  const shotsKey = shots.join(",");

  useEffect(() => {
    if (!enabled) return;
    cancelledRef.current = false;

    const activeShots = shotsKey.split(",").filter(Boolean) as ShotName[];
    const priorityUrls = collectUrls(activeShots, true);
    const fillUrls = collectUrls(activeShots, false);
    const allUrls = [...priorityUrls, ...fillUrls];

    if (allUrls.length === 0) return;

    const computeRatio = () => {
      let ready = 0;
      for (const u of allUrls) {
        if (globalFrameCache.get(u)?.ready) ready++;
      }
      return ready / allUrls.length;
    };

    (async () => {
      await runBatches(priorityUrls, 6, () => {
        if (!cancelledRef.current) setLoadedRatio(computeRatio());
      });
      await runBatches(fillUrls, 6, () => {
        if (!cancelledRef.current) setLoadedRatio(computeRatio());
      });
    })();

    return () => {
      cancelledRef.current = true;
    };
  }, [enabled, shotsKey]);

  return { loadedRatio };
}
