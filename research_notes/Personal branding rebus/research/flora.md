# FLORA research (accessed 2026-12-17)

All facts below come from FLORA's own site (flora.ai), docs (docs.flora.ai), changelog (flora.ai/updates) or, for section 10, figma.com and help.weavy.ai. Docs pages carry no "last updated" date, so they are cited as "undated, accessed 2026-12-17". Anything not stated by a source is marked INFERENCE.

> Lead session note, 2026-12-17: section 1 below suggests Figma Weave as the hub. The user does not use Weave, so the plan uses FLORA as the hub; everything else in this report stands.

## 1. Verdict

FLORA can do this whole job well. It has the three features the rebus set needs most: Batch Generate (a spreadsheet with prompt variables and shared reference images), Elements (reusable style or object references) and a LoRA trainer, plus cheap background removal and a Figma handoff. But it is a second paid subscription (Starter $18/mo minimum to download exports), and its two documented transparent-background generators (Seedream 5.5, GPT Image 1.5) are not the strongest style-followers. Figma Weave is already paid for and connected to this Claude session, and it exposes the same key models with native transparent output (live catalog). Recommendation: make Weave the hub, and use FLORA only if Weave's batching (Iterators) proves clumsy for 10 to 20 objects. If you do use FLORA, the hub inside it is Batch Generate or a Batch Node feeding Nano Banana Pro with a style Element attached.

## 2. Identity

