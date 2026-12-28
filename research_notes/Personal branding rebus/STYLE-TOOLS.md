# Style tools in FLORA: what exists and what works for the rebus

Checked live in your FLORA workspace on 2026-12-19 with read-only calls: the trainer list, the model catalog, the Technique library and FLORA's skills. Nothing was generated for this page. "Live" means I read it from your account today. "Repo" means it comes from the research files in this folder.

## Where the style language lives

- **In the repo:** the style bible (Style A chrome toy, Style B keycap), a prompt per model for six models in `playbook.json`, nine model research files in `research/` and round 2 on branch `claude/kind-gauss-jvevrv`.
- **The first FLORA run used that language word for word.** The Nano Banana 3 and GPT Image 2.6 prompts came straight out of `playbook.json`, Style A. So the 24 images are what the repo's prompts produce as written.
- **Not in the repo:** the gallery files written since 17 Dec (STATUS, DECISIONS, OBJECT-PLAN, STYLES-METHOD, COMBOS, TASTE-NOTES and your inputs). I searched every branch of this repo and of Swipe. The only hit is the README line saying they stay in the gallery. The gallery belongs to your other account, so this one can't open it.

## Ways to save a style

| Tool | In FLORA? | How it works (live) | Verdict for the rebus |
| --- | --- | --- | --- |
| **Recraft styles** | Yes | The Recraft Style Creator trainer takes 1 to 10 images (jpg, png, webp), with a base style of any or vector and a match of Precise or Flexible. The style is saved to your Library and runs on Recraft V4 Styles or Styles Pro (Vector versions too). At generation you set size (1:1 and others), style match, a list of preferred hex colors and a background color. There is no transparent output. | **The strongest saved style you have.** Built once, it works in every project and every prompt only names the object. Its one catch: it needs 3 to 6 images that already have the look. Board pins are off limits, so those images have to be our own renders. |
| **Krea 2 LoRA** | Yes | The Krea 2 Trainer takes 4 to 100 images and runs on Krea 2 Turbo LORA with a strength of 0 to 4. | **Later.** Worth training once there are 10 or more keepers. |
| **Gemini custom styles** | No | This is a Gemini app feature: you build a style from reference images or saved colors and fonts, then call it with an @mention (repo, `model-gemini.md`). It has no API, so FLORA can't save or call one. In FLORA the Gemini models only take reference images: Nano Banana 3 up to 14, and Nano Banana Pro through one image list. The Pro model's separate style slot isn't exposed (live parameters). | **Usable only in the Gemini app itself, outside FLORA.** Inside FLORA, reference images do the same job, without a saved style. |
| **FLORA Elements** | In the FLORA editor only | Made by hand in the editor and called with an @mention. The connector has no tool to create one. FLORA built Elements for one subject seen many ways, and they run on Nano Banana Pro, Nano Banana 2, GPT Image 2, Seedream 4.5 and Riverflow, not Nano Banana 3 (round 2). | **A long shot.** If tried, use the Material category. |
| **Midjourney style references** | No | The live model search returns nothing for Midjourney. | Out. |
| **Brand OS** | Beta | Holds brand rules that FLORA's agents follow. Access is by request, and this connection has no Brand OS tool. | Not available here. |

## Templates (Techniques) that could help

All of these come from the live library. None has been run on this project yet. Round 2 found that a Technique can silently ignore an image you give it, so each one gets a single probe run and a look before we rely on it.

| Technique | In, then out (live) | What it does for the rebus |
| --- | --- | --- |
| **3D Subject Render** | Text subject in; six images out, one per look: Hyperchrome, Holographic Glass, Vascular Glass, Obsidian Glow, Spectral Void, Prismatic Acrylic | **The fastest look finder, and it needs no reference image**, so it can run today without touching the board. Type "padlock" and you see six treatments side by side. |
| **Icon Pack** | One style reference image and a list of about 6 items in; one 5:4 sheet of the whole set out | Shows six rebus words in one look on one sheet. It needs one of our own renders as the reference, and the sheet would have to be cropped. A look check, not production. |
| **Develop an Object** | Description plus up to 4 reference images in; one object photo out | The closest built-in match to "style block plus anchors, one object at a time". Test it against our own setup. |
| **Texture Match** | Object image plus texture reference in | Pulls an object that drifted back to the anchor's material. |
| **Image Recolor**, **Color Transfer** | Image plus color reference in | Pulls a render back to cobalt and red. |
| **Material 3D Logo Render Engine** | One flat logo in; 16 materials out | For the operators (+, =) or a monogram across materials. |
| **Place in Scene** | Subject plus scene in; composite with matched light and contact shadow out | Drops a finished object onto the hero backdrop. |
| **Background Remover** | One image in; cutout out | Needed after Recraft, which can't output transparency. |
| **Technique Builder plus Batch** | Our own inputs | Packages whatever wins so every new word runs through one setup. |

Ruled out: Relighting (it picks its own lighting and can't be steered), Studio Shot (never returns 1:1), Sketch to Photorealistic Product Renderer (nine angles of one product), 3 Angle Shoot and Character Lock (angles nobody asked for).

## Critique inside FLORA

- **A free vision judge (live, FLORA's refine loop skill).** FLORA's Gemini image readers cost nothing per call: `i2t-gemini-3-7-flash-i2t` and two more. Each candidate gets described, then compared against written rules, then passed or failed with one named defect and one prompt fix. Only that one fix goes into the next generation. The skill's stop rule: a defect that survives a real prompt change is a limit of the model, so switch models instead of rerolling. One trap: the image has to go in as `image_urls` (a list). Pass `image_url` and the judge answers without having seen anything.
- **The Brand Consistency Audit skill** judges a finished set as a contact sheet against written rules and grades each finding Reject, Fix or Flag.
- **Together:** every image gets checked against your rules before you see it, and you only see the ones that pass.

## Recommended order

1. **Find the look visually.** Run 3D Subject Render on "padlock" and look at all six treatments, alongside the gallery's style work once it's in the repo. You pick the look.
2. **Craft the anchors on a FLORA canvas you can edit.** One text node holds the style block, and the model nodes are wired to it. Every candidate passes the free judge first, then gets fixed one defect at a time. You get the canvas link and can tweak the text node yourself.
3. **Save the look as a Recraft style** from 3 to 6 approved anchors (Precise, cobalt and red passed in as colors), then run the word list through it.
4. **Package the winner** with Technique Builder plus Batch, then audit the set.
