# Google Gemini image models (Nano Banana family), as of 2026-12-17

## 1. Verdict

INCLUDE, as the primary object engine. Use **Gemini Nano Banana 3** (`gemini-nano-banana-3`, GA 2026-12-08) for D1 chrome toys, D5 one object many skins and the keycap words: it is the only Google model with native alpha PNG output, mask edits, object/layer isolation, HEX recolor and up to 14 reference images (10 objects, 4 characters), at about $0.034 per 1K image on the API. Run it in Figma Weave (live catalog, 2026-12-17: 14 refs, mask, transparent background, 1K to 8K) or FLORA ($0.052 per 1K). Figma's built in `generate_image` only offers the older `gemini-3.1-flash-image` and `gemini-3.1-flash-lite-image` with no reference input, so use it only for quick throwaway placement. No seeds or LoRA training exist on Google's side: consistency comes from a locked "anchor" reference image plus a fixed prompt block.

## 2. Identity and versions

| Product name | Model ID | Status / date | Notes |
|-|-|-|-|
| **Nano Banana 3** (latest) | `gemini-nano-banana-3` | GA, announced 2026-12-08 (blog updated 2026-12-09) | Layers (3 to 6 raster layers), object isolation, transparency, layered SVG, HEX recolor, font naming, native 1K/2K with 4K/8K. SynthID plus C2PA. |
| Nano Banana 2.1 | `gemini-nano-banana-2.1` | Stable, "Latest update October 2026" (third party reports 2026-10-06) | Update to Nano Banana 2: better quality, prompt adherence, multi-turn character consistency and text. |
| Nano Banana 2 | `gemini-3.1-flash-image` (launched as `gemini-3.1-flash-image-preview`) | Stable; launched 2026-02-26 | Fast workhorse; only model with 512px output. This is one of the two IDs Figma's `generate_image` exposes. |
| Nano Banana 2 Lite | `gemini-3.1-flash-lite-image` | Stable, "Latest update June 2026" | 1K only; "not optimized for multiple reference inputs or multi-turn sequential editing". Second Figma `generate_image` ID. |
| Nano Banana Pro | `gemini-3-pro-image` | Launched 2025-11-20 | Highest per image cost; docs recommend it for text heavy professional assets; the only model with a separate "style reference" slot (up to 3). |
| Nano Banana (legacy) | `gemini-2.5-flash-image` | Deprecated; shutdown 2027-03-15 | Max 3 input images, 1K. Do not use. |
| Imagen | (Imagen 3/4) | Shut down on the Gemini API | Docs: "Imagen is shut down"; use Nano Banana for everything. Not relevant. |

## 3. Access and cost

**Gemini API / AI Studio** (paid tier only; no free tier for any image model). Per image, standard / batch:

| Model | 512 | 1K | 2K | 4K | 8K |
|-|-|-|-|-|-|
| Nano Banana 3 | n/a | $0.0336 / $0.0168 | $0.0504 / $0.0252 | $0.113 / $0.0567 | $0.3402 / $0.1701 |
| Nano Banana 2.1 | n/a | $0.0336 / $0.0168 | $0.0504 / $0.0252 | $0.113 / $0.0567 | n/a |
| Nano Banana 2 (3.1 Flash) | $0.045 | $0.067 | $0.101 | $0.151 | n/a |
| Nano Banana 2 Lite | n/a | $0.0336 / $0.0168 | n/a | n/a | n/a |
| Nano Banana Pro | n/a | $0.134 | $0.134 | $0.24 | n/a |

Search grounding: 5,000 free requests per month shared across Gemini 3+ models, then $14 per 1,000. Nano Banana 3 in AI Studio needs a paid API key or a Google AI Pro/Ultra subscription (blog, 2026-12-08). Vertex AI / Gemini for business: Nano Banana 3 GA on the global endpoint (Cloud blog, 2026-12-08).

**Gemini app:** Nano Banana 3 for all users 18+, every plan including free. Limits are compute based: standard (no plan), 2x (AI Plus), 4x (AI Pro), 5x or 20x Pro limits (Ultra); check Settings > Usage Limits. Up to 4 variations at once, 10 for AI Pro and Ultra. New gallery plus **custom styles built from reference images or saved colors and fonts, applied with an @mention** (useful for this project).

