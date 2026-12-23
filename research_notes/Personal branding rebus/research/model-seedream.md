# ByteDance Seedream (newest first: 5.5, 5.0 Pro, 5.0 Flash, 5.0 Lite, 4.5, 4.0)

## 1. Verdict

Include for two specific jobs, and lead with Seedream 5.5.
- **Hero objects (5.5):** 5.5 is the newest model, released 2026-11-09. It makes native transparent PNGs from text or from up to 10 reference images and keeps multi-turn edits stable. It is in FLORA and in Figma Weave.
- **Batch exploration (5.0 Lite or 4.5):** these are the only Seedream models that return a consistent set of up to 15 images in one call, from up to 14 references.
- **Limit:** there is no style training or LoRA, so consistency comes only from reference images and a fixed prompt.

Explore the set in batch on Lite, then rebuild the approved objects on 5.5 with a transparent background.

## 2. Identity and versions

Verified on ByteDance and BytePlus primary sources (accessed 2026-12-17), newest first:

| Model | ModelArk model ID | Release |
|---|---|---|
| Seedream 5.5 (latest) | `dola-seedream-5-5-261028` | Seed blog post dated 2026-11-09 |
| Seedream 5.0 Flash | `dola-seedream-5-0-flash-260915` | ID date 2026-09-15 (INFERENCE from ID) |
| Seedream 5.0 Pro | `dola-seedream-5-0-pro-260628` | Seed blog post dated 2026-07-08 |
| Seedream 5.0 Lite | `seedream-5-0-260128` (alias `seedream-5-0-lite-260128`) | Launched 2026-02-10, per third-party reports; not checked against a primary source |
| Seedream 4.5 | `seedream-4-5-251128` | ID date 2025-11-28 (INFERENCE) |
| Seedream 4.0 | `seedream-4-0-250828` | ID date 2025-08-28 (INFERENCE) |

- **5.5 Pro:** the Seed blog says "A Pro version of the Seedream 5.5 series will follow." It was not released as of 2026-12-17; no primary source shows it.
- **Two families:** 5.5, 5.0 Pro and 5.0 Flash do single images, layers, region edits and RGBA. Only 5.0 Lite, 4.5 and 4.0 do batch (sequential) generation.

## 3. Access and cost

**BytePlus ModelArk (official API, prices per image, accessed 2026-12-17):**
- **5.5:** $0.008 per input image. Output costs $0.020 up to about 1.5K, $0.035 up to about 2K and $0.079 up to 8.29 MP (3840x2160).
- **5.0 Pro:** the first input is free, then $0.003 each. Output costs $0.045 at 1.5K or below and $0.09 above. Layer decomposition costs $0.0225 at 1.5K or below.
- **5.0 Flash:** input free, $0.018 per output.
- **5.0 Lite:** input free, $0.035 per output.
- **4.5:** $0.04. **4.0:** $0.03.
- **Batch billing:** batches are billed per image actually produced. Images blocked by moderation are not billed.
- **Rate limit:** 5.5 defaults to 50 images per minute; older 5.5 accounts moved to it on 2026-12-05. Each request pre-deducts its `max_images` from that quota.
- **Watermark:** `watermark` defaults to true and stamps "AI-generated" in the lower right. Set it to false.

**Figma Weave (coordinator live check, 2026-12):**
- **Seedream V5 node:** model options V4.0, V4.5, V5.0, V5.0 Pro and V5.5. It costs 5 credits, takes 10 references, has a seed and outputs 2K or 3K.
- **Seedream V4.5 Edit:** 4 credits, 14 references, up to 4K.

**FLORA:** the image model docs list Seedream 3.0, 4.0, 4.5, 5 Pro, 5 Pro (US), 5 Pro Layerize, 5.0 Lite and 5.5. The 5.5 entry reads "up to 10 reference images and transparent backgrounds". The page shows no credit prices and no date.

**fal.ai (accessed 2026-12-17):**
- **5.5 text-to-image:** $0.03 at 1K or 1.5K, $0.0525 at 2K and $0.1185 at 4K (3840x2160).
- **5.5 edit:** the same output prices plus $0.012 per input image, charged per output.
- **5.0 Lite:** $0.035, with `sequential_image_generation` and `max_images`.
- **4.5:** $0.04.
- **Also on fal:** 5.0 Pro and 5.0 Flash edit endpoints.

**Replicate (accessed 2026-12-17):** 4.5 at $0.04, 5 Lite at about $0.035 and 5 Pro at $0.045 or $0.09. No 5.5 page (404).

