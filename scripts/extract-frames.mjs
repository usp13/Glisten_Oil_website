#!/usr/bin/env node
/**
 * Extract optimized WebP frames from a source video for scroll-driven <canvas> scrubbing.
 *
 * Usage:
 *   node scripts/extract-frames.mjs
 *   node scripts/extract-frames.mjs --mobile
 *   node scripts/extract-frames.mjs --input "./public/glisten 4k.mp4" --out "public/frames" --width 1920 --quality 80 --frames 300
 *
 * Adjusting fps if your source video duration differs:
 *   fps = TARGET_FRAMES / video_duration_in_seconds
 *   Example: for a 15-second video and 300 frames -> fps = 300 / 15 = 20
 *            for a 30-second video and 300 frames -> fps = 300 / 30 = 10
 *            for a 60-second video and 300 frames -> fps = 300 / 60 = 5
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      args[key] = true;
    } else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

function getVideoDuration(inputPath) {
  try {
    const raw = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", inputPath],
      { encoding: "utf8" }
    ).trim();
    const duration = Number(raw);
    return Number.isFinite(duration) && duration > 0 ? duration : null;
  } catch {
    return null;
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const isMobile = Boolean(args.mobile);

  const input = String(args.input ?? path.join("public", "glisten 4k.mp4"));
  const outDir = String(args.out ?? (isMobile ? path.join("public", "frames-mobile") : path.join("public", "frames")));
  const targetFrames = Number(args.frames ?? 300);
  const maxWidth = Number(args.width ?? (isMobile ? 1280 : 1920));
  const quality = Number(args.quality ?? (isMobile ? 74 : 80));

  if (!fs.existsSync(input)) {
    console.error(`Source video not found: ${input}`);
    console.error('Pass --input "./path/to/video.mp4" to specify a different file.');
    process.exit(1);
  }

  // Verify ffmpeg is available
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
  } catch {
    console.error("FFmpeg is not installed or not on PATH.");
    console.error("Install instructions:");
    console.error("  Windows: winget install Gyan.FFmpeg");
    console.error("  macOS:   brew install ffmpeg");
    console.error("  Linux:   sudo apt install ffmpeg");
    process.exit(1);
  }

  const detectedDuration = getVideoDuration(input);
  const fps = args.fps
    ? Number(args.fps)
    : detectedDuration
      ? Number((targetFrames / detectedDuration).toFixed(4))
      : 10;

  // Clean and recreate output folder
  fs.mkdirSync(outDir, { recursive: true });
  for (const file of fs.readdirSync(outDir)) {
    if (file.endsWith(".webp")) {
      fs.unlinkSync(path.join(outDir, file));
    }
  }

  console.log("Extracting WebP frames...");
  console.log(`  Input:   ${input}${detectedDuration ? ` (${detectedDuration.toFixed(2)}s)` : ""}`);
  console.log(`  Output:  ${outDir}`);
  console.log(`  FPS:     ${fps} (target ${targetFrames} frames)`);
  console.log(`  Scale:   max width ${maxWidth}px (even height, preserve aspect ratio)`);
  console.log(`  Quality: -q:v ${quality}`);

  const ffmpegArgs = [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-i",
    input,
    "-vf",
    `fps=${fps},scale='min(${maxWidth},iw)':-2`,
    "-c:v",
    "libwebp",
    "-q:v",
    String(quality),
    "-preset",
    "default",
    "-an",
    "-frames:v",
    String(targetFrames),
    path.join(outDir, "frame_%04d.webp"),
  ];

  const start = Date.now();
  execFileSync("ffmpeg", ffmpegArgs, { stdio: "inherit" });
  const elapsedSec = ((Date.now() - start) / 1000).toFixed(1);

  // Verify output frames & report sizes
  const files = fs
    .readdirSync(outDir)
    .filter((f) => /^frame_\d{4}\.webp$/.test(f))
    .sort();

  let totalBytes = 0;
  let minBytes = Infinity;
  let maxBytes = 0;

  for (const file of files) {
    const size = fs.statSync(path.join(outDir, file)).size;
    totalBytes += size;
    if (size < minBytes) minBytes = size;
    if (size > maxBytes) maxBytes = size;
  }

  const totalMB = totalBytes / (1024 * 1024);
  const avgKB = files.length > 0 ? totalBytes / files.length / 1024 : 0;

  console.log("\nVerification:");
  console.log(`  Generated:   ${files.length} / ${targetFrames} frames in ${elapsedSec}s`);
  console.log(`  Total size:  ${totalMB.toFixed(2)} MB`);
  console.log(`  Avg frame:   ${avgKB.toFixed(1)} KB`);
  if (files.length > 0) {
    console.log(`  Range:       ${(minBytes / 1024).toFixed(1)} KB min — ${(maxBytes / 1024).toFixed(1)} KB max`);
  }

  if (files.length !== targetFrames) {
    console.warn(`WARNING: Expected ${targetFrames} frames, got ${files.length}. Adjust fps = ${targetFrames} / duration.`);
  }
  if (totalMB > 30) {
    console.warn(
      `TIP: Total size (${totalMB.toFixed(1)} MB) exceeds 30 MB. Re-run with --quality 68 (or 65-72) to reduce bandwidth.`
    );
  }
}

main();
