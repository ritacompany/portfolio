# Midjourney (V9, December 2026)

Notation: parameters are written bare (`sref`, `ar 1:1`) because the house style bans double hyphens. Type each with Midjourney's two-hyphen prefix.

Source caveat: docs.midjourney.com returned 403 and updates.midjourney.com showed only a landing gate. "Official (via search index)" means a search extract of an official page, not a full read. Verify ⚠ items in the app.

## 1. Verdict

**Include for a specific job: style discovery and style locking, not the main production tool.** Midjourney is the fastest way to find and freeze an aesthetic for D1 (chrome toys) and D3 (cobalt aura). Its style tools (image `sref`, `sw`, moodboards, personalization `p`, `seed`) still have no equal elsewhere. The weaknesses all matter here. It is not in FLORA, it has no official public API, it has no native transparent output, and keycap text (D2) is less reliable than in text-strong models. Use it to make 3 to 6 "hero style plates". Export them as reference images for the production model in FLORA. Optionally, also render the chrome objects themselves in Midjourney and cut them out.

## 2. Identity and versions

- **V9: current default since 2026-12-09.** Midjourney's help centre (official, via search index) calls it "our new default model, focused on understanding your prompts, bringing out detail, and creativity". Third-party reports (aibacon.net, powerfulai.tools, 2026-12-10) list what is new:
  - prompts up to 4x longer than V8.2
  - more reliable text rendering
  - Thinking mode (`thinking`)
  - a 4K upscaler that replaces Subtle and Creative
  - live previews while typing
  - one-way tiling (`tile x`, `tile y`)
- **Edits on V9 images run through the V8.2 Edit Model** and come back as V8.2 images (third party, same sources). You can roll back with `v 8.2`, and the old UI is at legacy.midjourney.com.
- **V8.2: default from 2026-07-24 to 2026-12-08** (official Version page, via search index). Its focus was aesthetics, image quality and Personalization.
- **V8.2 Edit Model: opened to all users on 2026-08-27** (alphasignal.ai, 2026-09-24). Official docs (via search index) say it **replaces Omni Reference, Character Reference and Retexture**. It takes up to 4 reference images.
- **V8.1:** released on midjourney.com 2026-04-30 and later made the default over V7 (official update post titles; dates per itechguides).
- **V8 alpha:** 2026-03-17 (official post "V8 Alpha", archived on gwern.net). The post promised "full backwards compatibility with V7 profiles/moodboards/srefs", as quoted by blakecrosley.com.
- **Omni Reference (`oref`, `ow`) is V7 only.** The official Omni Reference article (via search index) says "when using V8.X, use the Edit Model instead". The brief named `oref`, but on the current model the Edit Model does that job.

## 3. Access and cost

- **Where:** midjourney.com web app and Discord only.
- **No official public API.** Midjourney floated an enterprise API inquiry in 2025, but no 2026 source shows one shipped (multiple third parties, latest dated 2026-08-18). Paid "Midjourney APIs" are unofficial wrappers. Third parties report the ToS bans automated access, so wrappers risk a ban. **Do not use them.**
- **Not in FLORA (verified as far as possible).**
  - FLORA's 2026-06-17 article lists Midjourney as a separate tool with its own pricing. It names only Nano Banana Pro, FLUX, Recraft and Stable Diffusion as runnable on its canvas.
  - FLORA's API docs model example is `t2i-flux-2-pro`. Midjourney is never named.
  - INFERENCE: without an API, FLORA cannot host it. The same holds for Figma Weave, Krea, fal and Replicate.
- **Plans** (powerfulai.tools and rareconnections.io, 2026-12; matches the long-standing official plan grid):

  - Basic: $10 a month ($8 annual), 3.3 h Fast GPU, no unlimited Relax
  - Standard: $30 ($24 annual), 15 h Fast, unlimited Relax
  - Pro: $60 ($48 annual), 30 h Fast, unlimited Relax, Stealth
  - Mega: $120 ($96 annual), 60 h Fast, unlimited Relax, Stealth

