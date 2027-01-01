# HappyWan (`model: "happywan"`)

Read this reference before submitting HappyWan. Facts come from Alibaba Cloud
Bailian's HappyWan API reference and console, checked 2026-12-08.

## Capabilities

- Choose an integer duration of 2–45 seconds per generation.
- `durationSeconds: "auto"` lets the model choose 2-45s (not for extend); the
  quote is the 45s ceiling and the charge follows the actual length.
- Resolution: `480p`, `720p` (default) or `1080p`.
- Ratios: `16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `21:9`. With frames and no
  `ratio`, the output follows the frame.
- Sound is generated with the picture by default (speech, effects, music).
- Prompt: up to 25,000 characters.
- `returnLastFrame: true` also saves the clip's final frame as an
  unwatermarked image asset, to pass as the next clip's `firstFrame`.
- Not available: negative prompt, seed, `outputFormat`. Put exclusions in the
  prompt.

## Inputs

Choose exactly one input family; never combine them:

1. Frames: `firstFrame`, `lastFrame`, or both. A last frame alone is allowed.
2. References: any mix of up to 50 `refImages`, 10 `refVideos` and 10
   `refAudios`. Audio-only references are allowed.

In the prompt, refer to references by type and order: Image 1, Video 1,
Audio 1 (图1, 视频1, 音频1). Each type is numbered separately, in the order
passed.

Media bounds (HappyWan's own): reference videos and audio 2-45s each, and at
most 45s of video and 45s of audio in total; videos MP4/MOV (H.264 or H.265),
24-60 fps, 240-4096 px per side; images 240-8000 px per side, aspect up to
8:1.

## Edit and extend

- `taskMode: "edit"` with exactly one `refVideos` clip (2-45s): changes what
  the prompt asks for and keeps the source's length and framing;
  `durationSeconds` is ignored. `refImages` and `refAudios` may be added, for
  example the product to put into the shot.
- `taskMode: "extend"` takes `refVideos` only, no images or audio. Say the
  direction in the prompt: forward, backward, or both ends. One direction
  returns only the new segment, `durationSeconds` long; place it after (or
  before) the source. Both ends return the whole clip including the source,
  and `durationSeconds` is that total length.
- Both return a new asset; a generative edit is not pixel-exact.

## Cost

Every output second and every second of reference video is billed at the
output resolution's rate, so edit and extend also pay for the source clip.
Reference images and audio add nothing. Quote with `estimate_generation`.

## Examples

```json
{
  "model": "happywan",
  "prompt": "A 40-second product story: morning light in a small kitchen, a woman unboxes the kettle, pours tea, smiles at the camera and says 'Finally, quiet mornings.'",
  "durationSeconds": 40,
  "ratio": "9:16",
  "resolution": "720p"
}
```

```json
{
  "model": "happywan",
  "prompt": "The woman in Image 1 holds the bottle in Image 2 and speaks the line from Audio 1 in a sunlit studio",
  "durationSeconds": 12,
  "ratio": "16:9",
  "refImages": ["asset-id-person", "asset-id-product"],
  "refAudios": ["asset-id-voice"]
}
```

```json
{
  "model": "happywan",
  "taskMode": "edit",
  "prompt": "Replace the mug on the table with the bottle in Image 1; keep everything else",
  "refVideos": ["asset-id-source"],
  "refImages": ["asset-id-product"]
}
```

## Production prompt timing

Prompt timing: ordered

Describe the action and shots in sequence. The API exposes a duration and a
prompt, with no documented per-second or shot-window grammar. No
timestamp-adherence comparison has been run; inspect the actual cuts.

Use [take review](take-review.md) for results.
