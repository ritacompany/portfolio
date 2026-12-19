# Ideogram and Recraft: per-model report (2026-12-17)

Newest versions, verified in primary sources: **Ideogram 4.6** (released 2026-11-19) is newer than the Ideogram V4.5 that Figma Weave lists, so Weave lags by one version. **Recraft V4.1** (2026-05-14) is Recraft's current flagship, matching Weave's "Recraft 4.1" and "4.1 Vector". **Recraft V4 Styles** (August 2026) is a newer, separate line built for style locking. Weave does not list it; FLORA does.


# Part A: Ideogram

## 1. Verdict
**Include for a specific job: D2 keycaps.** Ideogram 4.6 is the strongest documented text renderer of the two. Ideogram's own test (2026-12-15) spelled 40 of 40 hard names correctly. It also has a native transparent background, output up to 4K and a JSON prompt with a dedicated `text` element and bounding box. Its weak point is style locking. 4.6 and 4.5 have no style reference setting, so you hold a style by passing an approved keycap as a reference image to edit from. Ideogram 3.0 has style references and style codes but older quality. Do not use Ideogram for the chrome toys (D1); use it only for the word keys.

## 2. Identity and versions
- **Ideogram 4.6**: newest image model, released 2026-11-19 (ideogram.ai/models/4.6). Generate and Precise Edit endpoints; output up to 4K.
- **Ideogram 4.6 Dev**: open weights, listed in the site's model menu (date not found).
- **Ideogram 4.5**: the editing-focused predecessor. Weave lists it as "V4.5" and "V4.5 Edit". Primary release date not found; secondary sites say 2026-09-30 (INFERENCE).
- **Ideogram 4.0**: released 2026-06-03, the first open-weight model. It suits wide formats (3:1, 23:9).
- **Ideogram 3.0** (2025-03-26): still the only Ideogram model with style references, style codes, presets, a negative prompt and a color palette.
- Other variants: **3.0 Character**, **4.0 Transparent** and **3.0 Transparent**, plus custom models on a v3 or v4 base.

## 3. Access and cost
- **Where:** the ideogram.ai app, the API (`POST /v2/image/generate/ideogram-4-6`) and Ideogram MCP. FLORA lists Ideogram 3.0, 4.0, 4.5 and 4.6, plus 4.5 and 4.6 Precise Edit and Ideogram Character. Weave lists V4.5 (5 cr), V4.5 Edit, V4 (9 cr), V3 with a style reference (8 cr), V3 Character and Remove Background (1 cr).
- **API price, 4.6 (models page, prices as of 2026-11-15):**

  | Quality | Up to 2K | 4K |
  | --- | --- | --- |
  | very_low | $0.008 | not offered |
  | low | $0.03 | $0.06 |
  | medium | $0.06 | $0.12 |
  | high | $0.10 | $0.20 |

- **API price, other models:** 4.5 costs $0.03, $0.06 or $0.10 per image; 3.0 costs $0.03, $0.06 or $0.09 (turbo, default, quality).
- **App plans (verified 2026-10-15):** 1 credit = 1 US cent.
  - Plus: $20 a month, 2,400 credits.
  - Pro: $60 a month, 7,500 credits.
  - Team: $30 per user a month.
  - Pay as you go is also available.
- **Custom model training:** 4,000 credits ($40) using 15 to 100 images.
- **Rate limits:** the docs conflict. The rate-limits page says the default is 40 images or videos in progress; the API home page says 10. Over the limit, the API returns 429. There is no batch endpoint. `dry_run=true` returns a price quote without running the request.

## 4. Prompt grammar
- Prompts can be natural language or a structured JSON prompt, up to 10,000 characters. Ideogram 4.0 was trained on captions in the JSON format.
- **JSON schema:**
  - `high_level_description`: required.
  - `style_description`: optional, with `aesthetics`, `lighting`, `photo` or `art_style` (use one, not both), `medium` and `color_palette` (up to 16 hex values).
  - `compositional_deconstruction`: required. It holds `background` and `elements`. Each element is `obj` or `text` and can carry a `bbox` as [y_min, x_min, y_max, x_max] and up to 5 hex colors.