**Other access:** Dreamina/CapCut, Jimeng, Doubao, Dola and the BytePlus Playground. Krea: not found in primary sources.

## 4. Prompt grammar

From the BytePlus Seedream 4.0 to 5.0 prompt guide (undated, accessed 2026-12-17):
- **Natural language:** full sentences in the order subject, action, environment, then style, color, lighting and composition; no tag lists.
- **Short beats long:** concise prompts beat "stacking ornate and complex vocabulary". The API caps advice at 600 English words.
- **State the purpose:** say what the image is for, such as a product shot or an icon set.
- **Put in-image text in double quotes.**
- **Editing:** use short, explicit instructions, name what must stay unchanged and avoid pronouns like "that one".
- **Aspect ratio:** with a `size` preset such as `2K`, describe the aspect ratio or use in the prompt and the model picks the dimensions. Otherwise pass exact `WIDTHxHEIGHT`.
- **Batch trigger:** in sequential mode, "a set of", "a series" or a stated number of images starts the batch.
- **Negative prompts:** the ModelArk API has no negative prompt parameter. State exclusions in plain words, such as "no text" or "no logo"; how well it follows them is untested (INFERENCE).

## 5. Reference images

- **How many:** up to 10 references on 5.5, 5.0 Pro and 5.0 Flash; up to 14 on 5.0 Lite, 4.5 and 4.0. In batch mode, input plus output images cannot exceed 15.
- **Passing them:** send one `image` field holding a URL or base64 string, or an array of them. fal uses `image_urls` and keeps only the last 10.
- **Roles:** there is no field for role or weight. You assign roles in the prompt by number, for example "the material of Image 1, the subject of Image 2, the style of Image 3". The official guide uses references for character, style, product features and style transfer.
- **Input limits:** each image up to 30 MB and 36 MP, aspect ratio between 1/16 and 16.
- **Evidence:** the vendor shows one style reference producing 9 matching icons; there is no independent test.

## 6. Consistency and edit features

- **Batch generation:** `sequential_image_generation: "auto"` with `sequential_image_generation_options.max_images` from 1 to 15, on 5.0 Lite, 4.5 and 4.0 only. The vendor promises "consistent character continuity and unified style". The model decides the count, up to `max_images`.
- **Multi-turn editing (5.5):** the blog claims unedited regions stay pixel-stable for up to 100 rounds. Feed the last output back as `image`, say what to keep and edit with `background: "opaque"`.
- **Region edits (5.5, 5.0 Pro, 5.0 Flash):** mark areas with boxes, arrows or doodles.
- **Layer decomposition:** up to 99 transparent layers on 5.5 and 16 on 5.0 Pro/Flash ("5 Pro Layerize" in FLORA).
- **Seeds:** none in the ModelArk API reference. fal exposes `seed` for 5.0 Lite and 4.5, and the Weave node has a seed. For 5.5 on fal, no seed field appears in the endpoint docs.
- **Training:** no LoRA, fine-tuning or style training on ModelArk, fal or Replicate (not found in primary sources).

## 7. Text rendering

- **Vendor claims:** the 5.5 blog reports better small text, with 0.4% severe and 1.7% minor text corruption, measured by ByteDance with no independent benchmark. FLORA describes 4.5 as having "sharp text rendering".
- **Keycaps:** single short quoted words on keycaps should be a strength (INFERENCE from the vendor claims).
- **Likely failures (INFERENCE):** letters warped by the curved keycap top, invented extra legends and doubled letters when several keycaps share an image. Generate one keycap per image, then fix text with a 5.5 edit.

## 8. Backgrounds

- **Transparency:** Seedream 5.5 is the only model here with text-to-RGBA. Set `background: "transparent"` and `output_format: "png"`; jpeg with transparent fails. 5.5 also does image-to-RGBA from up to 10 references, and those inputs need no alpha. 5.0 Pro and 5.0 Flash only do image-to-RGBA from one PNG that already has alpha.
- **Chrome caveat:** describe the studio reflections explicitly; a transparent canvas gives chrome nothing to reflect (INFERENCE).
- **Pure black:** with `background: "opaque"`, ask for "pure black #000000 seamless background". A transparent PNG composited on the site is cleaner, because the hero may get its own color.
- **Batch models:** 5.0 Lite, 4.5 and 4.0 have no alpha output. Cut those objects out with 5.5 image-to-RGBA, with layer decomposition or with a background remover.

## 9. Resolution, aspect ratios and limits

