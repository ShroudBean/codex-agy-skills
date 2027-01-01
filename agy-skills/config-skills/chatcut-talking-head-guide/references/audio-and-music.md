## Track roles (turn on auto-ducking)

Desktop stores ducking on the Flux `MemoryTrackModel.audioDucking` field. Set it with `edit_track`; do not pass a top-level `role` or `audioRouting` field.

- The talking / interview / lecture track (and any voiceover / narration) is the **anchor**: update it with `{"audioDucking":{"role":"anchor"}}`. This is the track everything else ducks under — set it, or nothing ducks.
- Background music, ambient beds, and b-roll audio beds that should sit under speech are **followers**: update them with `{"audioDucking":{"role":"follower"}}`.
- Short sound effects (SFX), stingers, hits, whooshes, clicks, and other editorial accents usually stay out of ducking.
- To turn ducking off for a track, update it with `{"audioDucking":null}`.

For a follower, optional `preset` (`"tight"` | `"natural"` default | `"smooth"`), `duckDepthDb`, `lookaheadMs`, `attackMs`, `holdMs`, and `releaseMs` belong inside `audioDucking`. When clips are already placed on both the anchor and follower tracks, omitting `duckDepthDb` lets `edit_track` auto-derive it from clip loudness (accounting for `decibelAdjustment` and `normalize-loudness`, targeting ~14 LU below speech). If a follower role is assigned on an empty track before placing clips, `duckDepthDb` stays unset and falls back to the engine's `-14 dB` default (`natural` preset: 200 ms lookahead/attack, 500 ms pause-bridging hold, 800 ms dB-domain S-curve release) — re-apply `{"audioDucking":{"role":"follower"}}` (omitting `duckDepthDb`) after placing and leveling clips, or pass explicit `duckDepthDb` / `preset`.

**Read the existing layout first.** Before creating tracks or placing new clips, read the current track names and roles — if a track is already tagged for this content (a `follower` named "Music", an `anchor` named "VO"), put the new clip there and match its role; only make a new track when nothing fits. **Organize before you assign — roles are per-track, so aim for one role per track.** If the same kind of content is scattered across several tracks (e.g. the voice on A1 _and_ A3), consolidate it onto one track _first_: move the clips with `edit_item` (`updates[].trackId`), then delete the emptied track by id with `edit_track`. Then assign the role once. While you're laying tracks out, stack them the way a mixer reads a session — **voice/VO on A1, the top audio lane; music below it** — and give each a short name like "VO" or "Music" so the spoken word stays easy to find. A sensible default, not a rule; follow the user's intent when the layout should differ. Keep deliberate separation, though — two _different_ speakers, clips that overlap in time, or intentional layering each stay on their own track (and each still gets its role). After assigning, read the project back to confirm every track that should anchor/duck has the expected role and derived or explicit `duckDepthDb`.

---

## Background Music

### Goal

Set the mood and smooth over micro-gaps in speech.

### Principles

- For generic background music, check suitable existing project audio or ChatCut's official Music Library via `browse_library` (`category: "music"`) and place with `edit_item` first before offering custom generation with `submit_music` (follow the `chatcut-audio` skill).
- Set the music track's `audioDucking.role` to `follower` with `edit_track` (and the talking track's `audioDucking.role` to `anchor`) **after** placing and leveling the speech and music clips so `edit_track` derives `duckDepthDb` from effective clip loudness (targeting ~14 LU below speech).
- Set the BGM clip's base `decibelAdjustment` to a comfortable pause/bed level below leveled speech rather than leaving a loud mastered track at `0 dB`. Official Music Library tracks are typically mastered around `-14` to `-16 LUFS` (`browse_library` reports `integratedLufs` when available); lowering base `decibelAdjustment` to a warm pause bed (typically `-8` to `-14 dB` for a `-14` to `-16 LUFS` track under `-16` to `-18 LUFS` speech) keeps open pauses below speech while letting `edit_track` auto-derive only the remaining speech dip (no double-ducking). Use `preset: "tight"` for snappy short-form edits, default `"natural"` for interviews/YouTube, or `"smooth"` for cinematic swells.
- Do not double-duck by both lowering base `decibelAdjustment` deeply (for example `-20 dB`) **and** manually passing a deep negative `duckDepthDb`; let `edit_track` auto-derive `duckDepthDb` from the leveled clips, or tune one intentionally while measuring with `preview_timeline` (`views: ["sound"]`).
- Do not put short sound effects (SFX) or stingers on follower tracks by default. Place them at their editorial moment and adjust item volume only if they are clearly too loud or too quiet.
- No prominent lyrics
- Fade BGM in/out with `fadeInDurationFrames` / `fadeOutDurationFrames` on the music item, usually 1-2 seconds. These fields count timeline frames, not seconds (30-60 frames at 30 fps).
- Tone matches content
- **Narrative breathing room**: Check the script (`read_script`) for a major chapter shift, reversal, or central claim where withdrawing music briefly (split+fade or volume dip) gives dry speech and key visuals weight. Silence is a complete choice.

### Fit to duration

Fit BGM to the final video extent after A-roll timing is finalized. The target duration runs from the BGM start to the real content end (video / visual / speech items), excluding the BGM itself so music never extends the render.