- **Magic Prompt:** `auto` or `on` rewrites your prompt; `off` keeps your wording and only converts it to the JSON structure. Turn it off for controlled sets.
- **Text rules:** put the exact words in quotation marks, name the text early, say where it sits, keep it short and keep the scene simple.
- **Negative prompts:** 4.6, 4.5 and 4.0 have none. Rephrase the prompt instead, or use a targeted edit. Only Ideogram 3.0 has `negative_prompt`.
- **Fonts:** describe the lettering by weight and shape. Font names are not reproduced reliably.

## 5. Reference images
- **4.6 and 4.5:** up to 5 `images`. The first image is the one being edited and the rest are extra references. The prompt then becomes an edit instruction, and it should say what each image contributes. There is no weight control.
- **3.0:** `style_reference_images`, up to 10, which only work with Style set to Auto or General. They cannot be combined with a style preset. Ideogram's tip is to turn Magic Prompt off and keep style words out of a short prompt. Similar references give a steady style.
- **3.0 Character:** takes 1 character reference image plus a mask. It is built for faces, so it is not useful for objects.

## 6. Consistency and edit features
- `seed` is available on all models.
- **Precise Edit (4.5 and 4.6):** inpainting with a mask, where black marks the area to edit. It is designed for multi-turn edits without drift; Ideogram says 4.6 ranks first on Rapidata's multi-step editing benchmark.
- **Style codes:** 8-character hex codes, Ideogram 3.0 only.
- **Custom models:** trained on 15 to 100 images, on a v3 or v4 base, taking a few hours.
- **Plan for locking a set:**
  1. Generate one hero keycap on 4.6.
  2. Feed it back as image 1 for every new word.
  3. Prompt: "same keycap, change only the legend to "[WORD]"".

  This is INFERENCE, based on the documented edit behaviour.

## 7. Text rendering
- This is the best documented feature. Ideogram's own spelling test (2026-12-15, vendor-run) gave 4.6 a score of 40 of 40 on 20 hard names. In the same test GPT Image 2.6 Flare scored 20 of 20 and Nano Banana Pro 19 of 20.
- Documented failure modes: each extra word raises the chance of typos or dropped letters, busy scenes degrade lettering, and Magic Prompt can rewrite text.
- Documented fixes: an AI edit in Studio, or Layerize text, which turns lettering into editable layers.
- A keycap legend is one short word on a simple object, which is the best case. Curved, glossy keycap surfaces with reflections may distort letters (INFERENCE; untested).

## 8. Backgrounds
- 4.6 and 4.5 take `background=transparent` and return an alpha PNG, with or without references.
- The 4.0 Transparent and 3.0 Transparent models cannot take references.
- Remove Background is also available (an API endpoint, and 1 credit in Weave).
- For pure black, describe it in the prompt and set the JSON `background` to "pure black seamless void". Chrome needs an environment to reflect, so a transparent cutout may come out flat. Generating on black and then keying is the safer route (INFERENCE).

## 9. Resolution, aspect ratios and limits
- **4.6 sizes:** `auto`, `auto_2k` or `auto_4k`, or an exact WIDTHxHEIGHT. Both sides must be multiples of 32 and at least 256px, no side over 8192px, at most 4096x4096 total pixels and at most 6:1. That allows 21:9 and 9:16.
- **Other models:** 4.0 offers 3:1 or 23:9 at 2K; 3.0 has 15 ratios from 1:3 to 3:1.
- **Per request:** 1 to 8 images. Uploads up to 25 MB each.
- **Output URLs expire**, so download results promptly.

## 10. Prompts in Ideogram's dialect (UNTESTED)

