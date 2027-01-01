# Scroll, time and replay

## Choose the clock for each layer

| Behavior | Driver | What happens when input stops |
|---|---|---|
| Reveal text, controls or project images | Local animation clock triggered by visibility | Finish to a readable resting state |
| Draw a line, tilt a frame or deform a surface | Normalized position between two layout landmarks | Hold the current pose or explicitly settle |
| Track the pointer, wake or object momentum | Elapsed time, velocity and decay | Relax to idle and stop the loop |
| Choose an endpoint on release | Gesture origin, displacement and direction | Commit or return once |
| Run an immersive camera shot | Explicit, interruptible elapsed-time sequence | Continue to the agreed final pose, then relinquish control |

Prefer native scrolling. Add custom smoothing only for a clear direction or a demonstrated input problem. Let one system own scroll position. Avoid stacking a smooth-scroll library, a second wheel interpolator, CSS smooth scrolling and a pinning engine on the same range. If GSAP or another timeline owner is already present, use its lifecycle and teardown. CSS sticky positioning and browser animations suffice for many stories.

## Measure progress

Define clamp01(x) as limiting a value to [0, 1]. For start a and end b with b > a, progress p = clamp01((scrollY − a) / (b − a)). Derive a and b from stable document anchors after fonts and media dimensions settle. A thumbnail with document top T, height S and viewport height H reaches center at a = T + (S − H) / 2. A video whose untransformed top is V and desired landing top is L lands at b = V − L. If b ≤ a, skip the handoff or change layout. Avoid dividing by a tiny distance.

Use the bottom of the actual header plus half the free space to place a centered reel below the controls. Include marks, safe areas and minimum breathing room when choosing the film height. For each frame batch reads, calculate a model, then write transforms. Recompute on resize, orientation, font readiness and relevant content changes. Reading last frame's transformed rectangle as this frame's origin creates a feedback loop.

For damping, use alpha = 1 − exp(−elapsedMs / timeConstantMs). A 100 ms constant closes about 63% of the remaining gap per 100 ms and behaves consistently across refresh rates. Stop near the target. Cap the elapsed interval after stalls, reset on restoration and yield on unexpected native scroll.

## From title to gallery

1. Keep the hero and exploration cue together until their actual exit. Separate the headline's horizontal indent from the vertical word reveal. Use a fixed clipping container around each line and animate children. The study used opposite vertical directions, roughly 100 ms between words and around 1 second of travel. The upper words started their independent horizontal move around 600–700 ms and took roughly 700 ms. The studied ease was cubic-bezier(.35, 0, 0, 1). Try it on a hero before borrowing it for other contexts.
2. Draw the guide line by distance traveled on the path. With normalized pathLength 1, set stroke-dasharray to 1 and stroke-dashoffset to 1 − progress. Define intermediate knots at the first word, loop crossing, moving corner and last visible edge. Interpolate monotonically between knots. A linear fraction of total section height usually draws the early curve too soon. Use getPointAtLength and the SVG screen transform to verify the tip.
3. Keep the paragraph visible as the thumbnail enters. The study used additional upward displacement proportional to distance into the viewport, about 5% for the title, 15% for the paragraph and 12.5% for the button. Use separate transform layers for reveal, parallax and hover so one operation cannot erase another.
4. Expand the same media surface from its resting thumbnail to its large frame. See the rendering guide. Delay text and the central play affordance until the picture has enough width. Show registration marks outside the image.
5. Hold the subject while the page and line move behind it. The live observation held the top near 163 px over about 477 px of document travel. The local model reserved roughly 0.5H of hold followed by 0.75H of release. Reserve matching space in normal flow or the following heading will overlap the video.
6. For a smooth release, let d be distance since landing, A the hold and B the release length. Through the hold the subject moves zero pixels. During release choose r = clamp01((d − A) / B) and upward travel y = B × r² × (1 − r / 3). Its slope starts at zero and ends at one. After release continue with y = 2B / 3 + d − A − B. A normal-flow object needs downward compensation d − y. At speed one the correction stops changing. Move the film and its controls together.
7. Give the next heading a separate entrance and allow it to settle even after the visitor releases the wheel. On return, restore each phase from the same progress function. Test long jumps from navigation and restored history.

## Handle release without trapping anyone

The reference capped large wheel events at 200 CSS pixels. This protected the reading beats. That number was observed on one experience. For ordinary software use native scrolling. If damping a dedicated desktop scene, normalize pixels, lines and pages before tuning. Respect modifier keys, horizontal input, dialogs, nested scroll containers and non-cancelable events. Preserve touch momentum, keyboard, anchors, selection, zoom and browser Back.

A local film study used halfway to decide which end wins. It measured the gesture from the first event, waited for actual motion to quiet, then settled once. Large deltas were capped per input and pending travel was bounded. Users who pause after each small wheel detent must still progress. Permit an intentional second attempt, lower the threshold or offer an explicit expand action. A trackpad may continue sending inertial events after release. Avoid immediately re-triggering the next shot.

The tablet used a different rule. An arrival from above stopped on the complete image and paragraph. The next forward gesture could commit after about 10% of the short zoom distance. Entering the page at a deep link or resizing the viewport should not silently start playback.

## Timed sequence

Use a small state machine such as reading → entering → playing → resting, with a paused state reachable throughout. Prefer a visible start, pause and skip for long sequences. Preserve the last pose on interruption. Resume from its mapped time rather than replaying the opening. Reverse movement should immediately return control to the visitor. Stop animation callbacks on Escape, competing gestures, document hide, blur, route change and unmount. A reduced-motion change must also clear stale transforms and restore in-flow content.

The following is a local interpretation of the astronaut sequence. The reference was seen continuing hands-off. These seconds are local choices, not measured original timings.

| Seconds | Normalized position | Purpose |
|---|---|---|
| 0–2.8 | 0–.11 | Establish figure, text and scale |
| 2.8–5.8 | .11–.225 | Let the figure recede, open spacing and clear the text |
| 5.8–9.3 | .225–.39 | Dive, accelerate and reveal depth |
| 9.3–13.0 | .39–.575 | Reflection, duplication and light changes |
| 13.0–15.4 | .575–.698 | Compress the space, change direction and reveal the corridor |
| 15.4–16.6 | .698–.768 | Approach the surface and synchronize impact |
| 16.6–18.0 | .768–.832 | Secondary debris, drop and recovery |
| 18.0–20.6 | .832–.91 | Resolve gesture, hold the closing action and yield scroll |

Store the landmarks once. Interpolate forward for rendering and inversely for resumption. Trigger one-shot sounds on threshold crossings. Keep a persistent exit available even when the renderer fails. Avoid startling flashes and involuntary long camera travel.

## Replay contract

Observe the stable wrapper instead of a moving image. Arm on complete exit, start on re-entry, let a brief pause finish, and cancel only animations owned by that component. A one-time unobserve explains first-visit-only behavior. A moving observer target can repeatedly cross its own boundary. Add hysteresis where a single pixel oscillates around the edge.

Keep a canonical text value for scrambling. On interruption invalidate old callbacks, restore the exact text and remove temporary spans. Split only once. Cancel pending animation frames, timeouts and media callbacks when leaving. When focus arrives via keyboard, finish the entrance immediately and preserve its target. Check a fast reversal before the first entrance finishes as well as three complete exits.
