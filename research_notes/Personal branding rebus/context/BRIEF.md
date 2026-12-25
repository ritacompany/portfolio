# Handoff brief: Personal Branding style research

Written 2026-12-16 by the session that built the gallery. You are the lead research session. This file gives you everything that session knows. Read all of it before you act.

## 1. Who and what

- The user is Chadwick, a designer (Pinterest handle `chadwickux`). Their portfolio site is already dark mode.
- Their Pinterest board "Personal Branding" (https://www.pinterest.com/chadwickux/personal-branding/, public, 171 pins) represents their personal style.
- The end goal is a **rebus** in the hero section of their portfolio. It is built from a set of generated objects that spell words about them: their "superpowers" from the About section of their site. **That About text has not been provided yet.** Do not invent their superpowers. Design the process so the words can be plugged in later, and use clearly labelled placeholder words in examples.
- They want one style (or two styles used together) that can be **replicated across many different objects**. They named FLORA ("flora") and Gemini's newer image capabilities as candidate tools, and they like chrome elements. The hero might get its own color, separate from the dark site.

## 2. The user's own words (verbatim, both messages that define the work)

### Message 1: the original request

> I have a Pinterest board that is called Personal Branding, and it's like a representation of my style. It has a lot of different elements and stuff. I need to figure out the best way to get that to you, essentially, so we can work with it. If we have any skills or any repos or skills out there to help us with this, too. I know you can't do it right now, probably, because I'm on my phone. I'm not sure. Maybe you can. I don't know how that works. But basically, I need some kind of, like, database, and sometimes like a database basically that's organized really efficiently using the impeccable design skill dark mode, taking really strong UX and UI into consideration, especially with things like filtering, sorting, organizing, understanding the layers, if there needs to be layers of organization as well, really having strong information architecture. The gallery should have at least 8 items per row. There should be detail pages where you can click into each of them, which gives your analysis of the image, so like the style you get from it and keywords, anything like that. Because essentially what I want us to do is to look through that and identify, like, you could make those tags, right, and then identify common chords in terms of style, right? And then we can kind of lump certain things together. Maybe we have 2 different styles that we combine in a way, not combine into one style. It may, but that's not really my main concern. But maybe we can use 2 styles of objects. Because essentially I need to create a whole bunch of objects, and I already have some of those in mind. I want to do a rebus that says words that are specific about me, maybe some of my superpowers, if you remember I was talking about those from my about section previously, things like that. So that will go under my hero section. Yeah. And so I want to create a style with flora or something. I don't know, we'll figure something out, but even Gemini's new capabilities, maybe I'll do something like that for us too. We can figure it out, but we need to have enough imagery that goes together to be able to create those things too. So with that, we'll also think about crafting and how we build the right language around this to build what we want once we get there. How we bring in different elements that I want in my personal branding too, or maybe you identify things in this personal branding category too. For instance, I like Chrome elements. I have a dark mode website already. Maybe we can make the hero a different color. I don't know, but that doesn't really matter too much right now contextually. But I want you to just really do a deep dive and create a whole thing that we can go through. And once we have it, we can iterate and turn it into something that we can also use for defining the style, and eventually testing them out in different sessions.

### Message 2: the request that created your session (this is your mission)

> Hold on, before we begin, I want you to have a new session and do an analysis, like give them all the detail of like show them what we built, give them a detailed analysis of it, and then make their task to go out and do research and problem solve and strategize and figure out how we could improve everything on this board in order to achieve the results that we're eventually going to try to achieve with this whole process, you know, including the images types, you know, that we're going to end up wanting to create this also means like thinking about how looking at flora, understanding how flora works, coming up with a process for that point, like how we're gonna create a style that we can replicate across different objects once we're able to, and once that's figured out, then instead of figure out like how that AI model works in terms of like communication. If we need to use multiple AI models, then that needs to be a multi-part task for each AI model. That way that information can influence the branding of file that you just created here. It needs to have full context of everything I said in this message because nothing can be missed and there's multi-levels to it. If we think we should send multiple sessions out to do different elements, that's totally fine as well, as long as the overall objective is achieved /unlazy:unlazy

"/unlazy" means the user wants completion discipline: acceptance gates written before work, nothing left partial, every claim checked before reporting.

## 3. What was built

### The artifact (the "branding file")

- Gallery: https://claude.ai/artifact/8zEXKHpSxTLzU8DCUKcTki
- Slug: `40adb2fb-ec66-4c83-be41-29ce70fd89c7`. Live version when this brief was written: `1797465134-afb8`. Its read mode is `owner`, so it is private to the user.
- It is a multi-file artifact with these files:
  - `index.html`: the app;
  - `data.json`: all pin analysis;
  - `t/<key>.jpg`: thumbnails, 300px wide;
  - `f/<key>.jpg`: full images, at most 720x1100;
  - `context/BRIEF.md`: this file;
  - `context/pins.tsv`: every pin as one row with its CDN image URL and the full analysis.
- Read the files with the claude-artifacts tools: `list_files`, `read_file`, `read_artifact`.

### How to get the source images

`context/pins.tsv` has a public CDN URL for every image. The URLs follow `https://i.pinimg.com/736x/aa/bb/cc/<hash>.jpg`, and those downloads work from a cloud container. Pinterest's own site and API do not work from a container: it redirects to login, and the internal resource endpoints return empty. Do not spend time on them.

### Coverage

- All 171 pins were analyzed, which is 163 unique images, because 8 pins repeat an image.
- The pin list came from the user running a script in their logged-in browser. RSS gives only 25 pins and the public widget only 50.

### Information architecture

The app is a dark mode product UI built with the `impeccable` skill: Geist type, an OKLCH palette and cobalt accent `oklch(0.64 0.2 264)`. It has four routes:

1. **Gallery** (`#gallery`)
   - Facet sidebar with live counts: Layer, Style cluster (with a toggle to also match the secondary cluster), Medium, Subject, Background, Accent color and Material (top 14).
   - "Object-ready only" toggle.
   - Search; press `/` to focus it.
   - Sort by board order, cluster, hue, dark to light or title.
   - Group by none, cluster, medium or accent color.
   - Per-row slider from 3 to 12. The default is 8 on desktop, 6 on tablet and 4 on phone.
   - View state persists in localStorage under the key `pbx`.
   - On mobile the filters live in a drawer.
2. **Detail** (`#pin-N`)
   - Large image and palette swatches.
   - "Read": Claude's style analysis.
   - Rebus reads: words the object could stand for.
   - Facts.
   - Cluster prompt with a Copy button.
   - Similar pins by Jaccard similarity.
   - Previous and next, arrow keys, and Esc to go back.
3. **Clusters** (`#clusters`)
   - 13 style clusters in three layers.
   - Each cluster shows a description, a starter prompt, a strip of pins and its top keywords.
4. **Directions** (`#directions`)
   - Distribution bars: primary cluster, accent color and background.
   - 7 recommended two-cluster pairings, each with example pins.

### Data model

There is one record per unique image in `data.json`. The fields are:

| Field | Meaning |
|---|---|
| `n` | board order |
| `k` | 6-hex key from the image hash |
| `pid` | Pinterest pin id |
| `t` | title |
| `c` | primary cluster |
| `c2` | secondary cluster |
| `med` | medium |
| `mat[]` | materials |
| `sub` | subject |
| `bg` | background: Black, Color, White or Scene |
| `kw[]` | keywords |
| `read` | prose analysis |
| `reb[]` | rebus reads |
| `obj` | object-ready (bool) |
| `w`, `h` | image size |
| `pal` | 6 median-cut colors with their weights |
| `hue` | hue of the accent color |
| `lum` | luminance |
| `fam` | accent color family |
| `cap` | original caption |

### The 13 clusters

They come in three layers. Each line gives the cluster id, its name, what it is, and the cluster's starter prompt.

**Materials**

- `chrome` Liquid chrome: mirror metal on everyday things; melting, dripping, iridescent. Starter prompt: "mirror chrome, liquid metal, iridescent oil-slick sheen, soft studio reflections, isolated on black or white".
- `refraction` Crystal & clear: glass, crystal, clear plastic and gummy. Starter prompt: "clear acrylic or faceted crystal, caustics, prismatic edges, cobalt and red rim light".
- `iced` Iced out: rhinestones, glitter and diamonds on unexpected objects. Starter prompt: "encrusted rhinestones, glitter coating, hard flash, black ground".
- `swap` Material swap: one familiar silhouette with an unexpected skin, such as fur, bread, moss, spikes or barbed wire. Starter prompt: "familiar object silhouette, unexpected surface material, studio product lighting, centered on black".

**Characters & things**

- `toy` Soft toy: inflated, glossy designer-toy characters; pink, lime, eyes, piercings. Starter prompt: "glossy vinyl designer toy, inflated forms, sticker details, soft global light, white ground".
- `deadmedia` Dead media: Y2K hardware and interface, such as CDs, flip phones, drives, payphones and folder icons. Starter prompt: "2000s consumer tech object, jewel case or casing, flash photography, collectible framing".
- `type` Type as object: words made physical, mostly on keycaps. This is the board's built-in rebus mechanic. Starter prompt: "words printed on physical keycaps or labels, tactile 3D type, one word per object".
- `kitsch` Uncanny kitsch: staged surreal photography. Starter prompt: "surreal staged photograph, kitsch props, retro interior, soft film color, uncanny but sweet".
- `portrait` Gel-lit portraits: fashion portraits lit with cobalt and red gels. Starter prompt: "fashion portrait lit with cobalt and red gels, high gloss, 80s editorial, deep shadows".

**Graphic systems**

- `sigil` Chrome sigil: thorned, tribal chrome lettering and rave posters. Starter prompt: "cyber-sigilism chrome lettering, thorns, symmetric lockup, cobalt spotlight on black".
- `aura` Aura glow: blurred light fields; cobalt with a red edge. Starter prompt: "blurred gradient aura, cobalt core with red rim, heat-map blob, grain".
- `poster` Poster grid: Swiss and club-flyer layouts. Starter prompt: "Swiss grid poster, bold grotesk, red and black fields, small technical captions".
- `web` Dark site layouts: one 3D object as the personality of the page. Starter prompt: "dark website layout, hairline grid, giant sans wordmark, single 3D object accent, small technical labels".

### Measured findings across the 163 unique images

- **Primary cluster counts:** aura 20, chrome 19, toy 17, poster 16, refraction 14, web 14, sigil 13, iced 12, swap 12, deadmedia 9, type 8, kitsch 5, portrait 4.
- **Accent color family:** Neutral 46, Blue 37, Red 34, Orange 14, Green 12; the rest are small.
- **Background:** Black 84 (52%), Color 49, White 19, Scene 11.
- **Object-ready:** 75 pins are isolated, legible single objects that could stand for a word.
- **Most common primary plus secondary pair:** aura + poster (11).

### The 7 directions as written in the app

1. **Chrome toys** (toy × chrome). Tagged "Pick for the rebus objects". Inflated toy silhouettes in liquid chrome or clear glass.
2. **Keycap rebus** (type × deadmedia). Tagged "Pick for the hero line". Superpowers printed on keycaps, mixed with object keys.
3. **Cobalt aura hero** (aura × refraction). Hero background color: a cobalt field with a red edge glow.
4. **One object on a dark site** (web × chrome). Site layout model: one object per section.
5. **One object, many skins** (swap × deadmedia). System for the series: one silhouette, a different material per superpower. The folder icon appears seven times on the board.
6. **Jeweled relics** (iced). Accent; use sparingly.
7. **Chrome sigil** (sigil × poster). Tagged "Caution": it reads as a music genre rather than as the user.

The headline recommendation is: "Build objects as chrome toys, spell the hero on keycaps, light it in cobalt."

## 4. Honest critique of the build (start here; verify and extend it)

- **The analysis is one model's single pass.**
  - Clusters, keywords, "object-ready" and rebus reads were all judged once by Claude looking at each image. Nothing has a second opinion.
  - Two clusters are thin: portrait has 4 pins and kitsch has 5.
- **The color metrics are crude.** The accent family is the hue of the most saturated median-cut swatch, which is noisy on photographs.
- **The rebus reads are generic** because the About section and superpowers text is missing.
- **The prompts were never tested in any image model.**
  - The starter prompts per cluster are model-agnostic keyword strings.
  - Nobody knows yet how FLORA, Gemini or any other model responds to them.
- **"Flora" was probably misread.**
  - Direction 5's text says the material-swap system "carries the flora idea without turning botanical", which treats "flora" as plants.
  - The user's second message ("understanding how flora works") makes it near certain they mean **FLORA, the AI creative canvas tool** (florafauna.ai, as far as the previous session knows; verify).
  - Fix that copy.
- **Missing for the goal:**
  - a defined object list;
  - a style bible: locked silhouette rules, material, lighting, camera, background and color;
  - reference sheets;
  - a consistency method for generating many objects in one style;
  - per-model prompt dialects;
  - a QA rubric for "does this object belong to the set";
  - a way for the user to mark favorites or rejects in the gallery, which today is view state only.
- **Intellectual property.**
  - Board images are other people's work. Use them to derive style descriptors and as private reference, not to copy specific pieces.
  - Pins `f4970d` (anime mascot) and `5cd0b5` (glitter ghost king) are fan art of existing characters: reference only, never a basis for generated objects.
  - The sigil cluster is a recognisable current trend.

## 5. Your mission

Treat everything in section 2, message 2, as required. Each item below is part of the acceptance bar.

1. **Absorb and analyse.**
   - Study the artifact and the images: download the images from the CDN and look at them.
   - Produce your own detailed analysis of what was built and of the board itself: what serves the rebus goal, what does not, and what is missing.
2. **Improve everything on the board toward the end result.**
   - Strategize how the board and the gallery should change so they produce the rebus objects and hero. That includes:
     - the **image types** the user will need to create: rebus objects, keycap or word objects, the hero background, material swatches, turnarounds or angle sets, scale and lighting references, and anything else you find;
     - which reference images the board lacks, so the user can go collect them;
     - taxonomy fixes;
     - gallery feature changes.
3. **FLORA.**
   - Research how FLORA works today, from primary sources (its site, docs and changelog), with dates. Cover:
     - its canvas and nodes model;
     - which image, video and 3D models it exposes;
     - style or reference features;
     - batch and variation workflows;
     - export, pricing and limits;
     - collaboration and any API.
   - Then design a concrete, step-by-step FLORA process for producing a set of objects in one replicable style.
4. **Style replication across objects.**
   - Define a model-agnostic method for locking one style and applying it to many different objects. Consider:
     - a style bible;
     - reference images and style references;
     - seeds;
     - image-edit chains;
     - turnaround sheets;
     - LoRA or custom style training where available;
     - a consistency QA rubric.
   - Cover both one-style and two-styles-used-together setups, for example chrome toys plus keycaps.
5. **How each AI model "communicates": one sub-task per model.**
   - For every model the process will use (at least the ones FLORA exposes that matter here, and Gemini's current image model), research and document:
     - prompt grammar and what it ignores;
     - how it takes reference images;
     - consistency and edit features;
     - text rendering quality, which matters for keycaps;
     - transparent or isolated backgrounds;
     - resolution, aspect and limits;
     - cost and access.
   - Then write prompts in that model's own dialect for the recommended directions.
   - Run each model as its own sub-task, using subagents (the user explicitly authorized parallel sub-tasks and extra sessions). Add a model when the process needs it, for example a 3D or image-to-3D model for chrome objects, or a model with strong in-image text for keycaps. Say why you included or excluded each candidate.
6. **Feed it back into the branding file.**
   - Update the gallery artifact so the research changes it. Possible changes:
     - fix the flora copy;
     - add per-model prompt variants per cluster and direction;
     - add a Process or Playbook view (FLORA steps, the style bible and the model table);
     - add the image-type plan and the missing-reference list;
     - add a way to mark keep or reject, if storage allows.
   - Keep what already works:
     - dark mode and the `impeccable` skill;
     - strong IA, filtering and sorting;
     - at least 8 items per row on desktop;
     - the detail pages.
   - Republish to the same slug with `base_version` set to the live version. The prior version stays in history.
   - Re-test it with Playwright at 1440 and 390 widths, checking for page errors and horizontal overflow, before you call it done.
7. **Set up the later testing sessions.**
   - The user wants to test styles in later sessions. End with a test plan:
     - what to generate first;
     - in which tool;
     - with which exact prompts and references;
     - how to judge the results.
   - Also list the decisions only the user can make, such as their superpower words, budget or subscriptions, and hero color.

## 6. Working rules

- **Completion discipline (/unlazy).**
  - Write acceptance gates covering every item in section 5 before you start.
  - Give each sub-task its own gates.
  - Re-verify each returned sub-task yourself.
  - Do not report done while any item is partial. If an item truly cannot be done, mark it abandoned with the reason and say so plainly.
- **Evidence.**
  - Separate verified facts (with source URL and date) from inference.
  - Tools like FLORA and Gemini change monthly, so do not answer from memory.
  - Never present an untested prompt as tested.
  - If you can actually generate images (check which tools you have; some MCP servers offer image generation), you may run small tests and show them. Otherwise say that prompts are untested.
- **Writing style.**
  - The user forbids em dashes and double hyphens. Use commas, colons, semicolons or separate sentences.
  - No Oxford commas.
  - Lead with the answer.
  - Give a recommendation with reasoning, not an unranked list of options.
- **Decide, don't stall.** Proceed on reasonable judgment and state consequential assumptions. Ask the user only for what only they hold, such as their superpower words or their budget.
- **Deliverables.**
  1. The updated gallery artifact.
  2. A research report, published as its own private artifact, holding: the analysis, the FLORA process, the style replication method, one section per model, the image-type plan, the test plan and the user decisions.
  3. A short final message to the user with both links, the top recommendation and the one question you need answered.
- **Do not touch** the `ritacompany/portfolio` repository. It is out of scope.
