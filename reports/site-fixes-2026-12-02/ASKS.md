# Site fixes, round 1 (2 Dec 2026)

His notes from walking https://chadwick-portfolio.pages.dev, one line per ask. Every ask has one owner session.
Each owner session lists the ids it owns in its own GATES.md (one gate per id, the id in the gate title).
`check-asks.mjs` fails until every id below sits in exactly one session ledger.

## Home and site wide (session: Home and buttons)
- A1: The CHDWCK wordmark is fully visible on the first screen at load; today about 40% of it sits below the fold. Lift it, and the hero text above lifts with it so the layout keeps his design's proportions.
- A2: Learn more on a case study card: when he clicks, it turns white and stays white until the page changes (today it flashes white and drops back to outline).
- A3: Footer Contact button: hover and press like the site's other buttons (fill with white, same style). Remove the in and out movement it does today.
- A4: CW logo in the nav: a hover state, so people see it is clickable, and a pressed state. It goes home.

## Mondai collection page (session: Mondai collection)
- A5: The Mondai case study page (the screen after clicking the Mondai card) shows the new version that was in progress (unmerged branches claude/page-transition-research and claude/mondai-collection-v2). Resume that work and get it onto the site.

## Framework case study (session: Framework scroll and spacing)
- A6: The five Pathways image (Discovery, Cognition and so on) loads in too late while scrolling; start it earlier.
- A7: Add 24 px between the paragraph "The Growth Journey is made up of five Pathways..." and the content below it.
- A8: Focus Areas label in the Pathway section: tell him the current gap to the body below (measured 2 Dec at 1440: 20 px box to box, 34 px top to top, label 20/26, body 16/22). It may want more space. The label repeats the paragraph's first words ("Focus Areas, like user testing..."), which reads oddly: propose a fix.
- A9: Action Item section: its text comes in too late.
- A10: Weekly capacity (more capacity) Action Item demo: the animation starts too late; start it sooner.
- A11: Target and pace: narrow the header column so no line ends with a single orphan word; at least a few words on the last line. Show him how it looks.
- A12: Start of week carousel: reduce the spacing above it; at 1440 the Recalibration supporting text barely fits.
- A13: Start of week carousel: add 24 px between the Recalibration title and "After weeks under about half the hours...".
- A14: Start of week carousel: remove 4 px between the cards and the five dots below.
- A15: Across the framework page, content loads in too late when scrolling at a normal or fast pace. Every reveal should finish before he has scrolled past it.

## Haven case study (session: Haven scroll and spacing)
- A16: Usability testing: the arrows that were made green go back to the grey they were before.
- A17: Confidante program: cut 40 px of vertical space between "The Confidante program is built to adapt..." and the section below it (with the image on the left).
- A18: Quiz: when it starts moving down, it moves further down before it goes back up; it should stand on its own without the supporting column. It rises too quickly today.
- A19: Things rise too quickly across Haven; check whether the cause is the smooth scroll setting rather than each reveal, and fix it at the cause.
- A20: Chat section (introduction chat, quiz and the rest): no dead scroll. Once the left text is pinned, scrolling must keep moving something; no point where he scrolls and nothing happens.
- A21: Chips (for example the insight chips): on hover the text gets lighter; making the rest state a little darker to get the contrast is fine.

## Dropped by him
- The hello chat hover idea at the end of his note: "never mind, it's fine".

## Process for every session (his ask)
- At the start, organise the process: propose the order of work and the list of its asks, and wait for his approval before building.
- Gates with the unlazy skill, one per ask id, before building.
- Site review loop in docs/SITE_BUILD_PLAN.md; question cards tagged [site change].
- After each fix merges to main, give him the exact pages.dev link to the page that changed.
- No domain launch, no indexing, no DNS or Cloudflare changes.
