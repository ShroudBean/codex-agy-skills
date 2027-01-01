# Composition and typography

## Recover a layout from evidence

Start with a viewport crop. Exclude browser controls and OS bars. Record viewport in CSS pixels, image dimensions, device scale, zoom, font readiness, scroll offset, input and time since the last gesture. When the screenshot is scaled, convert each image coordinate back to CSS coordinates with the corresponding viewport-to-image ratio. Check for letterboxing first. Do not scale measurements that already came from DOM rectangles.

Compare the same event in both renders. For an opening headline that event might be the hero's lower edge reaching y 41. Measure from that edge to the scroll hint, both lines of type, paragraph, first control and video. Preserve both viewport-relative and document-relative positions. A transformed or pinned rectangle can move relative to its layout box. Measure an untransformed parent as well.

Record the left and right edges of repeated objects. Fit a grid across several edges before choosing widths. If everything shifts by the same amount, check the outer inset or scroll alignment. If only later rows drift, check line-height, fallback font, margins and row pitch. If a gap changes while paused, check entrance timing, media aspect ratios and font loading.

## Worked desktop calibration

These are historical Lusion study observations in a 1920 × 930 CSS viewport, mixed with labeled local choices. They describe a large editorial composition. Rebuild the relationships for each new brief.

| Landmark | Study value | What to infer |
|---|---|---|
| Outer inset | 96 px each side | 5vw, leaving a 1728 px composition |
| Half-page artwork | 844.8 × 549.1 px | 44vw and a 100 to 65 image aspect ratio |
| Column gap | 38.4 px | 2vw. The next column starts at x 979.2 |
| Opening statement | x 537.6, type 48/52.8 px | Text starts three grid steps in. Constrain its line breaks before sizing the scene |
| Large heading | y 1172, type 192/211.2 px | Line-height about 1.1. First line inset about 294.4 px, second returns to the content edge |
| Supporting paragraph | x 979.2, y 1690, width 844.8, type 28.8/40.32 px | It shares the right artwork column. Four lines occupy roughly 161 px |
| Approach action | x 979.2, y 1909, about 234 × 65 px | About 58 px of visible breathing room after that text block |
| Video thumbnail | x 96, y 1781.6, about 774.4 × 435.6 px | Its top starts about 92 px below the paragraph. Offsetting the two columns helps the eye follow the drawing |
| Expanded reel | live y about 163, height 709 px | A separate supplied still suggested y 179. Local target y 175.5, height 695.2. Keep header and registration marks clear |
| Featured heading and first art | y 3858.61 and 4148.03 | The 289.42 px difference includes the heading box. It is not all blank margin |
| Captions | local 17.28 px category and 57.6 px title | Use separate typographic roles and entrance clocks |
| Gallery rhythm | row pitch about 749.75 px | About 549 px art, 121 px caption stack and 80 px space in the local study |
| Reading stop | tablet about 883 × 638 px and copy about 550 px wide | Center the complete two-column spread before moving into the lens |

The grid can be reconstructed with twelve tracks. At this width, (1728 − 11 × 38.4) / 12 = 108.8. A step adds one gutter for 147.2. Two steps give the 294.4 px indent. Six tracks plus five gaps give 844.8. A slight optical correction of −0.03em at 192 px moves the heading box left 5.76 px. Check the visible ink before correcting a mathematically aligned box.

## Diagnose negative space

- The space between the scroll cue and the next headline releases attention from the previous image. At a matched position, an apparent 50 px shortage in the study came from section placement. Increasing font size would have changed line lengths and left the actual gap wrong.
- The first line leaves room for the tip of a stroke. At the supplied comparison position, the reference tip was near (292, 454) and the local study reached about (294, 450). A line that has already looped through both rows changes reading order even when the font is correct.
- The thumbnail sits lower than the first line of copy so the paragraph is established before motion wins attention. At the stretch, the copy and button move at related but unequal speeds. Check that the leading corner stays clear of the active button.
- Keep blank space only when it creates separation, a readable pause, or a safe motion path. If the visitor scrolls through an empty viewport without feedback, shorten the dead travel.

## Type and responsive adaptation

Load the real font weights before judging wrap, cap height and baseline. Compare bounding boxes with the ink of the first and last glyphs. Give masks enough descent for g, p and y. Preserve kerning and ligatures when splitting type. Prefer whole words or lines, with a single accessible string and decorative pieces hidden from assistive technology. Use grapheme segmentation for scripts that need it. Test real conjuncts and top marks in Devanagari. A fixed one-em clipping window can erase vowels.

Use fluid sizes with tested upper and lower bounds. Cap control and logo size independently of display text. On ultrawide screens, let the canvas expand sooner than paragraph measure. Check short laptops in addition to wide desktop. A tall header can leave too little vertical room for an expanded video.

For phones, recompose. Remove the large indent, allow natural wraps, shorten the path, move behind whitespace and fade the line before dense text. Put the media in flow when a pinned landscape crop becomes illegible. Keep tappable labels and the primary action reachable above the safe area. Recheck landscape, 200% text zoom, long translations and delayed fonts.
