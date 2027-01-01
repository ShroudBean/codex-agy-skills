## B-roll

### Goal

Enrich visual layers and cover jump cuts left by A-roll editing.

### Where B-roll is useful

- **Cover jump cuts** — when A-roll editing leaves visible jump cuts the user wants to hide
- **Visualize specific references** — when the speaker mentions objects or scenes that benefit from showing

B-roll depends on having suitable footage and adds production effort — treat it as an optional enhancement, not a default. Apply only when the user opts in or there's a clear visual problem to solve.

### Sources

Footage can come from three places: clips already in the project library, stock via `search_stock_media` followed by downloading the selected result to this computer and registering it with Desktop `push_asset`, or AI generation via the `chatcut-video-gen` skill. Pick based on the user's need; if unclear, align with the user upfront.

### Generated Motion Graphic B-roll

When the request is for animated graphics rather than footage, use the active MG authoring workflow. Inspect the A-roll at the insertion points before choosing colors or layout: background, lighting, clothing and existing graphics inform the palette and contrast, together with supplied brand constraints. Do not infer a stock visual style from the topic alone.

Select a visual contribution beyond repeating the speech. Keep the context needed by the creator separate from the text the viewer must read; typography, subject forms and their movement can carry the idea with little or no copy. Choose enclosure only when it serves the composition, rather than converting each spoken point into an information card.

For a group, create and inspect one representative MG in the actual video first, or reuse a suitable already-reviewed piece. Use its asset ID and shared design decisions as a style reference for the remaining pieces; those may then be generated in parallel. Adapt each piece to its content rather than repeating the first layout. Review the set in the edit for a consistent visual language and readable contrast.

### How to place

For illustration, locate the phrase on the edited speech track and inspect the source frames for the action it describes. Keep the speaker visible at the opening and close unless the brief or spoken cue calls for a cutaway there. A single shot can cover several jump cuts while it still fits the words. Avoid overlapping MG by default.

After placement, compare picture and speech in the same short timeline range with `preview_timeline({views:["viewer","transcript"],fromFrame,toFrame,viewerFrames})`. Use `find_transcript` for exact word frames.

Check both sides of a change of subject. If transcription is missing or inconclusive, listen to the passage or report what remains unverified.

First decide the B-roll mode:

- **Full-screen cutaway** replaces the talking head for that moment. Use it when the user asks to show the B-roll full screen, cover jump cuts, or the B-roll needs the full frame to be readable.
- **PiP / small-window overlay** keeps the talking head visible. Use it when the user asks for overlay/PiP, the existing edit style clearly uses small-window B-roll, the user says the talking head can remain visible, or the B-roll is a quick supporting visual.

If the user only says "add B-roll" and the mode is not implied by the existing edit, ask once: "Should these be full-screen cutaways or small rounded-corner PiP overlays?"

For **PiP / small-window overlay**:

1. Inspect the target timeline frame first. Compare candidate destination rectangles in the actual shot. Exclude areas that would cover the A-roll's face/head, mouth, important gestures, captions/subtitles, existing overlays, products/logos, or other visible subjects. Among safe candidates, choose a rectangle that can show the B-roll at a useful readable size, preferring the largest blank or low-information area while keeping the composition balanced.
2. Inspect the B-roll source frame(s). Identify the primary subject/action, protected information, and safe-to-lose areas. Any readable text/UI, name/title, logo, brand strip, product edge, card, poster, or document boundary is protected by default unless the user explicitly approves losing that exact information.
3. Place the overlay at a useful size inside the chosen destination rectangle. Keep the B-roll's protected information visible/readable and the A-roll's protected content unobstructed. Do not default to a fixed corner or lower-third position when another candidate has more usable empty area.
4. Set the media item's native `borderRadius` to 24-36 by default unless the requested style is square/sharp. Do not add a mask/effect solely for ordinary rounded PiP corners; use effects only for special shapes or item types that cannot use native `borderRadius`.
5. Verify the placed PiP across its full span — not just the opening frame — with `preview_timeline({views:["viewer"],itemIds:[...]})` (and `views:["clip"]` over the B-roll range for multi-second video clips to catch mid-clip cuts, black frames, or drift) before reporting success. If the only non-obstructive PiP would be too small to understand, switch to full-screen cutaway, choose a different source moment/asset, or ask the user to choose the trade-off.

For **full-screen cutaway**:

1. Compare the source aspect ratio with the canvas aspect ratio before choosing fit; do not default to cover without this check. For close aspect ratios, such as portrait source into portrait canvas or landscape into landscape with less than about 30% difference, use a full-canvas `fit:"cover"` first-pass so the B-roll owns the visual beat.
2. For substantially different aspect ratios, such as landscape media in a vertical canvas or vertical media in a landscape canvas, do not place directly with cover. Inspect representative source moments with `inspect_asset` before choosing fit if you have not already viewed them, and use the `chatcut-visual-analysis` skill when the protected region is not obvious.
3. Identify whether protected information would fall outside the canvas under cover framing. Any readable text/UI, name/title, logo, brand strip, product edge, card, poster, document boundary, or subject on both sides of the frame is protected by default.
4. After inspection, full-canvas cover or non-destructive scale + position reframing is acceptable only if protected information stays inside the canvas, such as a single centered subject with low-information edges. Low-information contextual media, such as scenery, crowd shots, or other mood/context footage with no specific text or subject that must be preserved, can use full-canvas `fit:"cover"` even with a substantial aspect-ratio difference.
5. If protected information would be lost, such as text/logos near edges, subjects on both sides, or a wide information layout like a fixture table or match poster, use `fit:"contain"` for the foreground and add a deliberate full-screen background such as an opaque MG background/matte that matches the edit or a blurred/enlarged duplicate/background layer. If a centered cover trims a compact subject/action that can fit inside the canvas without hiding other protected information, reframe non-destructively by scaling (`fit:"cover"` or `width`/`height`) and shifting `left`/`top` with `crop*=0` — never apply hard `crop*` values to trim off-canvas overflow on a full-canvas cutaway, because that prevents the user from dragging the clip in the viewer to adjust framing later.
6. Apply the fit strategy per source asset, not as a batch default. Even when the user asks for cutaways, do not batch-place multiple images or clips with `fit:"cover"` without checking each source's aspect ratio and protected content first.
7. Verify the placed clip across its full span (start, mid, and near-end) with `preview_timeline({views:["viewer"],itemIds:[...]})` — and `views:["clip"]` over the range for video cutaways — and compare against the inspected source frame(s). Confirm that protected information survives and no mid-clip shot cut, black run, or drift breaks the cutaway, not just that frame 0 looks filled.

After editing, check the returned `layout` geometry (or read back changed items with `inspect_item({itemIds:["...","..."]})`, or `preview_timeline({views:["timeline"],tracks:["V1"]})` when several items changed on one track) for visible canvas bounds, centering offset, and crop/letterbox share. An asset appearing in the library is not proof it is on the timeline. For newly placed video B-roll, or edits involving crop, fit, scale, overlay placement, or a full-screen composition trade-off, verify the full placed span with `preview_timeline({views:["viewer"],itemIds:["..."]})` at readable scale using 1–4 exact `viewerFrames`, `viewerCrop` for tight edges/status bars/borders/small text, and `outline` for clip bounds. Scan multi-second video ranges with `preview_timeline({views:["clip"],fromFrame:...,toFrame:...})` (or `detect_scene_cuts` on the clip/asset when trimming out mid-clip cuts) to catch mid-clip shot cuts, black runs, or drift. Then fix any failed source/destination protection or state the unavoidable trade-off. Do not report success if the target items are unchanged.

---
