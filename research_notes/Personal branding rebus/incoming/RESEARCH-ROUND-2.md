# Research round 2: style routes, the HDR rig, rebus rules and FLORA Techniques

Written 2026-12-19. Research only: nothing was generated, trained or billed. It builds on `HOW-WE-DO-IT.md`, `research-report.html` and `research/flora-techniques.md` in the folder above, and corrects them where the sources disagree.

How to read the tags:

- **Doc**: read on the vendor's own page on 2026-12-19. Most FLORA, Recraft, Krea and Meshy doc pages carry no date, so they are cited as "undated, read 2026-12-19".
- **Live**: read from your FLORA workspace through the connector with read-only calls (`flora_list_techniques`, `flora_get_technique`, `flora_list_lora_trainers`, `flora_discover_skills`). This is what your account sees today, not a public doc.
- **Community**: a practitioner, forum or search snippet. Weaker than a vendor doc.
- **INFERENCE**: my reasoning from the sources. Not verified.

## Short answer

1. **Round 1 got four things wrong.** Each of these changes the head-to-head.
   - Elements are built for **one subject seen many ways**, not one look across many subjects (Doc). They also do not run on Nano Banana 3. Route 2 is a long shot; if you test it, use the **Material** category, not Style.
   - Relighting cannot be steered. It takes one image and nothing else, and returns four lightings of its own choosing (Live). It cannot pull a render back to cobalt left and red right. Studio Shot returns 9:16, 5:4, 4:5 and 16:9, never 1:1 (Live). Neither should be in the normalize step.
   - Your workspace has **no Flux 2 trainer**. The live list holds Krea 2, Recraft Style Creator and Recraft Vector Style Creator only (Live). Route 4 is Krea 2 Turbo LORA.
   - Route 3 in FLORA is the **Recraft Style Creator** trainer: 1 to 10 images, Precise or Flexible. It feeds Recraft V4 Styles or Styles Pro, which take a hex color list and a background color but have no transparent output (Live).
2. **New order to test: route 1, then route 3, then route 4, with route 5 run alongside on one object.** Route 1 gets FLORA's own set rules (below). Route 3 is the only real saved style that needs no training. Krea's own guide names "liquid chrome" as the kind of look a style LoRA learns, which favors route 4 once you have 10 or more keepers. Route 2 drops to optional.
3. **The 3D route needs three changes.**
   - Feed image-to-3D a **matte clay** render, not chrome. Single-image 3D bakes highlights into the color texture.
   - FLORA has no material editor. Set mirror chrome in Blender, then import the GLB back.
   - Use the **Sheet** capture for a repeatable camera. FLORA's viewer has no numeric camera.
4. **No off-the-shelf HDR does cobalt left and red right.** Build one: a 4096 by 2048 OpenEXR from Blender, mostly black, with one cobalt panel, one thin red strip and a white overhead softbox. It lands well under FLORA's 50 MB cap. The recipe is in section 2.
5. **Rebus rules: three or four units a line with one or two pictures. The name always stays in letters.** Rand's Eye Bee M and Glaser's I heart NY are both three units with one or two pictures, and both keep the letters that name the subject. Twelve rules and a word-list procedure are in section 3.
6. **The closest public FLORA Technique to a matched object set is Icon Pack.** It takes a style reference image and a list of about six items, and returns **one 5:4 sheet**, not separate files (Live). Nothing public makes many different objects in one material and light as separate assets. The documented way is your own Technique with a Batch inside or around it.

## 1. The five style routes: best current practice and known failures

### Rules that apply to every route

