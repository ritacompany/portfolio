# OpenAI GPT Image family (as of 2026-12-17)

## 1. Verdict

INCLUDE, mainly for two jobs: (a) D2 keycap words and other "type as object" pieces, where OpenAI's quoted-text prompting is the best-documented text control in this family; (b) final isolated objects, because `background="transparent"` returns a real alpha channel (PNG/WebP) that drops straight onto the dark hero. Use **GPT-Image-2.6 Sunburst** (newest, released 2026-11-04) for finals and **2.6 Flare** for exploration. It is weaker as the single "style lock" engine: OpenAI says consistency of recurring brand elements is still imperfect, and there are no seeds or style training. Consistency has to come from reusing one approved hero object as reference image 1 on every call.

## 2. Identity and versions

| Model ID | Released | Status 2026-12 |
|---|---|---|
| `gpt-image-2.6-sunburst` | 2026-11-04 | **Latest** (label on model page). Base model, "detailed visual work" |
| `gpt-image-2.6-flare` | 2026-11-04 | Latest. Small, fast model, "fast iteration" |
| `gpt-image-2.5-sunburst` (snapshot `gpt-image-2.5-sunburst-2026-09-08`) | 2026-09-08 | Current, previous gen |
| `gpt-image-2.5-flare` | 2026-09-08 | Current, previous gen |
| `gpt-image-2` (snapshot `gpt-image-2-2026-04-21`) | 2026-04-21 | Still priced; OpenRouter (third party) lists retirement 2027-02-10, not confirmed on OpenAI |
| `gpt-image-1.5` (`gpt-image-1.5-2025-12-16`) | 2025-12-16 | Shut down 2026-12-01; OpenAI points to 2.6 Sunburst or Flare |
| `gpt-image-1` | 2025 | Shut down 2026-10-23 |

**What Figma's "gpt-image-2.5-flare" and "gpt-image-2.5-sunburst" are:** the two September 2026 variants of GPT Image 2.5, both real OpenAI API model IDs. OpenAI: Flare is "the default choice for most applications," higher quality than GPT-Image-2 at 50% lower latency; Sunburst "offers an extra level of precision for detailed creative work with longer generation times." The prompting guide calls Flare the "small model, optimized for speed" and Sunburst the "base model, optimized for quality." Version 2.6 keeps the same split and adds a `complexity` parameter, SVG output, animated GIF output and markup-guided edits (changelog 2026-11-04).

Figma surfaces (live catalog, 2026-12-17): Figma's `generate_image` exposes gpt-image-2.5-flare (default) and gpt-image-2.5-sunburst; Figma Weave has nodes "GPT Image 2.6" and "GPT Image 2.5", each with a Flare/Sunburst variant dropdown, plus a legacy "ChatGPT Images 2.0" node. So inside Figma's built-in tool you get 2.5, not 2.6; Weave gives 2.6.

## 3. Access and cost