- Unless the user specifies a different BGM start, start BGM at frame 0.
- If the BGM track is longer than the target, place one `chatcut-audio` item at the BGM start, set its duration to the target duration, and add a fade out. Do not let the full music asset run past the last visual item.
- If the BGM track is shorter than the target, do not stretch one audio item past the asset length; it will end in silence. Instead, tile multiple `chatcut-audio` items until the target is covered.
- Before placing tiled BGM, calculate how many segments are needed to cover the full target duration, accounting for the planned 1-2 second overlaps. Place all segments in one pass so the whole timeline is covered, then trim the final segment to the target end.
- For tiled BGM, use alternating audio tracks (for example A2/A3) so adjacent repeats can overlap by 1-2 seconds. Fade out the earlier segment and fade in the next segment over the overlap.

### How the engine ducks music

Ducking is automatic once the music track's `audioDucking.role` is `follower` and the speech track is `anchor`: Flux follows the live speech signal envelope, dips the music under active speech, and releases back toward the BGM clip's base `decibelAdjustment` during pauses and the outro (default `releaseMs: 350 ms`). If nothing is an anchor, nothing ducks and the music stays at its base level.

Balance the two stages together: set the BGM clip's `decibelAdjustment` for the desired **no-speech / pause** level (below speech so breaths never jump above the speaker), then let `edit_track` auto-derive `duckDepthDb` (by omitting `duckDepthDb` after clips are placed) for the additional dip under speech — or set `duckDepthDb` / `releaseMs` explicitly and verify with `preview_timeline` (`views: ["sound"]`). To keep a track out of ducking entirely (for example a stinger or SFX), set `audioDucking` to `null`.

---

## Speech loudness and mix order

Preserve original speech by default unless the user asks to level speech or the recording is barely audible. When leveling or balancing is needed, mix in order: **anchor speech first, then balance BGM and SFX against the leveled speech**. Never pull music and SFX down to match under-recorded speech.

- When `Speech` loudness metrics are shown (`LUFS-I`, `R75` full-band P75 80ms RMS, `C75` 1–4 kHz speech-clarity P75), use them as the mix anchor instead of guessing fixed fader values. Before adjusting music or SFX on a custom mix, measure a representative section with `preview_timeline` (`views: ["sound"]`). Integrated loudness (`mix.lufs`) and peak (`mix.peakDb`) describe the combined mix, so they measure speech alone only when speech is the only audible layer.
- If speech is too quiet or uneven, apply a single leveling pass: raise clip `decibelAdjustment` within available peak headroom, or enable `processing["normalize-loudness"]` (`targetLufs`) for clip-wide leveling. For uneven dialogue, use `edit_item` updates on the Audio Item's direct `dialogueLevel` field and adjust its make-up gain while measuring. If boosted peaks need controlling, update the Audio Item's direct `limiter` field on the speech item (static positive `decibelAdjustment` is routed before an enabled item `limiter` so `ceilingDb` caps peaks; keyframed `decibelAdjustment` runs post-effect). These controls are direct Item fields, not attachable Audio Effect Assets.
- After balancing the other layers, listen and remeasure the mix. Around **-16 LUFS** is a starting point for the finished speech-led mix. Keep peaks safely below `0 dBFS` and speech clear over music and effects.

---

## Sound Effects (Restrained, Texture-Matched, Speech-Referenced)

- **Restraint first — silence is the default on talking-head overlays**: In top-creator talking-head edits (editorial explainers, finance, essay, lifestyle), ordinary over-footage text callouts and sequential list bullets normally stay **silent** so the speaker flows cleanly. Reserve SFX strictly for major full-screen board cuts, pivotal visual reveals, or clear narrative turns — never attach an SFX to every graphic or bullet, never stack two SFX on the same beat, and never pair playful/cartoon spring UI pops with serious editorial, finance, or documentary content.
- **Acoustic truth & physical texture**: Search the built-in Sound Effects library first with `browse_library` (`category: "sound-effects"`; check `group:"favorites"` when the user prefers saved sounds) before generating new sounds with `submit_sound` (follow the `chatcut-audio` skill). Library tags report `[R<full-band dBFS> L<sub-150Hz %> C<1–4kHz dBFS> @<peak ms> <anchor±ms> <texture>]`. Bass-heavy whooshes (`L ≥ 70%`, weak `C`) muddy or vanish under speech; choose subtle physical textures that fit the style and visual motion (soft paper slide, crisp air swish, subtle pen/mechanical touch) and reuse one coherent family rather than cycling unrelated effects.
- **Mix gently behind speech**: Estimate mixed levels against the clip's own speech with `R + gain − R75` and `C + gain − C75`. In reference mixes, subtle editorial/tactile SFX sit roughly **6–14 dB below speech (`R75`)**, keeping the **1–4 kHz clarity band (`C + gain − C75`) at or below `0 dB`** so crisp clicks or paper textures blend naturally behind the voice instead of jumping out. Confirm with `preview_timeline` (`views: ["sound"]`) and trim long tails cleanly around the next phrase.
- **Exact accent alignment**: Place on a separate non-follower `SFX` track (`audioDucking: null`). `fromFrame` places the catalog anchor; `@` is the strongest 20ms accent center in source ms, and `peak±ms` / `onset±ms` / `sync±ms` is `@` minus the anchor. For a visual cut or arrival, subtract the signed offset from the exact motion-graphic `startFrame` so the heard accent lands cleanly on the visual beat.

---
