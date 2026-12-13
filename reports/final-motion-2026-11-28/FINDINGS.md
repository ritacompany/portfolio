# Final pass: motion audit, 28 Nov

Pages: home `/`, Haven `/haven/`, framework `/mondai/framework/`, plus the shared site cursor and end bar.
Widths 1440, 768 and 390. Audit only: nothing under `site/` changed outside `site/dev/final-motion/`.

## In short

- 7 findings: 0 P0, 3 P1, 4 P2. Three need his call (1, 2, 3); four are plain fixes (4, 5, 6, 7).
- Every entrance on all three pages lands, after a fast flick through the whole page and with reduced motion
  on, at 1440, 768 and 390 (`settle-output.txt`). No entrance shifts layout. No text rises.
- The Haven phone flow (his 25 Nov note) starts too early for a slow reader: the chip leaves step 3 while step 5,
  where it lands, is still below the screen. Proposal: start when the list's bottom edge is on screen. Tuner:
  `site/dev/final-motion/flow-timing/`.
- Figma: one read of "haven update journey mobile" (`6445:24415`) for motion data; it holds none. No other frame
  carries timing, so every finding here is sourced to his written notes and the motion rules, quoted.

## Findings

### 1. Haven, 390, Flow updates list: starts before the list is on screen (P1, his call)

- **What is wrong.** The phone list uses the desktop trigger: the slide starts 450 ms after the list's top passes
  80 percent down the screen. The desktop row is 177 px tall, so by then it is whole on screen. The phone list,
  heading included, is 330 px (the steps alone 281), so at a slow read its bottom is still off screen when the
  chip moves. Measured on a 390 by 844 screen at a steady scroll, page clock stepped frame by frame
  (`tools/flow-timing.mjs`):

  | Scroll speed | Today: list when the chip starts moving | Proposal: list when the chip starts moving |
  |---|---|---|
  | 150 px a second (slow read) | top 65%, bottom 104%: step 5 below the screen | top 50%, bottom 89%: whole |
  | 250 px a second | top 56%, bottom 95% | top 47%, bottom 86% |
  | 400 px a second | top 43%, bottom 82% | top 42%, bottom 81% |
  | 800 px a second (flick) | top 10%, bottom 49% | top 30%, bottom 69% |

- **What it should be.** Watch the list's bottom edge instead of its top: start as soon as the bottom passes
  97 percent down the screen (about 24 px above the edge), no wait. At every speed the whole list is on screen
  when the chip moves; at a normal 400 px a second it starts where it does today. The slide itself (2 s, as on
  desktop) is unchanged. Desktop and tablet keep today's trigger.
- **Source.** His note, 25 Nov: "we just need to make sure the scroll timing is proper but we can do that in a
  final animation review" (`reports/haven-flow-order/FINDINGS.md`, last section). Motion patterns, staging: "One
  thing moves at a time where the eye should be".
- **Edge cases, so they are not discovered later.** A reader who stops with the list's last 24 px off screen sees
  nothing move until they scroll a little more. At a steady 400 px a second or faster, the landing happens after
  the list has scrolled off the top, today and with the proposal; desktop does the same at that speed (lands at
  minus 5 percent), so only a shorter slide would change it, and that is his approved timing, not touched here.
- **Pictures.** Before, 150 px a second: `img/flow-phone-before-150.png` (7.8 s: the chip moving, step 5 below the
  edge). After: `img/flow-phone-after-150.png`. At 400: `img/flow-phone-before-400.png`, `img/flow-phone-after-400.png`.
- **To feel it.** `site/dev/final-motion/flow-timing/`: two phones scroll the real Haven page side by side, live
  trigger on the left, the edit panel's values on the right, with the scroll speed and phone height as controls.
  Copy values in the panel gives the numbers to ship. It runs a copy of the Haven page kept beside it with relative
  paths (`tools/snapshot-haven.mjs` makes it from site/haven; run it again after any Haven change), so it works on the
  dev server and in the review preview: `node scripts/review-preview/build.mjs dev/final-motion/flow-timing <out> "Flow timing tuner"`.
  Proof: `img/tuner-preview-viewer-1440.png` and `img/tuner-preview-390.png`, built into a folder and served at a sub path.
- **Recommendation.** Ship the proposal (bottom edge, 97 percent, no wait). It is a three value change in
  `site/haven/haven.js` for the phone list only.