| Model | Presets | Custom size range | 16:9 | 21:9 | 9:16 |
|---|---|---|---|---|---|
| 5.5 | 1K, 1.5K, 2K | 0.92 to 8.29 MP | 2816x1584 at 2K preset; 3840x2160 custom | 3136x1344 at 2K | 1584x2816 at 2K; 2160x3840 custom fits the limit (INFERENCE) |
| 5.0 Pro / Flash | up to 2K | max 4.62 MP | 2816x1584 | 3136x1344 | 1584x2816 |
| 5.0 Lite | 2K, 3K, 4K | 3.7 to 16.8 MP | 5504x3040 at 4K | 6240x2656 at 4K | 3040x5504 at 4K |
| 4.5 | 2K, 4K | 3.7 to 16.8 MP | 5504x3040 at 4K | 6240x2656 at 4K | 3040x5504 at 4K |
| 4.0 | 1K, 2K, 4K | 0.92 to 16.8 MP | 5504x3040 at 4K | 6240x2656 at 4K | 3040x5504 at 4K |

- **Aspect ratio:** every model accepts 1/16 to 16.
- **Output URLs:** links expire after 24 hours, so download them.
- **Batch cap:** 15 images per request, counting reference images.
- **Weave:** the V5 node caps output at 2K or 3K.
- **Choice for this project:** use 5.5 at 2048x2048 for the objects, and 5.0 Lite at 4K for the 21:9 aura background.

## 10. Prompts in Seedream's dialect (all UNTESTED)

**Shared settings.**
- **Objects:** use 5.5 with `size: "2048x2048"`, `background: "transparent"`, `output_format: "png"` and `watermark: false`.
- **Batch exploration:** use 5.0 Lite with `sequential_image_generation: "auto"` and `max_images: 8`.

**Reference plan.**
- **Image 1:** your first approved chrome object, the anchor for material, lighting and camera.
- **Image 2:** one board image of a soft vinyl toy, used for inflated proportions only.
- **Image 3:** one cobalt and red lighting reference.
- **IP rule:** use these for material, lighting and shape language only, never for the subject.

### D1 Chrome toys

**Base template (5.5, transparent):**
> A product render of a single [OBJECT] reimagined as an inflated soft designer vinyl toy, with puffy rounded edges and slightly swollen proportions, made entirely of mirror-polished liquid chrome with faint iridescent sheen. Three-quarter front view, camera about 15 degrees above, 85mm product lens look, object centered and filling about 70% of a square frame. Soft studio softbox reflections in the chrome, a cobalt blue key reflection from the left and a thin red rim light from the right, soft contact shadow beneath. Isolated object on a transparent background, no text, no logo, no other objects.

**With references:** add "Match the chrome material, lighting and camera angle of Image 1 and the inflated toy proportions of Image 2. Do not copy the subject of either image."

**Example A:**
> A product render of a single padlock reimagined as an inflated soft designer vinyl toy, with a puffy rounded shackle and a pillowy body, made entirely of mirror-polished liquid chrome with faint iridescent sheen. [rest of template unchanged]

**Example B:**
> A product render of a single lightbulb reimagined as an inflated soft designer vinyl toy, with a plump rounded bulb and a soft ribbed screw base, made entirely of mirror-polished liquid chrome with faint iridescent sheen. [rest of template unchanged]

**Batch variant (5.0 Lite, opaque, refs Image 1 and Image 2):**
> Generate a set of 8 product renders in one identical style, one object per image: padlock, lightbulb, key, heart, star, eye, hand, clock. Each is an inflated soft vinyl toy in mirror-polished liquid chrome, same camera, framing and cobalt and red lighting as Image 1, on a pure black #000000 seamless background, no text.

Then cut each image out with 5.5 image-to-RGBA.

### D2 Keycap

**Template (5.5, transparent):**
> A single oversized mechanical keyboard keycap, sculpted profile, glossy black plastic with a subtle chrome edge, the word "[WORD]" printed in clean bold white sans-serif capitals centered on the top face, only the word "[WORD]" and no other characters. Three-quarter front view, camera about 15 degrees above, 85mm product lens look, centered, filling about 70% of a square frame. Cobalt blue reflection from the left, thin red rim light from the right, soft contact shadow. Isolated on a transparent background.

**References:** Image 1, the chrome anchor, for lighting only.

**Fix pass:**
> Change the text on the keycap to exactly "[WORD]". Keep everything else unchanged.

### D3 Cobalt aura hero background

**Model:** 5.0 Lite at 4K, or 5.5 at a custom 3840x2160. Opaque.

