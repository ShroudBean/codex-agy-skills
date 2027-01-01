# nano-banana-3 (Nano Banana 3)

Use `submit_image` with `model: "nano-banana-3"`. ChatCut resolves this alias to Google's `gemini-nano-banana-3` on the global Vertex AI endpoint.

## Choosing between the Nano Banana models

| Job                                                                                                           | Model             |
| ------------------------------------------------------------------------------------------------------------- | ----------------- |
| Default Nano Banana generation/editing, 8K, transparency, layered SVG, layers, upscale, hard masks, or Search | `nano-banana-3`   |
| User specifically asks for Nano Banana 2.1                                                                    | `nano-banana-2.1` |
| User specifically asks for Nano Banana Pro (`gemini-3-pro-image`)                                             | `nano-banana`     |
| `512` output, or user specifically asks for Nano Banana 2                                                     | `nano-banana-2`   |

Honor the model the user attached or named.

## Supported parameters

- `prompt`: describe the result and reference roles in order. **Omit `prompt`** when `upscale: true` (Vertex direct upsampling rejects text prompts).
- `referenceAssetIds` and `referenceUrls`: up to **14 combined images** (project references first). Inline project references accept PNG, JPEG, WebP, HEIC and HEIF up to 7 MiB each; URL references follow the shared 5 MiB limit.
- `aspectRatio`: `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3`, `4:5`, `5:4`, `21:9`, `1:4`, `4:1`, `1:8`, `8:1`; default `16:9`. **Omit `aspectRatio`** when `upscale: true` (direct upsampling preserves each input's aspect ratio).
- `imageSize`: `1K` (default), `2K`, `4K`, `8K`. When `upscale: true`, defaults to `2K` and accepts `2K`, `4K`, `8K` only. `512` is not available.
- `complexity`: `low` (`MINIMAL`), `medium` (`MEDIUM`, default), `high` (`HIGH`). Thinking tokens are billed as text output. Not used with `upscale: true`.
- `outputFormat`: `png` (default), `jpeg`, or `svg`. `svg` runs Vertex `SVG_LAYERING` at `1K`–`8K` and saves the editable layered SVG (`<g>` + `<text>` + embedded layers) as a project SVG asset.
- `background`: `auto` (default), `opaque`, or `transparent` (true RGBA PNG; requires `png`, not valid with `svg`, `upscale`, or `layerDecomposition`).
- `layerDecomposition`: `true` with **1 reference image** and a prompt naming the layers to separate. Returns multiple PNG assets (opaque background + transparent foreground layers) imported from one job; each layer bills as an output image.
- `upscale`: `true` with **1–14 reference images**, no prompt, and no `aspectRatio`. Direct upsampling to `2K`, `4K`, or `8K` (up to 4× per step; `8K` upscale requires at least a `2K` input, otherwise upscale to `2K` first). Returns one upscaled image per input.
- `referenceRoles`: hard-mask editing roles (`"base"`, `"mask"`, `"reference"`) matching reference order. At most one `"base"` and one `"mask"` (a `"mask"` requires a `"base"`). Base must be >= 512×512 with aspect ratio between `1:8` and `8:1`; mask must be a lossless PNG with exact base dimensions (white = editable region, black = preserved).
- `googleSearch`: `true` enables Google Web + Image Search grounding (not supported with `upscale` or `svg`).
- `name` and `count`: shared image-gen parameters.

`quality` is OpenAI-only.

## Choosing `complexity`

| Job                                                            | `complexity`    |
| -------------------------------------------------------------- | --------------- |
| Drafts, quick variants, simple edits, fast 8K renders          | `low`           |
| Most finished work                                             | omit (`medium`) |
| Dense text, infographics, complex multi-reference compositions | `high`          |

## Examples

```ts
// Transparent cutout PNG
submit_image({
  model: "nano-banana-3",
  prompt: "Glossy studio 3D sticker of a brass cinema camera",
  background: "transparent",
  aspectRatio: "1:1",
  name: "Camera sticker",
});

// Layered editable SVG poster at 2K
submit_image({
  model: "nano-banana-3",
  outputFormat: "svg",
  aspectRatio: "3:4",
  imageSize: "2K",
  prompt:
    'Minimalist festival poster with headline "AUTUMN FILM FEST" and date "OCT 12"',
  name: "Festival poster SVG",
});

// Multi-layer decomposition (1 ref -> opaque base + transparent layers)
submit_image({
  model: "nano-banana-3",
  layerDecomposition: true,
  aspectRatio: "1:1",
  referenceAssetIds: ["<scene-id>"],
  prompt:
    "Decompose this image into 2 clean layers: layer 1 is the background without the foreground subject, layer 2 is the foreground subject isolated on a transparent background.",
  name: "Scene layers",
});

// Direct 2K upscale (no prompt, no aspectRatio)
submit_image({
  model: "nano-banana-3",
  upscale: true,
  imageSize: "2K",
  referenceAssetIds: ["<photo-id>"],
  name: "Upscaled photo",
});

// Hard-mask edit (base + matching binary PNG mask)
submit_image({
  model: "nano-banana-3",
  prompt: "Replace the masked area with a golden vintage watch",
  referenceAssetIds: ["<base-id>", "<mask-png-id>"],
  referenceRoles: ["base", "mask"],
  aspectRatio: "1:1",
  name: "Masked watch edit",
});

// Live Google Search grounded infographic
submit_image({
  model: "nano-banana-3",
  googleSearch: true,
  aspectRatio: "16:9",
  prompt: "Clean weather card showing today's current forecast in Tokyo",
  name: "Tokyo weather card",
});
```

Wait with `track_progress`; ChatCut imports all completed outputs (including multi-layer decompositions and multi-image upscales) into the project.

## Cost and availability

ChatCut Pro and credits are required. Use `estimate_generation` for the current price before submitting. Final charges settle on actual Vertex AI `usageMetadata` and `groundingMetadata` search query counts.

Supplier list rates on Vertex AI Global (`ON_DEMAND`, verified 2026-12-08):

- Input (text & images): **$1.50 / 1M tokens** (cached input **$0.15 / 1M**; each input image = **1,120 tokens**).
- Text & thinking output: **$7.50 / 1M tokens**.
- Image output: **$30.00 / 1M tokens** — `1K`: 1,120 tokens ($0.0336), `2K`: 1,680 tokens ($0.0504), `4K`: 3,780 tokens ($0.1134), `8K`: 11,340 tokens ($0.3402). Each returned layer counts as an output image.
- Google Search grounding (Web + Image Search): **$0.014 per search query** ($14 / 1,000 queries).
- ChatCut charges **supplier cost × 1.2** across all billing cohorts.

Sources (verified 2026-12-08):

- [Nano Banana 3 model documentation](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3)
- [Gemini image generation guide](https://ai.google.dev/gemini-api/docs/image-generation)
- [Vertex AI Generative AI pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing#image_generation)
