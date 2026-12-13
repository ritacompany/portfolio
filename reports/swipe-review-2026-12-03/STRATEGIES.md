# Swipe review: coding strategies for the portfolio site

Date: 3 Dec 2026. Scope: every file in the Swipe library (README, CLAUDE, taste README and INDEX, all 14 taste entries, the layouts folder, the taste inbox and all 46 capture files) read against the shipped site in `site/` (index.html, mondai/, haven/, soon/, css/, js/). The `dev/` and `motion-lab/` folders are lab work and were not counted as "used on the site".

Your ask: "any coding strategies we can utilize here ... like text alignment, to make it wrap the right way." That is the `balanced-headlines` entry (text-wrap), plus its neighbour hanging punctuation. Both are at the top.

Capture coverage: all 46 capture files were read, but not all line by line. 11 were read in full (the charles.unemployed typography, design hacks, part 2, animation hacks, practical animation tips and motion effects reels, ryannaghib, murphmaxxing, pierredelcourr, ayoships and marcelodesignxh). The other 35 were read at item level (every numbered item and its Means line) with a search through each for code, hover and motion detail; 13 of those (the two niki.aroca files, davidm and ten zachex files) were only opened at item level on a second pass after the coordinator's request. That pass added one technique, the grain overlay (row 24). The rest are layout or style choices with no build technique.

How to read the marks. "Verified in code" means I found the line (file:line given) or confirmed by grep that nothing exists. "Inferred" means it follows from code I read but I did not run it in a browser. Claims about how a CSS or JS feature behaves carry an MDN or spec link in the Sources list at the end, marked fetched (I read the page on 3 Dec) or not fetched (taken from a Swipe entry, so unverified by me).

## Top 5 picks

1. **Finish the text-wrap job (balance on short display text, pretty on body copy).** It is your own example, it is a few lines of CSS, and it is only half done: the site has it on the framework page at tablet widths and on Haven body styles, but not on the home hero line, the About copy, the work card descriptions or the framework page at phone width. Use `pretty` first on anything already matched to Figma, because the 18 Nov test showed balance splitting "Design system CS". Verified in code.
2. **Hanging punctuation on the testimonial quote.** The quote at `site/index.html:111` opens with a curly quote mark, so the first line looks indented by the width of that mark. Hanging it outside the column lines the words up with the edge. Small, but it is the other half of "text alignment". Safari only for now, so it is a progressive enhancement. Verified no use today; the visual effect is inferred.
3. **Open Graph share image and tags before go-live.** No page has `og:` tags, and the go-live handoff does not mention them (grep returned nothing). Anyone pasting the link into LinkedIn, Slack or an email gets a bare title. The holding page at `site/soon/index.html` has the same gap and is what the domain serves today. Verified.
4. **Gate hover styles behind `@media (hover: hover)`.** `site/css/components.css` has 25 `:hover` rules and one hover media block (line 25). On touch screens a tap can leave the hover look stuck. The site already fakes a pressed state with JS for touch (`site/js/home-motion.js:26`), so this is a tidy up, not a redesign. Verified counts; the stuck behaviour is inferred from MDN's note that touch devices emulate hover.
5. **Stop forcing the home page back to the top.** `site/js/home-motion.js:59` sets `history.scrollRestoration = "manual"` and line 60 runs `scrollTo(0, 0)` when there is no hash. Reading that, coming back from a case study lands at the top of home, not on the work card you left. This may be deliberate (it protects the reveal animations), so it is a question for you before it is a fix. Verified code; the user-facing result is inferred.

Close calls that missed the five: tooltip skip delay on the Haven pills (row 6), shared element page transition from a work card into its case study (row 9).

## Counts

- 57 techniques found in Swipe that touch coding or building.
- 42 apply to this site. Of those: 18 already used, 8 partly used, 16 not yet used.
- 15 do not apply (listed under "Not applicable" below).

## Ranked table: not yet used or partly used

Effort: small is under an hour of CSS or one script edit, medium is a half day with checks, large is a multi day build.