**Prompt:**
> A wide abstract website hero background, 21:9. A soft blurred field of deep cobalt blue light glowing out of pure black, brightest left of center and fading to black at the edges, with a thin warm red glow bleeding along the right and lower edge of the cobalt field. Fine film grain over the whole image, smooth gradients without banding, no objects, no text, no shapes, empty dark space in the center for overlaid objects.

**Mobile:** repeat as a "vertical 9:16 mobile background" with the glow in the upper half.

**References:** Image 3, as color reference only.

### D5 One object, many skins

**Step 1 (5.5, transparent):**
> A single classic desktop folder icon as a soft inflated 3D object, three-quarter front view from 15 degrees above, centered, 70% of a square frame, isolated on a transparent background.

**Step 2:** pass that output as Image 1 with each prompt below.
> Keep the exact shape, proportions, camera angle and framing of the folder in Image 1. Change only its material to [MATERIAL: mirror liquid chrome / clear acrylic / clear rhinestones / glossy cobalt fur / red jelly]. Cobalt blue reflection from the left, thin red rim light from the right, transparent background, no text.

### Two-style combined hero line

**Model:** 5.5 at 3840x2160, opaque.

**References:**
- **Image 1:** approved chrome object.
- **Image 2:** approved keycap.
- **Image 3:** approved aura background.

**Prompt:**
> Compose a horizontal hero line on the background of Image 3: on the left, the chrome object from Image 1; then a chrome plus sign; then the keycap from Image 2 with the word "[WORD]"; then a chrome equals sign and a matching keycap with the word "[WORD_A]". All items the same scale, evenly spaced on one baseline, same lighting as Image 1, generous empty space above and below. Keep Image 1 and Image 2 unchanged in shape and material.

**Recommended path:** compositing the separate transparent PNGs in Figma is more reliable. Use this prompt for mood comps, or run 5.5 layer decomposition on the result to get editable parts.

## 11. Sources

- BytePlus ModelArk, Image generation API reference, undated, accessed 2026-12-17 (rate limit note dated 2026-11-30 and 2026-12-05): https://docs.byteplus.com/docs/en/modelark/image-generation-api.md
- BytePlus ModelArk, Image generation tutorial with capability table and model IDs, undated, accessed 2026-12-17: https://docs.byteplus.com/docs/en/modelark/image-generation-tutorial.md
- BytePlus ModelArk, Dola-Seedream-5.5 tutorial, undated, accessed 2026-12-17: https://docs.byteplus.com/docs/en/modelark/seedream-5-5.md
- BytePlus ModelArk, Seedream 4.0 to 5.0 prompt guide, undated, accessed 2026-12-17: https://docs.byteplus.com/docs/en/modelark/seedream-4-0-5-0-prompt-guide.md
- BytePlus ModelArk, Model pricing, undated, accessed 2026-12-17: https://docs.byteplus.com/docs/en/modelark/model-pricing.md
- ByteDance Seed blog, Introducing Seedream 5.5, 2026-11-09: https://seed.bytedance.com/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5
- ByteDance Seed blog, Introducing Seedream 5.0 Pro, 2026-07-08: https://seed.bytedance.com/blog/beyond-generation-it-understands-design-introducing-seedream-5-0-pro
- fal, Seedream 5.5 text-to-image, undated, accessed 2026-12-17: https://fal.ai/models/bytedance/seedream/v5.5/text-to-image/llms.txt
- fal, Seedream 5.5 edit, undated, accessed 2026-12-17: https://fal.ai/models/bytedance/seedream/v5.5/edit/llms.txt
- fal, Seedream 5.0 Lite text-to-image, undated, accessed 2026-12-17: https://fal.ai/models/fal-ai/bytedance/seedream/v5/lite/text-to-image/llms.txt
- fal, Seedream 4.5 text-to-image, undated, accessed 2026-12-17: https://fal.ai/models/fal-ai/bytedance/seedream/v4.5/text-to-image
- Replicate model pages, undated, accessed 2026-12-17: https://replicate.com/bytedance/seedream-4.5 ; https://replicate.com/bytedance/seedream-5-lite ; https://replicate.com/bytedance/seedream-5-pro
- FLORA docs, Image models, undated, accessed 2026-12-17: https://docs.flora.ai/models/image-models
- Figma Weave node list, from the coordinator's live check (weave-live.md), 2026-12; Weave help: https://help.weavy.ai
- Secondary, for the 5.0 Lite date: https://alternativeto.net/news/2026/7/bytedance-introduces-seedream-5-0-pro-its-new-advanced-multimodal-image-creation-model/
