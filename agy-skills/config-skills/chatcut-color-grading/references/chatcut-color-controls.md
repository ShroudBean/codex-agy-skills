# ChatCut Color Controls & Pipeline Reference

Live field defaults, numeric ranges, and `inputProfile` / `coreLook` / `splitMode` enums come from `inspect_item({ itemId, module: "color" })` (`definition.fields`, `help`, `settings.filmLook`, and `corrections`); mask qualifier channels, shape parameters, and feather units come from `inspect_item({ itemId, module: "mask" })`. This reference covers only engine execution order, clip-level `filmLook` separation, control sign conventions, and grading edge cases not carried in tool schemas.

## 1. Pipeline & row separation (Flux 2.3.10 / v72 engine order)

On Flux 2.3.10 (schema v72), `item.colorGrade` executes in three distinct stages:

1. **Input stage (root `colorGrade`, once per clip before `corrections[0]`):** `sourceLut` (takes precedence on video) or `inputProfile`, optional timeline `referenceGamutCompress` (AMPAS S-2021-001 on scene-referred timelines, scene-referred inputs only), followed by Item Appearance, stabilization, and managed timeline reference conversion.
2. **Ordered `colorGrade.corrections[i]` rows (each row runs in order, then blends via its optional inline `mask`):**
   Inside a **single** `colorGrade.corrections[i]` row, Blink executes:
   1. Wide-gamut grading pass (`exposure`, `temperature`, `tint` → `highlights`, `shadows`, `clarity` → `brightness` → `saturation`) → 8-band HSL
   2. Creative LUT (`lookLut`, scaled directly by `lookLutIntensity` — **independent of `filmLookBlend`**)
   3. **Finishing pass in timeline/finishing signal coordinates:** Primary Wheels (`lift`/`gamma`/`gain`/`offset`) → Primary `contrast` (default pivot `0.435`) → Log Wheels → Custom Curves (`redCurve`/`greenCurve`/`blueCurve`, `luminanceCurve`, `rgbCurve`) → shared `lumMix` luma compensation (`100` default; `0` = raw RGB without Y compensation) → Periodic Hue Curves (`hueVs*`) → `Soft Clip` → `RGB Mixer`
   4. Inline `mask` blend (`input * (1 - M) + corrected * M`)
3. **Clip-level `colorGrade.filmLook` (runs once per clip AFTER all `corrections[]` and OUTSIDE all correction masks):**
   1. Film Look color pass (`coreLook` / `filmLookBlend` → `fade` / `fadeRolloff` → `subtractiveSat`, `richness`, `skinBias`, `bleachBypass`, `splitTone`) → `colorBlend` (blends Film Look color shaping while retaining `coreLook`) → `grain` (with optional `grainImageDefocus`) → `vignette` (scaled by `effectsBlend`)
   2. Film Artifacts (`flicker`, `damage`, scaled by `effectsBlend`)
   3. Optional `Film Gate` (after grain and artifacts, scaled by `effectsBlend`, so grain/flicker/damage stay inside the gate border)

- RGBA16F extended range (`[-65504, 65504]`) preserves negative and super-white excursions through Wheels and Curves unless explicitly limited (e.g. active Soft Clip, legacy per-clip SDR camera display rendering, or final display encoding).
- On **managed scene-referred timelines** (`timelineColorSpace.reference === "scene"`), grading stays scene-referred across `corrections[]` and `filmLook`, and a **single Output DRT** (plus optional `outputGamutMapping`) renders display light once after compositing and effects.
- Writing any Film Look field (`coreLook`, `filmLookBlend`, `fade`, `fadeRolloff`, `subtractiveSat`, `richness`, `skinBias`, `bleachBypass`, `colorBlend`, `split*`, `vignette*`, `grain*`, `flicker*`, `damage*`, `filmGate*`) routes to clip-level `colorGrade.filmLook` (keyframed under `colorGrade.filmLook.<field>`, vs `colorGrade.corrections.<id>.<field>` for correction rows) and is never masked by any correction's `mask`.

**Separate stages cleanly across rows and clip-level `filmLook`:**