| # | Technique in plain words | Swipe source | Already on the site | Where it would help | Effort | Recommendation | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Balance short headings, `pretty` on paragraphs so no line ends on one stray word | `taste/entries/balanced-headlines.md` | Partly. Balance: `css/framework.css:380-381` (tablet only), `css/components.css:494` (ending bar on phone), `haven/current.css:421`. Pretty: `css/home.css:198`, `haven/haven.css:72-76` | Home hero lede (`css/home.css:25`), About body (`css/home.css:172-186`), work card descriptions (`css/home.css:90`), framework page body and headings at phone width, mondai/index.html | Small | Yes. `pretty` first, `balance` only where a stub shows. Keep the non breaking space fix for "Design system CS" | Verified in code |
| 2 | Hang an opening quote mark outside the text column | `taste/entries/optical-centre.md` (code note 4) | No (grep, no `hanging-punctuation`) | Testimonial quote, `site/index.html:111` styled at `css/home.css:196` | Small | Yes, as an enhancement. Check it by eye against the Figma quote frame | Verified no use; effect inferred |
| 3 | Open Graph image (1200 by 630) and share tags | `captures/2026-12-01-charles.unemployed-10-niche-design-hacks-part-2.md` item 10 | No (grep for `og:` in `site/` returned nothing; `reports/go-live-2026-11-30/HANDOFF.md` does not mention it) | `<head>` of index.html, mondai, mondai/framework, haven and soon | Small to medium (the image is the work) | Yes, as a go-live step | Verified |
| 4 | Apply hover styles only where hover exists | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 12 | Partly. Gated at `css/components.css:25`, `css/collection.css:41,51`, `css/home.css:128,138`, `haven/haven.css`. Ungated: most of the 25 hover rules in `css/components.css` (for example the button hover at line 237) | Buttons, nav links, footer links | Small | Yes, wrap in the media query and keep the JS pressed state | Verified counts; behaviour inferred |
| 5 | Let the browser restore scroll when going back | `captures/2026-12-01-theecommguy-10-design-tips-for-better-ui-ux.md` item 4 | No, it is switched off: `js/home-motion.js:59-60` | Back from a case study to the home work cards | Small | Ask first. Fix by skipping the reset on back navigation | Verified code; result inferred |
| 6 | Tooltip skip delay: wait before the first tip, show the next ones at once | `captures/2026-12-01-charles.unemployed-10-niche-animation-hacks.md` item 8; `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 3 | No. `haven/pill-tips.js` has an open delay and a close delay only; tokens at `css/tokens.css:182-183` | Haven pill tooltips | Small | Yes | Verified |
| 7 | Anchor targets clear a fixed header (`scroll-margin-top`) | `captures/2026-12-01-charles.unemployed-10-niche-design-hacks-part-2.md` item 6 | Partly. Only `.about` on phone, `css/home.css:417` | Nav links to #work and #contact on phone, where the header gets a solid bar past the hero (`css/home.css:311`). Lenis handles anchors (`js/home-motion.js:63`), so test whether it honours the margin | Small | Yes, then test on a phone width | Verified code; Lenis behaviour unverified |
| 8 | Width and height on every image so space is reserved | `captures/2026-12-01-charles.unemployed-10-niche-design-hacks-part-2.md` item 4 | Partly. Set on the card art and framework figures (`index.html:50,66,68,69,81,83`; `mondai/framework/index.html:118,124`); CSS ratios at `css/home.css:107,114,384`. Missing on `footer-portrait.webp` (`index.html:114,155,156`, framework page, haven page) and the five Haven icon images (`haven/index.html`) | Footer portrait, Haven quiz icons | Small | Yes. Low risk, because those sit in fixed frames, so this is tidiness | Verified |
| 9 | Shared element transition: the tapped card grows into the next page | `captures/2026-12-01-bendoescareer-19-principles-of-ux-and-animation.md` item 2; `captures/2026-12-01-murphmaxxing-20-ui-tips-to-send-to-claude.md` item 9 | Page level fade only: `css/page-transition.css:8-14` | Work card image into the case study hero | Medium | Maybe. Strong effect, but check it against your motion plan | Verified base; effect inferred |
| 10 | Fade scroller edges with a mask, not a coloured overlay | `taste/entries/masked-edges.md` | No. The framework slider fades with a colour gradient overlay: `css/framework.css:56-59` | Start of week slider (`.sow__stage`) | Small | Low. Works today on a solid surface; switch only if the surface changes | Verified |
| 11 | Size full height blocks with `svh` or `dvh`, never plain `100vh` | `taste/entries/dynamic-viewport.md` | Partly. `svh` at `css/home.css:256,327`, `css/components.css:523`, `haven/haven.css:205`, `soon/soon.css:15`. Plain `100vh`: `css/base.css:11`, `css/collection.css:10` | Body and collection page minimum heights on phones | Small | Yes, one line each, with the old value kept as fallback | Verified |
| 12 | Security headers | `captures/2026-12-01-pierredelcourr-secure-your-vibe-coded-site.md` item 10 | Partly. Three headers in `functions/_middleware.js` (noindex, nosniff, referrer, permissions) | Every response. No frame protection, content security policy or transport security header | Small to medium | Yes at go-live. Swipe filed these as outside design craft, but they are build steps for a live site | Verified |
| 13 | Fluid type with `clamp()` instead of breakpoint steps | `captures/2026-12-01-charles.unemployed-10-niche-typography-hacks.md` item 5 | Partly. Used on framework and Haven display sizes (`css/framework.css:258-259`, `haven/current.css:111`); home uses Figma steps at fixed breakpoints (`css/tokens.css:191-211`) | Home and CS headings | Medium | No. Figma defines those steps and wins | Verified |
| 14 | Concentric radius for nested rounded boxes | `taste/entries/concentric-radius.md` | Partly. No formula in CSS; radii are Figma values. `npm run taste` already audits it (`scripts/taste-audit.mjs`) | Framework panels (`css/framework.css:103-104` has 12px and 16px, nesting not checked) | Small | Run the audit; fix only what it flags | Inferred |
| 15 | Auto hyphenation in narrow columns | `captures/2026-12-01-charles.unemployed-10-niche-typography-hacks.md` item 9 | No. `lang="en"` is set (`index.html:2`) | Phone About copy, only if a gap appears | Small | No, not needed at the current measure | Verified no use; need inferred |
| 16 | All small caps for runs of acronyms | `captures/2026-12-01-charles.unemployed-10-niche-typography-hacks.md` item 6 | No | Labels with "CS" or similar | Small | No. Label styles are already set in caps from Figma | Inferred |
| 17 | Underline offset so link lines clear descenders | `captures/2026-12-01-charles.unemployed-10-niche-typography-hacks.md` item 3 | No. Links draw their line with a shadow (`css/components.css:103,318`) | Not needed | Small | No | Verified |
| 18 | Roll digits when a number changes | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 19; `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` item 4 | No. Capacity demo types characters (`js/capacity-demo.js:161`) | Framework end stats, `mondai/framework/index.html:176-178` | Medium | Maybe, low value for single digits | Verified |
| 19 | Borders in black or white at low alpha | `taste/entries/alpha-borders.md` | No. Rings use solid tokens (`css/framework.css:104`) | Image edges if they ever sit on mixed grounds | Small | No. The page is one dark ground | Verified |
| 20 | Layered, tinted shadows | `taste/entries/layered-shadows.md` | No. One cursor shadow only (`css/components.css:550`) | Nothing floats on the site today | Small | No | Verified |
| 21 | Sticky stacked cards for lists | `captures/2026-12-03-kopp-10-services-sections-not-ai-slop.md` item 4; `captures/2026-12-03-detailsdotso-top-5-inspo-of-the-week.md` item 3 | No (sticky exists only in Haven, `haven/haven.css:205`) | A future work list | Medium | No, a design choice for you | Verified |
| 22 | Blur and scale on an icon swap | `taste/entries/blurred-icon-swaps.md` | No | A copy email button, if one is added | Small | No, there is no icon swap today | Inferred |
| 23 | Prefetch the next page on hover | `captures/2026-12-01-murphmaxxing-20-ui-tips-to-send-to-claude.md` item 7 | No (grep for prefetch and speculation rules found none) | Home to case study links | Small | Maybe, after go-live, if load feels slow | Verified |
| 24 | Grain or noise overlay on images and backgrounds | `captures/2026-12-01-zachex-image-treatments.md` item 2; `captures/2026-12-01-charles.unemployed-22-backgrounds.md` item 9 | No (grep in `site/css`, `site/js` and the HTML for grain, noise and feTurbulence found only a comment about a Figma noise effect, `css/home.css:106,113`) | Home work card art, if the Figma file draws grain | Small to medium | No. A design call, and it costs image weight or paint time | Verified no use |

## Already used on the site

| Technique | Swipe source | Where | Evidence |
|---|---|---|---|
| Trim text boxes to cap height so labels centre | `taste/entries/optical-centre.md`; `captures/2026-12-01-charles.unemployed-10-niche-typography-hacks.md` item 2 | `css/components.css:31,47,117,143,163,197,216,258`; `css/framework.css:16` | Verified |
| Tabular figures on changing numbers | `taste/entries/tabular-numbers.md` | `css/components.css:537` (footer clock), `haven/haven.css:261`, `haven/current.css:406`, `css/capacity-demo.css:17` | Verified |
| Curly quotes and apostrophes | `captures/2026-12-01-charles.unemployed-10-niche-typography-hacks.md` item 7 | Visible text on the four shipped pages (regex scan, no straight marks); one straight apostrophe sits in alt text, `mondai/framework/index.html:124` | Verified |
| Lazy loading below the fold | no Swipe item names lazy loading; nearest is `captures/2026-12-01-charles.unemployed-10-niche-design-hacks-part-2.md` item 4 | `index.html:68,69,83`; `mondai/framework/index.html:118` | Verified |
| Page transition between pages | `captures/2026-12-01-murphmaxxing-20-ui-tips-to-send-to-claude.md` item 9 | `css/page-transition.css:8-19` | Verified |
| Respect reduced motion | `taste/entries/blurred-icon-swaps.md` | `css/base.css:44`, 14 other files | Verified |
| Animate transform and opacity, not position | `captures/2026-12-01-charles.unemployed-10-niche-animation-hacks.md` item 6 | Motion code uses transform. One exception: the cursor shape transitions width and height, `css/components.css:564` | Verified |
| Press feedback on buttons | `captures/2026-12-01-charles.unemployed-10-niche-animation-hacks.md` item 2 | `css/components.css:241,264` (scale 0.98, Swipe says 0.97) | Verified |
| Shared easing curves | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` items 10 to 13 | `css/tokens.css:163-166` | Verified |
| Staggered reveals | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 15 | `js/home-motion.js:73`, `js/mondai-motion.js:29` (150ms; Swipe suggests 50 to 70ms for UI lists, these are slow editorial reveals) | Verified |
| Larger invisible hit areas | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 9 | `css/framework.css:75`, `css/home.css:306` | Verified |
| Line drawing on SVG paths | `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` item 17 | `haven/haven.css:244` | Verified |
| Cursor reactive and liquid motion | `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` items 5 and 16 | `js/site-cursor.js`, `js/contact-liquid.js`, `js/contact-goo.js` | Verified |
| Parallax or scrubbed scroll | `captures/2026-12-02-charles.unemployed-20-motion-design-effects.md` item 9 | `js/mondai-motion.js:292` | Verified |
| Pinned sections | `captures/2026-12-03-detailsdotso-top-5-inspo-of-the-week.md` item 5 | `haven/current.css:75`, `haven/haven.css:205` | Verified |
| Move the child, not the hovered parent | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 8 | `css/collection.css:41` | Verified |
| `will-change` on the element that shakes | `captures/2026-12-01-charles.unemployed-20-practical-animation-tips.md` item 20 | `css/framework.css:68`, `css/capacity-demo.css:24`; possibly overused in `haven/finale.css` (six rules), which is inferred | Verified |
| Draggable strip | `captures/2026-12-03-kopp-unslop-your-ai-site.md` item 9 | Framework slider (`css/framework.css:49`, `dev` source `sow.js`) | Verified |