**D2 keycap template (Ideogram 4.6, JSON, Magic Prompt off, background opaque, size 2048x2048, quality high):**
```json
{"high_level_description": "A single oversized mechanical keyboard keycap with the word \"[WORD]\" printed on its top face, product photo on pure black.",
 "style_description": {"aesthetics": "premium, minimal, glossy, dark", "lighting": "soft studio softbox reflections, cobalt blue key light from the left, thin red rim light from the right", "photo": "85mm product lens, 3/4 front view, camera 15 degrees above", "medium": "photograph", "color_palette": ["#000000", "#1F3FFF", "#E10600", "#C8CCD2"]},
 "compositional_deconstruction": {"background": "pure black seamless void, soft contact shadow under the key",
  "elements": [
   {"type": "obj", "bbox": [150, 150, 850, 850], "desc": "one sculpted keycap in polished mirror chrome, rounded edges, slightly concave top, fills 70% of frame"},
   {"type": "text", "bbox": [430, 300, 570, 700], "text": "[WORD]", "desc": "bold geometric sans serif, all caps, crisp printed legend centered on the keycap top, matte white ink"}]}}
```
- **Lock the set:** approve one keycap, then for each new word send it as `images[0]` with the prompt `Keep this exact keycap, material, lighting, camera and background. Replace only the legend with the text "[WORD]" in the same font, size and position.` Use quality medium and size `source`.
- **Transparent variant:** the same JSON with `background=transparent` and "isolated" in the description.

**D1 chrome toy template (4.6, plain language):** `A single [OBJECT] reimagined as an inflated soft designer vinyl toy, rounded puffy proportions, rendered in flawless mirror liquid chrome. Centered, fills 70% of a square frame, 3/4 front view from 15 degrees above, 85mm product look. Studio softbox reflections, cobalt blue reflection from the left, thin red rim light from the right. Pure black background, soft contact shadow. No text, no logos.`
- Example 1: [OBJECT] = "padlock with a chunky rounded shackle".
- Example 2: [OBJECT] = "classic lightbulb with a puffy glass bulb".
- Refs: after the first approved toy, pass it as an extra reference (image 2) and say "match the material and lighting of image 2". Ideogram is not the first choice for D1.

**D3 cobalt aura (4.6 at 4K for desktop; or 4.0 at 23:9):** `Abstract background: a soft blurred field of deep cobalt blue glowing out of pure black, a thin warm red glow along the lower right edge, fine film grain, no objects, no text, smooth gradients, lots of empty dark space in the center.` Use size 3584x1536 (about 21:9) and 1152x2048 (9:16). No refs.

**D5 one object, many skins (4.6 edit):** generate the base, for example `a chunky rounded desktop folder icon as a physical 3D object, [MATERIAL], same camera and lighting as above, pure black background`. Then pass the approved folder as image 1: `Keep the exact folder shape, camera, lighting and background. Change only the material to [MATERIAL: clear acrylic / pavé rhinestones / short cobalt fur / mirror chrome].`

**Two-style hero line:** composite the separate assets in Figma rather than generating one scene. To test a single generation anyway, use JSON with three `obj` bboxes left to right: the chrome [OBJECT], a chrome "+" sign and the keycap with `text` "[WORD_A]". Attach the approved toy and the approved keycap as images 1 and 2.

## 11. Sources (Ideogram)
- https://ideogram.ai/models/4.6/ (release date 2026-11-19; accessed 2026-12-17)
- https://ideogram.ai/news/ideogram-4.0/ (2026-06-03)
- https://developer.ideogram.ai/v2/ideogram-api/models (prices as of 2026-11-15)
- https://developer.ideogram.ai/v2/api-reference/images/generate/ideogram-4-6.md (undated, accessed 2026-12-17)
- https://developer.ideogram.ai/v2/api-reference/images/generate/ideogram-3.md (undated, accessed 2026-12-17)
- https://developer.ideogram.ai/v2/ideogram-api/rate-limits.md and https://developer.ideogram.ai/ (undated, accessed 2026-12-17)
- https://docs.ideogram.ai/create/models.md, /create/style-reference.md, /create/transparent-backgrounds.md, /create/custom-models.md, /prompting/json-prompting.md, /prompting/text-in-images.md, /prompting/fix-common-problems.md, /help/files-and-limits.md (undated, accessed 2026-12-17)
- https://docs.ideogram.ai/plans-and-billing/available-plans.md (prices verified 2026-10-15; app costs 2026-11-15)
- https://ideogram.ai/features/styles/ (undated, accessed 2026-12-17)
- https://ideogram.ai/blog/ai-logo-spelling-test/ (2026-12-15)
- https://docs.flora.ai/models/image-models (undated, accessed 2026-12-17)
- Weave catalog: /tmp/claude-0/s/193833346581/scratchpad/research/weave-live.md (queried 2026-12-17)


