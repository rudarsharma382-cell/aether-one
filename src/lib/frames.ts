import manifest from "./frame-manifest.json";

export type ShotName = keyof typeof manifest;

export interface ShotMeta {
  count: number;
  fps: number;
  pathPrefix: string;
}

export const FRAME_MANIFEST: Record<ShotName, ShotMeta> = manifest;

export function getFrameUrl(shot: ShotName, oneBasedIndex: number): string {
  const meta = FRAME_MANIFEST[shot];
  const clamped = Math.max(1, Math.min(meta.count, Math.round(oneBasedIndex)));
  const padded = String(clamped).padStart(4, "0");
  return `${meta.pathPrefix}${padded}.webp`;
}