## Not applicable to this site

The site is dark only, static, has no forms and takes colours from Figma as hex.

- OKLCH palettes and gradients (`taste/entries/oklch-palettes.md`, `oklch-gradients.md`): tokens are Figma values, and Figma wins.
- Multiply blending (`multiply-blending.md`): needs white backed images on light surfaces.
- Dark mode depth (`dark-mode-depth.md`): there is no light theme to separate from.
- Theme switching group (no theme flash, instant switch, light and dark toggle, `captures/2026-12-03-kopp-unslop-your-ai-site.md` item 10).
- Forms group (disable on submit, enter to submit, validate on blur, error states, one time code, idempotency keys, labels above inputs): no forms; contact is a mailto link.
- Middle truncation and line clamped titles.
- Reserved bold width for tabs.
- Safe area insets: the viewport meta (`index.html:5`) has no `viewport-fit=cover`, so insets stay zero (inferred).
- Superscript spacing.
- Product UI state patterns (skeletons, optimistic updates, stale while revalidate, command menu, shortcut hints, undo toasts).
- Matched icon weight: icons are SVG files, and stroke consistency was not measured.
- Squircle corners.
- Heavy WebGL hero effects (ryannaghib list). Design led and large, and `site/vendor/three` already exists if you ever want one.
- Polling and fallback code advice (ayoships): app engineering.

