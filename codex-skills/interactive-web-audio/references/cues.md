# Cue recipes

## A project grid with an opening film

Use these as adjustable starting points. The first three rows draw on the Lusion portfolio analysis.

| Moment | Sound | Constraint |
|---|---|---|
| Enter card | 3 rising glass ticks around 825, 1060 and 1235 Hz, about 97 ms | Cycle per family. Minimum 80 ms between ticks. |
| Enter image | 425 ms filtered air with peaks around 150, 250 or 290 ms | Start around 0.4 relative gain. Keep one sweep active. Skip while zooming. |
| Activate | Alternate dry taps around 1320 and 1930 Hz for 97 and 120 ms | One confirmation per committed action. |
| Project expands | Low pressure swell around 1 s | Skip when the same action already has a prominent hit. |
| Reel opens | Lower music over 200 ms | Restore on close only if audible before opening and still enabled. |
| Finale | A single material-specific impact and fading texture | Fire crossing 0.8 forward, rearm below 0.65. |
| Contact | Quiet bed or silence | Keep forms quiet. Show submission status visually. |

For viewport-driven grids choose the nearest visible center. Hold the current item until a challenger is clearly closer for about 100 ms. On a long fling select only the settled target. Test by holding the pointer in an empty gutter, then over images.

For a musical bed in 4/4, bar duration in seconds is 240 / BPM. Four bars at 80 BPM take 12 seconds. Use the audio clock and the bed start time to find the next boundary. Keep both loops phase-aligned. For equal-power crossfades of unrelated sources use cosine and sine of normalized progress times pi/2. Leave headroom for correlated layers.

## Producing original assets

For ElevenLabs check the current [Music](https://elevenlabs.io/docs/api-reference/music/compose) and [Sound Effects](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert) settings before generation. Use instrumental music for rhythmic beds. Use looping sound effects for texture and one-shots for feedback. Generate at the supported minimum then trim shorter UI sounds. Keep the transient, fade the tail and test three loop joins. Use owned or licensed recordings. Keep original reference files out of shipped builds.

- Bed prompt — Four bars at 80 BPM, rounded bass, distant brushed metal harmonics, restrained offbeat pulses, space for interface cues, no vocal or final cadence.
- Focus prompt — A single gentle brush of bright grains gathering in the middle then fading, dry and close, no bass, shutter or tonal beep.
- Tap prompt — One isolated miniature porcelain tick, immediate attack, almost no tail, silence after the hit.
- Transition prompt — A second of soft low air displacement, crest late then settle quickly, no trailer boom.

## Reference techniques

- [Lusion](https://lusion.co/projects/) pairs card entry with an image-specific sweep. Test them independently.
- [DKTON](https://tympanus.net/codrops/2026/11/12/dkton/) ties detents to fader travel. Quantize position changes and let meters reflect actual signal.
- [Orchestrated](https://tympanus.net/codrops/2026/12/15/orchestrated/) changes harmony on bar boundaries. When three sections pass in one bar only the final choice should survive.
- [Rogier de Boevé](https://tympanus.net/codrops/2024/07/26/case-study-rogier-de-boeve-portfolio-2024/) derives related effects from ambience. Try filtering a short fragment of your own bed into a cue.
