# Framework case study: final audit, 28 Nov

Page `/mondai/framework/` on main `06fbb24`, at 390, 768, 1024, 1150, 1200 and 1440 (plus 834 and 1366 where a
change was tested). Audit only: nothing under `site/` changed outside `site/dev/final-framework/`.

**Sources used.** 1440: his frame "framework cs" `6464:58063` (file `5RO0m4bYYrTvbiaOgaU3tI`, page CS), rendered whole
and compared section by section, pixel by pixel. 768 to 1159: his tablet section `6340:30057` plus his written tablet
rule of 21 Nov (quoted in F9). 390: no Figma frame exists, so the source is the phone page approved on the 27 Nov
board and the written rules. Each finding names the one it used.

**One thing to know first (F4).** "framework cs" `6464:58063` is not a clean copy of his newest framework frame. It
still carries the placeholder Capacity text from the older "Master NEW" frame ("...learning the number from how
dsfsfsfsfsfsfsfsf."), which the 20 Nov audit (`reports/fw-sync-2026-11-20/AUDIT.md`) found only in NEW and its
backup, not in his then newest frame `6331:20607`. That frame is gone now. So where `6464:58063` and the page differ,
the frame is not automatically right; each such finding says which way I recommend.

## Summary

| # | Finding | Width | Rank | Needs his call | My recommendation |
| - | - | - | - | - | - |
| F1 | Test result labels "overlap" their numbers: a false alarm from the check, not on the page | all | P2 | no | Fix the check, not the page |
| F2 | Rescheduling body breaks "time on / its own" on his Mac | 1200 to 1440 | P1 | yes | Yes: a no-break space in "on its own" |
| F3 | The test (ending) differs from his Figma ending frame | 1440 | P1 | yes | Keep the page (it is the version he approved 20 Nov) |
| F4 | His Figma frame holds old placeholder copy and an old eyebrow | 1440 | P1 | yes | Keep the page; tidy the frame |
| F5 | Intro paragraphs sit 11 px further apart than his frame | 1160 up | P1 | no | Fix to his frame |
| F6 | Growth Journey headline breaks one word later than his frame | 1160 up | P1 | no | Fix to his frame |
| F7 | Competitive analysis: Linear body wider and section 42 px taller than his frame | 1160 up | P1 | yes | Match the frame |
| F8 | Twelve blocks end on a single word on phones | 390 | P2 | yes | Yes: `text-wrap: pretty` on phones, as Haven does |
| F9 | Two blocks break his 21 Nov tablet rule | 768 to 1159 | P1 | no | Fix to his rule |
| F10 | Six product screenshots differ from the pictures in his frame | 1440 (all widths use them) | P1 | yes | Re-export two (Foundation, Buffer); keep four |
| F11 | Repo Figma pointers point at frames that no longer exist | n/a | P2 | no | Repoint, rebuild the box list |
| F12 | Phone body sits at a 16 px side margin; home, Haven and his phone frame use 24 | 390 | P1 | yes | Yes, together with the nav fix in the home audit |

Count: P0 0, P1 9, P2 3. Seven need his call (F2, F3, F4, F7, F8, F10, F12). F12 was added 29 Nov at the lead's request.

Proposals to try, served from the repo: `/dev/final-framework/fixes/` (F2, F5, F6, F7, F8, F9, F12 together), `/dev/final-framework/phone-margin/` (F12 alone) and
`/dev/final-framework/rescheduling/` (F2 alone). Both are the live page with only the listed changes.

## F1. Test result labels and their numbers (the known item)

- **Page, width, element:** The test, the three result stats ("Capacity", "Target and pace", "Rollover" over "6 of 8",
  "7 of 8", "6 of 8"), every width. `verify-responsive.mjs overlap all` lists them at 390, 768, 1024, 1200 and 1366
  (15 items).
- **What is wrong:** nothing on the page. The ink never touches. Measured from screenshots, the clear gap between the
  label's ink and the top of the numeral is 39 px at 768, 1024 and 1440, 32 px at 1200 (the desktop scale) and 29 px
  at 390. His frame `6464:63177` has 36 px at 1440 (tag `I6464:63195;5085:13721` ink 762 to 770, numeral ink from
  806), so the page is within 3 px of his frame.
- **Cause:** the check measures text with browser text ranges, which report the font's whole em box. The numeral is
  136 px with `text-box: trim-both cap alphabetic`, so its box on the page starts at the cap top, but its text range
  still includes the ascender space above, about 40 px, and that space lands on the label. The magenta outlines in
  `img/test-stats-1440-ranges.png` show exactly what the check sees.
- **Fix:** the check, not the page. `overlap-check.patch` (applies cleanly to `scripts/verify-responsive.mjs` on main)
  clips each text range to the element's own box on the sides that `text-box-trim` trims. Run on a scratch copy:
  `RESPONSIVE_OVERLAP_OK 20 page widths` (was 15 problems); `fit all` and `health all` unchanged. Positive control:
  the same patched check, with the numeral pulled up into the label (`margin-top: -6px`), reports the overlap at
  every width again. Trade off, stated: for trimmed text the check now tests cap top to baseline, so a descender
  that dips into the next element would no longer count; nothing on the site sets text that tight.
- **Source:** his frame `6464:63177`; the check's own rule ("no two pieces of text overlap").
- Pictures: `img/test-stats-<390|768|1200|1440>-before.png`, `img/test-stats-<width>-ranges.png` (what the check
  measures), `img/figma-ending-6464-63177.png`.

## F2. Rescheduling body at 1440 (the known item)

- **Page, width, element:** Schedule view, Rescheduling body (`5812:20247`, his node `6464:61867`), 1160 and up.
- **What he saw (21 Nov):** the page breaks "Mondai never moves a time on / its own", his frame breaks "Mondai never
  moves a time / on its own".
- **What I found:** on main, in Chromium on Linux, the page already breaks exactly like his frame at 1200, 1366 and
  1440, all nine lines (`img/rescheduling-body-1440-page.png`). The line "...Mondai never moves a time on" measures
  448.92 px here against a 448 px box, so "on" drops by under one pixel. Chrome on a Mac sets Satoshi a hair
  narrower, so there "on" fits and the line breaks one word later, which is what he saw. Reproduced by narrowing the
  text 0.03 px per letter: `img/rescheduling-1440-before-mac-sim.png` shows his 21 Nov break.
- **Why not narrow the box (the 21 Nov idea, 444 px):** the next paragraph's first line ("...It's due by the end of")
  is 444.92 px, so 444 would move that break too. Any box width only works inside a one pixel window that differs by
  machine.
- **Fix:** a no-break space between "on" and "its" (`on&nbsp;its own`). "on its" then travels as one piece, so the line
  can only end on "time", on any machine. Tested on the proposal page at 390, 768, 834, 1024, 1150, 1200, 1366 and
  1440: no other line in the block moves, and with the Mac narrowing the break stays "time / on its own"
  (`img/rescheduling-1440-after-mac-sim.png`). Invisible change, no copy change.
- **Source:** his frame `6464:61867` (`img/figma-rescheduling-body-6464-61867.png`).
- **Recommendation:** yes. Needs his call only because it touches a block he approved.

## F3. The test (ending) against his Figma ending frame

- **Page, width, element:** The test section, 1440. His frame: "Ending, example results (14 Nov)" `6464:63177`.
- **What differs** (ink positions measured from the section top, frame then page):
  - Title box 1066 wide in the frame, 1291 on the page, so the breaks differ: frame "No one had lived a week / with
    the plan. Eight people / lived two weeks of it."; page "No one had lived a week with / the plan. Eight people
    lived two / weeks of it."
  - Eyebrow to title 52 vs 73; title to the context labels 64 vs 75; label to its body 12 vs 22; numeral to dots 39
    vs 34; dots to the result line 20 vs 26; result line to "All three passed." 28 vs 39; "What I changed" to its
    paragraph 16 vs 28.
  - The closing paragraph is 40 px on four lines in the frame, 32 px on three lines on the page.
  - Section 1471 tall in the frame, 1504 on the page.
- **Why they differ:** the page was built 20 Nov from the HTML preview he reviewed (`ending-filled-preview.html`, his
  yes 20 Nov, `reports/cs2-results-ending/GATES.md` G2 holds it to that preview within 1.5 px). The Figma frame is the
  14 Nov Figma build of the same copy, from before that review.
- **Source:** his frame `6464:63177`; his approved build (20 Nov).
- **Recommendation:** keep the page. It is the later of the two and the one he said yes to. If he prefers the frame,
  the change is the eight measurements above and the title width; I would not mix the two.
- Pictures: `img/the-test-1440-figma-left-page-right.png`, `img/figma-ending-6464-63177.png`.

## F4. His Figma frame carries older layers than the page

- **Page, width, element:** Personalized timeline and the Falling behind eyebrows, 1440.
- **What differs:**
  - Personalized timeline: the frame's Capacity body is the cut that stops mid sentence ("...asks instead of learning
    the number from how dsfsfsfsfsfsfsfsf."), 370 wide, with Effort at x 876. The page has the approved copy, 541
    wide, Effort at x 1092. `img/figma-vs-page-7-1.png`.
  - Falling behind: the frame titles both blocks "Falling behind". The page titles the right rail block "Target and
    pace" (20 Nov, `reports/fw-sync-2026-11-20`, G7: no two section eyebrows the same). `img/figma-vs-page-11-1.png`.
- **Why:** the 20 Nov audit found the placeholder only in the older "Master NEW" frame; his newest then
  (`6331:20607`) had the approved copy. "framework cs" was built after that and inherited NEW's timeline. The backup
  frame `6297:25872` (named as NEW's backup) has the same placeholder.
- **Source:** his frames `6464:58063` and `6297:25872`; `reports/fw-sync-2026-11-20/AUDIT.md`.
- **Recommendation:** keep the page as is. He may want to paste the approved Capacity copy into his frame so the
  placeholder never gets copied back to the site.

## F5. Intro paragraphs too far apart

- **Page, width, element:** Introduction, the two paragraphs at x 625 (`5812:16468`), 1160 and up (1200 is the same
  page scaled).
- **What is wrong:** 47 px of clear space between the paragraphs' ink; his frame has 36 (`6464:58091` ends 599,
  `6464:58092` starts 639). Paragraph 2 sits 11 px low.
- **Cause:** the page sets 40 px between the two paragraph spans, which still carry their half leading. In Figma the
  40 is measured between boxes trimmed to the cap height.
- **Should be:** `margin-top: 29px` on the second paragraph at 1160 and up. Checked on the proposal page: the ink gap
  becomes 36, row for row the same as his frame; nothing else moves. Tablet and phone untouched (no frame).
- **Source:** his frame `6464:58064`. Plain fix.
- Pictures: `img/intro-paras-1440-before.png`, `-after.png`, `img/figma-vs-page-0-1.png`.

## F6. Growth Journey headline breaks

- **Page, width, element:** Growth Journey headline (`5812:16594`), 1160 and up.
- **What is wrong:** frame "...a page of its own, one / users open now and then to see how far they've / come and
  what's left."; page "...one users / open now and then to see how far they've come / and what's left." Same text and
  the same 802 box: Figma sets the line a hair wider, so "users" drops there and not in the browser.
- **Should be:** box 790 wide. Line 1 then cannot hold "users" and line 2 ends on "they've" with 6 px to spare.
  Checked on the proposal page at 1200, 1366 and 1440: his breaks, nothing else moves.
- **Source:** his frame `6464:58215` (the older backup has the same breaks). Plain fix.
- Pictures: `img/growth-journey-heading-1440-figma.png`, `-page.png`, `-after.png`.

## F7. Competitive analysis width and height

- **Page, width, element:** Competitive analysis, 1160 and up.
- **What differs:** Linear body (`5812:16493`) is 420 wide on two lines; the frame has 342 on three ("...in front of /
  you, and so does Mondai: its home screen / shows only this week's work."). The section is 905 tall; the frame's
  is 863, so everything under it sits 42 px lower than in his frame.
- **Why it needs him:** the 20 Nov audit recorded this section as matching his then newest frame, but did not record
  the widths, and both frames left (the backup and "framework cs") have 342. I cannot tell whether 420 was his.
- **Source:** his frame `6464:58093` (`6464:58116` 342 wide).
- **Recommendation:** match the frame: 342 and 863. Checked on the proposal page: the Linear body goes to three lines
  and the section to 863 at 1440 (719 at 1200, 819 at 1366, the same scale); nothing else moves.
- Pictures: `img/competitive-analysis-1440-before.png`, `-after.png`,
  `img/competitive-analysis-1440-figma-left-page-right.png`.

## F8. Single words on the last line on phones

- **Page, width, element:** 390. Twelve blocks end on one word: Introduction ("one."), Competitive analysis headline
  ("problem."), Growth Journey ("view."), Personalized timeline headline ("them."), Calendar setup ("none."), Schedule
  view headline ("day.") and three of its paragraphs ("takes.", "color.", "confusing."), Buffer flow ("week."), the
  Start of week description ("instead.") and The test's "What I tested" ("unexplained.").
- **Source:** no phone frame. Haven already fixes this on phones with `text-wrap: pretty` (taste pass, 18 Nov,
  `reports/taste-2026-11-18/README.md`: "pretty only moves a line when a word would sit alone"), so the two case
  studies disagree. `balance` was rejected there because it rebreaks lines that were fine.
- **Should be:** `text-wrap: pretty` on running text and headlines under 768. Checked on the proposal page: each of
  the twelve now ends on two or more words, every block keeps its line count, no section changes height, nothing
  changes at 768 and up.
- **Recommendation:** yes. Needs his call because it changes the approved phone page's line breaks.
- Pictures: `img/phone-*-390-before.png` and `-after.png` (intro, Competitive analysis headline, Schedule view, The
  test).

## F9. Two blocks break his tablet rule

- **Page, width, element:** Falling behind, "The Rollover effect" paragraph (`5812:20350`), ends on "was." at 768,
  1024 and 1150. Start of week headline (`5812:20501`) ends on "week." at 768.
- **Rule:** his note on the 768 preview, 21 Nov, as written in `site/css/framework.css`: "on a tablet no line of text
  runs the whole frame and none ends on a last line of one or two words." The balance rule built for it skips
  paragraphs over six lines (this one is ten) and skipped Start of week because another session owned it then.
- **Should be:** `text-wrap: pretty` on the Rollover paragraph and `text-wrap: balance` on the Start of week headline,
  768 to 1159. Checked: "where / it was." and "for the / week.", no line count or section height changes.
- **Source:** his written tablet rule. Plain fix.
- Pictures: `img/tablet-rollover-effect-<768|1024>-before.png` and `-after.png`,
  `img/tablet-start-of-week-headline-768-before.png` and `-after.png`.

## F10. Product screenshots that differ from the pictures in his frame

All are image files, so the difference shows at every width. Pictures are Figma first, page second.

| Image | What differs | Page file came from | Recommendation |
| - | - | - | - |
| Foundation diagram | Labels read "Focus areas" and "Action items" on the page, "Focus Areas" and "Action Items" in his frame. The page's own text capitalises both everywhere else. | `foundation@2x.webp`, 21 Nov (his yes on the Pathway order) | Re-export from `6464:58122`; same order, capitalised labels |
| Buffer flow celebration | Page says "Every task, every week, no gaps"; frame says "Every Action Item, every week, no gaps". Sidebar icons also differ. | `buffer@2x.webp`, 12 Nov | Re-export from `6464:58763`, so the screenshot uses the case study's own term |
| Action Hub, Action Item | Sidebar icons differ (page adds a grid icon, moves the person icon below the divider, no green dot on the bell in Action Hub) | 12 Nov exports from his then current frame `4269:9433` | Keep, unless he knows which sidebar the product has now |
| Falling behind rail backdrop | Different glitch colours behind the Cognition card | `right-rail-v4@2x.webp`, 12 Nov ("Falling behind v4") | Keep |
| Rollover card | Page has his v4 glitch row image in the card; frame shows a plain card | `rollover-v5@2x.webp`, 21 Nov ("his v4 row image") | Keep (later than the frame layer) |

Pictures: `img/figma-vs-page-2-1.png` (Foundation), `-10-1.png` and `-10-2.png` (Buffer), `-5-1.png` (Action Hub),
`-6-1.png` (Action Item), `-11-3.png` (rail backdrop), `-11-2.png` (Rollover card).

## F11. Figma pointers in the repo

- `scripts/figma-pages.json`, page `framework`: `frame` is `5812:16446` (the 9 Nov transported frame, gone). Its 14
  `sections` and 104 `boxes` carry that frame's coordinates and its section order (Falling behind before Buffer flow,
  ending 438 tall). `scripts/verify-pages.mjs boxes framework` fails today with 54 mismatches; `pixels` passes only
  because it compares against the old render saved in `site/dev/pages/figma/framework.png`.
- **Should point at:** `frame` `6464:58063` ("framework cs"). Section map, page node to frame node: Introduction
  `5812:16447` to `6464:58064`; Competitive analysis `5812:16470` to `6464:58093`; Foundation `5812:16501` to
  `6464:58122`; Growth Journey `5812:16590` to `6464:58211`; Pathway `5812:16769` to `6464:58390`; Action Hub
  `5812:16782` to `6464:58402`; Action Item `5812:16966` to `6464:58586`; Personalized timeline `5812:17084` to
  `6464:58704`; Calendar setup `5812:17129` to `6464:58749`; Schedule view `5812:17143` to `6464:58763`; Buffer flow
  `5812:20351` to `6464:61868`; Falling behind `5812:20248` to `6464:62015`; Start of week `5812:20498` to
  `6464:62116` (template 1; templates 2 to 5 are `6464:62334`, `6464:62541`, `6464:62738`, `6464:62958`); The test
  `5812:21559` to `6464:63177`. Tablet: `6340:30057`.
- The boxes and the saved render need rebuilding from `6464:58063`, and the F3, F4 and F7 calls decide which of them
  should hold the page to the frame. Keep the `data-figma-node` ids on the page as they are: motion and checks find
  elements by them; they are names now, not links.
- **Source:** the lead's Figma read of 28 Nov and mine. Plain fix, after his calls.

## F12. Phone side margin (added 29 Nov, from the home audit's F04)

- **Page, width, element:** every section's text and pictures under 768, measured at 390. The nav and menu are the
  home audit's (PR #61, F04) and are left to it.
- **What is wrong:** the framework page runs its phone body at a 16 px side margin (95 elements start at x 16). Haven
  runs at 24 (59 elements at x 24), and so does home's phone frame. The rule in `site/css/framework.css` says
  "P1: Haven's 16 side margin, on the page and the nav", from 23 Nov; Haven has moved to 24 since, so the page now
  disagrees with the page it was copied from.
- **Should be:** 24 under 768 (`--grid-margin: 24px` on `.framework .fw`), the same change the home audit proposes
  for the nav, so both land together. Tried on `/dev/final-framework/phone-margin/` (F12 alone) and in
  `/dev/final-framework/fixes/` (with F8).
- **What it changes at 390:** the column narrows from 358 to 342, so 39 blocks rebreak and the page grows 109 px
  (Introduction +20, Pathway +32, Action Item +54, Falling behind +32, three sections a little shorter). The title
  scales with the column, as it is built to. Nothing runs past x 366, no sideways scroll, 768 and up untouched (every
  block checked at 768 to 1440). On its own it leaves six blocks ending on one word; with F8 there are none.
- **Source:** his home phone frame `6382:29154` (24 margin, per the home audit), Haven's phone page, the rule's own
  stated intent (match Haven). No framework phone frame exists.
- **Recommendation:** yes, shipped with the home audit's nav change and with F8. On its own the body would sit 8 px
  inside the logo above it, which reads worse than today.
- Pictures: `img/phone-margin-390-top-before-after-haven.png` (before, after, Haven), `img/phone-margin-390-top-<before|after>.png`,
  `img/phone-margin-390-action-hub-<before|after>.png`, `img/phone-margin-390-the-test-<before|after>.png`.

## Checked and fine, or by design

- At 1440 every other section is within 2 px of his frame and breaks its lines the same way: Foundation (apart from
  F10), Pathway, Action Hub, Action Item (apart from F10), Calendar setup, Schedule view (apart from F2), Buffer flow,
  Falling behind (apart from F4 and F10). The desktop blocks that end on one word ("problem.", "goes.", "it.",
  "ahead.", "week.", "headed.") end the same way in his frame, so they are left.
- 1200 and 1366 are the 1440 page scaled (0.833 and 0.949): the same breaks as 1440.
- Calendar setup's laptop runs off the right edge from 1160 up: it does the same in his frame at 1440.
- Start of week: the side cards off screen are the carousel. The frame's "Scroll to view more templates" line and its
  caption order belong to the five template frames his 13 Nov carousel pick replaced (20 Nov audit, item 5).
- Nav letters drawn mirrored ("ABOU7") are the logo treatment in his frame, not a fault (and the nav is not mine).
- Personalized timeline Effort column at x 1092: matches his 20 Nov frame (F4).

## Limits

- Figma: ten read calls (one session, six scripted reads, three renders, one structure read), no limit hit.
- His Mac's text rendering was simulated (F2), not run on a Mac. The no-break space does not depend on it.
- The picture review at 1150 opened five of the fourteen sections (the others were read at 1024 and 1200, which share
  their layouts); the line by line check (`scripts/breaks.cjs`) covered every block at every width.
