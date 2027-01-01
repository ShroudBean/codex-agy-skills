# Verification and visual comparison

## Get the baseline right

1. Record the route, browser, viewport, scale factor, font state, animation preference, pointer capability and starting scroll. Use the actual project stack and authorized synthetic fixtures. Avoid customer sessions and personal notifications in captures.
2. Decide whether a comparison concerns layout, response to input, lighting, timing or all four. Save a before view and a triggering gesture. Record what will count as a result, such as a fixed button rectangle, identifiable line tip, second reveal or stable final camera pose.
3. Start with one desktop viewport and one narrow viewport, then add short height, intermediate width, text zoom or a real device according to risk. Useful prior checkpoints were 1920 × 930, 1280 × 800 and 375 × 812. Record pixels in CSS units. Browser emulation cannot establish real GPU, touch, speaker or printing behavior.
4. For a slow page, distinguish a server response, non-empty document, rendered frame, usable navigation and working action. The first one alone establishes very little. Inspect console, page errors, network failures and rendering readiness before interpreting a blank screen. A timeout gives no evidence of a ban.
5. Use low-volume interactions on public sites only as needed. Prefer an existing recording, a local build and saved measurements for repeated review. An inaccessible reference is an evidence gap. Separate reference findings, local implementation choices and new proposals.

## Local Playwright helper

Use [motion-probe.mjs](../scripts/motion-probe.mjs) only in a disposable local browser page you control. It is an ES module with no imports. The caller supplies the Playwright page and manages the server, context and close. Load by absolute path using pathToFileURL in Node so Windows spaces and drive letters work. The helper initiates no navigation, capture or external requests. Use selectors that uniquely match stable wrappers in the main document. Avoid private identifiers in selectors and logs. Do not instrument third-party pages.

~~~js
import { pathToFileURL } from 'node:url'
const probe = await import(pathToFileURL(absolutePathToProbe).href)
const targets = ['#hero-action', '#ink', '#film', '#work-title']
const watch = await probe.observeEntrances(page, targets)
try {
  // Begin inside the intended hold, with the title below the viewport.
  const first = await probe.snapshot(page, targets)
  await page.mouse.wheel(0, 120)
  await waitForPageToSettle(page)
  const second = await probe.snapshot(page, targets)
  console.log(probe.displacement(first, second))
  await watch.read(true)
  await enterWorkSection(page)
  console.log(await watch.read(true))
  await leaveWorkSectionCompletely(page)
  await enterWorkSection(page)
  console.log(await watch.read(true))
} finally {
  await watch.close()
}
~~~

Supply the path, page and three project-specific navigation/settling functions. Use a measured completion signal, several stable frames or the scene's own ready event with a bounded timeout. A screenshot is not a settling condition. Start from outside the observed wrapper for every entry. Ensure it is below the viewport and has received an exit callback before resetting counts.

- **snapshot(page, selectors)** waits for fonts and two animation frames. It returns viewport, scale, scroll, overflow, reduced-motion state, rectangles, type and local visibility properties. Check separately for occlusion, opacity inherited through ancestors, clipping, transformed parents and canvas content.
- **displacement(before, after)** compares like-sized captures and returns scroll and per-element deltas in CSS pixels. Positive scroll with viewport dy near zero indicates a pinned subject. A background layer in normal flow has dy close to negative scroll delta. Establish that the scroll delta is nonzero. Tiny subpixel differences can be rounding.
- **observeEntrances(page, selectors)** instruments Element.animate and listens for CSS animationstart and transitionstart. Read with read(true) to return counts and reset, or read() to retain. It counts calls that create Web Animations and actual CSS start events separately. Each selector includes its descendants, so nested counts overlap. It cannot see preconstructed Animation.play calls, arbitrary canvas changes, requestAnimationFrame writes, worklets or a framework's own interpolation. Check the rendered result as well. Use close() in finally to restore the method and listeners. Install again after a new document.
- **cadence(page, durationMs)** samples foreground requestAnimationFrame intervals for 250–10000 ms. Start before the gesture, await afterwards and do not capture screenshots concurrently. Report median, p95, worst and long intervals alongside the device and scene. This measures scheduling cadence. Verify delivered motion independently when the renderer deliberately skips draws. A 60 fps file can contain repeated frames.

