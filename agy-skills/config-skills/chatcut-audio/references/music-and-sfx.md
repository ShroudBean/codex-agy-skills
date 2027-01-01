# Independent Music, Vocal Songs & Standalone SFX

Read this reference for independent background music (suitable existing project audio or the official Music Library via `browse_library` → `edit_item` first, then `submit_music` instrumental when requested or chosen), original sung songs with lyrics (`submit_music` song), music-driven video generation (MV / beat-synced clips), or standalone sound effects (`browse_library` → `submit_sound`).

## Background Music Sourcing (Project Audio / Official Music Library First)

- **Generic background music requests** (e.g. "add background music", "给这个视频找段配乐", "find BGM for this cut"):
  1. Check whether a suitable music track already exists in the project (`browse_assets` for audio assets).
  2. Otherwise search the official **Music Library** via `browse_library` with `category:"music"` and a descriptive `query` (or `group:"favorites"` when the user asks for their saved favorites, `category:"music"` without `query` to browse groups, and `id` to inspect duration, tempo, mood, and `voiceSafe`). The official Music Library is available to all accounts, including free users, with no AI generation credits or Pro gate.
  3. Place the chosen track directly with `edit_item` (`adds:[{type:"audio", assetId:"library:music:<id>", startFrame:<start frame>}]`). For an instrumental clip that must fit picture, call `retarget_audio` with `validateOnly:true`, inspect `actualDurationSeconds`, `targetDurationSeconds`, `endingStrategy`, and `seams`, apply the accepted plan, then call `preview_timeline` with `views:["viewer","sound"]` over the affected range before trimming, fading, or ducking.
  4. **When no suitable track matches** (including after trying a broader mood/genre search if the first query was too narrow): explain honestly what was checked and that no suitable track was found in the project or official Music Library, then offer custom AI music generation (`submit_music`) as an option. Do **not** silently call `submit_music` or force an ill-fitting track; proceed to `submit_music` under the existing quote, authorization, entitlement, and credit policy only after the user chooses custom generation.
- **Explicit AI music / original song requests** (e.g. "generate AI music", "compose an original track", "write/generate a song with lyrics", "帮我生成一首原创配乐/歌曲"):
  - Go directly down `submit_music` under the existing quote/authorization, entitlement, and credit policy without forcing a catalog search first.

## Custom Music & Vocal Songs (`submit_music`)

`submit_music` creates one new audio asset per job on Mureka (`mureka-9` by default for `generationType:"instrumental"` with automatic duration, switching to `mureka-9.5` when `durationSeconds` is set; `mureka-9.5` for `generationType:"song"`):

