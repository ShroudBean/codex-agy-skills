# MAGI-2 (`model: "magi-2"`)

Read this reference before submitting MAGI-2. Facts come from Sand AI's Open
Platform API documentation (`platform.sand.ai/docs/`), checked 2026-12-09.

## Capabilities

- Duration: integer 4-30 seconds in one generation.
- Resolution: `1080p` only (native 1080p at 25 fps).
- Ratios: `16:9` (default), `9:16`, `1:1`, `4:3`, `3:4`, `21:9`. Always uses a
  fixed ratio, including with first/last frames.
- Sound is generated with the picture by default (synchronized dialogue, sound
  effects, ambient sound, and music).
- Prompt: up to 15,000 characters (Unicode code points).
- Not available: `taskMode: "edit"` or `"extend"`, `returnLastFrame`,
  `outputFormat`, negative prompt, seed. Put exclusions in the prompt.

## Inputs

Choose exactly one input family; never combine them:

1. Frames: `firstFrame` alone, or `firstFrame` and `lastFrame` together.
   `lastFrame` requires `firstFrame`.
2. References: any mix of up to 10 `refImages`, 5 `refVideos` and 5
   `refAudios` (20 media items max). Audio-only references are allowed.

Media bounds (Sand AI's own):

- Images: JPEG, PNG, WebP, BMP, TIFF, GIF, HEIC, or HEIF; under 30 MB;
  16-10,000 px per side, at most 16M pixels total, aspect up to 100:1.
- Reference videos: MP4 or MOV (H.264/H.265); up to 200 MB; 2-30s each and at
  most 30s combined.
- Reference audio: WAV or MP3; up to 15 MB; 2-30s each and at most 30s
  combined.

## Cost

Billed per output second at 1080p; reference images, videos, and audio add no
extra input charge. Quote with `estimate_generation`.

## Examples

```json
{
  "model": "magi-2",
  "prompt": "At dawn, ocean waves break against dark basalt rocks as a lone lighthouse beam sweeps through sea mist, with crashing surf and distant gulls.",
  "durationSeconds": 8,
  "ratio": "16:9",
  "resolution": "1080p"
}
```

```json
{
  "model": "magi-2",
  "prompt": "The presenter from the reference image speaks the line from the reference audio in a warm sunlit studio with subtle camera push-in.",
  "durationSeconds": 10,
  "ratio": "9:16",
  "resolution": "1080p",
  "refImages": ["asset-id-presenter"],
  "refAudios": ["asset-id-voice"]
}
```

## Production prompt timing

Prompt timing: ordered

Describe the action and shots in sequence. The API exposes a duration and a
prompt, with no documented per-second or shot-window grammar. No
timestamp-adherence comparison has been run; inspect the actual cuts.

Use [take review](take-review.md) for results.
