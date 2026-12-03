# The CHDWCK scroll moment: what Swipe and the lab say

Written 3 Dec 2026. Read only review. Nothing in `site/` or `style-lab/` was touched and nothing was built.

The moment: scrolling down from the first screen, something happens with CHDWCK (`.hero__wordmark`, an
outlined SVG at 1440 by 293) and the text above it (the lede, "Chicago, IL", "Looking to relocate to NYC").
A separate change adds about one screen of space between the hero and Selected works, and a centred
"Selected works" title above the cards. CHDWCK and the work section are never on screen together.

## How to read the marks

- **Swipe shows**: stated in a Swipe file, with the path. Quoted or paraphrased from it.
- **Infer**: my reading of how it would look or work on his hero. Not in Swipe.
- **Checked**: fetched from MDN on 3 Dec 2026, link given.
- **Unverified**: not checked by me. Needs a test in a browser.

## What I read, and what I did not

Read in full: Swipe `README.md`, `CLAUDE.md`, `LEDGER.md`, `taste/INDEX.md`, `taste/README.md`, `masked-edges.md`,
`layouts/README.md`, and these captures: ryannaghib 10 website effects, charles.unemployed 20 motion design
effects, kopp services sections, 10 niche design hacks, ose.builds 5 hero styles, louyi.ux hero styles,
ayzz 5 hero fixes, detailsdotso top 5, designbyshiv montage, welovedaily (websites that flow, motion portfolio),
20 practical animation tips, 10 niche animation hacks, theecommguy animation tips, 10 niche typography hacks.
Keyword scanned with surrounding lines, not read end to end: the other zachex reels, niki.aroca styles,
davidm_ai layout types, welovedaily layouts part 2, the principles and UX laws reels, kopp navigations and
unslop, 22 backgrounds, the vibe coding and security reels, `taste/INBOX.md`, `layouts/BUILT.md`. None of
the scanned ones held a scroll moment I did not already have from the full reads; the scan terms were scroll,
sticky, pin, parallax, wordmark, blend, mask, reveal, giant, cropped, zoom, stack. I did not open the
reference images in `captures/img/`, so every "shown" below is the capture file's text, not my own look at the frames.
Portfolio: `style-lab/README.md`, `.claude/motion-rules.md`, `.claude/motion-patterns.md`, `site/js/home-motion.js`,
the hero and works parts of `site/css/home.css`, the hero markup in `site/index.html` and the style-lab
`stuck-shared` and `stuck-invert` code.

## What Swipe says about his taste (the base for every fit score)

- **Swipe shows**: he has saved a lot of oversized and cropped wordmark heroes. The Oversized type category
  holds H-060, H-062, H-068, H-077, H-081, H-085, H-095, H-099, H-106, H-109, H-115 and more
  (`layouts/BUILT.md`). The ose.builds reel says of the wordmark hero "People leave the Hero section remembering
  your name" (`captures/2026-12-02-ose.builds-5-hero-styles.md`, item 5).
- **Swipe shows**: he has also saved three reels of expressive scroll and transition effects
  (ryannaghib, charles.unemployed motion effects, kopp services). So there is appetite for a scroll moment on a
  brochure style page.
- **Swipe shows**: the motion craft he saved is restrained: ease-out in and out, ease-in-out for moves, arcs,
  stagger at 50 to 70 ms, exits shorter than entrances, no bounce on everyday UI, follow-through
  (`captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md`,
  `captures/2026-12-01-theecommguy-10-design-tips-animation.md`).
- **Swipe shows**: one counter signal. The zachex editorial reel's caption says "effects add cognitive load"
  (`captures/2026-12-01-zachex-editorial-hero-sections.md`).
- **Swipe shows**: none of his 14 library entries carries a verdict from him yet ("none yet" in `taste/INDEX.md`).
  So Swipe tells me what he saves, not what he approved. Fit scores are inferred from saves plus his own portfolio rules.