# Part B: Recraft

## 1. Verdict
**Include for a specific job: locking one style across the object set.** Recraft V4 Styles builds a reusable `style_id` from 1 to 10 images with no training. With `style_match: precise` it holds the rendering technique, color, texture, composition and lighting. A style costs $0.005 once and each image $0.035, so it is the cheapest true style lock researched here. It is weaker for the keycap job:
- Recraft has no native transparent output; you must remove the background afterwards.
- V4 has no negative prompt.
- Its text claims are softer than Ideogram's.
- Weave lacks V4 Styles, so use FLORA or the API.

## 2. Identity and versions
Release history from the Recraft models overview:

| Release | What shipped |
| --- | --- |
| February 2026 | V4 |
| 2026-05-14 | V4.1, the current default and flagship, with Pro, Vector and Utility variants |
| August 2026 | V4 Styles, a dedicated style-consistency line: standard, Pro, Vector and Pro Vector |
| September 2026 | V4.1 Flash |
| November 2026 | V4.1 Flash V2 (no styles) |

V3 and V2 are still offered. Weave's "Recraft 4.1" and "4.1 Vector" are the current flagship. The newest generation model is V4.1 Flash V2, but it is a speed tier.

## 3. Access and cost
- **Where:** Recraft Studio, the API (OpenAI-compatible), the MCP server, FLORA and fal.
  - FLORA lists V4, V4 Pro, V4 Styles, V4 Styles Pro, V4.1 (with Pro, Utility and Flash), Vector variants and V3.
  - fal hosts V4 Styles at $0.035 per image.
  - Weave lists 4.1 (18 cr), 4.1 Vector (25 cr), V4 (33 cr) and V3 (4 cr). It does not list V4 Styles.
- **API price per image:**

  | Model | Price |
  | --- | --- |
  | V4.1 | $0.035 |
  | V4.1 Pro (2K) | $0.21 |
  | V4.1 Vector | $0.08 |
  | V4 Styles | $0.035 |
  | V4 Styles Pro | $0.10 |
  | V4 Styles Vector | $0.05 |
  | V4 Styles Pro Vector | $0.12 |
  | V3 | $0.04 |

- **Extras:** creating a style costs $0.005. Background removal costs $0.01, crisp upscale $0.004 and inpainting $0.04 (V3 only).
- **Studio plans:**
  - Basic: $12 a month for 1,000 credits.
  - Pro: from $20 a month for 2,000 credits.
  - Teams: from $22 a month, with shared custom styles.
  - Paid plans give commercial rights while you are subscribed; free-plan images are owned by Recraft.
- **Rate limits:** 100 images per minute and 5 requests per second per user. Image URLs last about 24 hours.

## 4. Prompt grammar
- Use natural descriptive sentences, up to 10,000 characters on V4 and later (1,000 on V3 and V2).
- Recraft's V4 guide describes two modes:
  - Short prompts put the model in "interpretive" mode.
  - Structured long prompts give "architectural control" when you specify composition, lighting, material, typography hierarchy and text placement.
- Put all required text in quotation marks and describe the typographic system, not just the phrase.
- **Negative prompt:** V2 and V3 only. The Studio tip is to write "apples", not "no apples".
- **V4 Styles parameters:** `prompt`, `style_id` or references, `style_match`, `size`, `n` (1 to 6), `random_seed`, `controls.colors` (up to 10 RGB values, with optional weights) and `controls.background_color`.
- **Not supported on V4 or V4 Styles:** `negative_prompt`, curated `style`, `text_layout` and `artistic_level`.

