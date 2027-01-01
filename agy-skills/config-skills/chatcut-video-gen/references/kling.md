# Kling 3.0 (`model: "kling"`)

Read this reference before submitting Kling 3.0.

## Capabilities

- Duration: integer 3-15 seconds.
- Resolution: `720p` by default, or `1080p`.
- Ratios: `16:9`, `9:16`, `1:1`. With frames and no `refImages`, the output
  follows the frame image instead.
- Text-to-video, first-frame, last-frame, first+last-frame, and reference
  images. Frames and `refImages` can be combined, up to 7 images in all; with
  `refImages`, a `lastFrame` also needs a `firstFrame`.
- No `refVideos` or `refAudios`. Kling always generates native audio: describe
  dialogue, sound effects and music in the prompt.
- Prompt: up to 2,500 characters. There is no negative prompt; write
  exclusions into the prompt.
- No camera parameter: Kling rejects camera control on Kling 3.0. Describe
  the camera move in the prompt; for an exact path, use `kling-4` with a
  reference video (see [kling-4.md](kling-4.md)).
- No middle keyframes; `kling-4` takes them.

## Prompt

When `refImages` are passed, Kling 3.0 uses Omni-Video and packs all image
inputs into one ordered `image_list`:

1. `firstFrame` (if provided)
2. `lastFrame` (if provided)
3. `refImages` in the exact order given

Reference each image in the prompt by its 1-based position in `image_list` using
`<<<image_1>>>`, `<<<image_2>>>`, … and state what to take from it. Do not use
`@image_1`, `@Image1`, or plain `"image 1"` on Kling 3.0:

- `refImages` only (`["face", "jacket"]`): `<<<image_1>>>` = `refImages[0]`,
  `<<<image_2>>>` = `refImages[1]`.
- `firstFrame` + `refImages` (`["face"]`): `<<<image_1>>>` = `firstFrame`,
  `<<<image_2>>>` = `refImages[0]`.
- `firstFrame` + `lastFrame` + `refImages` (`["face"]`): `<<<image_1>>>` =
  `firstFrame`, `<<<image_2>>>` = `lastFrame`, `<<<image_3>>>` =
  `refImages[0]`.

## Cost

Billed per output second; 1080p costs more than 720p. The confirmation shows
the exact price.

## Examples

```json
{
  "model": "kling",
  "prompt": "A red paper boat drifts across a calm pond at dawn, soft ripples, gentle water sounds",
  "durationSeconds": 5,
  "ratio": "16:9"
}
```

```json
{
  "model": "kling",
  "prompt": "The person from <<<image_1>>> wearing the jacket from <<<image_2>>> walks through a sunlit cafe and smiles",
  "durationSeconds": 5,
  "refImages": ["person-asset-id", "jacket-asset-id"],
  "ratio": "16:9",
  "resolution": "1080p"
}
```

```json
{
  "model": "kling",
  "prompt": "Starting from <<<image_1>>>, the woman from <<<image_2>>> turns toward the camera and smiles",
  "durationSeconds": 5,
  "firstFrame": "first-frame-asset-id",
  "refImages": ["reference-asset-id"],
  "resolution": "1080p"
}
```
