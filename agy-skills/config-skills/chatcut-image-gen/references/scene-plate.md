# Scene plate

One empty plate per place: no people, and none of the objects that have their own reference.

- **Three-quarter angle,** not straight on, so the model sees the depth it must keep when the camera moves.
- **Write the layout and the light:** what is left, right and behind, where the action happens, and the light's source, direction and time of day. The light sets the color and mood of everything placed in the room. Write the plate from the board, so the layout holds the planned shots, and leave room for the action.
- **Leave out objects that have their own reference:** an object already on the plate competes with that object's reference.
- **When the action changes the place itself** (a floor scrubbed clean), show both states in the one plate, so the change has a target.
- **A second place in the same film:** generate it with the first plate as a reference for palette, materials and light only.
- **Paired reverse-angle plates:** for dialogue shot/reverse-shot or wide moving cameras, edit the locked main plate to generate the opposite wall / reverse angle from the same materials and light so turning the camera does not invent mismatched walls or furniture.
- **From a 3D blockout still:** when previsualizing camera travel with a rough 3D blockout, generate the locked scene plate directly from a grey blockout still so doorways, walls and floor marks match the motion reference.
- **A one-shot new location** doesn't need its own image. Use the main location as a style reference and describe the new space in the prompt.
- **Check at full size:** a mirror or glass can show a camera or crew; unwanted text turns to gibberish.
- **Model:** GPT Image 2.6 Sunburst.

## Example: bathroom plate

Note: this example hangs a towel on the wall; if a towel has its own product or prop reference, leave it out of the plate so it does not compete with that reference.

```
LOCATION REFERENCE PLATE — one 16:9 photorealistic empty interior plate, no people, shot like a production location still for a commercial.

SPACE

A spacious European apartment bathroom, noticeably WIDE and airy — generous open floor in the middle, walls far apart, nothing cramped or corridor-like. Lived-in and believable. Camera stands in the front-left area of the room at chest height, shooting at a three-quarter angle toward the sink wall and the washing machine, so the back wall and part of the right side read with natural depth; moderate wide lens with no distortion.

ART DIRECTION

Soft cottage-modern palette: sage-green square ceramic tile wainscot up to mid-wall height, warm cream painted walls above, brushed brass fixtures everywhere — faucet, handles, hooks, sconces. Sage-green painted wood vanity cabinetry with brass knobs under a cream stone countertop. Warm cozy domestic feel, plants and framed art, like a lovingly renovated old-town flat.

GEOGRAPHY (locked for the whole film)

On the back wall: a wide rectangular mirror with soft rounded corners in a thin brushed-brass frame, flanked by two brass globe sconces with warm bulbs, over a ceramic sink set into the long cream stone countertop of the sage-green vanity, positioned center-left of frame. Built in UNDER the same countertop run, to the RIGHT of the sink: a front-loading washing machine with a round glass door, a pull-out detergent drawer at its top left corner and a small control panel with a clearly visible START button, integrated into the green cabinetry. An off-white terry towel hangs on a simple brass ring on the wall between the sink and the washing machine. On the left wall, a frosted window lets in soft morning daylight, catching the left edge of frame, its light raking across the countertop. Along the right wall, further from camera: a glass-panel walk-in shower lined with the same sage-green tile, just entering the right edge of frame, adding depth and scale.

DRESSING

Everyday lived-in details: a glass holding two toothbrushes on the countertop, a bar of soap on a ceramic dish, one or two plain amber-glass unbranded bottles, a trailing potted plant on a small wooden shelf and another plant on the counter, two framed abstract botanical art prints on the walls with NO readable text, a folded sage-green towel on a brass hook far right, warm cream ceramic floor with a sage-green bath mat, clean but not sterile, nothing staged. No visible brand names anywhere.

MIRROR

Seen at the three-quarter angle, the brass-framed mirror reflects the opposite side of the room — cream wall, sage tile line and the frosted window glow — with no camera, no tripod and no person visible in the reflection.

LIGHTING

Soft diffused morning daylight from the frosted window on the left mixed with the warm brass globe sconces by the mirror; gentle natural shadows, realistic exposure, neutral color — no stylized grade baked in.

STYLE

Photorealistic, understated documentary realism, like a real rented apartment prepared for a shoot: natural materials, believable wear, quiet domestic atmosphere.

NEGATIVE

no people, no camera or crew reflections, no text, no logos, no brand labels, no watermarks, no fisheye distortion, no cartoon or CGI look
```
