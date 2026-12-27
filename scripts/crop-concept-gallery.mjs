import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "assets");
const OUT_DIR = path.join(ROOT, "public", "gallery");

const pngFile = fs
  .readdirSync(ASSETS_DIR)
  .find((f) => f.toLowerCase().endsWith(".png"));

if (!pngFile) {
  throw new Error("No PNG concept image found in assets/");
}

const inputPath = path.join(ASSETS_DIR, pngFile);
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// 16:9 detail crops from the 2720x1530 orthographic concept sheet
const CROPS = [
  {
    name: "01-camera-glyph.webp",
    vf: "crop=680:382:1010:252,scale=960:540:flags=lanczos",
  },
  {
    name: "02-front-widgets.webp",
    vf: "crop=624:351:168:265,scale=960:540:flags=lanczos",
  },
  {
    name: "03-rear-ribbons.webp",
    vf: "crop=680:382:1010:630,scale=960:540:flags=lanczos",
  },
  {
    name: "04-top-profile.webp",
    vf: "crop=580:326:1955:550,scale=960:540:flags=lanczos",
  },
  {
    name: "05-rear-chassis.webp",
    vf: "crop=680:382:1010:988,scale=960:540:flags=lanczos",
  },
  {
    name: "06-bottom-profile.webp",
    vf: "crop=580:326:1955:736,scale=960:540:flags=lanczos",
  },
  {
    name: "07-front-dock.webp",
    vf: "crop=624:351:168:985,scale=960:540:flags=lanczos",
  },
  {
    name: "08-left-rail.webp",
    vf: "crop=320:568:758:310,transpose=2,scale=960:540:flags=lanczos",
  },
  {
    name: "09-right-rail.webp",
    vf: "crop=320:568:1650:520,transpose=1,scale=960:540:flags=lanczos",
  },
];

for (const item of CROPS) {
  const outPath = path.join(OUT_DIR, item.name);
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      inputPath,
      "-vf",
      item.vf,
      "-c:v",
      "libwebp",
      "-lossless",
      "0",
      "-q:v",
      "94",
      "-preset",
      "picture",
      "-map_metadata",
      "-1",
      outPath,
    ],
    { stdio: "inherit" }
  );
  console.log(`Generated ${item.name}`);
}
