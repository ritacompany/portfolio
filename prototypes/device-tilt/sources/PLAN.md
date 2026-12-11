# Finding portfolios with 3D objects in their work cards

What we are looking for: portfolio sites (product designers first, others fine) whose work or project cards show a
real 3D object, such as a laptop, a phone or another product, standing in the card frame instead of a flat picture.
Our own version is the work grid in `prototypes/device-tilt/work-grid/` (branch `claude/charming-mendel-t2711x`).

- **Match (his ruling, 12 Dec, after 33 candidates):** one object, such as a laptop or a boxed book, standing small
  and alone on the card's own plain ground with empty space around it, so the card reads as a frame holding an
  object. The reference is deanira.co, his only yes: `found/wallofportfolios-shots/deanira.co.jpg`. Look at it before
  starting. Live or rendered both count.
- **Not a match, never present:** a device mockup or product shot that fills the card, a device inside a staged
  scene, video clips, product photography, ordinary project pictures, 3D in only one side section. These are what
  he rejected ("just normal standard pictures").
- **Before presenting:** put the candidate's screenshot beside the deanira reference. Present it only if the object
  sits the same way: alone, small, on plain ground. When in doubt, leave it out and list it as a near miss.
- **Near miss:** 3D only in the hero, on a case study page, or as a background. List these apart, never present them
  as matches.

Each gallery was opened on 11 Dec 2026 to see how it is organised; the plan for each follows from that.

## The shared step: the 3D check

`node probe.mjs list.txt > results.jsonl` reads each site's home page and up to 12 of its scripts. It reports
`3d` when the site loads Spline, three.js, React Three Fiber, model-viewer or a .glb/.gltf model, `maybe` for WebGL
only, and `flat` otherwise. Controls: `node probe.mjs --selftest` (a three.js page must read 3d, example.com flat).
Reading code costs almost nothing; only `3d` sites (and `maybe` when a source runs dry) get a screenshot. The check
cannot see rendered 3D images or video, so where a source leans that way the plan looks by eye instead.

## The loop with Chadwick

When a candidate turns up, the session presents it in its own chat: the site link, one screenshot of the card(s)
at desktop width, and one line on what the object is and how it behaves (turns on hover, follows the pointer,
static render). He approves or rejects it. Keep going until he says stop or the stopping rule is reached.
Write every candidate and his answer to `found/<source>.md`.

## 1. Framer gallery

- Organisation: a "Design portfolio" category (`/community/gallery/categories/portfolio-design/`), separate from
  the general Portfolio one, that loads more as you scroll (about 28 per load). Grid previews are videos. A site
  search works: `https://www.framer.com/community/search/?q=3d&type=site`; the first results for "3d" were
  portfolios. Entry pages link to the live site.
- Plan: search "3d", "spline", "iphone", "device", "three", "webgl". Collect each result's live site, run the 3D
  check, screenshot only `3d` sites. If that runs dry, scroll the Design portfolio category and check about 150 more.
- Stop: about 200 sites checked, or when he says.

## 2. Wall of Portfolios

- Organisation: 2,274 portfolios (sitemap), all product and UX designers. Skill tags page by plain address, 9 per
  page: `/search/skill/3D/` (at least three pages), `/search/skill/Spline/` (two), `/search/skill/Three.js/` (one).
- Catch: the link to the designer's own site is not in the page, even after it fully loads; there is a "view"
  button whose target was not confirmed and may need a login. Use a real browser (Playwright). If the site link is
  behind a login, ask him once in chat and carry on with what is reachable.
- Plan: work through the 3D, Spline and Three.js tag pages (about 50 designers). Open each site, run the 3D check,
  screenshot the flagged ones. Do not browse the other 2,200.
- Stop: all tag pages done, or when he says.

## 3. dark.design

- Organisation: the whole gallery loads at once, 246 sites, with category buttons: All, Agency, AI, Culture,
  Education, Hardware, Personal, Software, Web3. Personal is the portfolio one (49 sites); Agency 42. Entry pages
  (`/site/<slug>`) link to the live site. The category is in the page data as `category_id`.
- Plan: take all 49 Personal sites, run the 3D check on every one, screenshot the flagged ones. Agency only if he
  asks.
- Stop: all 49 done.

## 4. Darkfolios

- Organisation: 61 numbered pages (`https://darkfolios.com/<n>/`), no tags, filters or search. Only the front page
  is plain HTML; later pages need a browser to render their entries (page 2 showed 12). Every entry links straight
  to the site with `?ref=darkfolios`.
- Plan: render all 61 pages in a browser just to collect links (no screenshots), then run the 3D check on the lot
  (roughly 700 to 1,600 sites, estimated from 12 to 27 per page). Screenshot the flagged ones.
- Stop: all pages checked, or 10 approved matches, or when he says.

## 5. Semplice showcase

- Organisation: no filters. 36 sites load first; each "Show more websites" adds about 32. Sites are built in
  Semplice's WordPress builder, so 3D there is more likely rendered images or video than live 3D (an inference,
  not tested), which the 3D check cannot see.
- Plan: skip the check. Screenshot the showcase grid itself (each screenshot covers about a dozen cards) and open
  only the cards that show a 3D object.
- Stop: 5 loads (about 200 sites) with nothing, or when he says.
