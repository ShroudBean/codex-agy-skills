Read this manual when writing, revising, importing or exporting Desktop Motion Graphic source. Exact runtime APIs, registered modules and examples are in [Runtime APIs](runtime-api.md).

# Desktop Motion Graphic authoring and runtime

## Source files

- An MG asset links its entry file on disk (typically under `<projectPath>/workspace/<name>/`); it does not copy it. Keep the entry and its relative imports (modules, CSS, JSON, shaders, local images) in place after import.
- Write source with the file-writing tool; `push_asset` with the entry's absolute `filePath`, `type:"motion-graphic"`, `width`, `height`, `duration` (integer microseconds) and `properties` creates the asset and returns static validation warnings. Importing does not place it; `edit_item` does.
- A trusted standalone source can be previewed without a project: `chatcut preview-motion-graphic --describe` prints the input schema and `--args-file <request.json>` renders PNGs plus `pushAsset` arguments.

## Entry formats

- `.html`: one module script default-exporting `mount({root, props, timeline, viewport})`, which returns `render({frame, progress, timeSeconds})`, `dispose` and optional `update({props})`. `render` must reconstruct any requested time synchronously.
- `.js`/`.jsx`/`.ts`/`.tsx`: Remotion-compatible; exactly one exported entry component receives `{item}` and reads editable values from `item.props`. The MG clock follows the timeline fps, so timing written in seconds (`useCurrentFrame() / fps` from `useVideoConfig()`) plays the same at every fps, while hardcoded frame counts change speed with it.
- The runtime has no network access and installs no packages: only registered bare specifiers resolve, and CSS `@import`/`url()` fetches are unavailable. Registered modules include the Remotion-compatible layer, `d3`, `p5`, `roughjs`, `paper`, `lottie-web`, MathJax and GSAP; HTML entries also get Three.js (including `three/webgpu`) and `pixi.js`.
- MGs render picture only; they output no audio.
- Validation rejects source longer than 100,000 characters.

## Properties and media

- `properties` entries are `{key, label, type, defaultValue, ...}` UI property kinds (text, number, color, font, boolean, select, image, video and more; see the `push_asset` parameter help). Placed items keyframe `propertyOverrides`.
- Image and video properties hold current-project asset IDs (not URLs or paths); bind them with Remotion `<Img>`/`<Video>` in `.jsx`/`.tsx` entries or native SVG `<image href>` in `.html` entries (plain HTML `<img src>` does not resolve project asset IDs). A video property supplies the whole source file without timeline trims or speed.

## Fonts and text

- Fonts resolve from installed system fonts, Google Fonts, ChatCut-hosted fonts (`search_fonts`) and `push_asset type:"font"` imports. Declare each catalog font as a `font` property so headless render and export preload it; otherwise import warns and export may fall back.
- A font's painted glyph box is often 1.2–1.5× its `fontSize` (Inter about 1.21, Noto Sans SC about 1.45, Anton about 1.5); text inside a clipping box needs that much line height or padding to avoid cut descenders.
- CSS transforms do not change layout, so scaled or sliding text keeps its unscaled layout box.
- Unicode arrows, emoji and icon-font glyphs draw only when a loaded font contains them; SVG or CSS geometry draws the same everywhere.

## Revising an existing MG

- Position, size, timing, crop and layer order of one placed item: `edit_item`.
- Values the asset already exposes: `edit_item propertyOverrides` for one item, `edit_asset` property defaults for every item.
- Source changes: `inspect_asset includeCodeFile:true` writes the stored source into the agent workspace with its revision; edit that file, then `edit_asset action:"update"` with `codeFile` and `expectedRevision`. Without an agent workspace, `includeCode:true` returns the source inline and `edit_asset json.code` replaces it. A stale revision is rejected. Adding an editable value updates code and property schema in the same call.
- An edited copy imported with `push_asset` is a separate asset; `edit_item` can point one item at it while other items keep the original.
- Re-read the saved asset and inspect the changed span with `preview_timeline` (`views: ["viewer"]`). For easing curves or stagger changes, use `fromFrame`/`toFrame` to sample 8–12 frames across a 1–2s transition window. Use `viewerCrop` for small copy and tight overlaps.

## Converting and importing

- `export` with the Motion Graphic format renders a media-pool MG (`motionGraphicAssetId`) or one placed item with its overrides (`motionGraphicItemId`) to a transparent ProRes 4444 `.mov` (requires ChatCut Pro). The file is ready when `track_progress` reports the render complete; `push_asset` then imports it as video.
- Animation made in another tool imports as editable source only when it runs in this runtime (Remotion compositions use a composition entry, not the registration root; HTML/GSAP seeks from supplied time; Lottie JSON needs a wrapper). Otherwise a render from the original tool imports as video: H.264 MP4 for opaque pieces, ProRes 4444 MOV for transparency. Text inside an imported video is not editable.