| Field             | Contract & limits                                                                                                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generationType`  | `"instrumental"` (default) or `"song"`                                                                                                                                                                                                                          |
| `prompt`          | Required for instrumental; optional music/vocal direction for song; max 1,024 chars                                                                                                                                                                             |
| `lyrics`          | Required and non-empty for song (max 5,000 chars); invalid for instrumental                                                                                                                                                                                     |
| `gender`          | Optional `"female"` or `"male"` vocal preference for song (best-effort, not a guarantee)                                                                                                                                                                        |
| `durationSeconds` | Optional target duration in integer seconds (`120`–`300`, 2–5 minutes) for either mode; omit for Auto (always omit for videos `<120 s` instead of bumping to `120`); uses `mureka-9.5` (switches instrumental pricing) and overrides duration hints in `prompt` |
| `name`            | Optional descriptive asset name                                                                                                                                                                                                                                 |

**Capability boundaries**:

- `submit_music` creates **new original music only**—it has no model selector, source-audio input, region edit, remix, stem separation, or track extension controls, and does not guarantee exact beat, drop, or lyric timestamps. Trim, fade, loop, or duck on the timeline for editorial timing.
- **Target duration (`durationSeconds`)**: Optional `120`–`300` integer seconds (2–5 minutes) for either instrumental or vocal song mode; omit it for automatic length. Setting `durationSeconds` runs on `mureka-9.5` (raising instrumental cost from `mureka-9` to `mureka-9.5` pricing), overrides duration hints in `prompt`, and cannot be combined with reference audio (`instrumental_id`, `vocal_id`, `reference_id`, `melody_id` in Mureka's API; invalid values return HTTP 400 with no task created and no charge). Shorter lengths (under 120 s) and exact second-level cutoffs are not supported by Mureka—for videos under 120 s, check the free library first or omit `durationSeconds` (staying on lower-cost `mureka-9` Auto) and shape a natural ending on the timeline.
- **No vocals-only / a cappella mode**: For an explicit full-track a cappella, vocals-only, no-instruments, or no-backing request, explain before quoting or submitting that ChatCut music generation has no vocals-only mode and song mode can add accompaniment (keep this disclosure on retries and continuations; use song mode only if the user explicitly accepts possible accompaniment).
- Sung songs support Chinese, English, Japanese, Korean, Portuguese, Spanish, German, French, Italian, and Russian lyrics.
- Never route an ordinary BGM request to vocal song generation, even if the prompt is stylistically ambiguous. Infer instrumental backing music from the brief when it supports an edit or speech; ask only when the vocal/instrumental choice is materially ambiguous.

### Custom Instrumental BGM Workflow (`submit_music`)

Use when the user explicitly asks to generate/create original instrumental music, or chooses custom generation after no suitable project or Music Library track was found:

1. Combine concise direction in `prompt`:
   - genre or instrumentation: `"minimal electronic"`, `"warm acoustic guitar"`, `"cinematic piano"`;
   - energy: `"upbeat"`, `"calm"`, `"tense"`, `"confident"`;
   - role: `"under a product walkthrough"`, `"intro sting"`, `"background bed under speech"`;
   - constraints: `"not distracting"`, `"no vocals"`, `"short loop feel"` when needed.
2. Call `submit_music` with `generationType:"instrumental"`, `prompt`, optional `durationSeconds` (`120`–`300` integer seconds for a 2–5 minute target length on `mureka-9.5`; omit for Auto on `mureka-9`), and a descriptive `name` (or batch alongside other cues in `submit_generation_batch`).
3. Wait with `track_progress` (`target:"generation"`, `action:"wait"`, `jobId`; end the turn normally when automatic follow-up is registered).
   When it completes, read the returned `durationSeconds` and `musicFit` before placing or trimming the asset. `musicFit.audition.status` remains `unverified` until the composed range is inspected.

### Vocal Song Workflow (`generationType:"song"`)

Use only after the user explicitly asks for a sung song, vocals, lyrics-to-song, theme song with words, or vocal MV song:

1. **Resolve lyrics before spending credits**:
   - Preserve user-supplied lyrics as-is unless they ask for a rewrite; never copy lyrics from a copyrighted/named song the user did not supply.
   - When asked to write a song without lyrics, draft a compact original structure (`[Verse]`, `[Chorus]`, optional `[Bridge]`) from the brief. For an external host, include the lyrics in the quoted scope so payment approval can cover the resolved song under a current supported quote and explicit scoped confirmation. In the built-in or managed ACP Agent, preserve existing music authorization without another payment prompt. Pause for separate lyric review only when requested or when a consequential creative choice remains unresolved.
2. Decide only creative details that materially affect the result (language, genre/mood, tempo, instrumentation, arrangement, singing style, optional `gender`, optional `durationSeconds` in `120`–`300` integer seconds for a 2–5 minute target length or omit for Auto). Do not imitate a named living artist.
3. Put the music/vocal direction in `prompt` and the actual lyrics in `lyrics`—never duplicate lyrics in `prompt`.
4. Call `submit_music` with `generationType:"song"`, `lyrics`, optional `prompt`, optional `gender`, optional `durationSeconds` (`120`–`300` integer seconds for a 2–5 minute target length; omit for Auto), and a descriptive `name`—submit one song job by default (unless the user explicitly requests multiple variants), wait via `track_progress`, and report/place the completed asset as requested.

## Fit Music to the Cut

Fit an existing or generated track's source in-point, timeline placement, opening level, and ending to the actual cut and briefed sound cue:

- After import, `track_progress` exposes the probed source `durationSeconds` and, when a project snapshot is available, `musicFit` with the visual target and current timeline span. Use `retarget_audio` to make the plan explicit, then verify the affected range with `preview_timeline` using `views:["viewer","sound"]`. The receipt is state evidence; it does not claim that anyone has listened.

- An independently editable BGM bed can move when picture changes; a locked master that drove generated video performance keeps its timing relationship (below).
- Lower volume or duck BGM under narration—never cover speech with loud music.
- Use waveform and time-local loudness evidence to locate entries, lifts, and tails; adjust trims, fades, and levels while preserving picture and linked ambience. Whole-track loudness does not establish local balance or a clean phrase ending. Listen to the composed cut (or report measured timing/levels honestly as unverified if listening is unavailable).
- **Short cuts (`<120 s`) with natural endings**: Avoid truncating a longer generated track mid-phrase with only a head-trim fade-out unless a soft fade is requested. Inspect the track's tail waveform/loudness to find its real closing resolution (typically the final 8–15 s): for 10–30 s cuts, anchor directly to the track's final stretch with a brief fade-in; for 30–120 s cuts, splice the opening/hook section into the track's real closing outro using a 0.5–1.5 s crossfade aligned to phrase energy.

## Using Music to Drive Video Generation (MV / Beat-Synced Clips)

When dance, performance, or motion must land on a song's beats, lock the music track **before** generating dependent video clips (ordinary dramatic coverage does not need to wait for music):

1. Select a usable supplied track or generate and approve the song/instrumental first; track selection is not permission for extra songs.
2. Record the exact source-song interval and intended output interval for each music-dependent clip (compute frames from actual fps and duration).
3. Export the exact needed audio stretch (temporarily muting/soloing only as needed and always restoring prior track states afterward), verify its actual start and length, and register it with `push_asset` (`folder` set to the Music bin) to attach as a `refAudios` input in `chatcut-video-gen`.
4. Keep the locked song master fixed during editing: adjust picture around the locked song rather than shifting a vocal master when an earlier clip changes length. If dance misses the beat, diagnose whether the excerpt, timeline placement, or generated motion is at fault before rerolling video.

## Standalone Sound Effects (`browse_library` → `submit_sound`)

- **Search the free Sound Effects library first**: call `browse_library` with the sound-effects category and a descriptive query (or `group:"favorites"` to prefer the user's favorited sounds), then place returned assets with `edit_item`.
- Use `submit_sound` (ElevenLabs SFX) only when the user explicitly asks for a generated/original sound or the library has no suitable match.
- **Tool limits**: `prompt` max 450 chars; `durationSeconds` 0.5–22 s (defaults to 4 s); optional `promptInfluence` (0–1, default 0.3) and `name`; no loop control exposed. Measure actual output audio length when exact placement matters.
- Describe the sound concretely—source, setting, and style (`"footsteps on a wooden floor in an empty room"`, `"cinematic whoosh"`, `"8-bit game coin"`).
- Prefer separate SFX tracks over fused `includeSfx:true` on Seed Audio 1.5 whenever individual cues need independent timing or level control.

## Talking-Head Restraint, Acoustic Balance & Auto-Ducking (Built-in Library)

- **Restraint on talking-head edits**: Ordinary over-footage text callouts and sequential list bullets normally stay **silent** so speech flows naturally. Reserve SFX for major full-screen board cuts, pivotal reveals, or narrative turns — never fire an SFX on every cue, never stack two SFX on the same beat, and never pair playful/cartoon spring pops with serious editorial, finance, or documentary content.
- **Speech-referenced acoustic balance**: When `Speech` loudness metrics (`LUFS-I`, `R75`, `C75`) are shown, compare each library SFX's `[R.. L.. C.. @.. anchor±ms texture]` summary against speech (`R + gain − R75`, `C + gain − C75`):
  - High `L` (`≥ 70% <150 Hz`) / weak `C` whooshes muddy or vanish under speech; prefer speech-clear physical textures matched to the visual action.
  - Subtle editorial/tactile SFX typically sit roughly **6–14 dB below speech (`R75`)**, keeping the **1–4 kHz clarity band (`C + gain − C75`) at or below `0 dB`** so crisp cues blend behind speech rather than jumping out.
  - `@` is the strongest 20ms accent center in ms; `peak±ms` / `onset±ms` / `sync±ms` is `@` minus the catalog anchor. Subtract the signed offset from the visual arrival's `startFrame` when aligning a single hit via `fromFrame`.
- **Auto-ducking order & breathing room**: Place music clips on the `Music` track **first**, then set speech `anchor` and music `follower` (omitting `duckDepthDb`, or passing negative dB `-50` to `<0`) so `edit_track` auto-derives depth accurately. Read the script (`read_script`) when placing music on speech-led edits so major reversals or central claims can open brief dry-speech breathing room (split+fade or volume dip).
