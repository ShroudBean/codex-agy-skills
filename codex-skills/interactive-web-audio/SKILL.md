---
name: interactive-web-audio
description: Design, implement, tune or audit interactive website audio. Use for page-wide sound effects, Lusion-style project focus, hover and click variants, scroll-responsive music, cinematic transitions, Web Audio, or ElevenLabs cue prompts for a web experience.
---

# Interactive Web Audio

## Plan the listening experience

Inspect the actual site, routes, framework, media players, motion timeline, existing audio, user controls and project conventions. Preserve functioning integrations. If asked to build, implement working audio and test it. For analysis requests, separate measured file properties, observed triggers and subjective descriptions. Do not claim playback from screenshots.

Map the visitor journey from first paint through navigation, projects, detail, media, contact and return. For each meaningful moment specify trigger, visual anchor, cue or deliberate silence, duration, variation, gain, cancellation and equivalent touch/keyboard behavior. Read [Cue recipes](references/cues.md) for starter settings, source links, sound prompts and test cases.

Select one acoustic palette from the brand. For example, a ceramics studio could use dry clay taps, airy wheel friction and a low kiln hum. Keep confirmation quick, transitions slower and sustained beds quiet. Reserve the widest dynamics for one focal event. Avoid sounding every decorative movement or keystroke.

## Implement

1. Start silent with an accessible persistent sound button. Label the state, support keyboard activation and show focus. Create or resume one AudioContext in a deliberate user gesture. Respect mute across navigation. Handle blocked playback and missing files without blocking the page. No essential information may depend on hearing.
2. Route UI, music and ambience through independent gain nodes into a master with headroom. Coordinate video separately. Ramp gain briefly to avoid pops. Decode reusable short samples once and create a fresh source for each play. Stream longer beds where appropriate. For an original working prototype synthesize short tones and filtered noise locally when samples are unavailable. Keep generation services and secrets out of client playback.
3. Attach to the existing interaction state. Use pointerenter for hover-capable pointers and focus-visible for keyboard navigation. Use semantic click for confirmation so touch and keyboard activate once. Suppress duplicate pointer/focus events for the same target. Keep ordinary touch scrolling silent unless section cues were requested.
4. Use one active project ID. Choose pointer entry or a viewport threshold as the primary trigger. When both exist, deduplicate by ID and time. On rapid passes drop obsolete cues. For a continuous scene, map normalized progress to a smoothed filter or gain. Never instantiate a source on every scroll event. Trigger one-shots only on state crossings with a separate reset threshold.
5. Cancel stale transitions on reversal. Crossfade beds on the audio clock. For beat-driven music queue just the latest section for the next bar. Keep immediate clicks independent. Duck music when media opens and restore only if still enabled. Pause on hidden tabs, respect user mute on return, and remove listeners, scheduled sources and timers on teardown.
6. If working alongside Creative Web Design, share section IDs, progress, active project, navigation and media state. Keep rendering independent of successful audio initialization.

## Verify and report

Run the project's build and tests. Exercise cold load, enabling, mute during a fade, fast scroll, reverse, keyboard, touch, back navigation, background tabs and failed media. Inspect cue counts and overlapping sources. Listen on available outputs and distinguish instrumented checks from listening. Report changed files, how to enable sound, generated versus sourced assets, and unresolved checks. For a plan-only request supply the cue map and prompts instead.