- **Root `colorGrade` (outside `corrections[]`, runs once before row 0):** `inputProfile` or `sourceLut` (sRGB-encoded SDR output contract) for camera Log / Linear (`linear-rec709`) restoration. Never apply `inputProfile: "dlog-dgamut"` (legacy wide gamut) to Rec.709-gamut DJI D-Log M (use official `dji-dlog-m` / `dji-action6-dlog-m` `sourceLut` instead).
- `corrections[0]` (`id: "primary"`): **Stage 1 Universal Color Restoration** using per-correction Basic controls (`temperature`, `tint`, `exposure`, `contrast`, `highlights`, `shadows`, `saturation`, plus Primary Wheels/Curves when needed).
- `corrections[1..k]` (optional secondaries): Masked local adjustments (broad feathered `ellipse` / `linear` reductive windows, `portrait` mask) using per-correction controls (Basic, 8-band HSL, Wheels, Curves, `lookLut`) — not clip-level `filmLook` fields.
- `corrections[last]` (`id: "look"`) + clip-level `colorGrade.filmLook`: **Stage 2 Creative Color Grade** — place per-correction look components (`lookLut` / `lookLutIntensity`, finishing `Wheels` / `Curves`, HSL, RGB Mixer) in `"look"`, and clip-level film emulation (`coreLook`, `filmLookBlend`, `subtractiveSat`, `richness`, `skinBias`, `fade`, `splitTone`, subtle `vignette`, `grain`, `filmGate`) in `colorGrade.filmLook`.

## 2. Control behavior & sign conventions

Never assume `0` is neutral for multiplicative controls (`contrast`, `saturation`, `subtractiveSat`, `gamma_*`, `gain_*` all default to `1.0` — passing `0.15` crushes saturation to 15%, and passing `0.02` on `gamma_*`/`gain_*` crushes the image to black). Check exact ranges, enums, and defaults in `inspect_item({ itemId, module: "color" })` `definition.fields`.

- `temperature`: `< 6500` cools warm casts; `> 6500` warms cool casts
- `tint`: `+` removes green (adds magenta); `-` removes magenta (adds green)
- `exposure`: Stops (EV); typical clean adjustments `±0.15..0.7`
- `contrast`: Primary contrast running after primary wheels around `contrastPivot` (default `0.435` for Resolve primaries; keep `<= 1.0` when raw `luma.p1 <= 20`)
- `highlights`: `-` recovers bright windows/skies; `+` lifts highlight roll
- `shadows`: `-` anchors milky/flat blacks; `+` opens deep shadows in the grading pass (anchored at 0 black; use `fade` to lift floor)
- `clarity`: Midtone local contrast; keep subtle (`-0.15..+0.15`) on faces
- `saturation`: Linear saturation; prefer `subtractiveSat` for richer film color
- `subtractiveSat`: Filmic subtractive color density (clip-level `filmLook`); typical `1.06..1.20`
- `richness`: Deepens chromatic weight gently (clip-level `filmLook`); typical `0.06..0.18`
- `skinBias`: Subtle hue-isolated skin tint nudge (clip-level `filmLook`; `-` slightly warmer, `+` slightly cooler; ~`±0.7°` at `5500K` — primary skin warmth comes from `coreLook: "cinematic"`)
- `fade` / `fadeRolloff`: Lifts black floor for vintage/matte film looks (clip-level `filmLook`)
- `coreLook` / `filmLookBlend` / `lookLutIntensity`: On Flux 2.3.10 (v72), `coreLook` and `filmLookBlend` are clip-level `colorGrade.filmLook` fields, whereas `lookLut` and `lookLutIntensity` live on each `corrections[i]` row and run **independently of `filmLookBlend`** (`filmLookBlend` scales only `coreLook: "cinematic"`; `filmLookBlend: 0` does **not** disable `lookLut`, and `lookLut` renders directly at `lookLutIntensity`)
- `splitHue` / `splitAmount` / `splitPivot`: Highlight hue (clip-level `filmLook`; e.g., `35–42` amber highlights ↔ teal shadows); keep `splitAmount` subtle (`0.12..0.32`)
- `lift_{r,g,b}`: Shadow interval remap anchored at white (`0.0` neutral); very sensitive — use `±0.01..0.04`
- `gamma_{r,g,b}` / `gain_{r,g,b}`: `gamma` applies a sign-preserving reciprocal power (`1/gamma`, `1.0` neutral); `gain` rescales the white anchor (`1.0` neutral); `lumMix` defaults to `100` (common RGB luma compensation after tonal curves; `0` = raw independent RGB without Y compensation, preserved for legacy authored primaries)
- `vignetteAmount` / `grainAmount`: Film Effects in clip-level `filmLook` (scaled by `effectsBlend`); start subtle (`0.10..0.18`)

## 3. Curve, preset & serial-order rules

