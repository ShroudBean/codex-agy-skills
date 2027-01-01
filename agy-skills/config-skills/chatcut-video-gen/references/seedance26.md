# Seedance 2.6

Use `model: "seedance-2-6"` for Seedance 2.6. Set `durationSeconds` to 4–30
whole seconds and `resolution` to `720p` (default), `1080p` or `4k`. Output is
24 fps MP4 by default. Set `outputFormat: "mov"` for MOV. There is no 480p
or `fromDraft` mode.

## Inputs and timing

- **Text** — describe the action, framing, camera movement and sound.
- **Frames** — pass `firstFrame` and optionally `lastFrame`. Keep frame inputs
  separate from reference arrays.
- **References** — use `refImages`, `refVideos` and `refAudios`. Name each
  reference in the prompt and say what it controls, for example “Keep the
  jacket from @Image1 and follow the camera movement in @Video1.”
  Use up to 30 images, 10 videos and 10 audio clips. Audio-only references
  are supported. Use 2–30 second clips, up to 30 seconds total per media type.
- **Edit** — put one 4–30 second source in `refVideos`, set `taskMode: "edit"`, and describe
  what to change and what to preserve. Check the returned timing before
  replacing the source.
- **Extend** — put one 4–30 second source in `refVideos`, set `taskMode: "extend"`, and set
  `durationSeconds` to the length of the new footage. Describe what happens next.

Use the [Seedance prompt writer](seedance-prompt-writer.md) for complex shots
and [acting](acting.md) for character performance.

Quote the exact inputs with `estimate_generation` before `submit_video`.

Reference video duration affects the price. Seedance 2.6 uses the same rates
as 2.5 at the same resolution and input type. Keep the user's chosen version.