**FLORA** (dollar pricing, credits retired 2026-05-05): Nano Banana 3 $0.052 (1K) up to $0.436 (8K); NB3 Inpainting $0.052 to $0.152; NB3 Upscale $0.065 (2K) to $0.428 (8K); NB3 Layerize $0.34 to $0.949; Nano Banana 2.1 $0.052 to $0.17; Nano Banana 2 $0.08 to $0.197; NB2 Lite $0.043; Nano Banana Pro $0.18 to $0.36.

**Figma Weave** (live catalog, 2026-12-17, approximate credits): Nano Banana 3 ~7 cr (14 refs, mask, background auto/transparent/opaque, 1K/2K/4K/8K/custom, 15 ratio options incl. auto, thinking minimal/medium/high, web and image search; no seed field). Nano Banana 2 / 2.1 ~7 cr (seed, 512 to 4K, PNG/JPEG/WebP, thinking Minimal/High). Nano Banana Pro ~11 cr (seed, to 4K). NB2 Lite ~3 cr (1K, seed). Weave's NB2/2.1/Pro/Lite nodes run via fal (`fal-ai/nano-banana-*`), which is why they show a seed that Google's API does not document.

**Figma `generate_image`** (Figma MCP tool, live 2026-12-17): models `gemini-3.1-flash-image` and `gemini-3.1-flash-lite-image` (plus two GPT Image options; default is `gpt-image-2.5-flare`). Prompt plus width/height up to 2048; no reference images, no transparency setting, consumes Figma AI credits.

## 4. Prompt grammar

* Natural, descriptive paragraphs, not tag lists. Google's guide: be hyper specific about materials, shapes and patterns; state purpose; use camera language (lens, angle, macro); build complex scenes in steps.
* **No negative prompt parameter.** Describe what you want instead ("an empty seamless void" rather than "no background objects"). Docs call this out explicitly.
* Product template from the docs: product, surface, lighting setup, camera angle, focus area, aspect ratio. Order the prompt: subject, material, lighting, camera, background, output intent.
* Parameters (NB3): `aspect_ratio`, `image_size` (uppercase K: `1K`, `2K`; lowercase rejected), `thinking_level` minimal / medium (default) / high, `response_format.background` (auto/transparent/opaque), tools for Google Web/Image Search. Temperature and top_p are deprecated on NB3; do not set `max_output_tokens`. Use a 300 s+ timeout for 4K/8K or layer jobs.
* Handles poorly: the exact number of images requested is not guaranteed. With transparency, the words "checkerboard", "white background", "black background" or "solid background" sabotage the alpha output.

## 5. Reference images

* Up to **14** images per request. NB3, NB 2.1 and NB2: up to 10 object images plus up to 4 character images. Nano Banana Pro: up to 6 objects, 5 characters, **3 style references**. Legacy 2.5: 3 images.
* Passed inline as image parts in the same request (or kept in the conversation); there are no role tags or weight sliders. Role is assigned in words: "Image 1 is the material and lighting reference; Image 2 is the shape reference."
* NB3 also accepts a base image plus binary PNG mask (white = edit area) for local edits.
* Leave Image Search grounding off (IP rule, consistency).
* INFERENCE: the most reliable consistency method is one approved "anchor" render reused as Image 1 in every later request, with its role stated in words.

## 6. Consistency and edit features

* **Seeds:** not documented on the Google API. Weave's fal-hosted NB2/2.1/Pro nodes expose a seed; the NB3 node does not.
* **Multi-turn editing:** docs call it "the recommended way to iterate"; continue with `previous_interaction_id` (API) or in the Gemini app chat. Lite is not built for this.
* **Inpaint / object edit:** NB3 mask edit; Gemini app tap, doodle or describe an object to edit it alone; FLORA "NB3 Inpainting".
* **Layers:** NB3 splits a flat image into 3 to 6 full canvas raster layers (background, object, text) and reconstructs hidden areas.
* **Layered SVG:** NB3 `svg_layering` task returns editable SVG (live text, groups) plus a PNG preview (API, Flow).
* **HEX recolor and font naming:** NB3, useful for exact cobalt and red.
* **Style:** Gemini app custom styles from reference images, applied by @mention. No LoRA, no fine tuning, no custom style training on the API (Not found in primary sources).

## 7. Text rendering