### 2. Haven and framework, every width, end bar: two behaviours for one component (P1, his call)

- **What is wrong.** On the framework page the end bar fades in with the text entrance (1.4 s, quad out, 100 px
  inside the screen). On Haven it has no entrance and is simply there.
- **What it should be.** The same on both. Recommendation: give Haven's bar the text fade, so it arrives like the
  rest of the page's text, as the framework one does.
- **Source.** Motion rules: "Start from the shared entrances ... (text fade, media curtain, stagger)". Brief item 2:
  the same kind of thing should not move differently on two pages without a reason; no note gives one.
- **Pictures.** `img/endbar-haven.png` (shown at 45 ms) against `img/endbar-framework.png` (fades over about 1.4 s).
  Both on the real clock at 1440 and 390.
- **Why his call.** Both pages were approved as they are. Choosing "neither fades" is equally consistent; fading
  matches the rest of each page, which is why it is the pick.

### 3. Haven feedback block and both end bars, 1440 (any pointer screen): the cursor nearly disappears (P1, his call)

- **What is wrong.** The site cursor is a 24 px Neutral/100 dot. Over the light feedback block on Haven (full
  screen, pinned while the next sections slide over it) and over the light end bar on Haven and framework
  (rgb 242, 241, 248), only its soft shadow shows.
- **What it should be.** A dark dot (Neutral/900) while the pointer is over a light surface, switched at once, the
  same way the Haven nav already turns dark over the feedback block. Pill and press states unchanged.
- **Source.** `docs/motion/site-cursor/` (his colour call, 21 Nov: Neutral/100 "to match the button"); motion
  patterns, Fitts's law and staging; the Haven nav rule in `site/haven/haven.css` (`.site-nav.is-on-light`).
- **Pictures.** `img/cursor-bridge-before-after.png` (before, and a mock of the after).
- **Why his call.** It changes a colour he picked. The alternative is leaving it; the dot is still findable by its
  shadow, but on a full screen light block that is a pointer people lose.

### 4. Home, every width: no arrival wait for text already on screen at load (P2, plain fix)

- **What is wrong.** Haven and framework hold anything on screen at load for 0.35 s so the fade does not start
  under the first paint. Home starts at once. Measured at load: at 390 the first work card's two text items are on
  screen and start fading with the first paint; at 768 and 1440 nothing is, so there it shows only when a link
  lands lower down the page.
- **What it should be.** The same 0.35 s wait in `site/js/home-motion.js`.
- **Source.** `site/js/mondai-motion.js` header: "Arrival: anything on screen at load waits 0.35 s"; `site/haven/haven.js`, `ARRIVAL_DELAY = 350`.
- **Before picture.** A 0.35 s timing difference does not show in a still; table 1 row "Arrival" and the code are the evidence.

### 5. Haven, every width, quiz phone: its fade is the odd one out (P2, plain fix)

- **What is wrong.** The quiz phone fades in over 900 ms on a linear ease. Every other fade on the three pages
  runs on the shared quad out.
- **What it should be.** The same quad out ease (`cubic-bezier(0.5, 1, 0.89, 1)`), duration kept. A linear fade
  reads as a slow start and a sudden stop against the text beside it.
- **Source.** Motion patterns: "Slow in and slow out: nothing starts or stops at full speed".
- **Picture.** `img/haven-quiz-phone-fade.png`, real clock at 1440 and 390: the phone brightens evenly frame to frame
  and stops dead at 900 ms. Code: `site/haven/haven.js`, quiz, `phone.animate(... { duration: 900 })`.

### 6. All pages: the shared text ease is written three ways (P2, plain fix, no visible change)

