# Rendering, materials and performance

## Select a technique by the observable requirement

| Outcome | Lightest credible approach | Escalate when |
|---|---|---|
| Readable text, changing section order, sticky product frame | Semantic HTML, CSS grid and sticky positioning | Multiple timelines really need shared orchestration |
| Masked reveals, menu plates and button fills | CSS transforms, SVG or Web Animations | A user needs precise scrubbing across independent clocks |
| Short pointer wake or sparse background dots | Small transparent canvas, bounded history | Lighting, occlusion or a genuine velocity field is central |
| Photograph opening into a larger image | Shared media element transformed between measured boxes | Corners must advance at different speeds and the image itself must bend |
| Explorable hotel, material changes, spatial camera | Authored geometry and a real camera with progressive assets | Use offline-rendered stills or film if interaction does not justify real-time cost |

In React, keep the canvas in a scoped component. Use the project's existing Three.js integration or React Three Fiber when a declarative scene tree is useful. Keep frame state in refs or renderer data. Avoid a React render for every vertex, scroll pixel or pointer event. Guard asynchronous loads on cleanup, including development remounts.

## Single-surface media handoff

1. Keep a single muted, inline, decoded preview alive. Measure the intended small and large frames independently. Reserve both layout slots. A separate full film may load after deliberate play.
2. Interpolate center, width, height and crop independently. Choose one corner to lead. Track it and its opposite in screen space. On the first pull the far corner changes rapidly while the attached edge travels little. At the middle the edge bends. At the end every edge resolves to the exact target.
3. Start with a subdivided plane. The local study used 36 × 22 cells, 851 vertices and 1,584 triangles. Tune subdivision to curvature and viewport size. Pass UV coordinates with the moving vertices so moving objects in the film bend with the surface.
4. For UV origin at top left, one useful envelope is sin(πp) where p is handoff progress. A term proportional to u² × (1 − v)³ isolates the upper right. Subtract a smaller u × v term on the bottom edge. Bend the right side inward with sin(πv). Vary each coefficient over time, keep displacement zero at both endpoints and verify triangles never invert. Reverse by evaluating the same function at decreasing p. These are design choices, not a physical cloth solver.
5. Allocate overscan for the most displaced corner. For a cover crop, sample around UV center using horizontal factor min(1, displayAspect / sourceAspect) and vertical factor min(1, sourceAspect / displayAspect). Round corners in displayed pixel space using a signed distance and a small antialias band. Check premultiplied alpha against pale and dark surfaces. Interpolate tint separately from geometry.
6. Upload a new frame only when media has current data. Use requestVideoFrameCallback where available. Geometry can redraw between decoded frames without re-uploading the video. Cancel old callbacks when inactive. Avoid a new rendering context per scroll event or tile.
7. Return to native rendering at rest. Check exact crop, border radius, color and focus before handing off. If the shader fails, context is lost, media is cross-origin without appropriate access or data saving is requested, retain a functional poster or native video. Keep the hit area aligned with the displayed frame.

## Art-direct a 3D scene

Block in large forms in grayscale. Lock a camera, focal target, silhouette, foreground overlap and a quiet region for copy. Test the thumbnail crop before detailing a room. A model built for free exploration needs believable side and rear geometry. An architectural section needs actual floors, interior wall thickness and believable cut edges.

Choose scale and consistent units before light intensity or physics. Bevel edges that should catch light. Use a broad key, an environment to reflect, a weaker fill, contact shadows and a rim only where separation fails. Rotate a light across two otherwise identical samples to test the material difference. Glossy material shows a narrow moving highlight, satin a broader lobe, matte a diffuse gradient. High metalness is inappropriate for ordinary paint, wood or ceramic. On an unfamiliar renderer, test material channels in a neutral environment before adjusting exposure.

For a hotel, contrast rough plaster and timber grain with glazed ceramic, brushed brass and window reflections. Use physically sensible texture scale and UV direction. Avoid a dark interior justified solely by bright windows. Preserve a visible reception, one clear route and a readable room silhouette. Set color textures to the correct color space, keep normal and roughness maps in data space and apply tone mapping once. Inspect the transition from baked still to real-time view.

## Camera, motion and physical believability

- Plan target, camera distance, field of view, roll, horizon and near/far planes by shot. A dolly changes parallax. A narrower field of view changes framing. Use a dolly when crossing a threshold. Limit roll during reading.
- Tie the initial tablet frustum to its visible frame. Grow around the intended vanishing point. Lightly rotate departing copy away, hide it before it crosses the subject and reveal the full scene only once. Avoid white seams by matching stage and document backgrounds during full coverage.
- For a cluster, use a stable timestep or capped substeps, damp velocity by elapsed time, constrain the center of mass and apply pointer impulses with distance falloff. Use torque from the contact offset. Depth-gate collisions so a background object does not push a foreground one across the screen. Bounding spheres are only a coarse approximation for hollow interlocking geometry.
- Animate human motion with an appropriate rig, joint limits and coordinated shoulder, elbow, wrist, hip and knee movement. Rotate normals with deformation. Build a sequence of anticipation, acceleration, follow-through and recovery. A rigid silhouette rotating in place looks like a cutout.
- Build a tunnel with successive depth planes, changing light banks, reflections and near-camera occlusion. A single scaling rectangle lacks parallax. Instance repeated objects. Reserve brighter reflections and a narrower color change for the transition. Keep text readable through additive passes. Time the fracture origin to contact, give pieces varied angular velocity and let the body settle before a final gesture. Avoid repeated flashes.

## Frame, loading and memory budgets

Establish the intended device and refresh rate. At 60 Hz a frame has about 16.7 ms including style, layout, painting, GPU and scripting. Keep text and controls at native CSS resolution even if the background renders lower. Bound resolution with min(devicePixelRatio, designCap, sqrt(pixelBudget / (cssWidth × cssHeight))). A prior trial used 1.87 million backing pixels and a 1.15 cap for a heavy shot. Reassess under real motion. Pixel count grows with the square of the ratio.

A 4096² RGBA8 texture takes about 64 MiB before mipmaps and about 85 MiB with a full chain. Encoded download size understates GPU cost. Include framebuffer attachments, multisample targets, decoded video and simultaneous scenes. Prefer appropriately sized textures, compressed meshes, instanced geometry and limited transparent overdraw. Verify the decoder, color fidelity and fallback on target devices.

Start with the first meaningful frame. Defer the next model until near its scene or a real idle interval. Warm heavy shaders before a visible handoff when memory permits. Pause offscreen animation, media, sound effects and hidden-tab loops. Stop allocating objects in tight loops. Dispose of owned geometries, materials, textures, targets, observers and workers on exit. Avoid disposing shared assets still used elsewhere.

Measure steady motion separately from loading, screenshot capture, GC, long tab pauses and intentional idle. If a sustained sample is slow, first reduce costly post-processing, shadow maps, transparent layers, particles or pixel ratio. Use hysteresis. Never alternate quality every frame. If memory is low, use one browser/context and one scene at a time. Preserve completed logs before another run. Stop a failed capture instead of leaving retry loops or parallel renderers alive.
