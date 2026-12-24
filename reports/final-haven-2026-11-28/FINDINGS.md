# Final pass: Haven audit, 28 Nov

Page `/haven/` on main `06fbb24`, audited at 390, 768, 1024, 1150, 1200 and 1440. Report only: nothing under `site/`
changed. Pictures are in `img/`; each shows the live page (before) and, where a Figma frame exists, his frame (what
it should be). Every finding that needs his call also has a before and after pair, `<n>-...-before.png` and
`<n>-...-after.png`, made with `site/dev/final-haven/shoot.mjs`: the after is my pick injected into the live page in
the browser only.

## Summary

- 12 findings: 0 P0, 6 P1, 6 P2.
- 5 need his call (5, 7, 8, 9 and 11, each with my pick). 6 are plain fixes against his Figma (1, 2, 3, 4, 6 and
  10). Finding 12 recommends no change.
- Nothing on the page is broken: no sideways scroll, no clipped or overlapping text, no failed request at any width.
  The standing checks are green (see `checks.txt`).
- The copy file `reference/haven/final-copy.md` no longer matches the page: its own pull check fails with 24 lines
  missing. That is finding 8.

## Sources and how they were read

- Desktop 1440: Figma "haven cs" `6464:56906` (file `5RO0m4bYYrTvbiaOgaU3tI`, page CS). Read only: one structure
  read, one full frame picture at 1:1 and one read of a few node values. Nothing in the file was edited. The View seat
  call limit was not hit.
- Phone flow: Figma "haven update journey mobile" `6445:24415`, one picture.
- 390, 768, 1024, 1150 and 1200 have no Figma frame. There the source is the page he approved on the 27 Nov board
  (main as it is) and the written rules; the check there is for breakage and consistency, not for matching a frame.
- Live page served from the branch at port 4402, every section scrolled through so reveals fire, then measured in the
  browser and compared by pixel with the Figma picture.
- A Sonnet agent scanned the full page captures at 390 to 1200 for breakage. I rechecked every item it raised at its
  settled scroll position. Most were animation mid states or intended layouts; the one that held is finding 11. The
  rest are listed under "Checked and not a finding".
- Where his newer frame `6464:56906` differs from the build he approved on 27 Nov, I say so in the finding. I did not
  pick one silently: a finding that would undo something he approved is marked His call.

## Findings

### 1. Hero sits 35 to 38 px higher than his frame (P1, plain fix)

- Page and width: Haven, 1440 (desktop rules, 1160 and up).
- Element: hero title "Haven CS", the Scope, Affiliate and Focus row, the tagline and both intro paragraphs.
- What is wrong: measured by pixel, the title's ink starts at y 127 on the page against y 162 in the frame; the
  Scope row at 364 against 402. Everything below the title moves up with it, so the hero is 779 px tall against the
  frame's 812.
- What it should be: title ink top at 162, Scope row at 402, hero 812 tall, as in `6464:56906` ("Hero image"
  `6464:56907`, 812 tall; "Haven CS" at y 164, 212 px, line height 83 percent).
- Source: Figma `6464:56907`. Picture: `img/01-hero-1440.png`.
- Fix scope: `.hero` top padding and the gap under the title in `site/haven/haven.css` (lines 101 and 102). Check
  1200 after, since the same rules run there.

### 2. The number, caption and body sit 22 to 36 px high inside The data cards (P1, plain fix)

