# How we do it: the ways to hold one style in FLORA

Written 2026-12-19 by the FLORA research session. Sources: context/research/flora-techniques.md.

FLORA gives us six ways to make many objects look like one set. We test five head to head on the same objects, then package the winner as our own reusable Technique.

The first research round chose models and wrote prompts. It did not lay out FLORA's own templates or the different style-locking routes as things to try. This section does, from FLORA's docs and skill library as published on 2026-12-19.

### The five routes to test

| Route | How it works in FLORA | How it is reused | Strong at | Weak at |
| --- | --- | --- | --- | --- |
| 1. Prompt block plus anchors | Text node with the style block, plus three approved anchor renders wired into Nano Banana 3 (up to 14 references) for every new object | Copy the text node and anchor images into any canvas | Fastest start; transparent output; the anchors are needed by every other route anyway | Drifts over a long set; chrome reflections change object to object |
| 2. FLORA Element | Select 3 to 5 anchors, Create Element, category style, guidelines that say "material and light only, ignore the object" | @mention the Element in any prompt, shared to the workspace | Built for exactly this; one click to apply | Works only on Nano Banana Pro, Nano Banana 2, GPT Image 2, Seedream 4.5 and Riverflow (not Nano Banana 3); FLORA says it improves consistency but cannot guarantee it |
| 3. Recraft V4 Styles | Build a Recraft style from 3 to 6 anchors with precise matching, then generate with Recraft V4 Styles Pro | The saved style works in every project | A true saved style without training; strong at holding a look | No transparent output, so cut out after; may soften mirror chrome toward illustration |
| 4. Trained LoRA | Lora Trainer on 10 to 20 approved objects, then Flux 2 LORA or Krea 2 Turbo LORA | The trained style lives in your Styles Library | Strongest lock for 20 or more objects; prompts shrink to just the object | Needs a good approved set first; can overfit and leak training objects into new ones |
| 5. 3D rig | Image-to-3D (Rodin v2.5, Meshy 7.5 or Tripo P2) in a 3D node, light it with one HDR file you import, capture every object from the same camera with Photo | Save the HDR, camera and staging; every new object goes through the same scene | Identical reflections and light on every object; free turntables (8-view Sheet capture) and motion | Slower; mesh quality varies; the viewer has lighting and camera controls, but no documented material editor for forcing chrome |

**Route 6 is the wrapper, not a rival.** Technique Builder turns whichever route wins into our own node with two inputs (the object word and the anchors). Then every future word, and the hover variants, run through the same pipeline with a Batch node inside, and the Technique can be shared as a simple app.

### FLORA templates and tools that help

FLORA's Techniques are pre-built multi-step templates (library categories include Brand and Visual Design; Product Visualization; Fun and Inspiration. On the canvas, press Shift+T). The full in-app catalog is not published, so a local session with your connector should browse it. These are the ones FLORA documents publicly, through its agent skills that run the same saved Techniques:

| Template or tool | What it gives this project |
| --- | --- |
| Relighting | One object, four relit versions: pull a drifting render back to the cobalt-left, red-rim rig |
| Studio Shot | One product image, four clean studio shots: normalize a rough render onto a studio set |
| Three-Angle Shoot | One front view, then 45 degree, side and back views: turnarounds for motion or 3D input |
| Qwen Image Edit 2511 Angles | Full camera angle control: put every object at the same three-quarter view |
| Character Lock | One character, six angles with the same proportions: useful for the toy-like objects |
| Recolor SKUs | Every colorway of one object with shape, light and framing unchanged: the "one object, many skins" system |
| Color Transfer | Recolor any render into a reference palette: enforce cobalt and red |
| Background Remover, Bria Guided Remove Background, SAM 3, Layerize | Clean cutouts for the hero; Bria keeps the original pixels |
| Patina Material and Material Extract | A tileable PBR chrome material from text or a photo, for the 3D route |
| Ideogram 4.6 Precise Edit | Change only the keycap legend, turn after turn, without drift |
| Batch Node and Batch Generate | Run the whole word list through one setup; Batch Generate is a spreadsheet with prompt variables |
| Brand Consistency Audit (skill) | Checks a finished set against written rules and returns findings with evidence; our style bible is the rule set |
| Film grain and gradient map custom actions | The backdrop grain and color mapping, without a model |
| FAUNA and Brand OS | FAUNA builds canvases from a description; Brand OS (beta, request access) stores brand rules that every agent follows |

### Which model does which job

| Job | First pick | Runner-up | Why |
| --- | --- | --- | --- |
| Find the look | Nano Banana 3 | GPT Image 2.6 Sunburst, Krea 3 | Best prompt following with transparency; the other two give a second taste |
| Anchors | Nano Banana 3 | GPT Image 2.6 Sunburst | Alpha output, mask edits, reads long style blocks well |
| More objects by reference | Nano Banana 3 | Seedream 5.5, FLUX 3.1 | Up to 14 references; Seedream also returns transparency |
| Locked style at scale | Recraft V4 Styles Pro | LoRA on Flux 2 or Krea 2 | Saved styles reuse without prompt drift |
| Material swaps | Nano Banana 3 edit | Recolor SKUs, FLUX 3.1 two-image | Keeps the silhouette, changes only the skin |
| Keycap words | Ideogram 4.6 plus Precise Edit | GPT Image 2.6 Sunburst | Strongest documented spelling; edit legends without drift |
| Same angle every time | Qwen Image Edit 2511 Angles | Three-Angle Shoot, 3D Sheet | Explicit camera control |
| True 3D | Rodin v2.5 in a 3D node | Meshy 7.5, Tripo P2 | Clean meshes; FLORA stages, lights with your HDR and captures |
| Cutouts | Native alpha (Nano Banana 3, Seedream 5.5, Ideogram) | Bria Guided Remove Background | No matting on chrome edges when the model returns alpha |
| Upscale | Magnific Precision Upscaler V2 | Nano Banana 3 Upscale | Edge-preserving detail on reflections |
| Backdrop | Code (CSS gradients plus grain) | Nano Banana 3 for exploration | Sharp at any width and animatable |
| QA | The rubric plus Brand Consistency Audit | Lineup sheet by eye | Set-level drift shows only when judged as a set |

### The head-to-head

1. **Anchors first (route 1).** Padlock, lightbulb and key in Nano Banana 3 and GPT Image 2.6 Sunburst. Keep the best three by the rubric. Every other route starts from these.
2. **Same objects through each route.** The three anchors plus two objects none of the routes has seen (a stapler and a snail), so we test whether the style transfers rather than whether it copies.
3. **Routes 2 and 3 in the same sitting** (Element on Nano Banana Pro, Recraft V4 Styles Pro). Route 5 on one object in parallel, using one HDR. Route 4 only once 10 or more keepers exist.
4. **Normalize, then judge.** Run Relighting or Angles on any near-miss before rejecting it. Then lay all outputs in one lineup, score each with the rubric and run the Brand Consistency Audit with the style bible as the rules.
5. **Pick the winner** by the highest median score on the two unseen objects and the fewest Fix or Reject findings. Package it with Technique Builder.

### Two styles together

Objects use the winning route. Keys always use one master keycap edited per word with Ideogram 4.6 Precise Edit, because no style route spells reliably. Both share the light rig words, and in route 5 the same HDR, so they look lit by one lamp.

### What I recommend trying first

Anchors with route 1, then routes 2 and 3 side by side, because they need nothing but the anchors and both are reusable saved styles. If route 1 alone scores 13 or more on the unseen objects, skip ahead and package it. If chrome reflections keep drifting in every 2D route, move the hero objects to route 5.