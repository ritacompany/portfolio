# Black Forest Labs FLUX family (as of 2026-12-17)

## 1. Verdict

**Include, for one specific job: locking the chrome-toy style with a trained LoRA, then batch-producing the rebus objects.** FLUX is the only family in this set with a documented, cheap, first-party path to a custom style LoRA (FLUX 3 Image Klein Base, about $4.30 per 1,000 training steps on fal). That beats prompt-only style matching when 6 to 12 different objects must look identical.

For one-off hero compositing, keycap text and multi-reference edits, use FLUX 3.1 Image (released 2026-12-03, up to 10 refs, hex colors, bounding boxes, 4K).

Two caveats:
- FLUX 3 and 3.1 Image have no seed.
- None of the image endpoints return transparent PNGs.

In Figma Weave, LoRA input exists only on FLUX.2 Dev and older FLUX.1 nodes, not on flux-3. So a Weave-centred LoRA workflow means training a FLUX.2 [dev] LoRA instead.

## 2. Identity and versions

FLUX 3 is verified in BFL primary sources: the 2026-07-23 release notes entry and announcement, the FLUX 3 Image release notes (2026-10-01) and the API schema `Flux3ImageInputs`.

The newest image model is **FLUX 3.1 Image**, generally available on 2026-12-03 at `POST /v1/flux-3.1-image`. The current lineup, newest first:

| Model | Released | Notes |
| - | - | - |
| FLUX 3.1 Image | 2026-12-03 | `quality`/`fast`, 10 refs, `mask`, `bounding_boxes`, to 16.8 MP |
| FLUX 3 Image Klein | 2026-10-15 | 5.6B open weights (Kommunity License); Base is for LoRAs |
| FLUX 3 Image | 2026-10-01 | 10 refs, boxes, 4K |
| FLUX 3 (multimodal) | 2026-07-23 | Video shipped first (2026-08-04) |
| FLUX.2 [max] / [pro] / [flex] | 2025-12-16 / 2025-11-25 | `flux-2-pro` is a fixed snapshot; `-preview` gets updates |
| FLUX.2 [klein] 4B / 9B | 2026-01-15 | 4B Apache 2.0, 9B non-commercial |
| FLUX.2 [dev] | 2025-11-25 | Non-commercial, local only |
| FLUX.1 Kontext | previous gen | Still priced |

The FLUX.1 Finetuning API was deprecated on 2025-10-31. Its replacement is "bring your own LoRA" on FLUX.2 [klein] (public beta since 2026-04-23).

## 3. Access and cost

**Where to get it**
- **BFL API, Playground and MCP server** (mcp.bfl.ai). 1 credit = $0.01.
- **fal:** hosts the FLUX 3 Klein LoRA trainer.
- **Figma Weave** (live catalog, 2026-12-17, approximate credits): flux-3 (4 credits, 10 refs, to 4K), Flux 2 Pro (5, 8 refs, seed), Max (10), Flex (14), klein, Kontext (3). **LoRA input only on Flux 2 Dev LoRA (4), Kontext LoRA and Flux Dev LoRA.** No FLUX 3.1 or Klein LoRA node.
- **FLORA:** FLUX 2 [dev] and [pro] since 2025-11-25; no FLUX 3 found.

**FLUX 3.1 Image prices per image (list):**

| Size | `quality` | `fast` |
| - | - | - |
| 1MP | $0.030 | $0.015 |
| 4MP | $0.060 | $0.040 |
| 16MP | $0.280 | $0.110 |

A launch discount runs 25% off from 2026-12-17 to 2026-12-31.

**Other models, per image:**
- **FLUX 3 Image:** $0.048 at 1k, $0.100 at 2k and $0.607 at 4k.
- **FLUX 3 Image Klein API:** $0.009 at 1k and $0.036 at 4k.
- **FLUX.2 [pro]:** from $0.03/MP.
- **FLUX.2 [klein]:** 4B from $0.014 and 9B from $0.015.