## What to test

| Question | Exercise | Evidence |
|---|---|---|
| Does the visitor reach the first action? | Cold load, slow fonts, blocked model or media, keyboard Tab, touch viewport | Enabled link, usable fallback, visible focus and no stranded overlay |
| Is the button stable? | Enter from both sides, hover center, leave rapidly, repeat with keyboard | Outer dx, dy, dw, dh remain within rounding tolerance. Inspect inner motion separately |
| Does the pull have direction? | Stop around 0%, 28%, 57%, 79% and 100% | Compare four corner trajectories, curvature, crop, button alignment and direction on reversal |
| Is there a true hold? | Scroll several small increments while expanded | Film stays fixed, ink and document move, release eventually reaches normal speed |
| Can a slow user advance? | One short input, wait, second attempt. Repeat at high speed and reverse before halfway | No permanent bounce at an endpoint or unintentional multi-section jump |
| Do all entrances replay? | Exit fully and re-enter three times. Also reverse while a reveal is half complete | Count starts, check settled text, stale spans, cumulative transforms and duplicate listeners |
| Does the automatic shot behave? | Stop providing input. Sample the camera three times and after final rest. Test Escape, reverse gesture, real tab hide, keyboard and skip | Progress continues intentionally, then stops, with no jumps on resume. Identify any simulated blur separately |
| Is a quiet mode genuinely quiet? | Enable reduced motion before load and while halfway through. Toggle sound, hide and return | No stuck transform, invisible copy, unsolicited sound or unreachable destination |
| Does it survive an ordinary task? | Complete the actual flow in the required roles and languages, including empty, pending, failure and recovery | Readable content, durable action and correct final state. A working demo proves only its own scope |

## Frame comparisons without false precision

Prefer matching by semantic moments first. Split recordings into load, resting hero, menu, content, hold, release and closing shot. Record input timestamps and period without input. Use viewport clips for sticky regions. Full-page captures can duplicate pinned layers. For layout tests use a known poster or matched video time and control randomness where possible. For motion tests allow motion to run.

In an earlier four-site comparison, each decoded 800 × 500 frame was sampled at 128 × 80. Low-resolution color summaries of 16 × 10 samples allowed chronological dynamic time warping with a time penalty and a bounded search within each phase. That technique can locate comparable moments at different playback speeds. Always inspect unmatched intervals and duplicated matches. Keep one wall-clock comparison as well, since time warping can hide a timing defect.

A color error is the mean absolute channel difference at aligned samples. A motion diagnostic can compare each sequence's consecutive-frame difference. They answer different questions. A closer still can accompany worse motion. Neither score represents a percent match. Account for compression, font rendering, startup jitter, random particles, cursor position and missing phases. Compare by eye at native size before signing off.

## Known failures worth testing again

- A simulated 0.5 device scale produced doubled delivered wheel distances in one browser run. Log actual deltas and repeat at scale 1 before changing the threshold.
- An observer that disconnected after the first entrance broke replay. A later test sampled zero animations because the heading had already appeared during the previous release. Reset outside the section and count starts rather than querying running animations once.
- A removed intermediate shader value broke a later fracture pass. Compile each material variant in an actual WebGL context. A JavaScript syntax check cannot catch a GLSL failure. Save the full compile log and inspect a frame where the effect is visible.
- A large parallel capture exhausted memory. Save separate artifacts per attempt, write results atomically, close owned browser contexts and serialize heavy tests. A focused run with video and the tunnel bypassed can confirm DOM replay only. Preserve a failed integrated result until the same scope passes.
- A headless analyser proved signal while speakers remained untested. A static application graph described possible connections without proving execution. Keep the distinction in the final report.

Close with the scene and viewport tested, before/after comparison, actual pass or failure, limitations and the smallest useful next check. Label each evidence artifact with its build so a stale comparison video cannot be mistaken for the current run.