## 5. Reference images
- **V4 Styles:** 1 to 10 references (PNG, JPG or WEBP; under 20 MB each and 64 MB total). Pass them as `style_reference_urls` or `style_references` on generation, or create the style once with `POST /v1/styles`.
- **Weighting:** `image_weights` sets one weight per image. In Studio, percentage sliders do the same.
- **`style_match`:**
  - `flexible` (the default) matches the general vibe.
  - `precise` follows the rendering technique, color, composition and lighting meticulously.
- **Reference mix:** a single reference is enough. Similar references sharpen the match; varied ones widen it.
- **Model binding:** a style only works with the model it was created for. V4 and V4.1 also accept styles; V4.1 Flash V2 does not.
- **Subject consistency:** there is no subject reference in the API generate call. Studio's Asset Library saves characters or products (up to 10 images) to reference with @.

## 6. Consistency and edit features
- A persistent `style_id` is the main lock. `random_seed` is also available.
- **Image-to-image** has a `strength` control and works on V3, V4 and V4.1.
- **Inpainting, outpainting and background replacement** work only on V3.
- Studio has Vary, Remix and the Asset Library. There is no LoRA or fine-tune; styles replace training.
- Recraft reports that in a vendor-cited, third-party-judged blind test, V4 Styles Precise won 91.6% of matchups against GPT Image 2 High, Nano Banana Pro and others (vendor claim).

## 7. Text rendering
- Recraft says V4 "works with text predictably" and "handles text better than most", and that V4.1 Flash V2 is "better with text". No numeric spelling benchmark was found.
- V3 has `text_layout`: one word per item with a bounding box. It only accepts uppercase Latin letters, digits and basic punctuation, which suits single-word all-caps keycap legends but loses V4 quality.
- Failure modes are not documented beyond these limits. For keycaps, judge Recraft as a fallback to Ideogram (INFERENCE).

## 8. Backgrounds
- There is no transparent generation parameter in the generate API.
- `controls.background_color` steers toward a solid color, for example [0,0,0].
- Transparency comes from `POST /v1/images/removeBackground` ($0.01) or Remove background in Studio. Studio's version works best at about 1024px on the smaller side and downscales larger images.
- Vector variants output SVG, which suits flat graphics but not mirror chrome.

## 9. Resolution, aspect ratios and limits
- **1K models:** for example 1024x1024 or 1344x768 (16:9).
- **Pro models (2K):** for example 2048x2048, 2688x1536 (16:9) and 1536x2688 (9:16).
- **Ratios:** 14 options from 2:1 to 1:2. There is no 21:9, so crop from 2:1 for the wide hero.
- **Per request:** 1 to 6 images.
- **Edit input limits:** under 20 MB, max side 4096px.

## 10. Prompts in Recraft's dialect (UNTESTED)

**Style setup (do once):** pick 3 to 6 references in one look. Use your own approved renders, or board images used only as style input. The IP rule still applies: do not reproduce those pieces. Create the style with `POST /v1/styles` (`model: recraftv4_styles_pro`, `match: precise`). Save the `style_id`, then generate every object with it and `controls.background_color` set to [0,0,0].

**D1 chrome toy (V4 Styles Pro, `style_id` CHROME, precise, 1:1):** `A single [OBJECT] as an inflated, puffy designer toy with soft rounded proportions, rendered in mirror liquid chrome. Centered, filling 70% of the frame, 3/4 front view from 15 degrees above, 85mm product look. Soft studio softbox reflections, cobalt blue reflection from the left, thin red rim light from the right, soft contact shadow, pure black background. No text, no logos.`
- Example 1: "a padlock with a chunky rounded shackle".
- Example 2: "a lightbulb with a puffy glass bulb and a ribbed chrome base".
- Refs: the CHROME style from 3 to 6 approved chrome toy renders, weighted toward the best one.

