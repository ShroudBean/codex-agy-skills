---
name: naamoq-creative-engineering
description: Design, implement or critique expressive web experiences and focused operational interfaces. Use for cinematic landing pages, responsive typography and spacing, scroll choreography, elastic media, WebGL or Three.js scenes, interaction sound, animation replay and performance, visual reference comparisons, and Naamoq-style dashboard polish. Also works for non-hospitality products. Skip unrelated backend work and routine edits without a visual or interaction design question.
---

# Naamoq Creative Engineering

Start with the visitor's next decision. Identify the subject that should hold attention, the proof that supports the decision, and the action that must remain reachable. Make the static composition work before adding motion. Keep critique or concept requests in their requested form.

## Choose the right mode

- **Story or brand page.** Choose a single visual idea tied to the product. Sketch the first frame, the moment the product proves its value and the final action. Reserve one ambitious transition for the strongest relationship between those frames. Keep a direct route past the experience.
- **Working software.** Observe the shortest path to the frequent task, preserve context and prioritize legible values. Borrow alignment, typography, feedback and restraint from the story. Keep navigation, prices, inputs, tables and destructive actions stable.
- **Reference comparison or repair.** Find the first visible mismatch at a common landmark. Determine whether it comes from geometry, clock, input response, rendering or content. Fix one cause, revisit the same state and check the adjacent states in both directions.

Before implementation inspect the current route, rendering stack, type assets, breakpoints, motion owner, data paths and existing tests. Respect the requested scope and current library choices. In a shared app, isolate marketing shaders, sound, media and wheel handling from operational routes. Do not send private data to design services or turn a visual reference into a dependency.

## Read only the relevant guides

| Decision | Guide |
|---|---|
| How the eye moves through a layout, exact measured examples, responsive type | [Composition and typography](references/composition.md) |
| What transfers from four sites, a signature story, adapting to other products | [Art direction and storytelling](references/story.md) |
| When to reveal, follow, pin, return, replay or run a timed sequence | [Scroll and animation](references/scroll.md) |
| Stable buttons, menus, pointer trails, loaders, page transitions and gallery entrances | [Interaction details](references/interactions.md) |
| How to stretch video, light materials, animate a camera and budget GPU work | [Rendering and performance](references/rendering.md) |
| Opt-in audio, sound design, crossfades, browser suspension and evidence | [Sound](references/sound.md) |
| Calm dashboard design, mobile tasks, localization and honest product demonstrations | [Product interfaces](references/product.md) |
| Measurement, visual comparisons, performance diagnosis and test recipes | [Verification](references/verification.md) |

The optional [Playwright probe](scripts/motion-probe.mjs) measures geometry, displacement, replay starts and frame intervals using a caller-provided page. See the verification guide for use. No project checkout, remote site, package installation or running preview is required to read the skill.

## Apply the evidence

For each meaningful effect define its cause, initial and resting states, one intermediate pose, exit, re-entry, interruption and reduced-motion equivalent. Decide which layer moves and which anchor stays still. If the effect cannot explain something or improve orientation, remove it first when simplifying.

Use the figures in the guides as historical study measurements or local starting points as labeled. Remeasure for the actual font, content and device. Develop original visual assets, copy and audio or use authorized material. Keep third-party reference data, claims and code out of shipping work unless separately cleared.

When building, verify at the actual target widths and one awkward intermediate width. Test the primary task with keyboard, touch when available and reduced motion. For animation changes, inspect a second visit and interruption. Report the visible change, actual checks, saved evidence, remaining differences and what was simulated. Never turn a static screenshot, a sampled frame count or a loaded resource into a claim about live behavior.