- No free trial. Lapsed subscribers got 25 free V9 generations at launch (Midjourney on X, via aibacon).
- **Cost per image** (third party): V9 HD about 2.0 GPU min, against 1.3 for V8.2. A 4K upscale is about 2.5 min. Standard (15 h) therefore gives roughly 450 V9 HD images in Fast mode, or unlimited in Relax (INFERENCE from the figures).
- **Commercial use** (ToS effective 2026-05-27 per the official ToS header; details from third parties):
  - Paid users own their outputs.
  - A company or employee with more than $1M annual revenue must be on Pro or Mega.
  - Stealth mode (private generations) is Pro and Mega only.
  - Free-trial images are CC BY-NC.
  - **Recommendation:** for a personal portfolio, Standard is enough. Choose Pro only if Chadwick does not want the work-in-progress visible in the public gallery.

## 4. Prompt grammar

- **Write natural, descriptive sentences in V8 and V9.** V9 accepts much longer prompts, and Midjourney's docs advise putting text to render in "quotation marks". Write subject first, then material and lighting, then camera and background, with parameters last.
- **Negatives:** `no` takes comma-separated words. "No X" phrased in the prompt body is unreliable.
- **Multi-prompts and `::` weights:** do not work on V7 or later (rareconnections cheat sheet).
- **Key parameters:**

  - `ar`: default 1:1, max 14:1 (4:1 with HD)
  - `stylize` (`s`): 0 to 1000, default 100; `raw` reduces house style (good for product looks)
  - `seed`: 0 to 4294967295; `exp`: 0 to 100
  - `hd` (native about 2048 px), `draft`, `thinking` (V9), `tile x` / `tile y`
  - `sref`, `sw`, `sv`, `p`: see section 5
  - Not available: `q` on V8.x; `cref` and `oref` on V8 or later

- **Handles poorly:**
  - exact counts and layouts of many objects in one frame
  - reliable small text
  - INFERENCE from long-standing behaviour: pure #000 backgrounds tend to pick up floor reflections and vignettes unless you push them

## 5. Reference images

- **Style reference (`sref`).** Takes image URLs, a numeric style code or `sref random`; `sw` 0 to 1000 (default 100) sets the strength.
  - Official (via search index): sref can be combined with image prompts and the Edit Model's references.
  - Third party: V8 and V9 use style system `sv 7`, "about 4x faster and 4x cheaper", and V9 keeps srefs unchanged.
  - **Numeric codes are version-bound** (blakecrosley.com, 2026-08-04): the same code can drift when the version changes. **Image-URL srefs are durable.** Always save the source image next to any code you adopt.
- **Moodboards and personalization (`p`):**
  - A moodboard is a set of uploaded images that becomes a profile ID. Personalization is built from your image rankings.
  - Official V7-era docs say moodboards work on V6+ but **cannot be used with `sv` or `sw`** ⚠. Third parties say moodboards and srefs "compose" under `sv 7`. Test this.
  - V9 keeps moodboards and personalization (third party).
- **Image prompt:** an image URL at the start of the prompt guides composition and content.
- **Edit Model** (V8.2, also used for V9 images): instruction-based edits plus up to 4 reference images. It does what oref, cref and Retexture used to do (place this object, keep this character, restyle this image). Inpainting on HD images drops to SD and needs an upscale after.
- **IP note:** do not upload the 163 Pinterest images as a moodboard. They are other people's work, and with the Fast and gallery defaults they become your training signal and are publicly visible. Build the look from text, then make a moodboard only from Midjourney outputs you generated and like.

## 6. Consistency and edit features

- **`seed`:** with the same prompt, parameters and version, you get near-identical grids. Changing only the [OBJECT] word with the same seed keeps lighting and camera closer (INFERENCE, long-standing behaviour).
- **Style lock stack, strongest to weakest (recommended):**
  1. 1 to 3 of your own Midjourney "hero plates" as image `sref`, with `sw` 200 to 400
  2. a moodboard built from your own outputs as `p`
  3. a fixed seed
  4. the fixed style-bible sentence
- **Editor** (official docs, via search index): Smart Select, Erase Selection, Erase Background and Retexture. On V8 and later these are folded into the Edit Model, with targeted inpainting and outpainting.
- **No fine-tuning or LoRA.** Personalization profiles and moodboards are the substitute.
- **Character or object consistency:** use the Edit Model with up to 4 refs. There is no cref or oref on V8 or later.

## 7. Text rendering