* Every Nano Banana generation since NB2 claims improved text rendering; NB 2.1 adds better in-image text; NB3 adds "restyle text by naming a font" and an isolated text layer.
* Google's guide recommends **Gemini 3 Pro Image** for "professional asset production" with text; tips: give the exact text in quotes, describe the font style, state colors.
* INFERENCE for keycaps: one short word (up to about 8 characters) per key is the realistic limit per image; risks are doubled letters, letters bending wrongly around the concave cap, and legends drifting between keys. Mitigation: one keycap per generation, word in quotes and spelled out, then fix letters with a mask edit or NB3 text layer. Fallback: render a blank keycap and set the word in Figma with a real font (most reliable).

## 8. Backgrounds

* **Native alpha:** Nano Banana 3 only (`response_format.background: "transparent"`, PNG only; JPEG returns 400). Docs: pixels with alpha below 16 should be treated as empty. Gemini app NB3 generates transparent backgrounds "by default" for stickers and assets. Weave NB3 node exposes the same switch. All other Nano Banana models output opaque images.
* **Pure black:** set background to `opaque` and describe "a seamless pure black void, no horizon line". Recommended workflow (INFERENCE): generate objects with transparent alpha, composite on #000 or the cobalt aura in Figma, add the contact shadow there for exact consistency. Reflections in chrome still need a described environment (softbox, cobalt and red lights) even when the background is transparent.
* Other removal: NB3 layer split; FLORA NB3 Layerize; Weave Ideogram Remove Background (1 cr).

## 9. Resolution, aspect ratios and limits

* NB3: native 1K/2K, upscale to 4K and 8K (8K needs `v1beta`). Examples: 1:1 = 1024, 2048, 4096, 8192 px; 16:9 at 2K = 2720x1530; 21:9 at 2K = 3061x1312; 9:16 at 2K = 1530x2720. 14 ratios: 1:1, 3:2, 2:3, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, 1:4, 4:1, 1:8, 8:1.
* NB2: 512, 1K, 2K, 4K. NB 2.1: 1K/2K/4K. Lite: 1K. Pro: 1K/2K/4K, 10 ratios. Figma `generate_image`: max 2048 per side.
* SynthID on every image; NB3 adds C2PA credentials.

## 10. Prompts in Nano Banana 3 dialect (UNTESTED)

Shared settings unless noted: model Nano Banana 3, 1:1, 2K, thinking `high` for the anchor then `medium`, background `transparent`. Keep the STYLE BLOCK word for word in every object prompt.

**STYLE BLOCK:** "Studio product photo of one object, three quarter front view, camera about 15 degrees above, 85mm lens look, object centered and filling about 70 percent of the frame. Lighting: large soft overhead softbox making smooth gradient highlights, a cobalt blue (#0047FF) key light from the left reflected in the surface, a thin red (#FF2A2A) rim light tracing the right edge. Crisp focus, physically accurate reflections, no text, no logos, an original design."

**D1 Chrome toys, template**
"Create [OBJECT] reimagined as a soft inflated designer vinyl toy: puffy rounded volumes, swollen seams, chubby simplified proportions, like a balloon version of the object. The entire surface is flawless mirror liquid chrome with faint iridescent oil sheen at the edges. [STYLE BLOCK] Isolated object for a website hero, transparent background."
Refs: Image 1 = approved chrome anchor render (role: "match the chrome material, inflation level and lighting of Image 1 exactly; change only the object"). Up to 2 neutral mood refs from the board for material only, stated as "material reference, do not copy shape". No ref for the first anchor.

* Padlock: "Create a padlock reimagined as a soft inflated designer vinyl toy: a fat rounded shackle like a bent balloon tube, a pillowy body with a puffy keyhole dimple. The entire surface is flawless mirror liquid chrome..." then STYLE BLOCK.
* Lightbulb: "Create a lightbulb reimagined as a soft inflated designer vinyl toy: an oversized swollen glass bulb shape and a short chunky screw base with soft rounded threads. The entire surface, bulb included, is flawless mirror liquid chrome..." then STYLE BLOCK.
* Alt glass: swap the material sentence for "The entire object is clear polished glass with thick refractive walls, cobalt and red light caustics inside."
* Edit pass (multi-turn): "Keep everything identical; make the red rim light slightly thinner."