**LoRA:** fal FLUX 3 Klein trainer $0.0043 per step (1,000 steps = $4.30). BFL fine-tuned FLUX.2 [klein] endpoints bill at base rates during beta.

**Tiers and limits:** pay-as-you-go credits with auto top-up. Numeric rate limits: not found in primary sources (only HTTP 429).

## 4. Prompt grammar

- **Natural sentences:** a "full scene caption" (subject, setting, lighting, camera, style) with concrete material words. Klein's API auto-runs a prompt upsampler.
- **No negative prompts:** FLUX 3 has no `negative_prompt`, `guidance` or `seed`. Say what fills the space ("clean, unmarked surfaces", not "no text").
- **Hex colors (FLUX.2 and FLUX 3):** tie each code to a named object ("the mug in color #FF0000"). Start and end hex give gradients. Vague use is unreliable.
- **JSON prompting (FLUX.2):** JSON sent as a string in `prompt`, with keys `scene`, `subjects[]`, `style`, `color_palette` (hex), `lighting`, `mood`, `background`, `composition` and `camera`. BFL recommends it for production; prose suits quick iteration.
- **FLUX 3.1 `bounding_boxes`:** `{id, bbox [y_min,x_min,y_max,x_max] 0 to 1, desc}`, cited in the prompt as `<id>`; "a strong hint, not a hard constraint".
- **Parameters:** FLUX.2 [flex] `steps` (to 50), `guidance` (1.5 to 10), `seed`. FLUX 3.1 `mode`, `aspect_ratio`, `resolution`, `grounding` (keep `off`), `output_format`, `safety_tolerance`.

## 5. Reference images

- **Counts:** FLUX 3 / 3.1 / Klein: 10 in an `images` array (9 with a mask). FLUX.2 pro/flex/max: 8 via API (`input_image` to `input_image_8`). FLUX.2 [klein] and Kontext: 4.
- **Roles:** name each image by position ("image 1") and state its role: subject, product, setting or style. BFL's material-swap pattern fits D5: "shape comes from image 2 and the material and background come from image 1".
- **Weighting:** no numeric weight; only role wording and box rows (`from: "ref_image_N"`, `src_bbox`, `tgt_bbox`).
- **Frame:** image 1 sets the aspect ratio under `auto`, so put the base image first.

## 6. Consistency and edit features

**Seeds and reproducibility**
- FLUX 3 and 3.1 Image have **no seed field**. BFL says "two runs of the same prompt can differ", so judge from several results.
- `seed` exists on FLUX.2 (all tiers), FLUX 3 Image Klein (API and local), Kontext and the fine-tuned klein endpoints.
- For strict reproducibility, use `flux-2-pro` (the fixed snapshot), not `-preview`, or run Klein with a fixed seed.

**Editing**
- **Multi-turn editing:** send each result back with one change. BFL says FLUX 3 "keeps the rest of the image the same".
- **Inpainting:** FLUX 3.1 takes a painted `mask`. Black keeps pixels identical, white is editable and gray blends.
- **Related tools:** FLUX Erase removes objects and FLUX Outpainting extends the frame (fast mode added 2026-06-09).

**LoRA, the main route to a locked style.** Train on **FLUX 3 Image Klein Base** (AI Toolkit `arch: flux3`, Diffusers or fal). BFL recipe: 20 images, content-only captions plus trigger, rank 32, LR 1e-4, 4,000 steps; BFL's guide adds `timestep_type: shift`, a nonsense trigger and favours checkpoints near 2,000 steps (overfitting by 4,000). The LoRA also runs on Klein Distilled.

**Running it:**
- **BFL API:** only FLUX.2 [klein] LoRAs, via `-finetuned` endpoints (`finetune_id`, `finetune_strength`; sweep 0.7 to 0.9).
- **FLUX 3 Klein LoRAs:** fal's "FLUX 3 Klein LoRA endpoints".
- **Weave:** only Flux 2 Dev, Kontext and Flux Dev LoRA nodes. A FLUX 3 Klein LoRA will not load there (INFERENCE: different architecture); train a FLUX.2 [dev] LoRA instead (fal lists `fal-ai/flux-2-trainer`, not fetched). FLUX.2 [dev] weights are non-commercial; commercial use of Weave-hosted outputs was not verified.

