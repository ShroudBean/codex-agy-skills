// Probe one shot. Emit a filter for a separate comparison render, never edit the source.
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const [, , file, start = "0"] = process.argv;
if (!file || !Number.isFinite(Number(start)) || Number(start) < 0)
  throw new Error("Usage: node rolling-bands.mjs <video> [startSeconds]");

const input = resolve(file);
const [video] = JSON.parse(
  execFileSync("ffprobe", [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_streams",
    "-of",
    "json",
    input,
  ]),
).streams;
if (
  !video ||
  video.pix_fmt !== "yuv420p" ||
  video.color_range === "pc" ||
  ["smpte2084", "arib-std-b67"].includes(video.color_transfer) ||
  video.side_data_list?.some((data) => data.rotation)
)
  throw new Error("Use an unrotated, limited-range 8-bit SDR yuv420p shot.");

const height = 128;
const frames = execFileSync("ffmpeg", [
  "-v",
  "error",
  "-ss",
  start,
  "-i",
  input,
  "-map",
  "0:v:0",
  "-frames:v",
  "96",
  "-vf",
  `scale=2:${height}:flags=area,format=gray`,
  "-fps_mode",
  "passthrough",
  "-f",
  "rawvideo",
  "-",
]);
const stride = 2 * height;
const count = frames.length / stride;
if (count < 12) throw new Error("Need at least 12 consecutive frames.");

// Compare row changes on both halves of the image, removing global exposure.
// A rolling band changes both sides together and repeats after one cycle.
function change(lag) {
  let shared = 0;
  let total = 0;
  const offset = lag * stride;
  for (let i = offset; i < frames.length; i += stride) {
    let mean = 0;
    for (let j = i; j < i + stride; j++) mean += frames[j] - frames[j - offset];
    mean /= stride;
    for (let j = i; j < i + stride; j += 2) {
      const left = frames[j] - frames[j - offset] - mean;
      const right = frames[j + 1] - frames[j + 1 - offset] - mean;
      shared += left * right;
      total += left * left + right * right;
    }
  }
  return {
    rms: Math.sqrt(total / ((count - lag) * stride)),
    coherence: total ? (2 * shared) / total : 0,
  };
}

let peak = { rms: 0, coherence: 0 };
let period;
for (let lag = 1; lag <= count / 3; lag++) {
  const delta = change(lag);
  if (delta.rms > peak.rms) peak = delta;
  // Require a pronounced return to baseline, with at least three cycles sampled.
  if (
    peak.rms >= 3 &&
    peak.coherence >= 0.7 &&
    delta.rms < peak.rms * 0.35 &&
    delta.rms <= change(lag + 1).rms
  ) {
    period = lag;
    break;
  }
}

// Average only a one-pixel-wide row profile. Align each full cycle to its
// center, extending the first and last complete estimates at shot boundaries.
// Grain merge adds the signed luma delta (neutral 128), preserving chroma.
const filter =
  period &&
  [
    "split[base][sample]",
    "[sample]scale=1:ih:flags=area,format=yuv444p,split[rows][history]",
    `[history]tmix=frames=${period}:planes=1,trim=start_frame=${period - 1},setpts=PTS-STARTPTS,tpad=start=${Math.floor((period - 1) / 2)}:start_mode=clone[avg]`,
    "[rows][avg]blend=c0_expr='128+clip(B-A,-20,20)'[delta]",
    `[delta]scale=${video.width}:ih:flags=bilinear,format=yuv420p[wide]`,
    "[base][wide]blend=c0_mode=grainmerge",
  ].join(";");
console.log(JSON.stringify({ sampledFrames: count, peak, period, filter }));