**D2 Keycap, template**
"A single oversized mechanical keyboard keycap, cherry profile, glossy black ABS with a subtle chrome bezel edge, photographed as a product hero. On its top face the word "[WORD]" is printed in bold white uppercase sans serif lettering (Helvetica Bold style), centered, perfectly legible, spelled exactly [W-O-R-D]. [STYLE BLOCK, but replace 'no text' with 'only the printed word'] Transparent background."
Refs: Image 1 = approved keycap anchor ("match keycap shape, material, angle and lighting of Image 1; change only the printed word"). If spelling fails: mask edit on the legend, or generate the cap with a blank top and typeset in Figma. Try Nano Banana Pro for comparison on text.

**D3 Cobalt aura background** (background `opaque`, 21:9 at 4K; repeat at 9:16; thinking medium)
"An abstract wide backdrop for a portfolio website hero: a deep near black field with a large soft blurred glow of saturated cobalt blue (#0047FF) rising from the lower center, its outer edge melting into a thin warm red (#FF2A2A) halo, as if seen through frosted glass. Fine analog film grain across the whole frame, smooth gradients without banding, generous dark empty space at the top for overlaid objects and type. No objects, no text, purely atmospheric."
Refs: none, or one board aura image as "color mood only". For mobile, pass the 21:9 result as Image 1: "Recompose Image 1 for a 9:16 portrait frame, same colors, grain and glow character."

**D5 One object, many skins** (folder icon example)
Anchor: "A chunky rounded desktop folder icon object, thick and three dimensional, tab on the upper left, slightly puffy edges. [MATERIAL]. [STYLE BLOCK] Transparent background."
Then per word, Image 1 = folder anchor: "Keep the exact shape, pose, camera and lighting of Image 1. Change only the material to [MATERIAL]." Materials: "mirror liquid chrome"; "clear polished acrylic with visible inner refraction"; "densely encrusted with small clear rhinestones catching cobalt and red sparkles"; "soft short cobalt blue faux fur". Optional NB3 HEX edit: "Recolor the fur to #0047FF."

**Two-style combined hero line** (recommended: compose in Figma from separate transparent PNGs. One shot test only: 21:9, 2K, background opaque, thinking high)
"A single horizontal hero line on a near black backdrop with a soft cobalt glow behind: on the left, Image 1 (the chrome inflated padlock); in the middle, a small chrome plus sign; on the right, Image 2 (the black keycap printed "[WORD_A]"). All objects share one camera height, one light setup (cobalt from left, thin red rim from right) and equal visual size, evenly spaced with soft contact shadows. Keep each object exactly as in its reference image."
Refs: Image 1 = approved chrome object; Image 2 = approved keycap; optional Image 3 = D3 background as "backdrop to use".

## 11. Sources

* https://aistudio.google.com/docs/image-generation (redirect from ai.google.dev/gemini-api/docs/image-generation), undated, accessed 2026-12-17; API revision header 2026-05-20
* https://aistudio.google.com/docs/pricing, undated, accessed 2026-12-17
* https://aistudio.google.com/docs/models/gemini-nano-banana-3.md.txt, "Latest update December 2026"
* https://aistudio.google.com/docs/models/gemini-nano-banana-2.1.md.txt, "Latest update October 2026"
* https://aistudio.google.com/docs/models/gemini-3.1-flash-image.md.txt, "Latest update February 2026"
* https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-image.md.txt, "Latest update June 2026"
* https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/, 2026-12-08 (updated 2026-12-09)
* https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/, 2026-12-08
* https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3, 2026-12-08 (per search snippet)
* https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/, 2026-02-26
* https://blog.google/innovation-and-ai/technology/developers-tools/build-with-nano-banana-2/, 2026-02-26
* https://blog.google/innovation-and-ai/products/nano-banana-pro/, 2025-11-20 (date per 9to5google coverage)
* https://support.google.com/gemini/answer/16275805, undated, accessed 2026-12-17
* https://docs.flora.ai/plans-and-billing/model-pricing.md, undated, accessed 2026-12-17
* https://docs.flora.ai/models/image-models/nano-banana-pro-by-google, undated, accessed 2026-12-17
* https://flora.ai/blog/a-new-pricing-model-for-flora-plus-nano-banana-on-us, 2026-05-05
* Figma Weave model catalog and Figma MCP `generate_image` schema, live catalog, 2026-12-17 (see /tmp/claude-0/s/193833346581/scratchpad/research/weave-live.md)
