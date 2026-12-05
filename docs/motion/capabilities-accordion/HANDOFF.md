# About row accordion: handoff

For any session, on either account, that picks up the About row scroll accordion. Read this first, then
`style_guide.md` and `state_list.md` in this folder.

## What it is

His Branch 1 About row from the MVP Figma file (file 5RO0m4bYYrTvbiaOgaU3tI, CS page, section "Branch 1 and
2", row 6576:6789), animated with the scroll accordion from Reform Co's "Our capabilities" section. The row
pins for one screen of scroll. ABOUT, DSGN GUY and NORMIE close one after another to narrow columns while
their words fade. A blank white end panel slides in from the right and fills the row, where Reform has its
blue "Start a project" panel.

## How to open it and feel it

- `live.html` in this folder is the whole page in one file, with the Satoshi fonts, GSAP and Lenis inside it.
  It needs nothing else: download it and open it in a browser, or publish it as an artifact. It scrolls with
  the same smooth scroll as the site.
- On his main account it is published as the artifact "About row accordion"
  (https://claude.ai/artifact/245J58XVYTR1YqTCPfHtnD). It is private to that account until he shares it from
  the artifact's page.
- The source is `site/motion-lab/capabilities-accordion.html`. Motion lab pages never ship to the live site
  (`scripts/build.mjs`).

## His calls so far (all 5 Dec 2026)

- Use his frames, never Reform's copy or look: "use the text for my two bright frames".
- ABOUT closes like the others: "it's supposed to behave in the same way".
- A small About label above the row, like Reform's "Our capabilities" label, in normal case.
- Height and size follow Reform's viewport behaviour ("use it as a guide"): everything scales with the page
  width from 1200 wide up, and the row sits on the screen bottom and gets shorter on short screens.
- Every line is Neutral/700.
- No card in ABOUT: "it just seems pointless".
- The ending is a panel in the row, like Reform's blue one: "It's literally just a panel". It is white and blank
  until he decides what goes there.

## Open

- His yes on how it feels (gate G4 in `GATES.md`). The video first rule holds: it goes into a real portfolio
  page only after that yes.
- What goes in the end panel.
- Which portfolio page it lives on.

## Changing it

1. Edit `site/motion-lab/capabilities-accordion.html`.
2. Rebuild the one file: `node scripts/bundle-standalone.mjs site/motion-lab/capabilities-accordion.html docs/motion/capabilities-accordion/live.html`.
3. Run `node scripts/check-capabilities.mjs` (sizes and timing at five screen sizes) and
   `node scripts/check-capabilities-live.mjs` (real wheel scrolling with smooth scroll on), then the gates in
   `GATES.md`.

A browser session that cannot run node makes the same change in both files, and the next Claude Code session
rebuilds `live.html` and runs the checks.