**D2 keycap (V4.1 Pro, or V4 Styles Pro with a KEYCAP style, 1:1):** `Product photo of one oversized mechanical keyboard keycap in polished mirror chrome on a pure black background. On its top face, a crisp printed legend reads "[WORD]" in bold geometric all-caps sans serif, matte white ink, centered, perfectly legible. 3/4 view from 15 degrees above, cobalt reflection left, thin red rim right, soft contact shadow.`
- Fallback: V3 with `text_layout` `[{"text":"[WORD]","bbox":[[0.3,0.43],[0.7,0.43],[0.7,0.57],[0.3,0.57]]}]` and `negative_prompt` "blurry letters, extra characters".

**D3 cobalt aura (V4.1 Pro, 2:1 then crop to 21:9; 9:16 for mobile):** `Abstract hero background: a soft out-of-focus field of deep cobalt blue light glowing from pure black, a thin warm red glow along the lower right edge, fine film grain, smooth gradients, empty dark center, no objects, no text.` Set `controls.colors` to [[0,0,0],[31,63,255],[225,6,0]].

**D5 one object, many skins (V4 Styles Pro, same LIGHTING style, precise):** `A chunky rounded desktop folder icon as a physical 3D object made of [MATERIAL], same centered 3/4 view, pure black background, cobalt reflection left, red rim right.` Swap [MATERIAL] between clear acrylic, pavé rhinestones and short cobalt fur. Optional: reshape with `imageToImage` from the approved folder at strength 0.5 (INFERENCE value).

**Two-style hero line:** generate the objects with the CHROME style and the keycaps with the KEYCAP style, both created with the same lighting refs. Then assemble [OBJECT] + [KEYCAP "WORD"] = [WORD_A] in Figma over the D3 background.

## 11. Sources (Recraft)
- https://www.recraft.ai/docs/api-reference/models/overview.md (release history; undated, accessed 2026-12-17)
- https://www.recraft.ai/docs/recraft-models/recraft-v4-1.md (V4.1 released 2026-05-14)
- https://www.recraft.ai/docs/api-reference/models/recraft-v4-styles.md (V4 Styles, August 2026)
- https://www.recraft.ai/docs/api-reference/agents.md, /api-reference/appendix.md, /api-reference/styles.md (undated, accessed 2026-12-17)
- https://www.recraft.ai/docs/recraft-models/introduction.md (undated, accessed 2026-12-17)
- https://www.recraft.ai/docs/prompt-engineering-guide/prompting-with-recraft-v4.md (undated, accessed 2026-12-17)
- https://www.recraft.ai/docs/recraft-studio/styles/custom-styles/how-to-create-a-custom-style.md, /image-editing/background-tools.md, /image-generation/working-with-text-and-prompts/negative-prompts.md, /adding-text-to-an-image.md, /best-practices/character-consistency.md (undated, accessed 2026-12-17)
- https://www.recraft.ai/docs/plans-and-billing/paid-plans and https://www.recraft.ai/pricing (undated, accessed 2026-12-17)
- https://fal.ai/models/recraft/v4/style/text-to-image/llms.txt (undated, accessed 2026-12-17)
- https://docs.flora.ai/models/image-models (undated, accessed 2026-12-17)


# Head-to-head for the keycap job
1. **Legible words:** Ideogram 4.6 wins. It has a dedicated JSON `text` element with a bbox and a published 40/40 spelling test; Recraft offers only qualitative text claims.
2. **Same look across all keys:** Recraft V4 Styles locks style better (`style_id`, precise). Ideogram holds a set by editing from one approved keycap (5 refs, Precise Edit).
3. **Isolation:** Ideogram 4.6 returns alpha natively. Recraft needs a $0.01 background removal pass.
4. **Cost per key at 2K:** Ideogram 4.6 costs $0.06 (medium) to $0.10 (high). Recraft V4 Styles Pro costs $0.10 and V4.1 Pro $0.21.
5. **Recommendation:** make the keycaps in Ideogram 4.6 by editing from one master key. Use Recraft V4 Styles (via FLORA or the API, since Weave lacks it) to lock the chrome toy objects.