- **Portfolio rules, not Swipe**: text reveal, word cascades and scroll lit text were rejected in Haven; parallax
  never on text; sticky holds are used (Haven); no scroll hijacking beyond one deliberate pin; animate transform,
  opacity and clip-path only; scroll scrubs use sine in out; one memorable moment per piece; new motion goes to him
  as a video first (`motion-rules.md`, `motion-patterns.md`).
- **Style-lab**: it holds `stuck-invert` and `stuck-behind`, taken from a Refero reference, and `pixel-break`,
  his own idea from 16 Nov. The README does not say which he picked.

## Two facts about the build that change what is possible

1. **The stuck styles lose their premise.** `stuck-invert` and `stuck-behind` work because CHDWCK stays on
   screen while the works scroll past it. With the added screen of space, CHDWCK and the works are never on screen
   together, so the blend (difference) and the cover have nothing to act on. Only the hold survives, and only inside the gap.
   `pixel-break` is the style-lab idea that gains most: its README says it needed "extra room added there".
   (Reading of `style-lab/README.md`: Infer.)
2. **Home loads Lenis and no GSAP.** `site/index.html` loads `lenis-1.1.20.min.js` and `home-motion.js` only.
   `site/vendor/` holds `gsap-3.13.0.min.js` but I found no ScrollTrigger file there. `motion.js` registers
   `window.ScrollTrigger` only if it exists. So a ScrollTrigger build means adding two scripts to Home. A CSS scroll
   timeline or a Lenis scroll listener needs nothing new. (Files read: Checked in the repo, not in a browser.)

## 1. Swipe items relevant to this moment

Fit is 1 to 5 against his taste as above. "Build" names the cheapest route on his stack: **CSS** is a CSS scroll
driven animation, **GSAP** is GSAP with ScrollTrigger (needs the plugin added), **Lenis** is a listener on the
existing Lenis in `home-motion.js` (`window.__hm.lenis.on("scroll", ...)`) that sets a CSS variable.
"Shown" is what the capture says. "On your hero" is my reading.

### A. Wordmark and type moves