- **Better, but not production-safe for D2.** Midjourney says V8.x text works best in quotes and still may need rerolls or design-app finishing (search extract of official docs). V9 is reported as "more reliable", including paragraphs (third party, 2026-12; untested here).
- Single short words of 4 to 8 letters on a keycap legend are plausible.
- **Expected failures** (INFERENCE):
  - letter swaps on unusual words
  - legends that warp with keycap curvature
  - extra stray glyphs on neighbouring keys
  - inconsistent font between objects
- **Recommendation:** generate blank keycaps in Midjourney for style, then set the word as real type in Figma, or use a text-strong model in FLORA for D2.

## 8. Backgrounds

- **No native transparent PNG output** found in any 2026 source. Treat it as unsupported.
- The Editor has **Erase Background** (official, via search index). Third parties say erased areas download as transparency. ⚠ Verify; edges on chrome reflections will need checking.
- **Practical route:** prompt "isolated on a seamless pure black background, no floor, no horizon". Then cut out with Photoshop Remove Background, FLORA's background-removal node, or Figma's remove background. For a dark site, keeping the black plate and using screen or lighten blending also works.
- Chrome reflects its environment. A pure black world gives dark chrome, so keep the cobalt and red light sources in the prompt.

## 9. Resolution, aspect ratios and limits

- **Standard output:** about 1024 px class. `hd` gives about 2048 px natively (V8.1+, search extract of official docs).
- **V9 4K upscaler:** SD x4 and HD x2, both to 4096 px.
- **Aspect ratio:** max 14:1 standard and 4:1 in HD. 21:9, 16:9 and 9:16 are all fine.
- **Rate limits:** Not found in primary sources; throughput is set by GPU hours per plan. Turbo is unavailable on V9 (third party).

## 10. Prompts (UNTESTED, written for V9)

Parameters appear bare; add the two-hyphen prefix when typing.

**Hero plate step (do first):**
- Run D1 with no sref until 2 or 3 images match the board's feel.
- Upscale them to 4K. These become `sref` images (style) for everything below, and reference images for FLORA models.
- Fix one seed, for example `seed 7311`.

### D1 Chrome toys

**Base template:**

> A single [OBJECT] reimagined as a soft inflated designer toy, puffy rounded edges and seams like an inflated vinyl balloon, entirely rendered in flawless mirror liquid chrome with soft studio softbox reflections, a cobalt blue key light reflecting from the left, a thin red rim light on the right edge, three quarter front view from slightly above, 85mm product photography, centered, object fills about 70 percent of the frame, isolated on a seamless pure black background with no floor and no horizon, soft contact shadow, no text, no logo

Parameters: `ar 1:1` `raw` `stylize 150` `seed 7311` `hd` (after plates exist add `sref [PLATE_URL_1] [PLATE_URL_2]` `sw 300`)

**Filled examples:**
- [OBJECT] = "padlock with a chunky rounded shackle".
- [OBJECT] = "lightbulb with a short puffy screw base".

**Glass alt:** replace "mirror liquid chrome" with "clear glass with subtle cobalt caustics".

**Refs:** plates as `sref` (style). If a specific silhouette must match, put a sketch or photo of the object as an image prompt at the start (content).

### D2 Keycap

> A single oversized mechanical keyboard keycap, sculpted cylindrical top, glossy black ABS, the word "[WORD]" printed in crisp white sans serif capitals centered on the top surface, cobalt blue reflection from the left, thin red rim light from the right, three quarter front view from slightly above, 85mm product photography, isolated on a seamless pure black background, soft contact shadow

Parameters: `ar 1:1` `raw` `stylize 100` `seed 7311` `thinking` `sref [PLATE_URL_1]` `sw 150`

Keep `sw` low, because a high style weight fights the legend. Fallback: same prompt with "blank top surface", then set the type in Figma.

**Refs:** chrome plate as sref for lighting only.

### D3 Cobalt aura hero background

> Abstract background, a soft blurred field of deep cobalt blue glowing light fading into pure black, a thin warm red glow along one edge, smooth gradients, fine film grain, no objects, no text, minimal, lots of negative space in the center

Parameters: `ar 21:9` (or `ar 16:9`, `ar 9:16`) `raw` `stylize 50` `hd`, then the 4K upscaler.

