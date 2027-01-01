# Interaction details

## Build a control from the outside in

Use a semantic button or link as the stable hit area. Give it an accessible name, visible focus, predictable activation and enough room for its longest translated label. Keep the focus ring outside the clipped artwork. Inside, separate the fill, text, dot and icon. Let their trajectories explain the action. Avoid shifting the entire target under the user's pointer.

| Gesture | Initial → active state | How to evaluate |
|---|---|---|
| Sound | Neutral line becomes an oscillating stroke when sound is actually on. Fill enters from the approach side | Enter from four directions, toggle, exit, refocus with keyboard, mute and re-enter. State and audio must agree |
| Contact link | Arrow enters from the left while the label moves right and the trailing dot contracts | Keep a reserve for the arrow. Check for clipping at the widest translation |
| Explore link | Dot expands behind the label. Label shifts left and the arrow arrives on the right | Measure the outer rectangle before, during and after hover. Repeated entry should reverse without a jump |
| Menu | Label rolls from Menu to Close. Dots turn or converge and related panels follow in order | Open then immediately close, press Escape, tab through, activate a destination and return |
| Play | Central pill responds to the pointer. Surrounding marks give way to a moving strip | Match the visible and clickable areas. Keep a keyboard equivalent and provide the same media controls on touch |

For a directional fill take the pointer position relative to the control center on entry. Normalize its vector, with a default direction for keyboard entry. Place a circular layer beyond the edge along the vector, then animate translate and scale to cover the farthest corner. A circle worked with a starting offset of 75% of its diameter and about 300 ms of travel in the study. For a long pill compute coverage from its actual aspect ratio. A fixed multiplier can leave a crescent on a wide translation.

For the studied sound icon the wave occupied about 40% of the control width, with a rounded stroke about 5% of the diameter. Sample a sine across the width, taper both ends, ease amplitude from zero to active and increase phase speed slightly on hover. A flat line means off. Stop repainting when the amplitude decays. A true level meter should follow analyser data.

Begin interaction feedback immediately. A short 100–180 ms press response and a separate 250–400 ms background transition are useful starting points for expressive links. Use short reversible transitions for repeated controls. Never make a form submission or navigation depend on an animation finishing.

## Menu and transition continuity

The local menu used three independent plates. The first entered from a smaller vertical offset and a slightly different angle. Subsequent plates followed at about 40 ms intervals. A roughly 500 ms opening and a shorter reversed closing kept the groups distinct. Use a serial number or abort signal to prevent an obsolete closing callback from hiding a newly opened menu. Toggle aria-expanded on the trigger, associate the menu by ID, make hidden contents inert and return focus on cancellation. Trap focus only if it is a modal.

For a brand loader, derive a transformation from the mark. A linear bar could fold at a shared joint, separate into strokes, and reveal the next composition through negative space. The local study moved quickly through roughly four fifths, waited for essential media or timeout, then used an aperture. Never label an aesthetic counter as actual download progress. Skip repeated intros on Back, deep links and reduced motion. Avoid a delay when content is already ready.

For a route transition, close around the visual anchor, switch content at cover, open into the matching geometry and restore focus. Preload only what the destination needs. Preserve modified clicks, native links, open-in-new-tab, Escape, failed navigation and Back. Remove the overlay and release scroll locks in every exit path. If JavaScript fails, content and ordinary links should remain usable.

## Gallery choreography

- Place each image in a stable frame with a known aspect ratio. With a pair, put the left pivot toward the right edge and the right pivot toward the left. Start near the center with slight opposite tilts. Keep the gutter visible once settled.
- A local trial used pivots around 85% and 15% of width, 20% down, an initial scale near (.72, .61), tilt around 3 degrees and a small vertical overshoot near one third of travel. End at identity. Reevaluate after mobile reflow. A single column rarely benefits from opposing horizontal travel.
- Animate the heading separately. A local starting point was about 660 ms per glyph with 33 ms separation. Limit total delay on long strings. Category labels can briefly resolve from changing characters. Preserve height, accessibility and the exact original value throughout.
- For title letters, vary delay by distance from center. To expose an arrow on hover, slide glyphs within the existing width. Turn off the shift when a name would clip. Hover should never be the sole way to find a destination.
- A depth map can offset UVs for gentle parallax. Match dimensions and crop, overscan the texture to avoid edge streaks, cache decoded maps and reuse a single hover canvas. Verify the pointer is still over the card after asynchronous decoding. Keep the underlying image visible on failure.

## Pointer wake

A short history of positions can suggest fluid motion. The local prototype retained about 365 ms. For each adjacent pair calculate distance d, elapsed time dt and speed d / max(dt, 5 ms). Skip near-identical points and break the stroke across jumps, blur and pointer exit. Normalize the perpendicular vector (dy, −dx) / d. Use a bounded speed factor to control stroke width and color separation along that vector. Taper with sin(π × normalized age), draw with low opacity, and clear the canvas once the last sample expires.

Bound the canvas to the recent path plus padding. Round allocation sizes into buckets to avoid resizing per event. Keep the overlay pointer-transparent, hidden from accessibility APIs and disabled on touch, reduced motion, forms and dense product screens. A history trail is an approximation. Only describe it as a fluid simulation if an actual evolving velocity field is present.