- **Tonal curves:** Prefer `luminanceCurve` (which adds the graded Y difference to RGB through `lumMix` — inactive when `lumMix: 0`) over `rgbCurve` to reduce hue drift and saturation inflation on neutral lifts or strong S-curves; bright saturated highlights near the display ceiling can still push `rgb.R.ceilingShare` upward and channel clipping can still shift hue. Horizontal curve endpoint dragging works natively on `luminanceCurve` (e.g. `[{ x: 0.12, y: 0 }, ..., { x: 0.88, y: 1 }]`) to anchor blacks/whites without `rgbCurve`'s chroma inflation; pair with subtle `redCurve`/`blueCurve` bends for curve-only white balancing (note default `lumMix: 100` applies shared luma compensation after `redCurve`/`greenCurve`/`blueCurve`).
- **Selective hue curves (periodic):** `hueVsHueCurve`, `hueVsSaturationCurve`, and `hueVsLuminanceCurve` MUST include both endpoints `x: 0` and `x: 1` with equal `y` (open curves are rejected, e.g. `[{x:0,y:0.25},{x:0.08,y:0.5},{x:0.92,y:0.5},{x:1,y:0.25}]`). Current Flux 2.3.10 (2.3.9+) uses shape-preserving periodic monotone Hermite interpolation (`color_curve.h`), eliminating global cubic overshoot; on older pre-monotone engine builds, sharp narrow knots still overshoot past `0.5`.
- **Official shipped film presets (`70s`, `AG200`, `TX3200` via `browse_library`):** Apply in a separate Stage 2 `"look"` row (`corrections: [{ id: "look", ...preset.color }]`) whenever Primary restoration exists so preset RGB curves never overwrite Primary curves (Desktop routes the preset's Film Look fields to clip-level `colorGrade.filmLook` while keeping curves/wheels/Basic/HSL/`lookLut` on `"look"`). Note `grainImageDefocus` softness: `mask.transparency` (`0` = 100% strength, `0.5` = 50% strength) scales the `"look"` correction row including Color Wheels, Curves, and `lookLut`, while clip-level `filmLook` runs unmasked and is scaled by `filmLookBlend` (`coreLook`), `colorBlend` (Film Look color shaping, not per-correction Basic/HSL), and `effectsBlend` (Film Effects).
- **Channel-weighted B&W / serial order:** Inside one row, `Basic.saturation: 0` runs before 8-band HSL and Hue-vs-Luma curves (zeroing chroma before they run). For film-filter B&W tonal shaping, put `hslLuminance*` or a color shift on an upstream row before a separate `saturation: 0` row (or put `sepia` tint after the `saturation: 0` row).

## 4. Pipeline craft & edge cases

- **Conform / framing comparison against an offline reference:** Place the reference movie on an upper video track with `blendingMode: "difference"` via `edit_item` and adjust the underlying clip's position/scale until the live difference frame collapses dark (turn off or remove the upper reference clip afterward).
- **Film grain sharpness (`grainImageDefocus`):** `grainImageDefocus: 1` keeps the picture sharp while lower values blur (`0` = maximum softening); the engine default `0.9` already softens footage slightly, so pass `grainImageDefocus: 1` explicitly whenever adding clean film grain without optical softness.
- **Secondary mask recipes** (inspect `module: "mask"` for qualifier channel syntax and shape parameters):
  - `portrait` masks select the whole person (face + hair + torso/clothing); keep positive lifts gentle (`<= +0.35 EV`) on dark backgrounds, or intersect `portrait` with a soft `ellipse` (`portrait ∩ ellipse`) when lifting only a shadowed face without spilling onto hats or clothing (and pair with native `beauty` for subtle facial cleanup).
  - For vivid reds without spilling into warm skin or wood, use wrap-around `chroma(channel: "hue", channelMin: 0.93, channelMax: 0.025)` intersected with `chroma(channel: "saturation")` instead of Euclidean RGB chroma; for luma mattes with black backgrounds, keep `channelMin >= softness` so pure black stays at `0` alpha.
  - **External grayscale still or traveling video mattes:** Place the matte image/video on a visible upper track with `opacity: 0` (kept enabled; hidden tracks or disabled items produce an empty mask), attach an inline `chroma(channel: "luma")` mask to that matte item, and reference it from the target clip's color correction via `{ kind: "reference", parameters: { itemId: "<matteItemId>" } }` (align traveling matte timing with `startFrame` / `sourceIn`).
  - With `depth` masks, verify edges with `outline` and inspect high-contrast ridges (e.g. dark trees against a bright sky) for halos.
- **`clarity` noise sensitivity:** `clarity` has no noise-floor coring gate — constrain positive `clarity` lifts inside a soft Power Window when sharpening focal details so smooth out-of-focus backgrounds do not gain noise.
- **Reference matching.** Check the target against one graded frame. Inspect skin hue, clipping and contrast across the shot after matching.
- **Cross-timeline grade transfer (`ColorTrace`):** Match clips across cuts by shared `assetId` and map source-time keyframes via integer microsecond `sourceIn`. User-saved Desktop color presets in `<userData>/color-presets/*.json` are searchable via `browse_library`.