**Refs:** none, or one plate as sref with `sw 100` so the cobalt matches the objects' reflections.

### D5 One object, many skins

Fix the silhouette with an image prompt of the first approved render plus the seed, and change only the material clause:

> A single classic desktop folder icon shaped as a physical object, rounded tab, rendered entirely in [MATERIAL], three quarter front view from slightly above, cobalt key light from the left, thin red rim light from the right, 85mm product photography, centered, isolated on a seamless pure black background, soft contact shadow, no text

[MATERIAL] options:
- mirror liquid chrome
- clear acrylic with polished edges
- densely set clear rhinestones
- soft white faux fur

Parameters: `ar 1:1` `raw` `seed 7311` `sref [PLATE_URL_1]` `sw 200`. Put the image prompt [FOLDER_V1_URL] first.

If the silhouette drifts, use the Edit Model instead: "change the material to [MATERIAL], keep shape, angle and lighting identical".

### Two-style hero line

> A horizontal row on a pure black background: an inflated mirror chrome [OBJECT_1] toy, a plus sign made of chrome, a glossy black keycap with "[WORD]" printed in white, an equals sign made of chrome, all floating at the same height with identical cobalt left light and red right rim light, product photography, even spacing

Parameters: `ar 21:9` `raw` `sref [PLATE_URL_1]` `sw 200` `thinking`

**Recommendation:** treat this as a comp only. Build the real hero in Figma from individually generated, cut-out objects, so the spacing and text stay exact.

## 11. Sources

- Midjourney help centre, Version page (V9 default, V8.2 dates, Edit Model replacing oref, cref and Retexture, AR limits): https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version. Revised 2026-12; read via search extract, 403 on direct fetch.
- Midjourney, Omni Reference: https://docs.midjourney.com/hc/en-us/articles/36285124473997. Undated; search extract.
- Midjourney, Style Reference: https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference. V7-era; search extract.
- Midjourney, Moodboards: https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards. Undated; search extract.
- Midjourney, Web Editor: https://docs.midjourney.com/docs/the-web-editor. Undated; search extract.
- Midjourney, Terms of Service: https://docs.midjourney.com/docs/terms-of-service. Effective 2026-05-27, header only.
- Midjourney, V8 Alpha post: https://updates.midjourney.com/v8-alpha/. 2026-03-17; archived at https://gwern.net/doc/www/updates.midjourney.com/020dd6e915a1522b66040d0392945418989a2494.html.
- Midjourney, Edit Model for V8: https://updates.midjourney.com/edit-model-for-v8. 2026-08; title only.
- Midjourney V9 announcement: https://www.midjourney.com/updates/version-9. 2026-12-09; page rendered empty.
- AI Bacon, V9 default: https://aibacon.net/posts/midjourney-v9-default-live-preview-thinking-mode-4k-upscaler-dec-9.html. 2026-12-09/10.
- PowerfulAI.tools, V9 costs and plans: https://www.powerfulai.tools/blog/midjourney-v9-image-model-launch-2026. 2026-12-10.
- AlphaSignal, V8 Edit Model and tiles: https://alphasignal.ai/news/midjourney-s-v8-drops-seamless-tiles-smarter-edits-and-live-style-previews. 2026-09-24.
- Rareconnections cheat sheet (parameters and plans): https://www.rareconnections.io/midjourney-cheat-sheet. Late 2026.
- Blake Crosley, sref codes are version-bound: https://blakecrosley.com/blog/midjourney-sref-library-strategy. 2026-08-04.
- itechguides, V8 timeline (V8.1 dates): https://www.itechguides.com/midjourney-8-incoming-v8-2-has-arrived-with-faster-performance-and-a-new-model-generation/. 2026.
- Unifically, no official API: https://unifically.com/blogs/midjourney-api. 2026-08.
- FLORA, best AI image generators (Midjourney listed as separate tool): https://flora.ai/articles/best-ai-image-generators. 2026-06-17.
- FLORA API docs, list models: https://docs.flora.ai/api/reference/models/listmodels.md. Undated, accessed 2026-12-17.
- Terms.law, commercial use guide: https://terms.law/2026/01/15/midjourney-commercial-use-rights-complete-2026-guide/. 2026-01-15.