## Notes and limits

- The Swipe library is mostly product UI craft. About 40 percent of its items need a form, a light theme or an app, so the useful set is narrower than the 57 headline count.
- Support statements for features I fetched are in the Sources list. Swipe's own claims (for example `pretty` not shipping in Firefox) come from its entries, which cite MDN compatibility data, and I did not re-verify them.
- Nothing in `site/` was changed. I did not run a browser, so every "result" statement marked inferred needs a real check before it is treated as a bug.

## Sources

Fetched and read on 3 Dec 2026:

- text-wrap-style (balance, pretty, six and ten line limits, Baseline 2024, newly available since October 2024): https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style
- hanging-punctuation (what it does; "Limited availability", not Baseline; the per browser table did not load, so which browsers support it is not verified by me): https://developer.mozilla.org/en-US/docs/Web/CSS/hanging-punctuation
- hyphens (needs a `lang` attribute; Baseline widely available since September 2023): https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens
- interpolate-size (not Baseline, experimental; not used in the table above, noted from the Swipe animation hacks capture): https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size
- hover media feature (touch devices can emulate hover): https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover
- text-underline-offset (Baseline widely available): https://developer.mozilla.org/en-US/docs/Web/CSS/text-underline-offset
- font-variant-caps (all-small-caps synthesised if the font lacks them): https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-caps
- scroll-margin-top (Baseline widely available; the MDN page does not itself describe anchor navigation, so the anchor use is unverified): https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-margin-top
- mask-image (Baseline widely available since December 2023; gradients allowed): https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image
- img element (width and height reserve space; lazy images need dimensions): https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
- Open Graph protocol (title, type, image and url are the required properties): https://ogp.me/

Not fetched, taken from Swipe entries (unverified by me):

- text-box-trim and text-box-edge Baseline 2026, `svh` and `dvh` support, `light-dark()`, view transitions: cited in `taste/entries/optical-centre.md` and `dynamic-viewport.md` to MDN.
- CSS Text Level 4 draft for balance and pretty: https://drafts.csswg.org/css-text-4/#text-wrap-style (cited in `balanced-headlines.md`).
- Security header behaviour (frame protection, content security policy, transport security): not researched; no source fetched.