| # | Item | Swipe source | Shown (Swipe shows) | On your hero (Infer) | Build | Fit |
|---|---|---|---|---|---|---|
| 1 | Letter portal | `captures/2026-12-02-ryannaghib-10-website-effects-ai-wont-add.md` item 10 | "OUTSIDE" filled with a landscape photo; scrolling zooms into the letters until the photo fills the screen. | CHDWCK holds a work image inside its letters and scrolling pushes into one letter until the image is the whole screen, then the title and cards arrive on that image or on dark. Uses the gap as the zoom run. | CSS or Lenis: transform scale on a clipped layer, SVG clipPath static | 3 |
| 2 | Zoom through | `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` item 1; same move as ryannaghib item 8 | The camera dives into something and comes out the other side. "Great for intros". | Same family as the portal: the view goes into the wordmark and out into the work section. Only worth it with a visible far side. | CSS or Lenis | 2 |
| 3 | Mask transition | same file, item 6 | The next scene opens inside a growing shape. "For opening a project". | A shape grows from inside the wordmark (a counter of the C or the gap between letters) and the dark of Selected works opens in it. | CSS clip-path on a layer | 3 |
| 4 | Shape or wipe transition | same file, item 12 | Shapes sweep across and uncover the next scene. | One straight edge sweeps up the screen. Above the edge: the wordmark. Below: the Selected works title. A plain wipe, no shape. | CSS clip-path inset, or Lenis | 4 |
| 5 | Photo in type, pop out | `captures/2026-12-02-ayzz.thedesigner-5-hero-fixes.md` item 2 | Giant type used as an image mask with the photo showing through the letters. | Work art shows through CHDWCK as the gap scrolls. Needs the SVG split or a mask layer, since the wordmark is one `<path>`. | Static SVG mask + Lenis or CSS moving the art under it | 3 |
| 6 | Text behind subject | same file, item 3 | A cast shadow under the subject and the word set behind it. | A card or the title crosses in front of CHDWCK. The new gap stops the first card and CHDWCK sharing a screen, so only a lighter piece (the title) could cross it. | z-index + CSS | 2 |
| 7 | Image over type | `captures/2026-12-01-zachex-image-treatments.md` item 3 (H-085) | Giant background word with images placed over it. | The `stuck-behind` look. Dead as built for the same reason as fact 1. | CSS | 2 |
| 8 | Kinetic typography | `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` item 7 | The text itself moves, letters flipping and spinning into a word. "Great for big headlines". | Six letters leave or move one at a time, each with its own offset. Close to the word cascades he rejected in Haven, but this is a wordmark, not copy. | GSAP or CSS with six split paths | 3 |
| 9 | Line draw | same file, item 17 | A stroke animates along its path. "Great for charts". | CHDWCK gets an outline that draws or undraws as you scroll. The SVG is already outlined letters, so a stroke layer is cheap. | CSS (stroke-dashoffset on a scroll timeline) | 3 |
| 10 | Motion trail | same file, item 14 | Fading copies follow a moving object. "Makes it feel fast". | Three to four faint copies of CHDWCK lag behind it as it leaves. Reads fast and loud. | Four stacked copies, CSS | 2 |
| 11 | Jelly scroll | `captures/2026-12-02-ryannaghib-10-website-effects-ai-wont-add.md` item 5 | Cards curve and skew with scroll speed and flatten when it stops. | CHDWCK skews slightly with scroll speed and settles. Playful. His rules say exaggeration never on page text. | Lenis velocity to a CSS variable | 2 |
| 12 | Particle scatter and pixel mosaics | same file item 1; `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` item 5; waiting in `taste/INBOX.md` as pixel-mosaics, dithered-images, ascii-and-pixels | A shape built from dots scatters. Pixel and dither looks are saved as trends. | This is his own `pixel-break` idea. Swipe backs the look, not the scroll version. `motion-rules.md` bans "particle bursts"; pixel-break differs (blocks sampled from the real letters, spread and fade) but that line needs his ruling. | Canvas, as the lab engine | 3 |
| 13 | Glitch | item 10, same file | RGB split and slices. "Edgy brands only". | No. | | 1 |
| 14 | Light sweep | item 19, same file | A band of light glides across a surface. "Feels premium". | A sheen crossing the letters once. Not driven by scroll, and close to the banned glow. | CSS | 1 |

### B. Masks, blends and edges

| # | Item | Swipe source | Shown | On your hero | Build | Fit |
|---|---|---|---|---|---|---|
| 15 | Masked edges | `taste/entries/masked-edges.md` (researched, claim checked, default yes for the method) | Fade by masking the content itself, not by laying a background coloured overlay over it. It "works on any background". | CHDWCK dissolves from the bottom edge up, where it already bleeds off the fold. A mask, not a dark overlay, so it holds on any surface. Moving a gradient needs an `@property`; a clip-path or a moving inner layer avoids that. | CSS mask + scroll timeline, or Lenis variable | 4 |
| 16 | Multiply blending | `taste/entries/multiply-blending.md` | Multiply drops white backed boxes on light surfaces; off in dark mode. | Not usable: his page is dark. The difference blend in `stuck-invert` is a different mode and not from Swipe. | | 1 |
| 17 | Wordmark behind the product | `captures/2026-12-01-zachex-creative-direction.md` item 3 (H-060); `captures/2026-12-01-zachex-editorial-hero-sections.md` item 2 (H-062) | Giant name with the product layered over the letters. | Same as row 6. Proof that layering over a giant name is a look he saves; the new spacing blocks it. | | 2 |

### C. Pinning, stacking and arrival