- Page and width: Haven, 1440.
- Element: both cards in The data ("35 % lower odds of a suicide attempt." and "40 % less likely to attempt
  suicide."), the big number, its caption and the body paragraph.
- What is wrong: the card itself matches (top at 291 px into the section on both). Inside it, the number's ink is
  about 36 px higher than the frame, the caption about 22 px higher and the body about 25 px higher. The source line
  matches. So the gap under the card title is too small and the space above the source too big.
- What it should be: from the card top, number ink at 123, caption at 212, body at 255, source at 349
  (`6464:56938`, cards `Frame 2087331007` and `2087331010`).
- Source: Figma `6464:56938`. Picture: `img/02-data-cards-1440.png`.

### 3. "Total interviews" hangs far right of the 6 (P1, plain fix)

- Page and width: Haven, 1440 (1200 uses the same stat layout; not measured against a frame there).
- Element: Demographic access, the "6 Total interviews" stat under the two 3s.
- What is wrong: the page centres the 6 on the arrow and hangs the label off it: the gap from the 6 to "Total
  interviews" is 86 px. The frame centres the 6 and its label together on the arrow, with a 38 px gap, the same as the
  two 3s and their labels (32 to 34 px). The label sits 109 px right of the frame.
- What it should be: 6 at x 632, label at x 745, the pair centred on the arrow at 720 (`6464:57001`).
- Source: Figma `6464:57001`. Picture: `img/03-access-six-1440.png`.

### 4. Wireframes row sits 32 px high (P2, plain fix)

- Page and width: Haven, 1440.
- Element: the five wireframe screens under "My first wireframes gave users a chat length to pick...".
- What is wrong: the screens start 385 px into the section against 417 in the frame, so the section is 922 tall
  against 956. Size and spacing of the screens match.
- What it should be: screens 417 px from the section top (`6464:57154`, row `Frame 2087329505` at y 5375).
- Source: Figma `6464:57154`. Picture: `img/04-wires-1440.png`.

### 5. Key insights ticker arrows are grey; his frame has them green (P1, His call)

- Page and width: Haven, every width.
- Element: the arrows in the KEY INSIGHTS ticker strip.
- What is wrong: `site/haven/assets/ticker-arrow.svg` fills them #36363C. His new frame fills them #71F949, the
  green of the 35 and 40 and the Select a Confidante step.
- What it should be: per `6464:57538`, green #71F949.
- Why it is his call: the grey arrows are what he approved on the 27 Nov board; the green is in the newer frame.
- My pick: green. The frame is his latest word, and it ties the strip to the page's one accent colour. Wrong if he
  meant the newer frame as a copy and not a change.
- Source: Figma `6464:57538` vector fills. Pictures: `img/05-ticker-1440.png` (page against frame); before and after
  `img/05-ticker-arrows-before.png`, `img/05-ticker-arrows-after.png` from `site/dev/final-haven/shoot.mjs` (mock: the change injected into the live page in the browser, no site file changed).

### 6. Task titles break onto one line; his frame breaks them onto two (P2, plain fix)

- Page and width: Haven, 1440. At 1200 card 02 already wraps to two lines and 03 does not, so the three still do not line up.
- Element: Usability testing task cards 02 "Select a Confidante" and 03 "Schedule a chat".
- What is wrong: both sit on one line, so the three titles do not share a top edge (01 "Confidante match enrollment"
  wraps to two).
- What it should be: "Select a / Confidante" and "Schedule / a chat", two lines each, as the frame's text holds them
  (line breaks are in the text of `6464:57538`).
- Source: Figma `6464:57538`. Picture: `img/06-task-titles-1440.png`.

### 7. Bridge panel grey is darker than his frame (P2, His call)

- Page and width: Haven, every width.
- Element: the full screen grey panel "Each solution below is tagged with the interview and testing insights that
  shaped it."
- What is wrong: `--bridge: #c9c9d4` in `site/haven/haven.css` line 31. The frame fills the panel with a colour
  variable that resolves to #D2D2DB (`6464:57599`).
- What it should be: #D2D2DB, bound to his variable rather than a raw value.
- Why it is his call: a colour he approved on the board; the difference is small.
- My pick: use his variable's #D2D2DB. It is a token in his file, and the page should follow tokens. Wrong if the
  darker grey was picked on purpose for contrast with the nav ink over it.
- Source: Figma `6464:57599` fill. Pictures: `img/07-bridge-colour-1440.png` (page against frame); before and after
  `img/07-bridge-colour-before.png`, `img/07-bridge-colour-after.png` from `site/dev/final-haven/shoot.mjs` (mock: the change injected into the live page in the browser, no site file changed).

### 8. Testing insight cards show his Figma text with two typos, and final-copy.md is out of date (P1, His call)

- Page and width: Haven, every width.
- Element: Usability testing, insight cards 1 to 4.
- What is wrong: since his yes on 25 Nov (commit 2f22b67) the cards carry his Figma text, which has two typos and a
  lower case product term:
  - Insight 3: "did not have enough security details to met their needs." (met for meet)
  - Insight 4: "Users wanted to have a more information available..." (a more)
  - Insight 4: "choose between confidantes." (Confidante is capitalised everywhere else on the page)
  `reference/haven/final-copy.md` still lists the 9 Nov wording, and also misses the MVP changes from 16 and 25 Nov
  (the tablet timeline's description, "Case study end point" and the column numbers). Its pull check
  (`node reference/haven/tactics/pull-check.mjs`) fails with 24 lines missing.
- What it should be: the page and the copy file agree, and the cards read without typos.
- Why it is his call: it is his copy and his yes put the Figma text back.
- My pick: keep his Figma wording, fix only "to meet their needs", "to have more information" and "between
  Confidantes" on the page, then re-pull final-copy.md from the page so its check passes again. That keeps his
  wording and removes the only errors a reader would notice. Wrong if he wants the 9 Nov rewrites back.
- Note for him: the same three slips are in his frame (`6464:57538`). Figma stays read only for this pass, so that
  correction is his to make.
- Source: `reference/haven/final-copy.md` lines under "Usability testing"; Figma `6464:57538`. Pictures:
  `img/08-testing-copy-1440.png`; before and after `img/08-testing-copy-before.png`, `img/08-testing-copy-after.png`
  from `site/dev/final-haven/shoot.mjs` (mock: the change injected into the live page in the browser, no site file changed).

### 9. Security body paragraph is hidden; his new frame shows it (P1, His call)

- Page and width: Haven, every width.
- Element: Security features, the paragraph "Interviews showed that discovery by guardians or peers could stop
  someone from using Haven at all..."
- What is wrong: `site/haven/current.css` line 64 sets `.security__body { display:none; }` at every width. His frame
  `6464:57846` shows it to the right of the two phones (x 1096, 260 wide, 16 px).
- What it should be: per the frame, visible at 1440 in a column right of the second phone.
- Why it is his call: final-copy.md records the hide as deliberate, and showing it adds copy he has not reviewed in
  this pass.
- My pick: show it at desktop as the frame does. Every other solution section on the page has its body paragraph;
  this is the only one without, and the frame is the newer source. On tablet and phone keep it hidden until he has a
  layout for it. Wrong if the frame still carries a paragraph he already dropped.
- Source: Figma `6464:57846`. Pictures: `img/09-security-body-1440.png` (page against frame); before and after
  `img/09-security-body-before.png`, `img/09-security-body-after.png` from `site/dev/final-haven/shoot.mjs` (mock: the change injected into the live page in the browser, no site file changed).

### 10. Phone Flow updates list is inset 8 px from the text above it (P2, plain fix)

- Page and width: Haven, 390 (the phone list runs to 767).
- Element: Testing synthesis, the "Flow updates" heading and the five numbered rows.
- What is wrong: the heading and the numbers start at x 32; the body copy above them and his frame start at x 24.
- What it should be: heading and numbers on the 24 px margin, as in "haven update journey mobile" `6445:24415`.
- Not a finding: the frame shows the starting order with the old labels (4 Intro chat, 5 Schedule chat). The page
  uses the corrected order he approved on 25 Nov (`reports/haven-flow-order/FINDINGS.md`); settled, not reopened.
  The scroll timing of this list belongs to the motion session.
- Source: Figma `6445:24415`. Picture: `img/10-phone-flow-390.png` (frame left, page right).

### 11. Chat caption is a narrow column at 768 (P2, His call)

- Page and width: Haven, 768 (the tablet layout, up to about 1000).
- Element: Chat-based interactions, the caption "Chats happen by text, not voice or video..." beside the phone.
- What is wrong: the caption (`.cr-para`) runs in a column 192 px wide, three or four words a line over eight lines,
  and the phone beside it is small. At 1150 the same caption reads at a normal measure.
- What it should be: no Figma frame at this width. The rule it breaks is readable running text; the other body
  paragraphs at 768 run 484 to 704 px wide (profile 484, quiz and journey 520, scheduling 704).
- Why it is his call: the tablet layout is the one he approved on the 27 Nov board.
- My pick: at 768 stack the caption under the phone at full width, as the page already does at 390. Wrong if he
  wants the side by side kept and would rather shrink the phone further.
- Source: approved build and the readable text rule. Pictures: `img/11-chat-caption-768.png`; before and after
  `img/11-chat-caption-768-before.png`, `img/11-chat-caption-768-after.png` from `site/dev/final-haven/shoot.mjs` (mock: the change injected into the live page in the browser, no site file changed). The mock moves only the
  caption; the phone stays at its built size.

### 12. Line breaks differ from the frame in a few headlines (P2, no change recommended)

- Page and width: Haven, 1440.
- Element and difference (page against `6464:56906`):
  - Primary identity quiz headline: three lines on the page, four in the frame with "pick." alone on the last line.
    The page is better. Leave it.
  - Usability testing headline: "Six participants / tested three / key flows." against "tested three key / flows."
    The page avoids the orphan. Leave it.
  - Scheduling a chat headline: "...what to expect before / booking..." against "...what to expect / before
    booking...". Same box width (738); the difference is browser text width. Leave it.
  - The Confidante program headline: breaks at "built / to adapt" on the page against "built to / adapt" in the
    frame. Same box width (646); browser text width again. Leave it.
  - Designing an MVP body: wraps a word earlier than the frame; within a word of the frame. Leave it.
- Source: Figma `6464:56906` text boxes.

## Checked and not a finding

- No sideways scroll, failed request or console error at any of the six widths (own probe plus
  `verify-responsive.mjs health`).
- The Sonnet scan raised: the quiz phone covering the paragraph at 768 and 1150 (mid animation; clean at rest, checked
  at two scroll points); the cropped second profile picture with "or present." cut at the top (the frame crops it the
  same way); Insight 5 alone and centred at 768 to 1150 (the frame centres the second row too); uneven testing card
  heights at 768 (cards hug their text, his yes 25 Nov); the deep left indent of Where things stand at 1200 (the frame
  indents it the same way). None held.
- Text overlaps my probe reported (the 35 and 40 against their captions, "Identity was the first phase." against
  "Community is the next.") are line boxes touching by 3 to 8 px, not ink. Ending card positions at 1200 were measured
  mid carousel; the settled picture is clean.
- Journey flow at 1440 matches the frame's positions; the frame's component still has the old order (Intro chat
  before Schedule a chat), which is his to change in Figma and was settled on 25 Nov.
- The frame's end bar still reads "Explore more case studies", which he asked to remove; the page is right. The end
  bar belongs to the home session.
- Chat section is 67 px taller than the frame and the bridge has a hold under it: both are scroll runway for motion,
  which belongs to the motion session.

## Note for the lead

The two MVP timeline descriptions disagree: the desktop picture's alt says Phase 1 runs "through column 7", the
tablet chart's label says the identity launch is "after column 6". The chart puts the launch marker on the line after
06. Small, and copy, so I did not count it as a finding; worth one line on the board if final-copy.md is re-pulled.
