# Status

> **The current work is not here.** Since 28 December 2026 the rebus objects live in the private repo `ritacompany/Swipe`: read `branding/README.md` there first.
> What is below is the 18 December plan and the research. The object list and the next step in it are out of date.
> This repo is public, so new object work, prompts, photos and chats never go in it.

Read context/BRIEF.md first for the project, then context/DECISIONS.md for what is decided.

## Update of 2026-12-17: decision session

- Nothing about the style had been decided before this session. Earlier sessions only sorted and researched.
- Decisions are now made one at a time with the user and recorded in context/DECISIONS.md and decisions.json. The gallery shows them at #decisions (nav: Decisions).
- The user's two lists (context/inputs/USER-LISTS.md) are mapped: every rebus tag has a candidate object and the eight open concepts have three options each. See DECISIONS.md.
- Do not plan around any tool or tool canvas the user has not chosen. Tool choice is the user's and comes after the style.
- No tool is chosen. The tool is picked after the style is settled. FLORA and the model reports in context/research/ are options, not decisions.
- 2026-12-18: the user put the first style question (one style or two) on hold. Next step is reviewing the board pins together (Keep, Uncertain, Reject marks). A Rebus builder is parked under Later in DECISIONS.md; keep object framing identical so objects can swap between slots.
- Nothing has been generated. Every prompt in the playbook is untested.
- A separate session (the user's other Claude account) builds the hero layout from the rebus tags with placeholders. This project does not build the layout; it hands that session a placeholder spec once the style and object list are settled.

## Gallery features (from earlier sessions)

- Routes: Gallery, Styles (#styles, #styles/<id>; #clusters redirects), Combinations (#combos), Decisions (#decisions), Playbook in the footer (#playbook).
- data.json per-pin fields include role, mot (motifs), ser (series), flag (reference only) and dup.
- Review marks in db collection "marks" (doc id = pin key, fields v and at; v is keep, maybe or reject, shown as Uncertain for maybe). Comments in db collection "notes" (fields text and at). localStorage fallbacks pbx-marks and pbx-notes.
- Measured board colors: cobalt #244DBC, red #D8312C, near black #050608.

## Update of 2026-12-18: objects only, object styles

- The gallery now shows only standalone objects: 80 pins. The other 83 (layouts, posters, scenes, portraits, backdrops) stay in data.json with arch=true and are hidden.
- The old look clusters are replaced by 11 object styles in data.json styles[]: Melting chrome, Holographic chrome, Clear crystal, Translucent candy, Rhinestone encrusted, Glossy vinyl toy, Spiked and barbed, Material swap, Uncanny kitsch, Clear Y2K tech, Keycaps. Each has a recipe (material, form, surface, light, bg, color, avoid), a prompt sentence and a short prompt. Pins carry os (main style) and os2 (also fits). c and c2 are the old clusters, kept for history.
- Uncanny kitsch has an "expand" note listing references to collect; it has only 7 pins.
- Combinations are labeled as candidate sets, not decisions, and the keycap combination is gone (DECISIONS.md: tag pills are the words). The backdrop and site layout picks left the UI (still in the Playbook).
- The Playbook text still names the old clusters in places; treat data.json styles[] as current.

## Update of 2026-12-18 (later): styles from characteristics and taste

- The 11 hand-sorted object styles were replaced. Each of the 80 objects is now tagged on 8 characteristics (form, finish, color, light, character, mood, twist, lineage) in data.json pins[].tg.
- Styles are computed clusters of those tags (weighted overlap, average linkage, 10 clusters): Millennium tech relics, Creepy-cute toys, Quiet glass luxury, Studio 3D wordplay, Iced-out everyday things, Armored and spiked, Surrealist skin swaps, Glowing jelly creatures, Uncanny porcelain kitsch, Melting chrome. Names are shorthand; each style in data.json styles[] has a signature (shared characteristics with counts), a taste reading, lineage with outside sources, nearest style and a prompt recipe.
- data.json taste{} holds the board-wide taste profile (all 163 pins), threads that cross styles, the vocabulary and the method. Code: context/taste/*.py.txt. Method notes: context/STYLES-METHOD.md.
- The user's point (2026-12-18): a style is a set of characteristics and a taste, not a shared material or a name. Do not regroup by material.

## Update of 2026-12-18 (round 5): style vs object vs accent

- Styles are now computed from rendering only (rendering treatment, finish, color, light, mood): Liquid chrome, Candy-gloss plastic, Glowing translucent, Flash-lit sparkle, Clear crystal, Real-texture product shot, Soft vintage collectibles. Object type (pins[].ot) and accents (pins[].acc) are separate layers with their own tabs (#objects, #accents).
- 83 objects: the chrome-trim CDs (137, 138) and the cat in a diamond collar (84) were restored. 80 hidden pins are listed at #hidden and can be marked or commented.
- The user's likes and hesitations from 2026-12-18 are in context/TASTE-NOTES.md and were written as marks and notes in the shared store.
- Combinations (#combos) are candidate mixes of style + objects + accents based on those likes, ids c1 to c5 (no playbook prompts for these yet).
- Code: context/taste/*.py.txt (tags.py has RENDER, OBJ, ACC; cluster2.py and build2.py are the current pipeline).

## Update of 2026-12-18 (round 6): style = the look, material is per object

- The user corrected round 5: grouping by material (chrome, crystal, plastic) is the same mistake as grouping by object. Their liked pins come in 7+ materials, and some planned objects (a stuffed green bunny) will be furry, not glossy.
- Styles are now computed only from the look: lighting, tone, realism, staging, weirdness, background (pins[].look; cluster3.py, build3.py). Five styles: Moody hero (Your style, 49 objects), Bright white studio, Night flash photo, Daylight surreal photo, Bold color field.
- Your style = the shared look of the 13 pins the user loves (styles[0].liked, likedSig). Every object has pins[].fit to that set. The recipe says the surface follows the real material and the weirdness should be pushed further than the references.
- Material is its own layer and tab (#materials), next to Objects (#objects) and Accents (#accents).
- The user's original lists are in context/inputs/USER-LISTS.md (rebus tags and "things of me"; green bunny = stuffed animal, fur).

## Update of 2026-12-18: object session (in progress)

- New file context/OBJECT-PLAN.md: every item on the user's "things of me" list and all 14 tags, each with material, accent, surreal twist, weird level (1 to 3) and status. All entries are proposals until the user confirms them.
- Plan: one object per tag (14), and a first batch of 5 to define the style before the rest: ice cream cone (liquid chrome, the anchor), platform boots, brain, baseball cap with cat ears, Diet Coke can.
- Proposed merges that differ from DECISIONS.md: cat toy folds into the cap (CAT DAD); the Diet Coke can replaces the horseshoe magnet (ENERGY); tongue-out lips dropped; laptop takes INTENTIONAL DESIGN and the wavy pillow moves to later. DECISIONS.md and decisions.json were not changed.
- Green bunny waits on a photo of the real stuffed animal (user is away from home).

## Update of 2026-12-18: object session, after the user's review

- First batch chosen by the user: cat dad baseball cap (photo of the real cap), platform boots at a low angle, Diet Coke can, game controller, sunglasses. This replaces the earlier proposed batch.
- Ice cream is not chrome and is now the diabetic object. The user does not love the chrome ice cream pin (8b0234); TASTE-NOTES.md is corrected, but data.json styles[0].liked still includes pin 49.
- Dropped by the user: self tanner, jacket. Later: bag, wavy pillow (photo at home), the user's cats (a place for them).
- Open: something systematic (Lego brick recommended, maybe two objects), the brain (only if the gray chrome and sparkle version works), laptop.

## Update of 2026-12-18: object session, reference specs and style lock

- Systematic object chosen: a building brick whose studs are smaller bricks, recursively.
- The user's reference images are saved at context/inputs/refs/ (boots, controller chrome, cap, sunglasses). The cap photo is cropped to the cap.
- OBJECT-PLAN.md now has a spec per batch 1 object and a recommended way to lock the style: first anchor in Nano Banana 3, then a Recraft V4 Styles style from 3 to 6 approved renders, LoRA only if both drift. Nothing is generated or tested yet; no tool is chosen.
- This session cannot reach FLORA (no FLORA connector), so nothing in the user's FLORA workspace was checked.
- Decided 2026-12-18: acid green is allowed as a second accent color next to red, one accent color per object.
- Decided 2026-12-18: no real logos. Diet Coke, the PS5 controller and the Lego brick are unbranded silhouettes.
- Decided 2026-12-18: the ice cream's diabetic detail is an insulin pen (the user's own), not a glucose sensor.
- Correction 2026-12-18: the ice cream and the diabetic object are separate again. Linking them was a misreading of the user's dictated note; the insulin pen decision is withdrawn. Ice cream stays the favorite snack (real material, proposed twist: melts upward). Something diabetic is open: an insulin pen is not recognizable enough.
- Decided 2026-12-18: the insulin pen stays as its own object (something diabetic), never combined with another object. Proposed twist: rhinestone barrel, one glowing drop.
- Decided 2026-12-18: ice cream is a single scoop in a black and electric violet zebra swirl, melting upward; violet is its accent.
- Decided 2026-12-18: laptop dropped (already in a case study). INTENTIONAL DESIGN goes to an original juice bottle with a cheeky label, in the spirit of the Creative Juice pin; label not final.
- Changed 2026-12-18: the bottle is now a "___ SAUCE" bottle in a new shape; label options from the tactics bank are in OBJECT-PLAN.md. INTENTIONAL DESIGN has no object again.
- Decided 2026-12-18: the bottle is rendered with a blank label first; label text and sauce vs juice come later.
- Correction 2026-12-18: objects do not map to the rebus tags. One object per tag was never the user's idea (it came from the decision session and this session). Objects are things of the user on their own merit; DECISIONS.md's tag-to-object table should be read as suggestions only. Gummy bears dropped (tag filler).
- Added 2026-12-18: wire-wrapped variant of the brick (chrome barbed wire, ref pin 11 e2449f), and a possible unbranded toy figure version.

## Update of 2026-12-18: object session, end

- The user has enough concepts and wants only a few objects. Working set: batch 1 (cat dad cap, platform boots, unbranded Diet Coke can, PS5 style controller with chrome tribal, chrome wrap sunglasses) plus brain, building brick (recursive or wire-wrapped), violet zebra ice cream scoop, acid green insulin pen, blank glowing bottle. Everything else in OBJECT-PLAN.md is parked or later.
- Objects do not map to tags. Specs, references (context/inputs/refs/) and the style lock plan are in OBJECT-PLAN.md.
- Next step: first render (the cap) in the chosen tool to define the style. Nothing has been generated.

## Update of 2026-12-18: combos session

- New file context/COMBOS.md: 12 combination concepts made from the working set and parked items, each with what you see, objects used, why it is weird and readability at small size.
- Top 3 (compatible with each other): Brain freeze (ice cream + brain), Snap can (can + brick), Cat Dad stompers (cap twist on the boots). Together they take the set from 10 objects to 7.
- Proposals only. OBJECT-PLAN.md, DECISIONS.md and decisions.json were not changed. Nothing was generated.
- Later the same day: the user put combos on hold to work on individual objects and explore styles soon. Reactions are in COMBOS.md: sunglasses stay as is, cap sundae out, barbed can liked (wire goes on the can or the brick, not both; recommendation: the can), and the user's own idea of a glitter brain with big open lips (four versions; Thinking out loud recommended).

## Update of 2026-12-25: repo only

- This repo folder is now the only home for the rebus work. Read and write here; the old gallery artifact is not used.
