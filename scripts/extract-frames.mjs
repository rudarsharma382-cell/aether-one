import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "assets");
const FRAMES_ROOT = path.join(ROOT, "public", "frames");

const SHOTS = [
  {
    name: "showcase",
    input: "Creating_frame_phone_video_showcase_43433006.mp4",
    fps: 24,
    duration: null,
    delogo: "x=1130:y=572:w=60:h=58",
  },
  {
    name: "exploded",
    input: "Phone_exploded_view_teardown_869aacab (1).mp4",
    fps: 24,
    duration: null,
    delogo: "x=1130:y=572:w=60:h=58",
  },
  {
    name: "orbit",
    input: "Studio_product_photograph_of_phone_4fa551a6.mp4",
    fps: 24,
    duration: null,
    delogo: "x=1130:y=572:w=60:h=58",
  },
  {
    name: "lock-handoff",
    input: "Phone_zooms_out_from_wallpaper_a4e8491b.mp4",
    fps: 24,
    duration: "4.0",
    delogo: "x=1130:y=572:w=60:h=58",
  },
];

const manifest = {};

for (const shot of SHOTS) {
  const inputPath = path.join(ASSETS_DIR, shot.input);
  const outDir = path.join(FRAMES_ROOT, shot.name);

  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing source video: ${inputPath}`);
  }

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  // Upscale 720p source to Full HD 1920x1080 with Lanczos + Contrast Adaptive Sharpening (CAS)
  const vf = `fps=${shot.fps},delogo=${shot.delogo},scale=1920:1080:flags=lanczos,cas=strength=0.45,format=yuv420p`;
  const args = ["-y", "-i", inputPath];
  if (shot.duration) {
    args.push("-t", shot.duration);
  }
  args.push(
    "-vf",
    vf,
    "-colorspace",
    "bt709",
    "-c:v",
    "libwebp",
    "-lossless",
    "0",
    "-q:v",
    "92",
    "-preset",
    "picture",
    "-compression_level",
    "4",
    "-an",
    "-map_metadata",
    "-1",
    path.join(outDir, "frame_%04d.webp")
  );

  console.log(`Extracting 1080p ${shot.name} from ${shot.input}...`);
  execFileSync("ffmpeg", args, { stdio: "inherit" });

  const files = fs
    .readdirSync(outDir)
    .filter((f) => f.endsWith(".webp"))
    .sort();

  manifest[shot.name] = {
    count: files.length,
    fps: shot.fps,
    pathPrefix: `/frames/${shot.name}/frame_`,
  };
  console.log(`-> ${shot.name}: ${files.length} WebP frames`);
}

const manifestJson = JSON.stringify(manifest, null, 2) + "\n";

const libManifestPath = path.join(ROOT, "src", "lib", "frame-manifest.json");
fs.mkdirSync(path.dirname(libManifestPath), { recursive: true });
fs.writeFileSync(libManifestPath, manifestJson);
console.log(`Wrote manifest to ${libManifestPath}`);

const publicManifestPath = path.join(FRAMES_ROOT, "manifest.json");
fs.mkdirSync(path.dirname(publicManifestPath), { recursive: true });
fs.writeFileSync(publicManifestPath, manifestJson);
console.log(`Wrote manifest to ${publicManifestPath}`);