| # | Item | Swipe source | Shown | On your hero | Build | Fit |
|---|---|---|---|---|---|---|
| 18 | Stacking rows | `captures/2026-12-03-kopp-10-services-sections-not-ai-slop.md` item 4; `captures/2026-12-03-detailsdotso-top-5-inspo-of-the-week.md` item 3 | Each card slides over the one before, which stays pinned. | The hero holds while the next layer covers it. His own Haven pin already does this. With a one screen gap the cover would happen in empty space, so it adds little. | CSS position sticky | 3 |
| 19 | Pinned colour scroll | `captures/2026-12-03-detailsdotso-top-5-inspo-of-the-week.md` item 5 | A pinned background changes colour while cards scroll through. | The stage pins and its tone shifts across the gap. His neutral scale is narrow; a shift would be a few steps of grey, not colour. | CSS sticky + scroll timeline | 2 |
| 20 | Diagonal section entrance | `captures/2026-12-03-kopp-10-services-sections-not-ai-slop.md` item 2 | A section comes in tilted and settles flat. | The works section arrives tilted. Fights the quiet look. | CSS | 1 |
| 21 | Scroll widening or expanding rows | same file, items 3 and 5 | Rows widen or grow as they reach the centre. | Applies to the cards, not CHDWCK. The two cards could open from narrow as they arrive. Out of scope but a free follow on. | CSS view timeline | 2 |
| 22 | Page shrinks back as the next thing arrives | `captures/2026-12-02-kopp-10-navigations-not-ai-slop.md` and detailsdotso item 1 (Realevate) | The page scales back behind the next layer. | Hero scales to about 0.92 and dims as the gap scrolls. Navigation pattern borrowed for a section; weak fit. | CSS | 2 |

### D. Text above, rhythm and space

| # | Item | Swipe source | Shown | On your hero | Build | Fit |
|---|---|---|---|---|---|---|
| 23 | Follow-through | `captures/2026-12-01-theecommguy-10-design-tips-animation.md` item 7 | The container moves first and the details catch up. | The one answer to "and like the text above": the lede and location lines leave a beat before or after CHDWCK, not with it. | CSS animation ranges offset per element | 5 |
| 24 | Stagger at 50 to 70 ms | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 15 (0.07); theecommguy item 1 (about 50 ms) | Group entrances arrive in order. | Three text blocks leave in order, top to bottom. His Haven text stagger is 0.15 s, so use his number. | CSS, or his existing `TEXT_STAGGER` | 4 |
| 25 | Shorter exits, ease-out out, ease-in-out for moves | practical animation tips items 10 and 11; theecommguy item 3 | Exits about 30 percent faster than entries; moving things use ease-in-out. | In a scrub the "duration" is scroll distance, so the exit takes less of the gap than the entry. Use sine in out as his rule says. | CSS | 4 |
| 26 | Breathing space | `captures/2026-12-02-ayzz.thedesigner-5-hero-fixes.md` item 1 | "Remove unnecessary elements and add breathing space between them." | Backs the empty screen itself. An empty screen is allowed to be empty for a moment. | | 4 |
| 27 | Dynamic viewport | `taste/entries/dynamic-viewport.md` | svh for heroes, never 100vh. | Size the gap in `svh` so it is one screen on a phone with the address bar in either state. The hero already uses `100svh`. | CSS | 4 |
| 28 | Scroll margin | `captures/2026-12-01-charles.unemployed-10-niche-design-hacks-part-2.md` item 6 | Give anchor targets a scroll margin the height of a sticky header. | The nav link to `#work` should land on the title, not on the empty screen above it. Infer: needs an offset. | CSS | 3 |
| 29 | Big section index | `captures/2026-12-01-welovedaily-motion-portfolio.md` item 1 (H-103); `captures/2026-12-03-kopp-10-services-sections-not-ai-slop.md` item 3 | A large section number and word along the foot; very large numerals. | An option for the Selected works title. He asked for a centred title; this is a different title design. | CSS | 2 |
| 30 | Balanced headlines | `taste/entries/balanced-headlines.md` | `text-wrap: balance` on short display text. | One line of CSS on the new title. | CSS | 3 |

Not worth listing further: exploded view, flavour spin, page road, photo tunnel gallery, helix, gravity page,
blueprint reveal (all product or photo effects, no CHDWCK link), neo brutalism and the other style trends
(`captures/2026-12-01-niki.aroca-10-niche-design-styles.md`) and the cursor and hover items (kopp 6 to 10, which
live in the cards, not the moment).

