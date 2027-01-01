# PixVerse V7

Use `pixverse-v7` for an eligible account, including long shots of up to 60s. Keep the usual Seedance 2.5 default. Quote with `estimate_generation`, obtain approval for those inputs, then call `submit_video` once and follow the returned job with `track_progress`. Desktop scripts use `chatcut.generate.estimate`, `video` and `status`. If access is unavailable, tell the user before choosing another model.

## Settings

- Choose 3–60 whole seconds. The default is 5 seconds. Tell the user that 31–60 seconds is Beta. Decimal times in the prompt can guide shot changes.
- Choose `480p`, `720p` (default), `1080p` or `2k`. Sound is on. To mute, use the timeline.
- For text, provide a prompt and a fixed ratio. Options are `16:9` (default), `9:16`, `1:1`, `4:3`, `3:4`, `3:2`, `2:3` and `21:9`.
- To animate one image, set `firstFrame`. The result follows its framing. Omit the ratio and all references. The prompt is optional.
- For fusion with visual references, provide a prompt up to 20,000 characters. Keep a reference image in `refImages` even when it is the only image. Use `auto` for the ratio only with image or video references. Audio alone needs a fixed ratio and can omit the prompt.
- To start another shot from the final image, request `returnLastFrame: true`. ChatCut extracts a JPEG from the completed video. Check that the image asset is available, then use it as `firstFrame`. Quote and get approval for the next generation separately. The image does not carry motion or sound.
- Use reference generation for changes and continuation. For a change, put the source in `refVideos` and describe what to change and preserve, e.g. “In @video1 change the boat to red and keep the camera motion.” For a next shot, also add a target image to `refImages`, e.g. “Continue from the end of @video1 into the harbor in @image1 at sunset.” Generate a new clip. Preserve the source. Do not promise an exact splice or continuous audio.
- For a desired ending, explain that a single input image guides image-to-video from the start. It cannot lock the end frame. Confirm the user accepts this before using it. Omit `edit` and `extend` task modes, last-frame input, middle frames, draft and automatic duration. Keep the selected model unless the user asks to switch.

## Named references

Number files within each ordered list, starting at one. Leave a space after each name in the prompt.

```json
{
  "model": "pixverse-v7",
  "prompt": "Keep the bottle in @image1 centered. Follow the dolly motion of @video1 and the rhythm of @audio1 throughout.",
  "refImages": ["<product asset id>"],
  "refVideos": ["<motion asset id>"],
  "refAudios": ["<music asset id>"],
  "durationSeconds": 10,
  "ratio": "3:2",
  "resolution": "720p"
}
```

Use at most 30 images (JPEG, PNG or WebP, 20 MB, 4096 px), 5 videos (MP4 or MOV, 50 MB, 1920 px) and 5 audio files (MP3, M4A or WAV, 15 MB). Each visual's long side may be up to four times its short side. Each audio or video clip must be 3–30 seconds. The two groups have separate 30-second totals.

Pricing adds the total duration of reference videos, rounded up once, to the output seconds. Images and audio add no charge. Use the live ChatCut quote. After moderation rejection, change the inputs before another attempt. If acceptance is uncertain, keep tracking the original job.