- Home `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, Haven GSAP `power1.out`, framework `cubic-bezier(0.5, 1, 0.89, 1)`.
  All three are quad out; the largest gap between any two is 2.7 percent of opacity, which nobody can see. One
  token in `tokens.css` would stop them drifting. The Haven comment above `revealText` still says "1s, 0.1s
  stagger" against the 1.4 s and 0.15 s in the code beside it.

### 7. Tooling: the shared live capture cannot see these pages (P2, plain fix, not on the site)

- `scripts/live-capture.mjs` serves the repo root, so a page that loads `/js/...` gets 404s: the cursor, contact
  button and home motion never run in its captures. Every page is `index.html`, so runs overwrite each other.
  Its frozen clock drives GSAP and timers only, so it misreports every CSS transition and Web Animation (home
  text, framework text, every curtain). The copy in `tools/live-capture-site.mjs` fixes the first two; the third
  is why the real clock strips (`tools/strip.mjs`) and `tools/settle.mjs` exist. Recommendation: fold the first
  two into the shared script.

## Table 1: every entrance and moving piece, per page

Read from the code on main `06fbb24` and checked against captures. A dash means the page has no such piece.

| Piece | Home | Haven | Framework | Same? |
|---|---|---|---|---|
| Smooth scroll | Lenis lerp 0.1, own frame loop, anchors on | Lenis lerp 0.1, on the GSAP ticker | Lenis lerp 0.1, own frame loop | Same feel. Anchors only on home, where hash links land |
| Text fade | 1.4 s, quad out, opacity only | 1.4 s, quad out, opacity only | 1.4 s, quad out, opacity only | Same (finding 6: written three ways) |
| Text trigger | 100 px inside the screen, once | 100 px inside, once | 100 px inside, once | Same |
| Text stagger | 0.15 s, per block (longest block 4 items) | 0.15 s, per block (longest 5) | 0.15 s, per section, capped at 5 steps, one step per line | Same in effect |
| Arrival wait | none | 0.35 s | 0.35 s | Finding 4 |
| Skipped past | shows at once | shows at once | shows at once | Same |
| Media entrance | none (his call, 16 Nov) | curtain 1.2 s Power3 in out, picture 1.3 to 1, second of a pair 0.3 s later | curtain 1.2 s Power3 in out, photos 1.3 to 1, flat screens 1.08 to 1 (his pick, 12 Nov) | Different with a reason |
| Diagram entrance | none | Journey flow slide, 2 s | Foundation diagram, Pathway by Pathway, 0.14 s apart, 0.6 s each | Different pieces |
| Flow trigger (phone) | none | list top 80 percent, then 450 ms | none | Finding 1 |
| Scroll linked | none | quiz phone pin with a 180 px soft release; profile scrub on the gentle sine | laptop rise on the gentle sine | Same curve family |
| Line draw | none | feedback line 1.4 s Power3 in out | none | One page |
| Carousel | none | end cards: open on hover, 600 ms ease out | Start of week: 0.9 s quart out, number swap 200 ms | Different jobs: a hover reveal and a stepped carousel |
| End bar | none | no entrance | text fade | Finding 2 |
| Phone menu | 200 ms quart out fade | 200 ms quart out fade | 200 ms quart out fade | Same |
| Link hover | instant (his ruling, 9 Nov) | instant | instant | Same; HOVER_STILL_OK 50 |
| Card and pill hover | picture scale 900 ms expo out, text colour 400 ms | pill tooltips 160 ms in, 120 ms out, 300 ms open delay | none | Different pieces |
| Site cursor | one script, spring 400, 30, 1; pill over work card media from 1200 | same script, dot only | same script, dot only | Same; finding 3 for light surfaces |
| Reduced motion | no Lenis, all shown | no Lenis, all shown, flow at its end | no Lenis, all shown | Same; settle check clean |

## Checked and fine

- Entrances land: `tools/settle.mjs`, three pages, three widths, motion on and reduced. The only hidden item it
  lists is home's hover only Learn more inside the card picture at 1440 and 768, hidden on purpose (the cursor or
  the link under the card carries Learn more).
- No layout shift and no rise in any capture; text cut off: none.
- The Select Confidante chip passing over the other labels mid slide is the approved shuffle (desktop since 30
  Sep, phone since his yes on 25 Nov), not a defect.
- The Haven curtain is clean on the real clock (`img/haven-mask-realclock.png`).

## For the lead, not motion

- End bar labels at 390 differ between the pages: Haven uses the short two line labels ("Mondai design system
  CS"), framework the long ones, which wrap to four lines ("Mondai: design system case study"). Static layout and
  words, for the Haven and framework audits. Seen in `img/endbar-haven.png` and `img/endbar-framework.png`.

## Standing checks on this branch

`checks.txt`: site check OK (23 pages: the tuner and its Haven copy are the two added), IMAGES_OK 221, RESPONSIVE_HEALTH_OK 20,
HOVER_STILL_OK 50. Fit 20 and overlap 15, all on the framework page and the same items as main (Start of week side
cards, the "6 of 8" labels); nothing new.