- Company and URL: FLORA. florafauna.ai now 301-redirects to https://flora.ai/ (HTTP check 2026-12-17). FLORA describes itself as "an AI creative canvas for image, video, audio, text, and 3D" with "50+ models" (https://flora.ai/llms.txt, undated). It does not train its own models; it hosts third-party models (https://flora.ai/canvas.md, undated).
- Products today (https://flora.ai/, undated):
  - Node-based Canvas (web app at app.flora.ai).
  - FAUNA, the in-canvas agent.
  - Ivy, a Mac app (Apple silicon, macOS 15+) that works inside Figma, Photoshop, Blender and other apps (https://flora.ai/ivy.md).
  - Brand OS, which turns brand books into rules (request access).
  - FLORA MCP (agents.flora.ai/mcp) and a REST API with a TypeScript SDK and CLI.
- Recent releases. The changelog is weekly, numbered "No."; all entries below are 2026 (https://flora.ai/updates):
  - No. 091, Dec 2: "FAUNA on Every Node". Gemini Omni 1.2 Flash video. A FLORA ID on every output. "Outputs sent to Figma keep that ID in the layer name."
  - No. 089, Nov 12: FLORA Apps, which turn a workflow into a shareable web app.
  - No. 088, Nov 5: a skills library for agents, and light mode.
  - No. 085, Oct 16: @FLORA in comments, and /skills on nodes.
  - No. 083, Sep 26: 3D imports (glTF, OBJ, STL, PLY, USDZ). Tripo P2 and Meshy 7.1. Claude Opus 5.5 on any node. Explore shows "reference inputs"; the Create reference gallery supports "Pinterest imports".
  - No. 081, Sep 11: "Your trained styles get a real home in the Library", with folders, covers and workspace sharing. One-tap Remove background on Generate.
  - No. 079, Aug 28: 3D node on the canvas.
  - No. 067, May 8: usage-based plans.
  - No. 060, Mar 27: Elements.
  - No. 058 and 059, Mar 13 and 20: Batch Node, Layer Editor, Techniques and Router node.

## 3. Canvas and nodes model

Source: https://docs.flora.ai/nodes/llms.txt and linked pages, undated, accessed 2026-12-17.

- **Node types**:
  - Text: text, image, video or audio to text.
  - Image: text to image, image to image.
  - Video: text, image(s) or audio to video.
  - Audio.
  - Document: PDF to text or image.
  - 3D: text, image or 3D to 3D, output GLB.
  - Image Editor (Layer Editor, compositing).
  - Action and Custom Actions.
  - Batch, Export, Deck, Router and Element.
  - Techniques, with a Technique Builder.
- **Connections**: you wire node outputs into node inputs. "The active generation is what flows downstream." Each node keeps a generation history, and you choose which result is active. "Run all" runs up to 50 nodes in dependency order. Downstream nodes "never re-run on their own" (https://docs.flora.ai/nodes/how-nodes-run.md).
- **Prompts and references**: a connected text node is included in the prompt. You can @mention Elements and images. Element guidelines are added to the prompt the model receives (how-nodes-run.md; https://docs.flora.ai/editor/elements.md).
- **Run count**: the Generate button can run a node "up to 20 times in one go" (how-nodes-run.md).
- **Techniques**: saved, reusable multi-step workflows, from FLORA, the community or your team. A Technique can contain Batch nodes, and it can be run from App Mode or the API (https://docs.flora.ai/nodes/techniques.md; https://flora.ai/canvas.md).
- **Agents**:
  - FAUNA builds and runs graphs from chat. It has "Edit with FAUNA" on every node (Dec 2, 2026), and Create, a chat mode with no canvas that has Remove background, Upscale 2x and Mark up actions (https://docs.flora.ai/editor/fauna.md).
  - FLORA MCP lets Claude, ChatGPT, Cursor and Codex drive canvases, Techniques and generations. It quotes a USD price before each run (https://flora.ai/llms.txt).
- **Styles**: the docs page "Styles (deprecated)" says the old Styles feature "is currently unavailable", although LoRAs still work on supported models (https://docs.flora.ai/faqs-how-to.../styles.md, undated). The Sep 11, 2026 changelog says trained styles now live in the Library, so trained LoRA "Styles" are current and the old preset filters are not. INFERENCE from the two sources together.

## 4. Models exposed

Canonical source: https://docs.flora.ai/models/image-models.md, video-models.md, text-models.md, 3d-models.md and audio-models.md. All are undated; I parsed the raw tables on 2026-12-17. Each page says "Here are all the ... models currently available in FLORA". The marketing page https://flora.ai/canvas.md shows an older, shorter list (for example Wan2.6 image, Recraft V4, Seedream 5.0, Veo3, Gen-4 Turbo, Act-Two, Ray 2, Pika). Some per-model doc pages also exist for models missing from the current tables: Imagen 3 and 4, Flux Kontext Max, Flux Redux, SD 3.5 and Veo 3/3.1. Treat those as possibly retired (INFERENCE).

**Image generation**:
- Ad Delayer.
- Flux 2, Flux 2 Flex, Flux 2 Klein 4B, Flux 2 Klein 9B, Flux 2 LORA, Flux 2 Max, Flux 2 Pro, Flux 2 Turbo.
- FLUX 3 Image, FLUX 3 Image Klein, FLUX 3.1 Image, Flux Dev, Flux Pro 1.1.
- Gemini Nano Banana 3, Gemini Nano Banana 3 Layerize.
- GPT Image, GPT Image 1.5, GPT Image 2, GPT Image 2.5 Flare, GPT Image 2.5 Sunburst, GPT Image 2.6 Flare, GPT Image 2.6 Sunburst.
- Grok Imagine, Grok Imagine Quality.
- Ideogram 3.0, Ideogram 4.0, Ideogram 4.5, Ideogram 4.6.
- Kling O1.
- Krea 2 Large, Krea 2 References Large, Krea 2 References Medium, Krea 2 Turbo LORA, Krea 3.
- Lora Trainer.
- Luma Photon.
- Nano Banana, Nano Banana 2, Nano Banana 2 Lite, Nano Banana 2.1, Nano Banana Pro.
- Patina, Patina Material, Patina Material Extract.
- Qwen Image 2.0, Qwen Image 2.1, Qwen Image 3.0 Pro, Qwen Image Layered.
- Recraft V3, Recraft V4, Recraft V4 Pro, Recraft V4 Styles, Recraft V4 Styles Pro, Recraft V4.1, Recraft V4.1 Flash, Recraft V4.1 Pro, Recraft V4.1 Utility, Recraft V4.1 Utility Pro.
- Riverflow 2.0 Fast, Riverflow 2.0 Pro, Riverflow 2.5 Pro.
- SAM 3.
- Seedream 3.0, Seedream 4.0, Seedream 4.5, Seedream 5 Pro, Seedream 5 Pro (US), Seedream 5 Pro Layerize, Seedream 5.0 Lite, Seedream 5.5.
- Uni-1, Uni-1 Max.
- Wan 2.2.
- Z-Image Turbo.

**Image editing**:
- Bria Guided Remove Background, Remove background (BiRefNet).
- Enhancor V1, V3, V4.
- FLUX 2 Pro Outpaint, Flux Canny, Flux Depth.
- Gemini Nano Banana 3 Inpainting, GPT Image 1.5 Inpainting, Nano Banana Pro Inpainting, Riverflow 2.0 Pro Inpainting.
- Ideogram 4.5 Precise Edit, Ideogram 4.5 Precise Edit Inpainting, Ideogram 4.6 Precise Edit, Ideogram Character.
- Qwen Image Edit, Qwen Image Edit 2511 Angles, Qwen Image Edit Plus.

**Vector and SVG**:
- Arrow 1.0 (+References), Arrow 1.1 (+References), Arrow 1.1 Max (+References).
- Arrow 2.0 (+References), Arrow 2.5 (+References), Arrow 2 Telos (+References), Arrow 2.5 Telos (+References).
- Recraft V4 Vector, V4 Pro Vector, V4 Styles Vector, V4 Styles Pro Vector, V4.1 Vector, V4.1 Pro Vector.

**Upscaling**:
- Gemini Nano Banana 3 Upscale.
- Magnific Creative Upscaler, Magnific Precision Upscaler, Magnific Precision Upscaler V2.
- Topaz Generative Upscaler, Topaz Upscaler, Topaz Wonder 4.

**Video generation**:
- Aurora, fal Recast Pro.
- FLUX 3, FLUX 3 Keyframes, FLUX 3 Max, FLUX 3 Max Keyframes, FLUX 3.1 Video Fast, FLUX 3.1 Video Quality.
- Gemini Omni 1.1 Flash, Gemini Omni 1.2 Flash.
- Grok Imagine.
- Happy Horse 1.0.
- HappyWan, HappyWan Extend, HappyWan Prime, HappyWan Prime Extend.
- HeyGen Video 1.0.
- Kling 2.0 Master, Kling 2.1 Master, Kling 2.1 Pro, Kling 2.5 Turbo Pro, Kling 2.6 Pro.
- Kling 3.0 Pro, Kling 3.0 Pro (Turbo), Kling 3.0 Standard, Kling 3.0 Standard (Turbo).
- Kling 4.5 Preview, Kling 4.5 Preview Draft to Video, Kling Avatar v2 Pro, Kling O1, Kling O3 Pro, Kling O3 Standard, Kling Pro 1.5, Kling Pro 1.6, Kling v4.
- Luma Ray 3.2, MAGI-2, Marey.
- MiniMax H3, H3 Max, H3 Max Extend, H3 Max Recast, H3 Max Turbo.
- Minimax Hailuo, Hailuo 02 Pro, Hailuo 2.3 Pro.
- Runway Aleph 2.0, Runway Gen-4.5.
- Seedance 1.0 Pro, 1.5 Pro, 2.0, 2.0 (US), 2.0 Fast, 2.0 Mini, 2.5, 2.5 (US), 2.5 Finalize, 2.5 Flash.
- Sora 2 Pro, Tencent Hunyuan.
- Topaz Astra 2, Topaz Hyperion 2.5, Hyperion 3 Bit-Depth, Hyperion 3 HDR, Topaz Starlight, Starlight 2.7.
- VEED Dubbing, VEED Subtitles.
- WAN 2.2, 2.5, 2.6, 2.7, 3.0, 3.0 Prime.

Video also has many edit, reference, motion-control, lipsync and upscaler variants (video-models.md).

**3D** (all output GLB):
- Hi3D v3.0, Hunyuan3D v3.1 Rapid.
- Meshy 6, 7, 7.1, 7.5.
- Rodin v2.5, SAM 3D, Trellis, Trellis 2.
- Tripo H3.1, Tripo P2.
- 3D to 3D: Meshy 5 Remesh, Meshy 5 Retexture, Trellis 2 Retexture, Tripo Remesh.

**Text and LLM**:
- Claude Fable 5, 5.1, 5.2. Claude Haiku 5.5. Claude Opus 4.5, 4.6, 4.7, 4.8, 5, 5.5. Claude Sonnet 4.6, 5.
- Gemini 2.5 Pro, 3 Flash, 3.1 Pro, 3.5 Flash-Lite, 4 Argon, 4 Neon. Gemini Flash 3.6, 3.7, 3.8.
- GPT 4o Mini, GPT-5, 5.1, 5.2, 5.4, 5.5. GPT-6 Astra, Luna, Sol. GPT-6.1 Sol, 6.2 Astra, 6.2 Sol, 6.3 Astra.
- Recraft Style Creator, Recraft Vector Style Creator.

**Audio**: ElevenLabs Multilingual v2, Scribe v2, Eleven v4, v4 Turbo, ElevenLabs v3, Music v1, Music v2.5, Sound Effects. Gemini 3.1 Flash TTS. Lyria 3.5. Stable Audio 3.

**Shortlist for per-model research for this project (my recommendation):**
- Nano Banana Pro.
- Gemini Nano Banana 3.
- GPT Image 2.6 Sunburst.
- Seedream 5.5, which has documented transparent backgrounds.
- FLUX 3 Image.
- Ideogram 4.6, for keycap text.
- Recraft V4.1 Pro.
- Krea 3.
- Lora Trainer with Flux 2 LORA or Krea 2 Turbo LORA.
- Remove background and Bria Guided Remove Background.
- Magnific Precision Upscaler V2.
- Optionally Meshy 7.5 or Tripo H3.1, for true 3D chrome objects.

## 5. Style and reference features

- **Elements**:
  - You give 1 or more images (5 or fewer recommended), a Category ("model, product, style, and so on") and optional Guidelines. FLORA builds a single "Element Preview" reference.
  - You use an Element through an Element node or an @mention in a prompt.
  - Elements work with Nano Banana Pro, Nano Banana 2, GPT Image 2, Seedream 4.5 and Riverflow 2.0. FLORA recommends Nano Banana Pro, Nano Banana 2 or GPT Image 2.
  - Elements can be shared to the workspace and kept in folders.
  - "Elements improve consistency, but they can't guarantee perfect consistency."
  - Source: https://docs.flora.ai/editor/elements.md, undated.
- **Multi-reference models**: FLUX 3 family and Seedream 5.5 take up to 10 references, Krea 3 up to 8 and Qwen Image 3.0 Pro up to 3. FLUX 2 Pro and Nano Banana Pro take multiple references without a stated count. Recraft V4 Styles uses your Recraft styles (image-models.md).
- **Custom style training (LoRA)**:
  - The "Lora Trainer" model costs $1.80 per run (https://docs.flora.ai/plans-and-billing/model-pricing.md).
  - The API and MCP route is `POST /loras/train`, which saves a "Style" whose `sty_` ID you pass as `params.lora_id`. Trainer families include `flux-2` and `krea-2` (https://docs.flora.ai/api/guides/loras.md).
  - The legacy docs ask for a minimum of 8 images (styles.md).
  - Trained styles live in the Library (changelog No. 081, Sep 11, 2026).
- **Moodboards**: no dedicated moodboard feature found. The canvas itself and Pinterest imports into the Create reference gallery (No. 083, Sep 26, 2026) are the closest match.
- **Brand OS**: rules for color, type and imagery that agents check against. It is in request-access beta (https://flora.ai/brand-os.md; pricing page marks it "Beta, soon").

## 6. Batch and variation workflows

- **Batch Generate**: a separate spreadsheet page (https://docs.flora.ai/batch-generate/batch-generate.md, undated).
  - Each row has a Prompt, Input images, Model, Resolution and Aspect ratio.
  - "Add in bulk" takes a prompt template with text variables and creates one row per combination. Image variables create one row per image.
  - An "Input images" tray attaches shared references to every row. Rows can also have their own inputs and @mentions.
  - Model, resolution and ratio can be set for all rows from the column header.
  - A cost estimate shows before you run. Generate only runs rows without output.
  - Results show as a table or grid, and download as a zip.
  - "Downloading exports requires a paid plan, and bulk downloads require a plan that includes bulk export."
  - Listed models: Nano Banana 2 (the default), Nano Banana Pro, GPT Image 2, Seedream 5.0 and Krea 2 Large.
- **Batch Node**: works inside a canvas (https://docs.flora.ai/nodes/batch-node.md).
  - A "for each" over images, videos or text, up to 100 items per execution.
  - Text input can be split by line or a custom delimiter, or loaded from a CSV (first column only).
  - Two batches feeding one node can run in Cross mode (N × M results, with a Matrix view) or Zip mode (paired).
  - It also works inside Techniques.
  - Limitation: "Same settings for all".
  - The docs say text batches "inject text content into the prompt parameter". Whether this appends to or replaces the node's own prompt is not stated. To be safe, assemble the full prompt in a text node with the style text on each line (INFERENCE).
- **Variations**: run a node up to 20 times. Every result goes to the node's history, which can be downloaded as a zip (how-nodes-run.md; https://docs.flora.ai/nodes/export-node.md).
- **Seeds**: seeds are named for FLUX 3 Image Klein only (image-models.md). Other models were not checked.
- **Upscaling**: Magnific, Topaz and Nano Banana 3 Upscale. FAUNA has "Upscale 2x".
- **Background removal**: Remove background (BiRefNet, $0.002) and Bria Guided Remove Background ($0.032), which "cuts out named objects, keeping original pixels". SAM 3 also returns cutouts or masks. Layerize models output transparent layers (image-models.md; model-pricing.md).

## 7. Export, pricing and limits

- **Plans** (https://flora.ai/pricing and https://docs.flora.ai/plans-and-billing/pricing.md, undated):
  - Free: $0, 3 projects, text and image models only, no API.
  - Starter: $18 per seat per month, with $18 of usage.
  - Pro: $50 per seat per month, with $50 of usage.
  - Max: $200 per seat per month.
  - Enterprise: custom.
  - Self-serve plans allow up to 8 seats. Yearly billing saves 20%.
  - Usage is billed in dollars at published per-model rates. Top-ups do not expire. Failed generations are refunded. API and MCP access start on Starter.
  - The changelog of May 8, 2026 said Pro and Max included unmetered Nano Banana 2/Pro. The current pricing page does not repeat this, so treat it as unconfirmed.
- **Per-image prices at default settings** (model-pricing.md, undated):

| Model | Default price | Range |
|---|---|---|
| Nano Banana Pro | $0.18 (1K) | up to $0.36 (4K) |
| Nano Banana 2 | $0.08 | not checked |
| Gemini Nano Banana 3 | $0.052 (1K) | up to $0.436 (8K) |
| GPT Image 2 | $0.271 | $0.025 to $0.888 |
| GPT Image 2.6 Sunburst | $0.075 | not checked |
| Seedream 5.5 | $0.024 (2K) | not checked |
| FLUX 3 Image | $0.053 (1K) | up to $0.907 (4K) |
| Ideogram 4.6 | $0.139 | not checked |
| Recraft V4.1 Pro | $0.30 | not checked |
| Magnific Precision Upscaler V2 | $0.121 | not checked |

  - Some models also charge for each input image.
  - The pricing page separately says Nano Banana 2 "averages $0.151 per image".
- **Resolution**: up to 4K on FLUX 3, Ideogram 4.6, Seedream 4.x and Nano Banana Pro. Up to 8K on Nano Banana 3 (price range).
- **Formats**:
  - Image downloads: PNG, JPG, WEBP, and SVG (an AI raster-to-vector conversion).
  - Video downloads: original format, MOV ProRes or GIF.
  - Export Node destinations: Google Drive, Dropbox and Shopify.
  - Source: export-node.md.
- **Commercial use**: "You own the rights to all generated outputs... no usage or commercial limitations tied to plan tiers." Inputs are not used for training. Enterprise adds a CopySight IP-risk score (https://docs.flora.ai/legal/data-security-and-ip.md, undated).

## 8. Collaboration and API

- **Sharing**:
  - Live cursors and comments, with @mention by email.
  - Link sharing, which can be protected by passphrase, and publishing to the community (https://docs.flora.ai/editor/collaboration-and-sharing.md).
  - Sharing outside the workspace is view-only. Editable sharing starts on Starter (pricing page).
  - Workspaces, Organizations, shared Elements and shared Styles.
- **API**: a REST API with a TypeScript SDK (`@flora-ai/flora`) and CLI. It covers projects, canvas (run nodes, apply changesets), generations, techniques, LoRAs, assets and webhooks. Recipes include "batch from CSV" (https://docs.flora.ai/api.md and its index).
- **MCP**: endpoint https://agents.flora.ai/mcp, with install pages for Claude, Claude Code, ChatGPT, Codex, Cursor and VS Code. Tools include flora_list_models, flora_create_generations and flora_train_lora (https://docs.flora.ai/mcp/tools/models-and-loras.md). The pricing page says MCP "works in any agent on all plans", but ongoing generation through MCP needs Starter (pricing.md). FLORA MCP is not connected in this session (INFERENCE from the tools listed here).
- **Integrations**:
  - Figma: outputs are "sent to Figma" with the FLORA ID in the layer name (No. 091, Dec 2, 2026). Brand OS can import from Figma.
  - Ivy, which needs a Mac, drives Figma, Photoshop, Illustrator, Blender and more (https://flora.ai/).
  - Google Drive, Dropbox, Shopify and Unsplash.
  - FLORA Apps turn workflows into web apps (No. 089).

## 9. Proposed FLORA process (MY PROPOSAL, UNTESTED; V = feature verified in docs, I = inference)

**A. Style lock** (about 1 hour):
1. Create a canvas project (V). Add a Text node holding the style bible as a style block (V):
   > 3/4 front view, camera about 15 degrees above, 85mm product look, single centered object filling about 70% of a square frame, inflated soft vinyl toy proportions, mirror liquid chrome surface, softbox reflections, cobalt key reflection from left, thin red rim light from right, pure black background, soft contact shadow, no text, no logos.
2. Generate 3 to 4 "anchor" objects. Use Nano Banana Pro (V, $0.18) and GPT Image 2.6 Sunburst (V) side by side, each run 4 to 8 times (V, up to 20). Pick the 3 to 5 best results (I).
3. Select those outputs, then choose Create Element, category "style", with Guidelines "chrome inflated toy material, cobalt left and red right rim light, black ground; ignore object identity" (V, feature; I, wording). Check the Element Preview. Make sure it shows the material, not one object (V).
4. Optional: if consistency drifts, train a LoRA with the Lora Trainer ($1.80, at least 8 images) on 10 to 20 approved outputs. Then use it on Flux 2 LORA or Krea 2 Turbo LORA (V, feature; I, that it beats Elements here).

**B. Batch the object list**:
5. Option 1, the simplest: use Batch Generate (V).
   - Use "Add in bulk" with the template "A [object] as [style block]", and fill the `object` variable with the 10 to 20 rebus nouns (V).
   - Put the anchor images in the shared Input images tray. Set Model to Nano Banana Pro, Aspect ratio 1:1 and Resolution 2K (V).
   - Duplicate rows for 2 to 3 takes each, or rerun weak rows (V).
   - Elements are not documented inside Batch Generate, so use the tray instead (I).
6. Option 2, on the canvas: Text node (one noun per line) > Batch Node (split "By line") > Image node (Nano Banana Pro) (V).
   - Connect the style Element node into the same Image node (V). Mention it as `#style` in the prompt (V, mention syntax shown as #model and #product in the docs).
   - Up to 100 items per run (V).
   - Save the graph as a Technique so it can be rerun (V).

**C. Keycap words**:
7. Use a second Batch: words split by line > Image node with Ideogram 4.6 (strong typography, V). Ideogram does not accept Elements (V: it is not in the Elements list), so attach the anchor keycap image as a reference if the node accepts one (I). Alternative: Nano Banana Pro with the Element (V).
8. Fix misspellings with Ideogram 4.6 Precise Edit (V).

**D. Hero background**:
9. Image node, Nano Banana 3 or Nano Banana Pro, with 16:9 or 21:9 and 9:16 ratios (V for ratios on Outpaint and nodes, No. 091; I for 21:9 on these specific models). No cutout needed.

**E. QA and transparent PNG export**:
10. Fullscreen review, Matrix view (Cross mode) and color tags in Review Mode (V). Check that rim-light sides, camera angle, scale and the black background are the same across the set (I, checklist).
11. Batch Node of approved images > Image node "Bria Guided Remove Background" (it keeps the original pixels, V). Fallback: Remove background (BiRefNet, V). Chrome on black can lose its reflective edges in the matte. Inspect the edges at 100% zoom (V, zoom; I, the risk). Alternative: generate with Seedream 5.5 transparent background directly (V capability, I quality).
12. Upscale with Magnific Precision Upscaler V2 if needed (V). Remove the background after upscaling (I).
13. Download as PNG (V), or Download All as a zip (V), or send to Figma (V, limited detail). Needs a paid plan for exports (V).

Estimated cost for 20 objects × 3 takes on Nano Banana Pro 1K: 60 × $0.18 = $10.80, plus cutouts at $0.032 each. That fits in Starter's $18 (I, arithmetic from published rates).

## 10. Competitors that affect the recommendation

- **Figma Weave** (formerly Weavy, acquired by Figma):
  - Node canvas, Weave "tools" that package workflows for teammates, and a Figma node that pastes live Figma frames into Weave. It was "free during the beta", and AI credits apply once it is generally available (https://www.figma.com/blog/connecting-figma-and-weave/, 2026-06-24; https://www.figma.com/blog/the-tldr-on-figma-weave/, 2026-10-31).
  - The help index lists Iterators, Prompt Variables, Importing LoRAs, a Figma node and MCP access from external agents (https://help.weavy.ai/llms.txt, accessed 2026-12-17; the article bodies were blocked by Cloudflare).
  - The live catalog in this session shows Nano Banana Pro, Nano Banana 3 (alpha PNG, up to 8K), GPT Image 2.6 (transparent), FLUX 3, Seedream V5.5, Ideogram V4.5 and Recraft 4.1 (weave-live.md, 2026-12-17).
  - Weave is roughly at parity on models and is already connected. It also has native transparent output on its strongest models.
  - FLORA's edge is the documented spreadsheet Batch Generate, Elements and dollar-transparent pricing. This tips the hub to Weave unless its Iterators prove awkward.
- **Krea and Freepik Spaces**: not researched in primary sources. Krea models (Krea 2, Krea 3) are available inside FLORA anyway, so they do not change the recommendation.

## 11. Sources (all accessed 2026-12-17)

- https://flora.ai/ (undated); florafauna.ai 301 redirect.
- https://flora.ai/llms.txt, https://flora.ai/canvas.md, https://flora.ai/ivy.md, https://flora.ai/brand-os.md (all undated).
- https://flora.ai/pricing (undated).
- https://flora.ai/updates (2024 to 2026-12-02), plus these entries:
  - https://flora.ai/updates/director-1-1-styles-library-tool-first-dashboard-2026-09-11.md
  - https://flora.ai/updates/new-dimensions-2026-09-26.md
  - https://flora.ai/updates/fauna-on-every-node-2026-12-02.md
- docs.flora.ai pages, all undated:
  - https://docs.flora.ai/llms.txt
  - models/image-models.md, models/video-models.md, models/text-models.md, models/3d-models.md, models/audio-models.md
  - nodes/llms.txt, nodes/editor.md, nodes/image-node.md, nodes/how-nodes-run.md, nodes/batch-node.md, nodes/export-node.md, nodes/techniques.md
  - editor/elements.md, editor/fauna.md, editor/collaboration-and-sharing.md
  - batch-generate/batch-generate.md
  - faqs-how-to.../styles.md
  - plans-and-billing/pricing.md, plans-and-billing/model-pricing.md
  - legal/data-security-and-ip.md
  - api/guides/loras.md, mcp/tools/models-and-loras.md
- https://www.figma.com/blog/connecting-figma-and-weave/ (2026-06-24).
- https://www.figma.com/blog/the-tldr-on-figma-weave/ (2026-10-31).
- https://help.weavy.ai/llms.txt (index only).
- /tmp/claude-0/s/193833346581/scratchpad/research/weave-live.md (live Weave catalog, 2026-12-17).