## 7. Text rendering

- **FLUX 3 / 3.1:** BFL claims text "from one word on a sign to multi-line poster typography"; use 3.1 `quality` mode. Quote the exact words, place them and describe the type; one bounding box per text block.
- **FLUX.2 [flex]:** launched as "best-in-class text rendering" (2025-11-25).
- **Keycaps:** no keycap-specific evidence. INFERENCE: one short uppercase word per cap should hold; risks are warping on curved cap tops and LoRA text bleed (BFL saw a trigger printed as a heading). Render keycaps without the style LoRA.

## 8. Backgrounds

- **No transparent PNG:** output is `jpeg` or `png` with no alpha parameter on any image endpoint.
- **Pure black:** tie a hex to the backdrop: "seamless pure black backdrop (#000000)". Use the 3.1 `mask` to lock it in edits.
- **Cut-outs:** BFL has no background remover (FLUX Erase removes masked objects). Use Weave's Ideogram Remove Background node (1 credit) or similar.
- **INFERENCE:** on the dark site, black-backed renders composite cleanly with a screen blend, which keeps glow and soft shadows.

## 9. Resolution, aspect ratios and limits

- **FLUX 3.1:** 0.25 to 16.82 MP, min side 177 px, up to 8:1. 15 presets from 21:9 to 9:21 plus `auto` and `match_first_image`, or exact `width` and `height`. 1 to 32 boxes. Result URL expires after 1 hour.
- **FLUX 3:** to 16.8 MP, but 4 MP with references.
- **FLUX.2:** to 4 MP.

## 10. Prompts in FLUX's own dialect (all UNTESTED)

**Style constants.** Cobalt is #0047AB and the red is #E10600 (placeholder; swap in the board's exact red). The background is #000000. Prompts are written for FLUX 3.1 Image (`mode: "quality"`, `output_format: "png"`). The same text should work on Weave's flux-3 node (INFERENCE).

### D1 Chrome toys, base template