**Checked support, from MDN on 3 Dec 2026:**
- CSS scroll driven animations (`animation-timeline`, `animation-range`, `view-timeline`) are listed as Baseline 2026, newly available since October 2026:
  [animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline),
  [animation-range](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-range),
  [view-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/view-timeline),
  [guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations).
  Newly available means older browsers and phones that have not updated lack it, so each CSS build needs the Lenis fallback.
- `clip-path` is Baseline widely available: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path).
- `mask-image` is Baseline widely available, with some parts varying: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image).
- `mix-blend-mode` is widely available since January 2020: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode).
- `position: sticky` is widely available since July 2015: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/position).
- `background-clip: text` is widely available, some parts vary: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip).
  Not usable on his wordmark as built, since CHDWCK is an `<img>` of one outlined path, not text.

**Unverified:**
- That a CSS scroll timeline stays in step with Lenis smoothing on Home. His own lab code (`style-lab/src/lab/styles/stuck-shared/stick.ts`) uses a CSS scroll timeline alongside Lenis and its comment says it "never lags the scroll", but I did not run it.
- Whether `position: sticky` works on the live Home. The lab's `main` is a size container, which the lab comment says breaks sticky and fixed inside it. My search of `site/css/` found `container-type` only in `capacity-demo.css`, so the live page likely avoids the problem, but I did not test it.
- The nav logo (`logo.svg`, 47 by 14) is a different drawing from the hero wordmark (1440 by 293, ratio 3.4 against 4.9), so a "wordmark docks into the nav logo" move would be a cross fade, not a travel. Not verified by eye.

## 2. Three directions

All three live in the added screen. The beats are given as shares of that screen's scroll, and every move
scrubs to scroll with sine in out. All three end on the same still frame: the centred "Selected works"
title on the dark page, then the cards.

### Direction A: Clear the screen

**Structure.** Subtractive. Everything on the hero leaves in order; the gap is the pause before the work.
**Beats.** 0 to 25%: location, then lede, fade out in place, one after the other with a small scroll offset between
them (rows 23, 24). 15 to 70%: CHDWCK dissolves upward from its bottom edge through a mask (row 15), or breaks
into blocks if he picks the pixel version (row 12). 70 to 100%: empty dark, then the title fades in once
(the Haven text fade, no rise).
**What a visitor remembers.** The name going, and then nothing: a held beat of empty dark before the work.
**How it uses the screen.** The empty second half is the point. The space reads as a deliberate pause, not a bug.
**Style-lab.** Descendant of `pixel-break`. The gap supplies the "extra room" that idea asked for. Not
related to the stuck styles, which cannot work now.
**Build.** CSS mask or clip-path inset on the wordmark (transform and clip-path only, as his rules allow),
scroll timeline with a Lenis fallback. Smallest of the three, apart from the pixel version, which needs the lab's canvas engine.
**Risk.** The most "nothing is there" of the three. If the empty half feels like a loading gap, it fails.
(Infer.)

### Direction B: Hold, then hand over

**Structure.** Pin and swap. One stage holds for the gap while two states trade places on a single edge.
**Beats.** 0 to 25%: the lede and location fade out in place, top first (follow-through, row 23). 25 to 50%:
CHDWCK holds still on screen while the page scrolls under the pin (a deliberate hold, as in Haven).
50 to 85%: one horizontal edge wipes up the stage with `clip-path: inset`; CHDWCK is above the edge and the
"Selected works" title is revealed below it, in the same spot, so the name hands over to the work (row 4).
85 to 100%: the pin releases with the title exactly where it will sit, so nothing jumps, and the cards scroll in.
**What a visitor remembers.** CHDWCK being replaced by "Selected works" on one clean line, as if the name
opens the door to the work.
**How it uses the screen.** All of it: the pin is the screen. Nothing is empty.
**Style-lab.** Keeps the hold from `stuck-behind` and `stuck-invert` but drops the overlap and the blend,
which the new spacing kills. Cousin of the Refero reference, not a copy of it.
**Build.** CSS `position: sticky` inside a tall wrapper, `clip-path` and opacity only, scroll timeline with a
Lenis fallback. The stage needs the real `h2` as the second layer, and the nav's `#work` anchor needs a scroll margin (row 28).
**Risk.** The pin is a mild scroll takeover. His rules allow one deliberate pin per page and Haven already
uses one on its own page; Home has none yet, so this would be the page's one. The handover frame has to line
up with the final title position to the pixel or the release shows a jump. (Infer.)

