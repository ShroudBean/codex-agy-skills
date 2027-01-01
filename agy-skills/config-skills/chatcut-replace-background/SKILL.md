---
name: chatcut-replace-background
description: Replace backgrounds in fixed-camera video in ChatCut (换背景 / 多机位换背景) while keeping the real performance.
---

## Desktop connection in an external host

Use this procedure only for a ChatCut route compatible with the user's goal.
With working Desktop tools, continue. If tools are missing/disconnected, first
reconnect without installing Desktop:

`npx --yes --prefer-online @chatcut/cli@latest connect --no-install --json`

Use existing authorization for connection and ordinary recovery. Honor actual
host permission requirements without adding a repeated installation approval.
Never remove --no-install to accommodate an older CLI: unguarded connect may
install Desktop. An unsupported flag does not establish that Desktop is absent.
Read-only doctor, an installed trusted launcher and supported host connection
mechanisms can establish availability while the published CLI lacks the guard.

Only an actual Desktop installation requires a host permission click for:

`npx --yes --prefer-online @chatcut/cli@latest connect --allow-install --json`

Explain that this may download/install the signed production Desktop, open it
and connect CLI access. Submit the exact command through the host's supported
permission prompt so the user clicks approval. Auto-allow, standing grants,
bypass mode and a never-approve host cannot supply this installation click.
Do not add permission rules or skill tool pre-approvals. Without a supported
prompt, show the manual command without running it. If installation approval is denied,
respect it; do not retry installation through another tool, installer or flags.
The flag records approval already obtained; it cannot itself prove permission.
Never remove --allow-install or bypass publisher validation to work around a
CLI rejection. Preserve credentials, native-host opt-outs and ownership/path
boundaries during targeted configuration repair.

Check exit code, ok and the original result. Preserve the original error,
diagnose recoverable package, transport or inspection failures within existing
authorization, and inspect current state before retrying an uncertain mutation.
Resume the original task after recovery; continue independent authorized work
when a step remains blocked, honoring any refusal and upload restrictions.
A successful connection proves CLI access separately from native host loading.
Use skills read <name>, tools describe <name> --json and tools call as needed;
preserve projectId and follow actual sign-in/service permission results.
Before any paid generation, obtain a current supported quote for the exact
parameters and explicit approval covering that price and scope. Reuse an
existing approval that still covers the operation; do not invent pricing or
resubmit an uncertain paid job without inspecting its task and billing state.


# Replace Background

Keep the original performance on the timeline and place an editable background
behind it. Check the source picture, camera motion, existing edit and intended
foreground before choosing a matte. If the user wants a transparent cutout, use
the native Mask workflow in Create Pixel Processor.

## Prepare the view

Use the supplied plate when available. When no plate is supplied, `search_stock_media` finds real-world photo or video plates with no extra generation fee, and an opaque full-frame MG renders solid, grid, paper, or subtle animated gradient backdrops with no extra generation fee; use Image Generation when a specific custom scene or room is needed. Match camera height, perspective, light direction
and detail to the footage. For separate fixed cameras, reuse one room design as a
reference and make a still for each physical view. Check recognisable landmarks
across cuts. A crop of one camera can use the corresponding crop of its plate.

Use the existing synced edit when available. For unsynced camera originals,
follow AI Multicam Editor. Determine which source covers each selected picture
range from the timeline. Keep existing audio continuous. For a preview on an
existing edit, work on a copy or a separate timeline. When importing audio for
picture-only work that uses no speech text, pass `skipTranscription: true` to
`push_asset`. If the user requests subtitles or translation later, use the
existing transcript or transcribe the audio then.

## Composite

Find Mask in the live Library. Read Create Pixel Processor's Desktop built-in
recipes for the current Mask contract.

- Decide which people and props belong in the foreground. For an ordinary room
  or a screen whose color overlaps the foreground, start with Portrait. Add
  Smart Object for a moving prop or a missed person. An editable shape can
  retain a fixed couch, desk, or mic arm across compatible shots of that view.
  Check how the objects meet the people and whether a selection restores the
  old room. Depth can help a local repair where the distances separate.
- For a screen whose color separates from the foreground, use Chroma Key. Sample
  the backing and check a moving hand or prop. Add a second sample if uneven
  lighting leaves a patch. Check spill against the replacement image and switch
  to the foreground masks if keying or despill alters intended colors.
- Combine overlapping keep regions in one Mask with the default set-mode union
  (pixelwise maximum). Composite the original once. Place a local subtract
  before the next keep region if a later foreground object can occlude that
  patch. Review the final edge at playback speed and on a contrasting plate.
- Place the matching still under each selected picture span. Derive its range
  from the picture item's start and duration. Batch edits where useful. When
  a cut is revised, keep both sides of the background boundary aligned to the
  picture. Verify the actual items and ranges before rendering.

A substantial camera move may need a matched moving plate. Explain visible
sliding when a still cannot follow the source and offer a short test if a
supported approach fits. Source coverage limits which real angles can be cut.

## Verify the shot

Review actual composite frames and continuous motion. Sample angle changes,
contrasty edges, occlusions, and any repaired foreground. Keep the real source
timing and audio and check synchronization on both views. For long edits, also
sample late and around camera restarts before claiming full coverage.

A queued matte or export is work in progress. Inspect the mask's processing
state when available and verify the rendered frames before reporting success.
Give the user a preview and identify unresolved frames or angles. Leave clips,
background stills, and masks addressable for further edits.
