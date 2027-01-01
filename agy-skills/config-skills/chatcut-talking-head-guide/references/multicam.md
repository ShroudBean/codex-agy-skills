## Multicam (multiple camera angles of the same take)

When the user has **two or more cameras recording the same moment** — cues like "both angles", "the same interview", "multi angles", "alternate angle", "cut to the other angle", "angle switch", 换角度, 两个机位 — switching to another angle means the picture changes but the **audio and lip-sync must stay matched** to the take.

**Do not estimate source offsets by eye.** Manual offsets drift wherever the underlying reference angle was cut, and the drift only shows up later as out-of-sync lips. Load the **`chatcut-multicam-sync`** skill and follow its alignment steps: it measures each angle's offset against the reference by waveform/speech, identifies the primary audio source (`audioAnalysis` / `programAudioRecommendation`), and flags clock drift (`status: "drift"`) when a single constant offset won't hold lip-sync.

Key constraints:

- **Preserve primary audio when switching angles**: when audio only feeds the main camera (or a dedicated recorder), place secondary-angle cutaways with `media: "video"`, and for in-place angle swaps (`edit_item` `assetId` + `sourceIn`) pass `includeLinked: false` or bind primary audio via `edit_asset` `clipAttributes.linkedAudio` first — never mute/zero primary camera audio or replace it with a silent/scratch secondary camera track.
- A **single cutaway clip that spans a cut in the reference angle** can't be aligned as one piece — split it at that cut with `split_item` first, then align each piece to the reference segment beneath it.

After placing the angles, read the project back to confirm the alignment.

---