### Direction C: Dive in

**Structure.** Scale and travel. The camera moves into the name instead of the name moving away.
**Beats.** 0 to 20%: text above fades (stagger, row 24). 15 to 80%: the page pushes into CHDWCK. A work image
shows through the letters (row 5) and one letter grows until its counter fills the screen (row 1).
80 to 100%: the image settles to the dark page and the title appears.
**What a visitor remembers.** Falling through the letters of his name into the work. The loudest of the three.
**How it uses the screen.** All of it, with a long, continuous scale.
**Style-lab.** New. Nothing in the lab does this. Closest to `pixel-break` in spirit (the name becomes the work).
**Build.** Transform scale on a clipped layer with an SVG clipPath, scroll timeline with a Lenis fallback.
The wordmark must be split into six paths first (it is one `<path>` now). Needs a decision on which work image.
**Risk.** Scale of that size on text is the exaggeration his motion rules keep off page text. It needs a
phone version (the phone wordmark is a vertical CHDWCK, not this SVG) and a reduced motion still. It makes the
Mondai image the hero of the page before anyone has chosen it. (Infer, plus `motion-patterns.md`.)

### Comparison

| | A: Clear | B: Hold and hand over | C: Dive in |
|---|---|---|---|
| Structure | Subtract | Pin and swap | Scale and travel |
| What the screen is for | A pause | The stage itself | A long push |
| Uses the text above | Leaves first | Leaves first | Leaves first |
| Style-lab link | Grows `pixel-break` | Keeps the hold from `stuck-*` | None |
| Loudness | Quiet | Quiet to medium | Loud |
| Builds on | Mask or canvas | Sticky + clip-path | Scale + clipPath |
| Breaks a rule of his | Pixel version meets the particle ban | One pin on a page that has none | Scale on text, work image chosen for him |
| Phone | Easy, a fade | Easy | Hard, needs its own |

## 3. My pick: Direction B

Pick B, hold then hand over.

- It is the only one that makes the new screen do work. A leaves half of it empty on purpose, which is a
  design call only he should make and which the cheap version of A makes look like a bug. C spends the screen
  on a scale move his motion rules argue against.
- It uses moves his rules already allow: opacity and clip-path, sine in out, a single hold. `motion-patterns.md`
  lists the sticky hold as "used" and approved in Haven; text fade in place is the shared entrance.
- It answers both parts of his sentence. "The text above" leaves in order, then CHDWCK has its own beat, and
  the edge that removes the name introduces the next section's title, so the moment connects the hero to the
  work instead of just clearing the hero.
- It keeps his best style-lab idea alive in the one form the new spacing allows (a hold), and it works with
  the Lenis already on Home and with the CSS timeline where it exists.

What would change my pick:
- If he says the pause matters more than the handover, or he wants his own `pixel-break` idea kept, pick A and
  build the pixel version. The gap was made for it.
- If the Home page must have no pins at all, A is the next best.
- If a swap of CHDWCK for the title reads as the name being erased rather than introduced, B fails on first
  sight and he will see that in the first video. That is the cheapest thing to test: his rules already send
  new motion to him as a video first (`motion-rules.md`), so B costs one rendered clip, not a build.

Open facts that the pick leaves with him: whether the pin is wanted on Home, which of the style-lab
ideas he actually chose, and whether the particle ban in `motion-rules.md` covers `pixel-break`.
