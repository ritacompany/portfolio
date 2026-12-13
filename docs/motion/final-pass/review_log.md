# Final motion pass: review log

Audit only (wave 1): nothing on the live pages changed. Findings and pictures: reports/final-motion-2026-11-28/.

Tools. scripts/live-capture.mjs serves the repo root, so on these pages the shared scripts under /js/ never
loaded (cursor, contact button, home motion), and every page wrote to the same output folder. A copy that serves
site/ and takes a name for its output folder is in reports/final-motion-2026-11-28/tools/live-capture-site.mjs. Its frozen page clock
still drives only GSAP and timers, not CSS transitions or Web Animations, so for home text, framework text and
every media curtain the real clock strips (tools/strip.mjs) and the settle check (tools/settle.mjs) are the
evidence, not the stepped numbers.

## Round 1

Captures: haven-journey (1440, 768, 390), home-about (1440, 768, 390), fw-competitive (1440, 390), haven-mask
(1440, 390), haven-flow (390), each with motion on and reduced; LIVE_CAPTURE_CLEAN for haven-journey,
fw-competitive and haven-mask. home-about reported one P0 (an item at opacity 0.97 at the end of the 390 run):
a CSS transition on the real clock still finishing when the frozen clock run stopped; settle.mjs shows every
home item fully in at every width. Real clock strips: end bar on Haven and framework, Haven first curtain,
phone flow at 150 and 400 px a second, cursor over the feedback block.

Fresh eyes: Sonnet saw only the style guide, state list and images. It flagged the Haven curtain tearing, the
Select Confidante chip passing over the other labels mid slide, the phone flow starting before the list is
whole, the two end bars behaving differently, the cursor vanishing on the light block, end bar labels wrapping
differently at 390, and blank or half faded frames on the framework sheets.

Verdicts on its list. The curtain tear (its P0 1) is the frozen clock: the same curtain on the real clock opens
cleanly top to bottom (img/haven-mask-realclock.png). The chip passing over labels (its P0 2, 3 and P1 11) is
the approved shuffle, on desktop since 30 Sep and on the phone list since his yes on 25 Nov; not a defect. Its
reading of the proposed trigger at 150 px a second (P1 5, first half) is a misread of the sheet: measured, the
chip starts moving at 8.44 s with the whole list on screen, bottom at 89 percent. The framework blank and half
faded frames (P1 9, 10, P2 14) are the frozen clock; settle.mjs finds no text left hidden on any page. The end
bar label wording and wrap (P1 7) is static layout and words, passed to the lead for the page audits.

- P1: Haven 390, Flow updates list: at a slow read (150 px a second) the chip starts moving while step 5, where it lands, is still below the screen (list bottom at 104 percent). Finding 1.
- P1: Haven and framework, end bar: framework fades it in with the text, Haven shows it at once. Finding 2.
- P1: Haven feedback block and both end bars, site cursor: the Neutral/100 dot nearly disappears on the light surfaces. Finding 3.
- P2: home, text arriving on screen at load has no 0.35 s arrival wait; Haven and framework have one. Finding 4.
- P2: Haven quiz phone fades in over 900 ms on a linear ease, the only fade not on the shared quad out. Finding 5.
- P2: the shared text ease is written three ways in code (no visible difference). Finding 6.
- P2: scripts/live-capture.mjs cannot capture site pages that load /js/ files. Finding 7.

No P0 open.