FLORA publishes measured rules for sets in its skills repo ([flora-mcp-skills](https://github.com/florafauna-ai/flora-mcp-skills), latest commit 2026-11-16, Doc). They come from product sets, but each maps straight onto the rebus objects.

- **One invariant block, one changing line.** `flora-batch-generate`: "holding the lighting, backdrop, lens and framing fixed and changing only the subject noun." `flora-pdp-deck` lays the prompt out as REFERENCE CONTRACT, the subject, RIG, then SHOT ("the only line that changes"), then FINISH / FAIL IF.
- **Reference, do not describe.** "A set generated from a written spec alone looks plausible and is inconsistent. Each frame invents the unstated details independently." (`flora-pdp-deck`)
- **Name the failure, not the ideal.** "Every prompt ends in a `FAIL IF:` list naming the specific drift in the model's own terms." Their example: "dead level, no tilt" kept failing; "FAIL IF the elliptical opening of the dish is visible" held. Name the **artifact you would see**, not the setting you wanted.
  - Google's Nano Banana 3 guide says the opposite at first glance: "Favor positive framing... saving negatives for clean exclusions" ([Google Cloud blog, 2026-12-09](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana)).
  - INFERENCE: both hold if the rig is written positively and a short FAIL IF list names visible artifacts. For example: "FAIL IF the red edge appears on the left", "FAIL IF a floor line or horizon is visible", "FAIL IF any surface is matte".
- **Invariance buys consistency without guaranteeing it.** "One plate of four invented a horizon line the other three lacked, from an identical RIG block. Look at the set." (`flora-pdp-deck`)
- **A single reference cannot be rotated by asking.** Four angles requested from one photo came back as near-duplicates. The plates differed from each other (3.21 to 6.39 mean grey difference) less than each differed from its own source (8.06 to 8.74). Use 3 Angle Shoot, Qwen Angles or the 3D Sheet for angles; never the prompt.
- **Judge the set by eye, not by numbers.** Pixel difference across one Technique's eight frames was 4.8 times higher than across hand-prompted plates. It read as better angle separation and was "exactly wrong": the separation came from a different object, not a better camera. Only looking caught it. (`flora-pdp-deck`)
- **Re-run only on a named defect.** `flora-refine-loop`: "A re-run with an unchanged prompt is not a refinement. It is a re-roll." Its stop rule: "A defect that survives a genuine prompt change is a model limitation, not a bad roll." Stop and switch model or route at that point.
- **Seeds are not a pin.** The same prompt with the same seed, 424242, gave visibly different images on FLORA's hosted endpoint (`flora-refine-loop`).
- **Typos in params bill silently.** An unknown model is a free 400. An unknown parameter value is accepted and runs to completion, then bills, with no error anywhere. `aspect_ratio: "banana_9_9"` produced a square image and charged for it (`flora-batch-generate`). Check every param against `flora_list_models` before a batch.
- **Audit the set as a set.** `flora-brand-consistency-audit`: write the rules down before opening any asset, read the set as a contact sheet, then close-read first, middle and last. Grade findings Reject, Fix or Flag. Its warning: "200 assets that are each individually fine and collectively do not agree." Round 1's style bible is the rule set.

### Route 1: prompt block plus anchors (Nano Banana 3)

**Best practice**

1. Write the rig once and never retype it. Rig means the camera, the three lights, the ground and the framing. `flora-brand-ad-pipeline` calls retyped prose the failure: "Agents paraphrase. A paraphrased brand drifts, and it drifts silently across every item." Keep it in one text node or one Technique input, never in each prompt.
2. Give every reference a job in words. Google: "assign a distinct name to each character or object in your prompt" ([DeepMind Nano Banana prompt guide](https://deepmind.google/models/gemini-image/prompt-guide/), undated). Round 1's wording already does this: "Match the chrome material, inflation level, camera and lighting of Image 1 exactly; change only the object."
3. Write a scene, not keywords: subject, action, location, composition, style (Google Cloud guide, 2026-12-09). Use hex codes tied to named things. The guide's own examples run cobalt #1626C7 through multi-step brand work.
4. Fix by edit, with a keep clause. The guide's formula per turn is "[One clear incremental addition or revision] + [Exact keep clause...]". Its example keep clause names the architecture, the lighting, the rug and the camera angle as unchanged, then ends "Change nothing else." Use a mask "when surrounding pixels must stay locked".
5. Ask for native transparency. The guide lists "isolated products... on true transparency" as a Nano Banana 3 feature, with 1K and 2K native output and upscaling to 8K.

**Known failures**

- Drift across a long set even with the block unchanged: FLORA's measured horizon-line case above.
- Reflections are invented per image, so chrome will not match object to object. INFERENCE from how image models work: nothing ties one render's environment to the next. This is why route 5 exists.
- Copying the anchor's shape into the new object. Round 1's reference wording ("change only the object") is the guard. Add "FAIL IF the shape of Image 1 appears".

**Real examples**

- FLORA's README sample brief (Doc): five products, "One consistent studio style across all five: seamless warm-grey backdrop, soft softbox from camera left, subtle contact shadow, 85mm, centred, no props." It is the same shape as the rebus rig.
- `flora-batch-generate` hand test (Doc): six items fired together finished in 15.8 seconds, against about 150 seconds one after another, at the same cost.

### Route 2: FLORA Element

**What the docs actually say** ([docs.flora.ai/editor/elements.md](https://docs.flora.ai/editor/elements.md), undated, Doc)

- Elements take one or more images "of a single subject" (a product, a character or an object). The inputs should vary in angle, lighting and framing.
- Up to 8 images; "Stick to 5 or fewer images when possible."
- Categories: Model, Character, Product, Object, **Material**, Setting, **Style**, Moodboard and General.
- FLORA builds one **Element Preview** image from the inputs, and that preview, not your images, drives generation. You can regenerate it and set any past preview as the default.
- Works with Nano Banana Pro, Nano Banana 2, GPT Image 2, Seedream 4.5 and Riverflow 2.0. FLORA recommends Nano Banana Pro, Nano Banana 2 or GPT Image 2. Nano Banana 3 is not on the list.
- "Elements improve consistency, but they can't guarantee perfect consistency."

**Best practice for this project**

1. Use category **Material**, not Style. The feature is built around one subject. Your anchors share a material and a rig but not a subject, so Material is the category whose subject is the chrome itself (INFERENCE).
2. Guidelines: material and light only (as planned). Name what to ignore.
3. **Check the preview before using it.** If the preview shows a padlock, the Element has learned a padlock. Regenerate until it shows material and light, or drop the route.
4. In prompts, describe the relationship, not just the mention. FLORA's fix for duplicated subjects: "product shot of #model holding #product" works better than "#model with #product". For the rebus: "a [OBJECT] made entirely of the material in #chrome".

**Known failures**

- Duplicates of the Element's subject in the output (FLORA's own troubleshooting entry).
- A preview that captures the wrong thing; FLORA: "AI can occasionally miss details."
- Rate limits on regenerating previews, and a silent fallback: an Element with no generated reference "forwards the Element's images directly as an attachment". You lose the high-signal reference without an error.
- Model mismatch with the rest of the plan: the Element runs on Nano Banana Pro at $0.18 a 1K image, against $0.052 for Nano Banana 3 (round 1 pricing).

**Real examples**

- FLORA's own Techniques that accept Elements are all about one identity: PDP Set and Model Poses ("a saved Element of your model") and Previs ("Cast in this shot") (Live). None uses an Element to carry a style across different subjects. That supports demoting this route (INFERENCE).

### Route 3: Recraft V4 Styles

**What it is**

- Recraft released V4 Styles in **August 2026** as four models: Styles, Styles Pro, Styles Vector and Styles Pro Vector ([Recraft V4 Styles doc](https://www.recraft.ai/docs/recraft-models/recraft-v4-styles.md), Doc).
- "Give it one reference image or as many as 10. Similar references sharpen the match. A wider mix widens the range." There is no training step.
- In FLORA, the style is built by the **Recraft Style Creator** trainer (Live):
  - 1 to 10 images in jpg, png or webp.
  - `base_style` any or vector_illustration.
  - `match` Precise (default) or Flexible.
  - It feeds Recraft V4 Styles or Styles Pro.
- Inference parameters (Live):
  - Size: 1:1, 4:3, 16:9, 3:4 or 9:16.
  - `style_match`: style default, precise or flexible.
  - `colors`: comma-separated preferred hex colors.
  - `background_color`: one hex.
  - No transparency parameter.
- FLORA's API guide calls Recraft a "URL-list trainer". It keeps the source URLs, so "leave those images available and unchanged until training finishes" ([docs.flora.ai/api/guides/loras.md](https://docs.flora.ai/api/guides/loras.md), Doc).

**Best practice**

1. Build from the three to six approved anchors, all on the same rig and from the same camera. Their objects should differ, so the style keeps the treatment and drops the shape. Recraft: similar references sharpen the match, diverse references widen the range (Doc). Here the treatment is the thing to keep similar.
2. Use **Precise**. Recraft says Precise follows the style "meticulously, holding every detail", naming rendering technique, color, composition and lighting ([Recraft API styles](https://www.recraft.ai/docs/api-reference/styles.md), Doc).
3. Pass `colors: #244DBC, #D8312C` and set `background_color` to the review ground, #050608 (Live parameters; the values are INFERENCE). Cut out afterwards.
4. Keep the prompt to content and framing; the style carries the look (round 1, consistent with Recraft's description).
5. Weight the best anchor higher. Recraft's direct Create style endpoint takes `image_weights` (Recraft styles doc, via search snippet). FLORA's trainer does not expose it (Live), so weight by repetition: include the best anchor twice. INFERENCE, untested.

**Known failures**

- **Composition lock.** Precise holds "composition" as well as rendering. With few anchors that share a pose, new objects may inherit the anchor's silhouette or placement. INFERENCE from Recraft's wording; test with the two unseen objects.
- **No transparency**, so every keeper needs a cutout. Chrome edges on near black are the hardest matte case (round 1).
- **Softening toward illustration.** Recraft's own benchmark is about style match, not photoreal chrome. It names no photoreal limit, and I found no evidence either way. Still a risk to test, not a finding.
- **Vendor benchmark.** "Precise mode won 91.6% of its head-to-head matchups" across 159 styles. Recraft designed the test; five blind crowd judges decided each match (Doc). Treat it as a claim.

### Route 4: trained LoRA (Krea 2 in your workspace)

**What your account has** (Live)

- Krea 2 Trainer:
  - 4 to 100 images.
  - `auto_captioning` defaults to "Style".
  - `steps` 1,000 by default (range 50 to 3,000).
  - `learning_rate` 0.0005 by default (0.0001 to 0.001), with FLORA's note: "raise toward 0.001 for stubborn styles, lower toward 0.0001 if results look fried."
  - Optional `trigger_phrase`.
- Inference: **Krea 2 Turbo LORA**:
  - `scale` (strength) 0 to 4, default 1.
  - A seed.
  - Aspect ratios from 2.35:1 to 9:16.
  - No resolution or transparency parameter.
- No Flux 2 trainer is listed, although FLORA's API guide uses `flux-2` as an example family. Round 1's "Flux 2 LORA" lane is not available to you today.

**Best practice**

1. **Train an aesthetic, not an object.** Krea's guide ([Krea style training guide](https://www.krea.ai/docs/user-guide/features/style-training-guide.md), undated, Doc) says of aesthetic sets: "The aesthetic or material of the works should be exactly the same, but the subject matter can and should be really diverse." It names "liquid chrome" as an example. "A wide breadth stops the style from overfitting to one specific subject."
2. **Quality over count.** Krea: "you're better off having 20 really cohesive, high quality images than 2000 average ones... as long as you have at least 5-10 images." Plan 12 to 20 keepers with no two of the same object.
3. **Steps.** Krea: "Good start value is amount of images x 20". 15 images gives 300 steps, far below FLORA's default of 1,000. INFERENCE: with a small set, FLORA's default risks overfitting, so start near images times 20 and raise only if the style is weak.
4. **Captions.** Leave auto-captioning on "Style" for the first run. Community practice and research both say to caption what varies (the object), not what should be learned (the look), so the look binds to the trigger. UnZipLoRA reports that a single-word class label for the subject and a short style description were enough ([arXiv 2412.04465](https://arxiv.org/pdf/2412.04465)). The [alvdansen captioning notes](https://huggingface.co/blog/alvdansen/enhancing-lora-training-through-effective-captions) (Community) say the same. If you caption by hand, write only the object ("a padlock").
5. **Validate on unseen prompts.** A style LoRA should be judged on prompts that never appeared in training ([style LoRA guide](https://25621.github.io/ai-learning-guides/guides/image-generation/projects/style-lora/), Community). That is the stapler and snail test from the head-to-head.
6. **Tune strength before retraining.** FLORA exposes strength 0 to 4. INFERENCE: sweep 0.8, 1.0 and 1.3 on the unseen objects before touching training settings.

**Known failures**

- **Overfit:** "the style just regurgitates the training images" (Krea). Fixes per Krea: diversify the data, lower the learning rate.
- **Too loose:** add images, remove weak or off-style ones or raise the learning rate (Krea).
- **Subject leakage:** attributes of training subjects appear in new outputs. This is documented in style-reference training research ([arXiv 2402.12004](https://arxiv.org/pdf/2402.12004)). Your guard is a set with no repeated objects.
- **Text:** a style LoRA fights keycap legends (round 1). Keys stay on Ideogram.

### Route 5: 3D rig (FLORA 3D node)

**What the node does** ([docs.flora.ai/nodes/3d-node.md](https://docs.flora.ai/nodes/3d-node.md), undated, Doc)

- Image to 3D from one image, or 2 to 4 views on a Multi-View model ("Rodin accepts up to five"). Generation takes "around 5 minutes".
- Models (Live list in the docs): Rodin v2.5, Meshy 7.5, Tripo P2, Tripo H3.1, Hi3D v3.0, Trellis 2, SAM 3D and others. Rodin, Meshy 7.1 and Tripo H3.1 have Multi-View variants; Meshy 7.5 and Tripo P2 do not ([3D models](https://docs.flora.ai/models/3d-models.md), Doc).
- Viewer: orbit, zoom and fly. Gizmos move, rotate and scale the model, not the camera. Draw modes; ground plane and shadows on or off.
- Lighting: Default, five presets or **Import HDR/EXR up to 50 MB**. Advanced holds Rotation, Intensity, Exposure, Show environment (with Background blur) and Tone mapping.
- Capture: Photo (one still), Video (record while you orbit) and **Sheet**: "rotate the model 360° and capture 8 evenly-spaced views."
- Import: GLB 2.0 only, up to 100 MB, textures embedded.
- 3D to 3D: Meshy 5 Retexture and Trellis 2 Retexture (prompt or reference image), plus remesh ([3D to 3D](https://docs.flora.ai/nodes/3d-node/3d-to-3d.md), Doc).
- **Not there:** a material editor, a numeric camera, extra lights or a tint control. The camera is saved as "the node's preview" when the cursor leaves the viewer.

**Best practice**

1. **Input image: one object, plain background, slight three-quarter view.** FLORA: "use an image of a single object on a plain background, shot from a slight three-quarter angle so both the front and one side are visible" ([Image to 3D](https://docs.flora.ai/nodes/3d-node/image-to-3d.md), Doc). Meshy's help says the same: "a clear, front-facing image with a plain background" ([Meshy Image to 3D](https://docs.meshy.ai/image-to-3d), undated, Doc).
2. **Feed matte clay, not chrome.**
   - Meshy's own product guide lists chrome, glass and glossy plastic as harder to reconstruct from one photo (search snippet only; the page did not load).
   - Single-image methods tend to "bake high light into the Albedo map" (reflective-object research, via search snippet).
   - So: generate the object in matte grey clay with Nano Banana 3, make the mesh from that, then make it chrome. Round 1's "concept in matte clay" step already says this; it is now sourced.
3. **Make it chrome outside FLORA.** Meshy's API can return PBR maps (`enable_pbr`: base color, metallic, roughness, normal) ([Meshy API](https://docs.meshy.ai/en/api/image-to-3d), Doc), but the values are estimated. Mirror chrome needs metallic 1 and roughness near 0.
   - Download the GLB, set one shared chrome material in Blender and export GLB.
   - Re-import into a FLORA 3D node (GLB up to 100 MB, Doc).
   - INFERENCE: this is the only documented path to an identical material on every object.
4. **Repeatable camera: use the Sheet.** The viewer has no numeric camera, but Sheet always captures 8 evenly spaced views. Normalize each object's scale and facing with the gizmos, take the Sheet and use the same view number (for example view 2 of 8) for every object. INFERENCE: untested, and it depends on Sheet starting from a fixed angle.
5. **Light with one HDR, saved with the model.** FLORA saves the draw mode, lighting, shadow and rig choices "with the model's preview" (Doc). Set Rotation, Intensity and Exposure once on a chrome test sphere, write the numbers down and copy them to every object. The HDR recipe is in section 2.
6. **Multi-View only with matched views.** Meshy: "If two views look too similar, the AI gains little extra information... Keep scale and lighting consistent" (Meshy help, Doc). A Sheet from another 3D node gives "eight consistent views you can reuse" (FLORA, Doc).

**Known failures**

- Baked reflections in the color texture from a chrome input (above).
- Fused or rejected geometry from busy inputs: "Reference photos of full scenes or crowded compositions are often rejected by the provider or produce fused geometry" (FLORA, Doc).
- Multi-View silently using one image if you pick a non-Multi-View model: "connecting several images to a non-multi-view model just uses one of them" (FLORA, Doc).
- Camera drift between objects, because the framing is whatever the cursor left behind (Doc for the behavior, INFERENCE for the risk).
- Tone mapping dulling saturated cobalt and red. The control exists; which tone mapper it uses is not documented. Test it on the sphere.

## 2. The HDR file: cobalt key left, thin red rim right

**Short answer: no ready-made HDR matches.** Build one in Blender, check it on a chrome sphere in FLORA, then light every object with it.

### What FLORA accepts

- `.hdr` or `.exr`, up to 50 MB, with Rotation, Intensity, Exposure, Show environment, Background blur and Tone mapping ([3D node](https://docs.flora.ai/nodes/3d-node.md), Doc).
- The docs do not say equirectangular, which is the standard environment format (INFERENCE). They also give no range for the controls.
- The changelog entry of 2026-09-20 ("Pipeline-Ready 3D & Shareable Decks") adds "proper environment lighting on the viewer" ([flora.ai/updates](https://www.flora.ai/updates), Doc).

### Ready-made candidates (none fits)

[Poly Haven](https://polyhaven.com/hdris/studio) is CC0 ([license](https://polyhaven.com/license)). Its API lists 96 studio HDRIs ([API query](https://api.polyhaven.com/assets?type=hdris&categories=studio), 2026-12-19). Sizes come from the API; the lighting notes are unverified because nobody looked at the images.

| Candidate | 4K EXR size | Fit |
| --- | --- | --- |
| blue_photo_studio | 21.1 MB | Name suggests blue; layout unknown |
| neon_photostudio | 19.9 MB | Name suggests colored lights; layout unknown |
| studio_small_09 | 18.5 MB | Neutral, medium contrast: a base to tint |
| cyclorama_hard_light | 13.4 MB | Neutral, hard light |

- 4K EXRs fit under 50 MB; Poly Haven's 8K files (55 to 106 MB) do not.
- Lightmap gives away 25 studio HDRIs in EXR ([CG Channel, 2022-10-30](https://www.cgchannel.com/2022/10/download-25-free-studio-hdri-maps/)). Contents not checked.
- Greyscalegorilla sells "Pro Studios Metal", described as made for metallic logos. Paid; license and sizes are not checked (Community).

### How to build it

**Blender (recommended).** Docs updated 2026-12-18.

- The Cycles panoramic camera in **Equirectangular** mode always renders "the full 360° over the X axis and 180° over the Y axis. This projection is compatible with the environment texture as used for world shaders, so it can be used to render an environment map." To match the default mapping, point the camera along +X, rotation (90, 0, -90) ([Blender cameras](https://docs.blender.org/manual/en/latest/render/cycles/object_settings/cameras.html)).
- Save as OpenEXR, which is float and linear by default ([Blender image formats](https://docs.blender.org/manual/en/latest/files/media/image_formats.html)). Half float keeps the file small.

Recipe. Sizes and strengths are INFERENCE, a starting point to tune on the test sphere.

1. An empty black world. Add a very dim grey fill of about 0.03 below the horizon, so the chrome reads as metal and not as a black hole.
2. **Cobalt key:** an emissive panel about 40 degrees wide by 60 degrees tall, 90 degrees to camera left.
   - Color #244DBC, which is linear RGB (0.018, 0.074, 0.503). Blender's color picker converts for you; any hand-typed values must be linear.
   - Strength about 8 to 15.
3. **Red rim:** an emissive strip 5 to 8 degrees wide by about 70 degrees tall, 100 to 110 degrees to camera right, so it sits slightly behind the object and grazes the edge.
   - Color #D8312C, which is linear (0.687, 0.031, 0.025).
   - Strength 15 to 30. It is small, so it needs to be bright.
4. **Overhead softbox:** a white panel about 90 degrees across, centered straight up, strength 4 to 6. It gives the "smooth gradient highlights" from the style bible.
5. Render 4096 by 2048 from the origin with Cycles. Save as OpenEXR, half float.

Why these sizes (INFERENCE): a mirror shows a light at roughly its angular size. A panel 40 degrees wide reads as a broad sheen; a strip 5 to 8 degrees wide reads as a hairline edge. At 4096 pixels wide, one degree is about 11 pixels, so a 5 degree strip is about 57 pixels and will not alias. Lightmap: "Sometimes the only way you can tell a surface is glossy is because you see a hard-edged reflection of a light source" ([Lightmap blog, 2022-09-27](https://lightmap.co.uk/blog/perfect-product-render)).

**Calibrate in FLORA, not in your head.** Load the EXR on a chrome sphere, turn Show environment off, then turn Rotation until the cobalt sits camera left and the red edge camera right. Record Rotation, Intensity and Exposure, then light every object with the same numbers. Lightmap's advice applies: light only after the camera is fixed, because "the reflections of your lights will move".

**Alternatives**

- [Lightmap HDR Light Studio](https://www.lightmap.co.uk/hdrlightstudio/features): a dedicated tool with colored lights, blockers and EXR output. Price not listed; free trial.
- Editing a neutral HDRI in Photoshop's 32-bit mode is possible on paper: Adobe lists OpenEXR as a 32-bit format and Hue/Saturation, Levels and Photo Filter as working in 32-bit ([Adobe help](https://helpx.adobe.com/photoshop/desktop/adjust-color/hdr-and-channel-manipulation/features-that-support-32-bpc-hdr-images.html)). No Adobe page documents painting values above 1.0, and forum reports say some tools clamp them. Blender is safer.

**Known failures**

- A black world makes mirror chrome read flat black. Keep the dim fill (Lightmap on mirror finishes; Community forum answers agree).
- A large cobalt panel turns the whole left side blue. Keep it moderate so the overhead white still reads white (INFERENCE).
- PNG or JPG environments clamp at 1.0 and give dull highlights. Use EXR (INFERENCE; standard practice).
- Unknown tone mapping can desaturate the cobalt and red. Test the Tone mapping control first.

## 3. Rebus craft: what the two canonical pieces actually do

### The sources

**Paul Rand, Eye Bee M, 1981**

- IBM: "In 1981, Rand designed the IBM rebus poster", with an eye and a bee for the I and the B. It is "still used today" and is in MoMA's collection ([IBM, the IBM logo](https://www.ibm.com/history/logo), undated, read 2026-12-19).
- Executives resisted it at first. Steven Heller's account says higher-ups feared that playing with the corporate logo would open the floodgates to anarchy ([Design Observer, 2018-05-15](https://designobserver.com/feature/a-bee-c-paul-rands-bee-fixation/39838)). Read through a summary only; the page blocks direct reads, so the wording is not checked.
- **Not supported:** the often-repeated story that IBM banned or withdrew it. No source reached says so. The sourced version is "executives resisted, then it ran".
- Unconfirmed, single sources (snippets only):
  - It was made for the in-house Golden Circle award (Swann Galleries lot note, which also dates it 1982).
  - Rand held that B and I were the least likely letters to be misread (Cooper Hewitt record).
  - IBM limits the rebus to a secondary mark, never a replacement for the 8-bar logo (IBM design language).

**Milton Glaser, I heart NY, 1976 to 1977**

- New York was near bankruptcy; city officials funded a campaign to bring tourists back. Wells, Rich, Greene produced it, and Glaser worked "pro bono without a contract" (Wallpaper).
- His first version spelled the tagline in capitals across two black lozenges, and "The city accepted it without changes. But a few days later he had another thought." Doodling in a cab, he drew the heart with I and NY, set in American Typewriter and tweaked with his assistant George Leavitt. His concept sketch "is now in MoMA's permanent collection" ([Wallpaper](https://www.wallpaper.com/design-interiors/corporate-design-branding/milton-glaser-i-love-new-york-logo), undated).
- Sources split between a 1976 sketch and a 1977 launch.
- Glaser on why it works: a good logo has "a little jump before you understand it". People do not "quite understand it" at first, and "a fraction of a second later, they get the idea" ([Smashing Magazine interview, July 2010](https://www.smashingmagazine.com/2010/07/12/milton-glaser-art-design/)).
- **Not his words:** "the act of decoding creates attachment" comes from secondary articles. Do not quote it as Glaser.

**How rebuses work**

- Three kinds of picture: ideograms (concepts), pictographs (words) and phonograms (sounds). The simplest rebuses use letters only (IOU, CUL8R). Many rely on sound, for example a microphone minus the K for "my" ([Humez, OUP blog, 2010-08-12](https://blog.oup.com/2010/08/rebus/)). Read through a summary only; the page blocks direct reads.
- The form goes back at least to the late 1400s. Geoffroy Tory's Champ Fleury (1526) records letter devices. Heraldry's canting arms spell names: three salmon for Salmon (secondary).
- Puzzle setters use four mechanics: sound-alike, picture plus or minus letters, position (HEAD over HEELS) and the Dingbats form (secondary; the National Puzzlers' League guide did not load).

**Current practice**

- Elizabeth Goodspeed named the trend "Nouveau Rebus" ([AIGA Eye on Design, 2022-04-25](https://eyeondesign.aiga.org/fcd2d4f3d70390ca1734749df06fd904/)). The classic approach sets "in-line symbols rendered in a similar weight and style as text, almost as if the icon and letter glyphs were all found within the same typeface". Later work pushes "for contrast between text and image": silhouetted objects for Bala and Maev, portrait photos for Songtrust and Upwork. Many of these graphics do not replace words at all; they "replicate or add additional context to written copy".
- Her examples:
  - Library of Congress by Paula Scher (2018).
  - Aurlands by Heydays (2019) and Sunrise by Base Design (early 2020), which she calls two of the earliest commercial uses.
  - Bala by RoAndCo and Maev by Zero Studios.
  - Index, where only i, n, d, e and x stay letters.
  - Stink Studios' kit of 100+ glyphs by Dinamo.
- **Gap:** I found no dated example from 2023 to 2026. Searches of Brand New, It's Nice That, Creative Review and Fonts In Use returned nothing usable. Collect these by hand (round 1's missing-references list already asks for inline object heroes).

### What the two canonical pieces have in common

| | Eye Bee M | I heart NY |
| --- | --- | --- |
| Units in the line | 3 | 3 |
| Pictures | 2 (eye, bee) | 1 (heart) |
| Letters | 1 (M) | 2 (I, NY) |
| Kind of substitution | Sound: eye = I, bee = B | Meaning: heart = love |
| What stays letters | The M, which completes the name | NY, the name of the place |
| Picture weight | Same height as the letter | Same height and color as the letters |

Both are three units long. Both keep the name in letters. Both use one kind of substitution per line, never mixed.

### Twelve rules for the word list

Sourced rules cite the source; the rest are marked INFERENCE. "Picture" means one of your chrome objects, "key" one of the keycaps.

1. **Sort every word into one of three bins** (INFERENCE, built on Humez's three kinds):
   - **Thing**: the word is a drawable object (key, lock, light).
   - **Sound**: the word sounds like a drawable object (I = eye, be or B = bee, for = four).
   - **Key**: everything else (abstract words, names, verbs that cannot be drawn).
   - Only Thing and Sound words can become pictures.
2. **One picture, one name.** The object must have a single common name that a cold reader says within three seconds. Rand reportedly chose I and B because they were hardest to misread (Cooper Hewitt, snippet). Reject objects with two everyday names (a bat, a ring, a pen or biro) (INFERENCE). This is round 1's rubric row "Reads as the word".
3. **The name stays in letters.** Rand kept the M; Glaser kept NY (Wallpaper, IBM). Your name and anything that identifies you are always keys, never pictures.
4. **Three or four units a line, one or two of them pictures.** Both canonical pieces are three units with one or two pictures. Round 1's rule ("at least two pictures for every key") is the Rand end of that range and is fine. Lines longer than four units, or more than two pictures in a row, are untested ground (INFERENCE).
5. **One mechanic per line.** Sound or meaning, not both (the comparison table). Never stack sound swaps with plus or minus letters in one line.
6. **Meaning swaps only for universal symbols.** Heart for love works because nearly everyone reads it that way. A chrome toy whose meaning needs explaining is a key (INFERENCE from Glaser's case).
7. **Plus and minus letters: once in the whole hero, if at all.** It works (microphone minus K is "my", Humez) but adds a decoding step on top of the picture (INFERENCE).
8. **Pictures sit on the type's line and at its size.** Same cap height, same baseline, equal visual mass. Goodspeed records two schools: symbols matched to the type's weight and style, and later work that contrasts object and text. Your chrome objects against keycaps are the contrast school, so match size and baseline, not material (Goodspeed; INFERENCE for the application). Round 1's framing rule (object fills about 70% of a square) serves this.
9. **A little jump, then the answer.** Aim for Glaser's "fraction of a second". Test each line on one cold reader. If it takes more than about three seconds, swap the picture or make the word a key (Glaser; the time limit is round 1's rubric).
10. **Say it out loud.** The decoded line must be a normal sentence in your accent. Homophones that only work in one accent fail elsewhere (INFERENCE).
11. **The words are always also real text.** The full line must exist as real, selectable text for screen readers and search. That is WCAG's text alternative for non-text content ([WCAG 2.2, 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)). Round 1 already sets keycap legends as real type.
12. **The rebus is the hero, not the logo.** IBM keeps its rebus as a secondary mark next to the real logo (IBM design language, snippet). Let the line be read once and remembered, and keep a plain wordmark elsewhere (INFERENCE for your site).

### Procedure for a word list

1. Write the sentence out in full as plain text first (rule 11).
2. Tag each word Thing, Sound or Key (rule 1). Your name and role words go straight to Key (rule 3).
3. For each Thing or Sound word, list two or three candidate objects. Strike any with two common names (rule 2) or that cannot be an inflated chrome toy (round 1 style).
4. Group into lines of three or four units with one or two pictures (rule 4). Check each line uses one mechanic (rule 5).
5. Read each line aloud (rule 10). Then show it to one person cold and time them (rule 9).
6. Only then send the object list to generation. A word cut here costs nothing. A word cut after rendering has already cost a run.

## 4. FLORA Techniques for consistent product or object sets

### What FLORA's docs say about Techniques

From [Techniques](https://docs.flora.ai/nodes/techniques.md) and [Technique Builder](https://docs.flora.ai/nodes/technique-builder.md) (undated, Doc):

- Techniques are saved multi-step workflows with library categories including Product Visualization and Brand & Visual Design. Shift+T opens the picker.
- Inputs need a name, a description of up to 40 characters, an optional toggle and up to 100 presets each. Input types include text, imageUrl, videoUrl and **model3dUrl**.
- Supported inside a Technique: image, video and text nodes, Action, **Element**, Document, Router and **Batch**. Elements in Techniques arrived in No. 074 (2026-07-03).
- **The Builder page contradicts itself on Batch:** one list includes it, a red hint says Batch is "not supported anywhere in a Technique". The changelog (No. 070, 2026-06-05) says batch nodes now work in Techniques ([flora.ai/updates](https://www.flora.ai/updates)), so the hint is probably stale (INFERENCE). Test a tiny Technique first. Alternatively, put an outer Batch Node of up to 100 items around a published Technique.
- Visibility: Private, Workspace or Community (reviewed by FLORA). Each Technique gets an app link and runs in App Mode without a canvas.
- Editing is in place: "Anyone using it will get the new version the next time they run it." No version pinning is documented.
- API and MCP: list, get and run endpoints. There is no quote call; cost is `run_cost` times the number of runs ([API techniques guide](https://docs.flora.ai/api/guides/techniques.md); [MCP recipe](https://docs.flora.ai/mcp/recipes/run-a-technique.md)).

### Techniques that matter for an object set

The public library at [flora.ai/techniques](https://flora.ai/techniques) lists about 120 names without dates or prices. Your account sees 173 entries through the connector, many of them test entries (Live). Prices below are from `flora_get_technique` (Live).

| Technique | Inputs, then outputs | Price per run | Use for the rebus |
| --- | --- | --- | --- |
| **Icon Pack** | Style reference image plus a text list of about 6 items; **one** 5:4 image of the whole set | $0.976 | Fastest way to see 6 words in one look on one sheet. Exploration only: one sheet means cropping, and the style comes from one image |
| **3D Subject Render** | One text subject; 6 images in fixed styles including Hyperchrome, Holographic Glass and Prismatic Acrylic | about $0.95 (list) | One object in six looks; a quick look-finder, not a set tool |
| **Develop an Object** (Live only) | A text description plus up to 4 optional reference images; one object photograph | $0.222 | Closest to route 1 as one node: description plus anchors per object. Built for story objects; untested here |
| **Texture Match** | Product image plus texture reference; one 16:9 image | $0.302 | Push a drifted object back to the anchor's chrome; the 16:9 output needs a crop |
| Material 3D Logo Render Engine | One logo image; 16 images in a set of materials | about $1.22 (list) | Your operators (+, =) or a monogram across materials |
| 3 Angle Shoot | One front shot; 45, 90 and 180 degree views | about $0.32 (list) | Angles for motion or Multi-View 3D input |
| Character Lock | One character image; 6 angles | about $0.79 (list) | Angles for the most character-like objects |
| Product Recolor, Image Recolor, Color Transfer | Image plus palette or color reference; recolored versions | $0.09 to $1.24 (list) | Enforce cobalt and red on a near miss |
| Relighting | **One image only**; 4 relit versions | $1.402 | Not steerable to your rig. Use only to see whether lighting is the problem |
| Studio Shot | One image; 4 shots at 9:16, 5:4, 4:5 and 16:9 | $1.35 | Not for a 1:1 set |
| Background Remover | One image; cutout | $0.002 (list) | Cheapest cutout. Bria Guided Remove Background keeps original pixels (round 1) |

Watch the prices: the list call and the detail call disagree. Relighting is $0.522 in the list and $1.402 in detail; Studio Shot $0.45 against $1.35; Icon Pack $0.616 against $0.976 (Live). Trust the detail call, then the quote at run time. `flora-pdp-deck` measured that a Technique "settled at exactly its quote" while a plain generation "quoted 0.253 and settled 0.519 (2.05x), twice".

Probe before you trust a Technique. `flora-pdp-deck`: "a declared imageUrl input may be IGNORED. One returned 8 views of the branded product it was authored on, status completed, no warning... Probe once and LOOK before routing a set through it."

### FLORA's skills catalog: what is public and what is not

- [FLORA's skills page](https://docs.flora.ai/mcp/skills.md) says there are 57 skills: 18 workflow skills and 39 one-job skills, "mirrored to the public flora-mcp-skills repository".
- The repository's latest commit (2026-11-16) holds only the **18 workflow skills**. The Technique skills (relighting, studio shot, recolor SKUs, three angle shoot and the rest) come only from the server's `flora_discover_skills` (Doc and Live).
- Round 1 cited the repo for those skills; they are server-only.
- The one I opened, `flora-recolor-skus`, runs GPT Image 2.5 Flare at about $0.06 a colorway. Its prompt is "Same exact photograph, same shape, label, surface texture, background, light and framing. Change only the <part> colour to <colour>." (Live)

### Recommendation for item 4

Build your own Technique, as round 1 planned. The research now gives its shape:

- **Inputs:**
  - The object noun as text, with presets from the word list.
  - The anchors as fixed images. An Element would fit here, but only on the models Elements support.
  - For route 5, a `model3dUrl` input.
- **Inside:** the rig block as a fixed text node, one image node and a FAIL IF list.
- **Around it:** an outer Batch Node of up to 100 nouns, which avoids the Batch-inside-Technique contradiction.
- **After it:** the Brand Consistency Audit with the style bible as the rules, judged as a contact sheet.

Use Icon Pack once, early, as a cheap look test: one run, six of your words, one sheet. It is not a production tool.

## What this changes in HOW-WE-DO-IT

| Item in HOW-WE-DO-IT | Change |
| --- | --- |
| Route 2 category "style" | Use Material, check the preview and treat the route as optional |
| Route 3 "Recraft V4 Styles Pro" | Built through the Recraft Style Creator trainer (1 to 10 images, Precise); pass `colors` and `background_color` |
| Route 4 "Flux 2 LORA or Krea 2 Turbo LORA" | Krea 2 Turbo LORA only. Start steps near images times 20; diverse objects; sweep strength 0.8 to 1.3 |
| Route 5 | Matte clay into image-to-3D; chrome material set in Blender and the GLB re-imported; Sheet view for the camera; the HDR from section 2 |
| Relighting and Studio Shot in "normalize" | Remove. Neither can target your rig or a 1:1 frame |
| "Template or tool" table source | The Technique skills are server-only, not in the public repo |
| Head-to-head step 3 | Routes 1 and 3 first; route 5 on one object in parallel; route 4 at 10 or more keepers; route 2 only if time allows |
| Every prompt | End with a FAIL IF list of visible artifacts (FLORA `flora-pdp-deck`) |

## Not verified, and why

- No route was run, so every best practice here is untested on chrome rebus objects.
- Rand's Golden Circle purpose, the 1981 versus 1982 date and his "least likely to be misread" remark rest on single snippets. MoMA, Cooper Hewitt and the Art Institute of Chicago returned 403 or 503.
- Glaser's sketch year (1976 or 1977) and the commissioning agency's exact name are unsettled. Heller's and Humez's wording reached me only through a summarizing fetch.
- No 2023 to 2026 rebus examples were found.
- The Poly Haven HDRIs were sized but not looked at.
- Meshy's statement on reflective surfaces and the albedo-baking finding were seen as search snippets only.
- The Recraft `image_weights` field comes from a search snippet of Recraft's docs; FLORA does not expose it.

## Sources

Read on 2026-12-19 unless a date is given. Pages with no date of their own are marked undated.

**FLORA docs and repo**

- https://docs.flora.ai/editor/elements.md (undated)
- https://docs.flora.ai/nodes/3d-node.md (undated)
- https://docs.flora.ai/nodes/3d-node/image-to-3d.md (undated)
- https://docs.flora.ai/nodes/3d-node/3d-to-3d.md (undated)
- https://docs.flora.ai/models/3d-models.md (undated)
- https://docs.flora.ai/nodes/techniques.md (undated)
- https://docs.flora.ai/nodes/technique-builder.md (undated)
- https://docs.flora.ai/nodes/batch-node.md (undated)
- https://docs.flora.ai/api/guides/loras.md (undated)
- https://docs.flora.ai/api/guides/techniques.md (undated)
- https://docs.flora.ai/mcp/skills.md (undated)
- https://docs.flora.ai/mcp/recipes/run-a-technique.md (undated)
- https://docs.flora.ai/llms.txt (undated)
- https://www.flora.ai/updates (entries No. 070, 2026-06-05; No. 074, 2026-07-03; 2026-08-28; 2026-09-20; 2026-09-26)
- https://flora.ai/techniques (undated library page)
- https://github.com/florafauna-ai/flora-mcp-skills (commit debcc7c, 2026-11-16): skills `flora-batch-generate`, `flora-pdp-deck`, `flora-refine-loop`, `flora-brand-consistency-audit`, `flora-brand-ad-pipeline`, `flora-run-technique`, `flora-start-here`

**FLORA, live through your connector (read only, 2026-12-19)**

- `flora_list_techniques` (173 entries) and `flora_get_technique` for Icon Pack, Develop an Object, Texture Match, Relighting and Studio Shot
- `flora_list_lora_trainers` for your own workspace
- `flora_discover_skills` for `flora-recolor-skus`

**Model vendors**

- https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana ("The ultimate Nano Banana 3 prompting guide", 2026-12-09)
- https://deepmind.google/models/gemini-image/prompt-guide/ (undated)
- https://www.recraft.ai/docs/recraft-models/recraft-v4-styles.md (undated; release stated as August 2026)
- https://www.recraft.ai/docs/api-reference/styles.md (undated)
- https://www.krea.ai/docs/user-guide/features/style-training-guide.md (undated)
- https://docs.meshy.ai/image-to-3d (undated help page)
- https://docs.meshy.ai/en/api/image-to-3d (undated API reference)

**LoRA practice and research**

- https://arxiv.org/pdf/2412.04465 (UnZipLoRA)
- https://arxiv.org/pdf/2402.12004 (Direct Consistency Optimization)
- https://huggingface.co/blog/alvdansen/enhancing-lora-training-through-effective-captions (Community)
- https://25621.github.io/ai-learning-guides/guides/image-generation/projects/style-lora/ (Community)

**HDR and lighting**

- https://docs.blender.org/manual/en/latest/render/cycles/object_settings/cameras.html (updated 2026-12-18)
- https://docs.blender.org/manual/en/latest/files/media/image_formats.html (updated 2026-12-18)
- https://polyhaven.com/hdris/studio and https://polyhaven.com/license
- https://api.polyhaven.com/assets?type=hdris&categories=studio (queried 2026-12-19)
- https://www.lightmap.co.uk/hdrlightstudio/features (undated)
- https://lightmap.co.uk/blog/perfect-product-render (2022-09-27)
- https://www.cgchannel.com/2022/10/download-25-free-studio-hdri-maps/ (2022-10-30)
- https://helpx.adobe.com/photoshop/desktop/adjust-color/hdr-and-channel-manipulation/features-that-support-32-bpc-hdr-images.html (undated)
- https://pbr-book.org/4ed/Cameras_and_Film/Spherical_Camera (undated)

**Rebus**

- https://www.ibm.com/history/logo (undated; quotes checked against the page)
- https://designobserver.com/feature/a-bee-c-paul-rands-bee-fixation/39838 (Steven Heller, 2018-05-15; summary only)
- https://www.smashingmagazine.com/2010/07/12/milton-glaser-art-design/ (July 2010; quotes checked against the page)
- https://www.wallpaper.com/design-interiors/corporate-design-branding/milton-glaser-i-love-new-york-logo (undated; quotes checked against the page)
- https://blog.oup.com/2010/08/rebus/ (Humez, 2010-08-12; summary only)
- https://eyeondesign.aiga.org/fcd2d4f3d70390ca1734749df06fd904/ (Goodspeed, "Who Needs Words When You Have Symbols?", 2022-04-25; quotes checked against the page)
- https://en.wikipedia.org/wiki/Rebus (secondary; history and puzzle types)
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html (WCAG 2.2, 1.1.1)
- Snippets only, pages did not load: Swann Galleries lot 2314; Cooper Hewitt object 18695343; University of Michigan Museum of Art 2016/2.202; IBM design language rebus page; MoMA works 128649 and 129088
