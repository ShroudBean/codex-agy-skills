# Kling 4.5 Preview (`model: "kling-4-5-preview"`)

Read this reference before submitting Kling 4.5 Preview. Facts come from Kling's
official API documentation (`kling.ai/document-api/api/video/4-5-preview/`) and
live verification on 2026-12-16.

## Capabilities

- Duration: integer 3–45 seconds in one continuous pass (1-second increments).
- Resolution: `1080p` by default, or `480p` (Draft Mode). Output is 8-bit H.264
  BT.709 MP4 at 24 fps with 44.1 kHz stereo AAC audio (SDR only; no 720p, 4K,
  or HDR).
- Draft workflow (`480p` -> `1080p`):
  - A `480p` clip is a Draft Mode output (~27% of the 1080p per-second price).
  - Once approved, pass its `outputAssetId` via `fromDraft` with
    `model: "kling-4-5-preview"` (omitting prompt, frames, duration, and ratio)
    within 7 days to render the matching `1080p` final cut.
  - Draft and final are billed independently; to change prompt, frames, duration,
    or ratio, submit a new `480p` draft instead.
- Inputs:
  - Text-to-video: prompt with optional `ratio` (`21:9`, `16:9`, `4:3`, `1:1`,
    `3:4`, `9:16`; default `16:9`).
  - Image-to-video: `firstFrame` alone, or `firstFrame` + `lastFrame` (JPG/PNG,
    <= 30 MB, >= 300 px per side, aspect ratio 2:5 to 5:2). Output framing
    follows `firstFrame` (no separate `aspect_ratio` parameter on I2V).
  - `lastFrame` without `firstFrame` is not supported.
  - No `refImages`, `refVideos`, `refAudios`, `middleFrames`, or `edit`/`extend`
    on 4.5 Preview. Use `kling-4` when you need reference media, middle
    keyframes, 4K, or HDR.
- Native stereo audio: always generated (dialogue, music, SFX). Supports expanded
  multilingual speech and regional accents/dialects. Whenever a character speaks
  on camera, state the spoken language and quote the exact target-language line.
- Prompt: up to 52,000 English characters or 22,000 non-English characters
  (proportional for mixed text). No negative prompt parameter; write exclusions
  into `prompt`. Reference frames as `@first_frame` and `@last_frame`.

## Cost

Billed per output second at published list price (`480p` is roughly one quarter
of `1080p`; Draft-to-Video `1080p` uses the same `1080p` per-second rate). Quote
with `estimate_generation`.

## Examples

```json
{
  "model": "kling-4-5-preview",
  "prompt": "A cyclist climbs a misty alpine pass at dawn as morning light breaks over the ridge; sweeping aerial tracking shot with wind and distant cowbells",
  "durationSeconds": 15,
  "ratio": "21:9",
  "resolution": "480p"
}
```

```json
{
  "model": "kling-4-5-preview",
  "fromDraft": "draft-asset-id"
}
```

```json
{
  "model": "kling-4-5-preview",
  "prompt": "Start from @first_frame as the woman turns toward the rain-streaked window, then glide smoothly into the silhouette composition of @last_frame with soft piano and rain ambience",
  "durationSeconds": 10,
  "firstFrame": "asset-id-start",
  "lastFrame": "asset-id-end",
  "resolution": "1080p"
}
```
