# Native AI Voice Isolation (Local Denoise & Dereverb)

Use Desktop's native `isolate_voice` as the first choice for spoken-voice noise and room-echo cleanup. It is an on/off source-processing setting with no strength or amount control and no extra generation charge (normal AI chat credits still apply in ChatCut-billed chats). The original media stays intact; clearing restores its audio.

Confirm the speech item and time range from the timeline and audition the requested passage in context. For vocals only or backing only, inspect the audio item's `processing` module and use Desktop Vocal Isolation (`music-separation`) when available.

Speech enhancement can suppress music, ambience and quiet voices. It cannot select a speaker or remove a single interjection. Clip gain affects every sound in the mix. When the user wants to change only one overlapping sound, edit its separate item or stem. If none exists, keep the mix intact and explain the separation options. Check the edited passage against the original for both the requested change and the sounds to keep.

For a whole-video request, cover every relevant speech clip, not only the first visible clip. Identify the speech tracks from `preview_timeline` (or `edit_track({ action: "list" })`) and keep separate music/ambience tracks out of the operation. For a whole speech track, pass its track alias (e.g. `"A1"`, `"V1"`) or track ID once:

```ts
isolate_voice({ action: "apply", trackId: "A1" });
```

An audio track targets its audio clips; a video track targets their linked audio. The tool applies to clips currently on that track, not future clips. Each call is one atomic edit and one Undo, with a compact count summary. Check matched/changed and skipped counts against the requested coverage. A missing or locked target fails the operation without partially changing it.

For a small arbitrary subset, use `itemIds`; for one clip, use `itemId`. Do not enumerate hundreds of IDs or call once per clip for a whole-track request. `sourceAssetId` is an optional check for a single item. Do not pass `strength`, `filePath`, or `denoisedAssetId`.

`applied: true` or a batch count summary means the settings were committed, not that audio processing finished. Native processing runs asynchronously; inspect processing state and review the audible result before claiming cleanup is complete. Failed processing must be reported. There is no dedicated retry operation. If the native route is unavailable, report the limitation; the manual control is **Audio Inspector → AI Voice Isolation**.

For undo, including complaints about lost ambience or processing artifacts:

```ts
isolate_voice({ action: "clear", trackId: "<speech track ID>" });
```

Desktop downloads the model on first use and reuses native disk-cached audio chunks for the source ranges needed by playback and export. It does not replace the item's asset with a new `denoisedAudioAssetId`. Headless capture/export prepares processed audio before rendering. Preserve separate music tracks when the user only requests restoring the cleaned clip's original sound.

## Escalating when local cleanup is not enough

If severe noise, clipping, heavy room echo, or poor mic quality still exceeds what local isolation (and native EQ/dynamics via `chatcut-audio-processing-gen`) can salvage and the user wants studio-grade recovery, explain the limitation honestly and offer generative re-voicing in the speaker's own voice using Seed Audio 1.5 (see `seed-audio-1-5.md`).
