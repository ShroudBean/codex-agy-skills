# Sound as interaction feedback

## Plan the mix

Start silent unless the user explicitly asked for another behavior and the platform permits it. A visible control should communicate state with text or an accessible label and pressed state. Every important event must remain understandable without sound. Avoid a continuous score on a busy reception desk.

List each cue with its trigger, interruption, volume relative to speech, repeat policy and silent equivalent. A historical study observed separate requests for interface clips, several cinematic tracks and an ending loop. Requests alone cannot establish which played or how they were mixed. The local interpretation used existing short UI samples and a looping bed plus synthesized wind, low tones and an impact. Use original or licensed audio for other work.

| Event | Sound direction | Guard |
|---|---|---|
| Hover or keyboard focus | Quiet, short texture | Deduplicate pointer and focus. Avoid playing on every nested boundary or table row |
| Deliberate activation | Precise transient, distinct from success | Do not imply a payment cleared or a reservation saved before confirmation |
| Transition | Filtered air whose bandwidth follows acceleration | Fade quickly on cancel. Reversing a visual gesture should not stack whooshes |
| Sustained camera shot | Crossfade from ambient to spatial layer, add low energy under acceleration | Reduce competing layers before adding level. Preserve headroom |
| Impact | Low body, short noise and a few delayed high partials | Trigger once at contact rather than once per frame. Avoid startling peaks |
| Return to reading | Release the drone and widen the ambience | Stop after the final state or return to the user's chosen baseline |

For a hotel story, a soft key contact or cup on a saucer can establish causality better than an unrelated cinematic hit. Real operational alerts deserve a separate preference, visual history, deduplication and priority. Silence should remain usable.

## Browser implementation

- On a deliberate gesture, create or resume one AudioContext. Route music, ambience and UI through independent gain buses into a master. Ramp changes over a short interval to avoid discontinuities. Keep one in-flight load per clip and reuse decoded buffers. Create a new one-shot source for each play.
- Track desired state separately from context state, asset readiness and audible output. Handle rapid on/off while decoding. Guard pending promises with a generation token. If play or decode fails, restore the control, show a quiet retry and preserve the rest of the interface.
- A practical synthesis pattern for air uses a looped noise buffer through a bandpass whose frequency rises with scene progress. Smooth the gain target. For an impact combine a quick descending tone with several inharmonic partials of different decay lengths. Audition at modest level on multiple devices.
- Trigger forward one-shots when previous < threshold ≤ current. Skip cues after large history jumps and re-arm only when moving sufficiently back. Evaluate continuous layers directly from current progress so dragging backward unwinds the mix. When seeking to the end, restore the end mix even if intermediate frames never rendered.
- Suspend background sound on document hide. On return respect the user's mute preference and any platform gesture requirement. A foreground film should manage or duck the ambient feed. Release nodes and event handlers on route teardown.

## Verify at three levels

1. **Control.** Keyboard activation, pointer activation, focus, error and retry. The waveform must return to rest when muted. Reduced motion can show a stable icon.
2. **Signal.** On an isolated local fixture connect an AnalyserNode immediately before the destination. Sample the time domain over multiple windows. Peak = max absolute sample. RMS = square root of mean squared sample. Check baseline silence, nonzero signal while active, headroom around an impact and mute. A suspended context may preserve a stale analyser buffer, so check its state as well. In one muted-browser test, measured peaks were 0.248 and 0.299 in different sections. They are evidence of signal only, never loudness targets.
3. **Playback.** If actual listening is available, verify timing, perceived balance, output route and audibility at the existing system volume. Otherwise report that speaker playback was unverified. Do not capture unrelated system audio or change the user's volume to make a test pass.