> A single [OBJECT] reimagined as an inflated, soft designer vinyl toy with plump rounded edges and pillowy seams, its entire surface finished in flawless mirror liquid chrome with faint iridescent sheen. Three-quarter front view, camera about 15 degrees above, 85mm product lens, the object centered and filling about 70% of a square frame. Large soft studio softbox reflections on the chrome, a cobalt key light (#0047AB) reflecting along the left side, a thin red rim light (#E10600) tracing the right edge. Seamless pure black backdrop (#000000), soft contact shadow beneath the object, clean unmarked surfaces.

- **Settings:** `aspect_ratio: "1:1"`, `resolution: "2k"`.
- **Ref plan:** image 1 is your best approved chrome toy render (it supplies "material, lighting and backdrop"). After the first keeper, always pass it as image 1 and say "render [OBJECT] with the exact chrome finish, lighting, camera angle and black backdrop of image 1". Do not pass board images as refs; derive descriptors only.

**Example: padlock.** Replace [OBJECT] with "padlock with a chunky rounded body and a thick looped shackle".

**Example: lightbulb.** Replace [OBJECT] with "classic pear-shaped lightbulb with a ribbed screw base". Add: "the glass bulb is also chrome, so it reads as one solid toy".

**LoRA variant (FLUX 3 Klein with your LoRA, trigger `zqk`):**

> zqk, a padlock with a chunky rounded body and a thick looped shackle, centered, three-quarter front view, black background.

The LoRA carries the material, light and camera, so keep the prompt to content only, as BFL's guide advises. Fix the `seed` per batch.

### D1 LoRA training recipe for the chrome-toy style (UNTESTED)

- **Dataset:** 20 to 30 square images (1024 px or more) in YOUR approved style, generated with FLUX 3.1 from the D1 prompt and curated hard. Use about 20 varied objects (round, boxy, thin, hollow, organic) with the same camera, light and black backdrop. No board images, text or logos.
- **Captions:** content and position only, for example "zqk, a teapot with a short spout and round lid, centered, slightly turned left". Leave out chrome, inflated, vinyl, cobalt and black background so the trigger absorbs them.
- **Trigger:** a nonsense token such as `zqk`; test it on the base model first and change it if the image shifts.
- **Steps:**
  - **fal:** `blackforestlabs/flux-3/klein/base/trainer`, `steps: 2000`, LR 0.0001, resolution 1024 (about $8.60).
  - **Local:** AI Toolkit, rank 32, `constant_with_warmup`, `timestep_type: shift`, 4,000 steps saved every 250.
  - **Weave:** train a FLUX.2 [dev] LoRA on the same data and load it in the Flux 2 Dev LoRA node (steps undocumented; start at 1,000 to 2,000, INFERENCE).
- **Pick a checkpoint** at fixed seeds on unseen objects (a stapler, a snail) plus a no-trigger control. Expect the sweet spot near 2,000 steps. Reject checkpoints where training objects reappear.
- **Licence:** Kommunity License outputs are commercial-OK for Qualifying Users (under $5M revenue) with content filtering. Commercial self-hosting needs a BFL licence; hosted fal or BFL inference avoids this.

### D2 Keycap

> A single oversized mechanical keyboard keycap photographed as a product, sculpted cylindrical top, satin black ABS plastic with crisp edges, the word "[WORD]" printed in clean bold white uppercase sans-serif centered on the top face. Three-quarter front view, camera about 15 degrees above, 85mm lens, keycap filling about 60% of a square frame. Cobalt (#0047AB) key light reflecting on the left bevel, thin red (#E10600) rim light on the right edge, seamless pure black backdrop (#000000), soft contact shadow.

- **Settings:** FLUX 3.1 `quality`, 1:1, base model only (no LoRA).
- **Ref plan:** none for the first key. Then pass the approved keycap as image 1: "same keycap as image 1, change only the printed word to "[WORD]"".

### D3 Cobalt aura background

> Ultra-wide abstract backdrop: a soft blurred field of deep cobalt blue (#0047AB) glowing out of pure black (#000000), the glow's outer edge bleeding into a thin warm red (#E10600) fringe, smooth gradient falloff with fine film grain across the whole frame, the left two thirds darker and calm for overlaid objects, empty and unmarked.

- **Settings:** `aspect_ratio: "21:9"` with `resolution: "4k"`, and again at `"9:16"`.
- **Ref plan:** none. For the mobile version, pass the desktop result as image 1: "recompose image 1 as a tall vertical frame, same colors and grain".

### D5 One object, many skins

> Render the [SILHOUETTE] from image 1 with its exact shape, proportions, camera angle and black backdrop unchanged, but made entirely of [MATERIAL] as shown in image 2. Same lighting as image 1: cobalt reflection left, red rim right.

- **Settings:** `images: [silhouette_master, material_swatch]`, `aspect_ratio: "match_first_image"`.
- **Example [MATERIAL] values:** "mirror liquid chrome", "clear acrylic with soft internal refraction", "densely set clear rhinestones" and "short glossy cobalt fur (#0047AB)".
- **Ref plan:** image 1 is the master silhouette, fixed across all skins. Image 2 is a material swatch you generate yourself, never a board image.

### Two-style hero line (FLUX 3.1 with boxes)

> A clean horizontal product lineup on pure black (#000000): the chrome toy from image 1 <obj_1>, a chrome plus sign <plus_1>, a black keycap printed "[WORD]" <key_1>, an equals sign in chrome <eq_1>, then a black keycap printed "[WORD_A]" <key_2>. Identical lighting on every element: cobalt (#0047AB) reflections left, red (#E10600) rim right, soft contact shadows.

Pass `bounding_boxes` as five boxes evenly spaced on one row, each about `[0.35, x, 0.65, x+0.15]`, each with a `desc` that quotes any word.

- **Settings:** `aspect_ratio: "21:9"`.
- **Ref plan:** image 1 is the chrome toy and image 2 the approved keycap ("keycaps styled exactly like image 2").
- **Recommendation:** composite separate 1:1 renders in Figma instead. That gives exact spacing and swappable words; use this one-shot prompt for mood comps only.

## 11. Sources

- BFL release notes (entries dated 2025-10-03 to 2026-12-09): https://docs.bfl.ai/release-notes (accessed 2026-12-17)
- FLUX 3.1 Image overview: https://docs.bfl.ml/flux_3_1/flux31_image_overview (undated, accessed 2026-12-17)
- FLUX 3.1 Image edit and control: https://docs.bfl.ml/flux_3_1/flux31_image_edit (undated, accessed 2026-12-17)
- FLUX 3.1 Image API reference: https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1 (undated, accessed 2026-12-17)
- BFL OpenAPI schema: https://api.bfl.ai/openapi.json (accessed 2026-12-17)
- FLUX 3 announcement (2026-07-23): https://bfl.ai/blog/flux-3
- FLUX 3 Image Klein: https://docs.bfl.ml/flux_3/flux3_image_klein (undated, accessed 2026-12-17)
- Train your first LoRA on FLUX 3 Image Klein: https://docs.bfl.ml/flux_3/flux3_image_klein_lora_guide (undated, accessed 2026-12-17)
- FLUX Kommunity License v1.0: https://huggingface.co/black-forest-labs/flux-3-image-klein-base/blob/main/LICENSE.md (undated, accessed 2026-12-17)
- FLUX.2 [klein] 4B model card (Apache 2.0): https://huggingface.co/black-forest-labs/FLUX.2-klein-4B (accessed 2026-12-17)
- Prompting basics: https://docs.bfl.ml/guides/prompting_unified_basics (undated, accessed 2026-12-17)
- Technical parameters: https://docs.bfl.ml/guides/prompting_unified_technical (undated, accessed 2026-12-17)
- Style, aesthetics and text: https://docs.bfl.ml/guides/prompting_unified_style (undated, accessed 2026-12-17)
- Multi-reference editing: https://docs.bfl.ml/guides/prompting_editing_multi_reference (undated, accessed 2026-12-17)
- HEX color prompting: https://docs.bfl.ml/guides/usecases_t2i_hex_color_prompting (undated, accessed 2026-12-17)
- JSON structured prompting: https://docs.bfl.ml/guides/usecases_t2i_json_prompting (undated, accessed 2026-12-17)
- FLUX.2 overview: https://docs.bfl.ml/flux_2/flux2_overview (undated, accessed 2026-12-17)
- FLUX.2 image editing: https://docs.bfl.ml/flux_2/flux2_image_editing (undated, accessed 2026-12-17)
- FLUX.2 LoRA inference (public beta): https://docs.bfl.ml/flux_2/flux2_lora_inference (undated, accessed 2026-12-17)
- Pricing overview: https://docs.bfl.ml/quick_start/pricing (undated, accessed 2026-12-17)
- FLUX.2 announcement (2025-11-25): https://bfl.ai/blog/flux-2
- fal FLUX 3 Klein LoRA trainer: https://fal.ai/models/blackforestlabs/flux-3/klein/base/trainer/llms.txt (undated, accessed 2026-12-17)
- fal FLUX.2 klein 4B base trainer: https://fal.ai/models/fal-ai/flux-2-klein-4b-base-trainer (search snippet only, accessed 2026-12-17)
- fal FLUX 2 trainer: https://fal.ai/models/fal-ai/flux-2-trainer (search result only, not fetched)
- Figma Weave live catalog, queried 2026-12-17 via the user's Figma MCP (coordinator file weave-live.md); help: https://help.weavy.ai
- FLORA "Flux 2 Arrives" (2025-11-25): https://www.florafauna.ai/updates/flux-2-arrives