- **ChatGPT:** Images 2.5 is "available to all ChatGPT, ChatGPT Work, and Codex users across desktop, mobile, and web" (OpenAI, 2026-09-08). I found no openai.com announcement page for Images 2.6 (URL 404); third parties say 2.6 shipped in ChatGPT and Codex on 2026-11-04. INFERENCE: ChatGPT now runs 2.6. OpenAI publishes no fixed images-per-day number; Free is "limited" (help.openai.com). ChatGPT exposes no background, quality, size or seed control, so use the API or a canvas tool for production assets.
- **API:** Images API `v1/images/generations` and `v1/images/edits`; 2.5 also supports Batch. 2.6 model pages mark the Responses API as not supported; the 2.5 page is internally inconsistent on Responses. Organization Verification may be required.
- **Price (all 2.x models share token rates):** text in $5/1M, image in $8/1M, cached image in $2/1M, image out $30/1M; Batch is half. OpenAI publishes per-image costs only for GPT-Image-2: 1024x1024 low $0.006, medium $0.053, high $0.211. For 2.5 fal measured 1024x1024 text-to-image low $0.006, medium $0.013, high $0.053; edits with one 1024 ref low $0.014, medium $0.022, high $0.061; 3840x2160 high $0.100. xhigh and max cost more; no published figure (Apidog estimates max near $0.21). Third parties say 2.6 costs the same as 2.5 and edits cost more than generation.
- **Rate limits (2.5 Sunburst page):** Free API tier not supported; Build 20 images/min, Launch 150, Grow 250. 2.6 pages give no numbers.
- **Figma Weave credits (live catalog, 2026-12-17):** GPT Image 2.6 node about 2 credits per run; GPT Image 2.5 node about 8; ChatGPT Images 2.0 about 9.
- **Other hosts:** fal, Runware, Comfy, Vercel AI Gateway, OpenRouter, Leonardo, Higgsfield, Picsart. No primary source found confirming FLORA lists 2.5 or 2.6; check FLORA's model picker.
- **Weave caveat (live catalog):** the 2.6 node exposes quality only up to `high`, output png/jpeg/webp/gif (no SVG) and "Reasoning Effort" low/medium/high (INFERENCE: this maps to OpenAI's `complexity`). The 2.5 node exposes `xhigh` and `max` plus a mask input. For max-quality finals inside Weave use the 2.5 Sunburst node, or call the API directly for 2.6 at xhigh/max.

## 4. Prompt grammar

- Natural-language, spec-like paragraphs, not tags. OpenAI: "Start with the image you need, then describe the subject, composition, style, and constraints."
- Exact text: "Put required wording in quotes and describe its position and typography," "Ask for no extra text," and use blocks like `Include ONLY this text (verbatim): "..."`.
- No negative-prompt parameter. Write exclusions as sentences ("Do not add new elements or text," "no logos or watermarks"); OpenAI's own examples do this.
- Edits: "state what should change and what must stay the same," one change per turn, end with "Do not change anything else."
- Parameters (2.6): `quality` auto/low/medium/high/xhigh/max (controls fine detail such as small lettering); `complexity` low/medium/high (planning before rendering; default high; lower for focused edits; high helps dense text and layout but "can add latency and unwanted changes"); `size`; `background` auto/opaque/transparent; `output_format` png/jpeg/webp plus svg/gif; `n`; `moderation` auto/low; `partial_images` 0 to 3.
- Handles poorly (OpenAI limitations): text rendering, recurring character or brand consistency and precise layout "can still be imperfect"; complex prompts can take up to 2 minutes; drift across repeated edits.

## 5. Reference images

- Passed as multiple images on the edits endpoint (multipart, or JSON with URL or file_id). OpenAI docs show four in an example and state no maximum; Figma Weave (live catalog, 2026-12-17) and fal both cap at **16**.
- No numeric style or subject weight. Control is by text: number each image and give it one role. OpenAI: "Assign the reference image a specific role: its palette, texture, or visual medium. Describe the new subject separately."
- `input_fidelity`: omit on GPT-Image-2 and 2.6 ("Image inputs are always processed at high fidelity"; 2.6 guide: "Omit `input_fidelity` on image edits"). It only mattered for gpt-image-1 and 1.5, now shut down.
- Behaviour: high-fidelity inputs mean a strong reference dominates; to borrow only material say "use image 1 for material and lighting only; do not copy its shape."

## 6. Consistency and edit features

- **Seeds:** Not found in primary sources.
- **Fine-tune, LoRA, style training:** not supported (fine-tuning endpoint listed as unsupported on model pages).
- **Multi-turn edit:** in ChatGPT, and via the Responses image tool with `previous_response_id` where supported. The 2.5 announcement says earlier changes are "more likely to persist" across a conversation.
- **Mask inpaint:** mask must match the image's format and size, include an alpha channel, be under 50 MB and applies to the first input image; it is "prompt-based guidance," so exact shape is not guaranteed. Exposed on the Weave 2.5 node.
- **Markup edits (2.5 and 2.6, Images API only):** draw on a transparent PNG overlay the size of image 1 (max 16,777,216 px, 50 MB); do not combine with `mask`.
- **Pixel-locked regions:** OpenAI says composite the approved edit back into the original.
- **Object consistency plan:** approve one chrome object, then pass it as image 1 (role: material, lighting, camera) on every new object and repeat the style constraints verbatim, as OpenAI recommends for recurring characters.

## 7. Text rendering

Best-documented text control in this comparison: quoted verbatim text, typography and position described, `quality` high or above for small lettering, `complexity` high. For one short word per keycap this should be dependable at high or xhigh (INFERENCE). Likely failure modes, from OpenAI's limitation list plus INFERENCE: doubled or extra glyphs, stray legends on neighbouring keys, letters warped on the curved keycap top and drift when re-editing. Mitigations: one keycap per image, "no other characters on any key," all caps, words under about 10 letters, check spelling on every output and reroll rather than edit a wrong letter.

## 8. Backgrounds

- Native alpha: `background="transparent"` with `output_format` `png` or `webp` (not jpeg). Preview for gpt-image-2 from 2026-08-20; standard parameter on 2.5 and 2.6. SVG output also supports transparency.
- OpenAI: "Request both an isolated subject in the prompt and `background="transparent"`"; "A drawn checkerboard is not transparency"; repeat the transparency requirement on later edits.
- Chrome caveat (INFERENCE): mirror chrome reflects its surroundings, so with alpha output the reflections are invented; describe the softbox, cobalt and red sources explicitly. Contact shadows are usually lost with alpha; add shadows in the site or in Figma.
- Alternative: generate `opaque` on pure #000 and key out, or run background removal in Figma or Weave if reflective edges fringe.

## 9. Resolution, aspect ratios and limits

- Presets 1024x1024, 1536x1024, 1024x1536; custom `WIDTHxHEIGHT` in multiples of 16, ratio between 1:3 and 3:1, longest edge 3840, total pixels 655,360 to 8,294,400. On 2.5, above 2560x1440 is experimental.
- So 21:9 works: e.g. 3360x1440. 16:9: 2560x1440 or 3840x2160. 9:16: 1440x2560.
- Moderation: `moderation` auto (default) or low; blocks return `moderation_blocked` with stage and coarse category. Outputs carry C2PA metadata and, since 2.5, SynthID invisible watermarking. Avoid real logos and existing characters (IP rule).

## 10. Prompts in this model's dialect (UNTESTED)

Settings for finals: `model=gpt-image-2.6-sunburst`, `quality=high` (try `xhigh` for keycaps), `complexity=high`, `size=1024x1024`, `background=transparent`, `output_format=png`. Explore with `gpt-image-2.6-flare`, `quality=medium`, `n=4`.

**D1 Chrome toys, base template**
```
Create a single product-style render of a [OBJECT], reimagined as an inflated, soft, toy-like version of itself: rounded puffy volumes, pillowy seams, slightly chunky proportions like a designer vinyl toy.
Material: flawless mirror liquid chrome, highly reflective, with soft studio softbox reflections, a cobalt blue key reflection from the left and a thin red rim light from the right.
Camera: 3/4 front view, about 15 degrees above, 85mm product lens look. The object is centered and fills about 70% of a square frame.
Background: isolated object on a fully transparent background.
Do not add text, logos, faces, characters or any extra objects.
```
Example A: `[OBJECT]` = "padlock with a curved shackle". Example B: `[OBJECT]` = "classic pear-shaped lightbulb with a screw base".
Ref plan: first run, no refs. After approval, every later call uses edits with image 1 = approved chrome object and this prefix: "Image 1 is the style reference: match its chrome material, lighting colors, camera angle, scale in frame and inflated toy proportions exactly. Do not copy its shape. Create a new object:" followed by the template. Optional image 2 = a board image for palette only (style descriptors only, never copy the piece).

**D2 Keycap**
```
Create a single photoreal mechanical keyboard keycap, isolated, 3/4 front view from about 15 degrees above, centered, filling about 70% of a square frame.
Keycap: glossy black ABS with a slightly sculpted top and soft studio reflections, cobalt blue reflection from the left, thin red rim light from the right.
Legend text on the top face (EXACT, verbatim, no extra characters): "[WORD]"
Typography: bold geometric sans-serif, all caps, white, centered on the top face, perfectly legible, appearing once.
Background: fully transparent. No other keys, no other text, letters or symbols anywhere.
```
Two-style variant: replace the material line with "keycap body in mirror liquid chrome; legend engraved and filled with white."
Ref plan: image 1 = approved D1 chrome object (role: lighting and reflections only).

**D3 Cobalt aura hero background** (`background=opaque`, `complexity=low`, sizes 3360x1440 and 1440x2560)
```
Create an abstract website hero background: a soft blurred field of deep cobalt blue glowing out of near-black, like an out-of-focus light aura. Along the right edge and the lower edge, a thin warm red glow bleeds in. Smooth gradients with fine film grain across the whole image. Darker toward the edges so objects can sit in the center. No objects, no shapes, no text, no hard lines.
```
Ref plan: none, or image 1 = a board aura image with role "color and blur character only."

**D5 One object, many skins** (`complexity=low`)
```
Image 1 is the master object. Keep its silhouette, proportions, camera angle, scale and lighting exactly the same. Change only the surface material to: [MATERIAL, e.g. clear acrylic with internal refractions / pavé rhinestones covering every surface / short dense cobalt fur].
Background: fully transparent. Do not add text, logos or extra objects. Do not change anything else.
```
Ref plan: image 1 = the approved chrome folder icon (or other silhouette) made with the D1 template. Composite if edges drift.

**Two-style combined hero line** (for a mood frame; for production composite separate transparent assets in Figma)
```
Create a wide hero composition on a pure black background. Left to right in one horizontal row with even spacing: the object from image 1, a chrome plus sign, the keycap from image 2, an equals sign, and a black keycap with the legend (EXACT, verbatim): "[WORD_A]".
Match the chrome material, cobalt left light and red right rim light of image 1 on every element. Same camera height for all items. Soft subtle contact shadows. No other text.
```
Settings: `size=3360x1440`, `background=opaque`, `quality=xhigh`. Ref plan: image 1 = approved chrome object (role: object and material); image 2 = approved keycap (role: keycap shape and typography).

## 11. Sources

- OpenAI API changelog (entries 2026-01-09 to 2026-11-04): https://developers.openai.com/api/docs/changelog (accessed 2026-12-17)
- Models index: https://developers.openai.com/api/docs/models (undated, accessed 2026-12-17)
- GPT-Image-2.6 Sunburst: https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst (undated, accessed 2026-12-17)
- GPT-Image-2.6 Flare: https://developers.openai.com/api/docs/models/gpt-image-2.6-flare (undated, accessed 2026-12-17)
- GPT-Image-2.5 Sunburst (snapshot 2026-09-08, rate limits): https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst (accessed 2026-12-17)
- gpt-image-1.5 shutdown: https://developers.openai.com/api/docs/models/gpt-image-1.5 (accessed 2026-12-17)
- GPT Image 2: https://developers.openai.com/api/docs/models/gpt-image-2 (accessed 2026-12-17)
- Image generation guide: https://developers.openai.com/api/docs/guides/image-generation (undated, accessed 2026-12-17)
- Image prompting guide: https://developers.openai.com/api/docs/guides/image-prompting (undated, accessed 2026-12-17)
- Pricing: https://developers.openai.com/api/docs/pricing (accessed 2026-12-17)
- Introducing ChatGPT Images 2.5: https://openai.com/index/introducing-chatgpt-images-2-5/ (2026-09-08)
- ChatGPT Images 2.5 system card: https://deploymentsafety.openai.com/chatgpt-images-2-5 (2026-09-08)
- ChatGPT Free tier FAQ: https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq (accessed 2026-12-17)
- GPT Image 2 launch (OpenAI community): https://community.openai.com/t/introducing-gpt-image-2-available-today-in-the-api-and-codex/1379479 (2026-04-21)
- Figma Weave and Figma generate_image model list: live catalog, 2026-12-17 (via Figma MCP; see research/weave-live.md)
- Third party, fal per-image prices and 16-ref limit: https://fal.ai/gpt-image-2.5 (updated 2026-09-10)
- Third party, OpenRouter gpt-image-2 retirement date: https://openrouter.ai/openai/gpt-image-2/api (accessed 2026-12-17)
- Third party, Figma forum Sunburst report: https://forum.figma.com/share-your-feedback-26/figma-image-generator-problem-58172 (accessed 2026-12-17)
