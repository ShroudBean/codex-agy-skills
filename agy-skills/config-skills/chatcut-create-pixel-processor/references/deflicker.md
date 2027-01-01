# Deflicker and rolling bands

Check the same passage in the source and rendered timeline. If only the edit flashes, check cuts, gaps, overlays and animated lighting first. For lighting changes in the footage, start with the editable Video Deflicker. Use `fluorescent` for pulsing lamps or `timelapse` for exposure steps in a time lapse.

Apply `edit_item({updates:[{id:"<clip-id>",processing:{deflicker:{enabled:true,propertyOverrides:{mode:"fluorescent",level:"recommended"}}}}]})`. Check `inspect_item({itemId:"<clip-id>",module:"processing"})` for progress. Use `preview_timeline` for the processed picture.

Compare consecutive frames over several cycles after processing. Check affected regions such as faces as well as the whole image. Try `strong` if it improves the result. A few stills or a steady frame average can miss bright and dark rows moving in opposite phases.

## When horizontal bands persist

On a steady, single shot, measure the source with the bundled [row probe](../scripts/rolling-bands.mjs). Run from this skill's directory with Node, ffprobe and ffmpeg available. The optional start time selects the sample in seconds.

```sh
node scripts/rolling-bands.mjs "shot.mp4" 0
```

The probe compares row brightness on the left and right across up to 96 frames. A repeating pattern on both sides yields a candidate period in frames and an FFmpeg filter. If there is no filter, report the remaining flicker and what you measured. Avoid repeatedly switching modes or blending moving faces.

For confirmed bands, use the filter on the matching **constant-frame-rate, unrotated, limited-range 8-bit SDR yuv420p shot**. It corrects each row toward its average over one cycle. Cuts, pans and objects crossing the whole width can mimic bands or leave streaks. Check a short comparison first. Pass the decoded JSON `filter` string as one argument, using the source resolution, a suitable encoder and bitrate, and a fresh output path. For example, for an HD shot with MP4-compatible audio use

```sh
ffmpeg -n -i "shot.mp4" -map 0:v:0 -map "0:a?" -vf "<filter>" -c:v libopenh264 -b:v 16M -c:a copy "comparison.mp4"
```

Re-run the probe on the same passage, compare the peak row variation and inspect motion, detail and color. Check frame count, timing and audio sync. Only use the copy when it improves the picture. Import it as a new asset, preserve the original edit and compare on a duplicate timeline with matching trims and no second Deflicker pass. State any visible residual or unverified result.
