# Audit findings, 28 Nov final pass

Four audits, read from their branches: `origin/claude/final-home` (reports/final-home-2026-11-28/FINDINGS.md), `origin/claude/final-haven`, `origin/claude/final-framework`, `origin/claude/final-motion`. Each audit has an index table, then its text copied exactly, including the "checked and fine" material. Finding counts: home 11, Haven 12, framework 12, motion 7 (42 in all). Rulings of his that a finding cites are quoted inside the copied text (look for dates such as "his yes 25 Nov", "his call 21 Nov").


---

# Audit: home

## Index

| Finding id | Title | What it recommends |
| - | - | - |
| F01 | Haven nav sits 5 px lower than everywhere else | Logo at 19, links at 21, as on the other two pages (plain fix) |
| F02 | The framework nav scrolls away; home and Haven keep it | Fix it, the same as the other two (his call) |
| F03 | The fixed nav links run over the page under them | A Neutral/900 band behind the nav, solid 52 px then fading (his call) |
| F04 | Framework phone nav and menu use a 16 px margin; home and Haven use 24 | 24 for nav and menu on every page (his call) |
| F05 | Framework phone end bar wraps to four lines | Copy Haven's short two line labels (his call) |
| F06 | Footer Contact label is Bold on home and Haven | Medium on all three (plain fix) |
| F07 | Resume is a dead link on home and Haven, hidden on framework | Hide on all three until he sends the file (his call) |
| F08 | Haven footer list has an extra Contact link | Remove Contact, add hidden Testimonials, as on the other pages (plain fix) |
| F09 | On tablet, Haven's Learn more drops a line and Mondai's does not | Apply the phone rule on tablet (his call) |
| F10 | About and Current role 1.5 px low at 1440 | Take 1.5 px off (plain fix) |
| F11 | Footer bottom row 2 px low | 2 px higher on every page (plain fix) |

## Full text of FINDINGS.md (home)

# Final pass: home and shared chrome audit, 28 Nov

Audit only; nothing under `site/` changed outside `site/dev/final-home/`. Branch `claude/final-home` from main `06fbb24`.

## The answer first

The home page itself is in good shape: at 1440 it sits within 1.5 px of his frame "hero" `6364:28896`, and at 402 within
about 1 px of his "Mobile frames" `6382:29154` (hero, works, about, footer). Every problem worth his time is in the shared
chrome, where the three pages have drifted apart: the nav sits 5 px lower on Haven, the framework nav does not stay on
screen at all, the footer Contact label is Bold on two pages and Medium on the third, Resume is a dead link on two
pages and hidden on the third, and the framework phone end bar wraps to four lines where Haven's takes two.

11 findings: 0 P0, 8 P1, 3 P2. 6 need his call, 5 are plain fixes against his Figma.

| # | Rank | Needs his call | Page and width | One line |
|---|---|---|---|---|
| F01 | P1 | no | Haven, 768 and up | Nav 5 px lower than on home, framework and his Haven frame |
| F02 | P1 | yes | Framework, every width | Nav scrolls away; home and Haven keep it on screen |
| F03 | P2 | yes | Home and Haven, 768 and up | The fixed nav links run over body text and pictures while scrolling |
| F04 | P1 | yes | Framework, under 768 | Phone nav and menu at a 16 px margin; home and Haven use 24 |
| F05 | P1 | yes | Framework, under 768 | End bar labels wrap to four lines, 88 px tall; Haven's is two lines, 48 px |
| F06 | P1 | no | Home and Haven, every width | Footer Contact label Bold; his current frames and the framework page use Medium |
| F07 | P1 | yes | Home and Haven, every width | Resume shows as a link that goes nowhere; the framework page hides it |
| F08 | P1 | no | Haven, every width | Footer list has an extra Contact link his Haven frame does not have |
| F09 | P1 | yes | Home, 768 to 983 | Haven's Learn more drops a line, Mondai's does not |
| F10 | P2 | no | Home, 1440 | About and Current role 1.5 px lower than his frame |
| F11 | P2 | no | All three pages, 1200 and up | Footer bottom row 2 px lower than his frames |

Pictures are in `img/`, named by finding, `-before.png` and `-after.png`. Every "after" is a mock: the proposed change
injected into the live page in the browser by `site/dev/final-home/shoot.mjs`, which holds the exact CSS for each one.
Reference pictures of the page that is already right end in `-reference-before.png`.

Sources used: his Figma file `5RO0m4bYYrTvbiaOgaU3tI`, page CS, read only (two reads, no call limit hit): home 1440
`6364:28896`, home phone `6382:29154`, Haven 1440 `6464:56906`, framework 1440 `6464:58063`. For widths with no frame (home
tablet, Haven and framework phone) the source is the page approved on the 27 Nov board and the written rules; each finding
says which.

## Findings

### F01. Haven nav sits 5 px lower than everywhere else (P1, plain fix)

- Page and width: Haven, every width from 768 up.
- Element: the fixed navbar (logo and the three links).
- What is wrong: the logo top is at 24 and the links at 26; on home and framework they are at 19 and 21. Moving from one
  page to the next, the whole nav jumps 5 px.
- What it should be: logo at 19, links at 21, as on the other two pages.
- Source: his Haven frame Navbar `6464:56908` puts the logo at 19 and the links at 21, the same as the home Navbar
  `6364:28908`. The 24 comes from `site/haven/haven.css` (the fixed header's top offset), written before the shared nav.
- Pictures: `img/F01-haven-nav-top-before.png`, `img/F01-haven-nav-top-after.png`, against
  `img/F01-home-nav-top-reference-before.png`.

### F02. The framework nav scrolls away; home and Haven keep it (P1, his call)

- Page and width: framework, every width.
- Element: the page header.
- What is wrong: from 768 up home and Haven fix the nav to the top of the screen; on the framework page it is placed once
  at the top and scrolls off, so on a 19,600 px page there is no nav until the end. Under 768 home and Haven drop in a
  black bar with the logo and the menu button once the reader scrolls; framework has none, so the menu is only reachable
  from the very top.
- What it should be: the same as home and Haven: fixed at 19 from 768 up, and the dropping bar under 768.
- Source: consistency with home (`site/css/home.css`, "Nav fixed to the top across the full width from 768 up, like
  Haven's", his ask 10 Nov) and Haven. No frame shows scroll behaviour.
- Why it needs his call: the framework page was approved without it, and a fixed nav runs over that page's large type
  (see F03), so it is a change to approved work.
- My pick: fix it, the same as the other two. A long case study with no way back to the menu is the bigger problem.
- Pictures: `img/F02-framework-nav-1440-before.png` and `-after.png`; `img/F02-framework-nav-390-before.png` and
  `-after.png` (the mock bar uses the 24 margin from F04).

### F03. The fixed nav links run over the page under them (P2, his call)

- Page and width: home and Haven, 768 and up (framework too if F02 goes ahead).
- Element: the transparent fixed nav over scrolling content.
- What is wrong: the nav has no background, so while scrolling the About text on home passes straight through ABOUT,
  WORK and CONTACT ME, and on Haven the links sit over the light phone screens. For a moment neither the link nor the
  sentence can be read.
- What it should be: the links always readable over what passes under them.
- Source: no frame shows the page scrolled; his frames draw the nav at the top of the page only. Static readability rule.
- Why it needs his call: it changes the look of the nav he approved.
- My pick: a Neutral/900 band behind the nav that fades out below the links (solid for the first 52 px, the height of
  his Navbar frame, then clear), as mocked. It keeps the nav reading as part of the dark page at the top and stops the
  collision. What would change it: if he wants the nav to stay fully see through, the other fix is hiding it while
  scrolling down and bringing it back on scroll up, which is the motion session's piece.
- Pictures: `img/F03-nav-over-text-home-before.png` and `-after.png`; `img/F03-nav-over-text-haven-before.png` and
  `-after.png`.

### F04. Framework phone nav and menu use a 16 px margin; home and Haven use 24 (P1, his call)

- Page and width: framework, under 768 (checked at 390).
- Element: logo, menu button and the open menu (About, Works, Contact, email).
- What is wrong: on home and Haven the logo starts at 24 and the menu contents at 24; on framework both start at 16, so
  opening the menu on two pages shows the same screen shifted 8 px.
- What it should be: 24, as on home and Haven.
- Source: his only phone frame, "Mobile frames" `6382:29154`, uses 24 (menu frame `6382:29169`: About at 24 in from the
  frame edge). The 16 in `site/css/framework.css` says "Haven's 16 side margin", but Haven now runs at 24
  (`site/haven/current.css`), so that reason no longer holds.
- Why it needs his call: the framework phone body also runs at 16 and the nav lines up with it. Moving only the nav
  breaks that alignment; moving the body too belongs to the framework audit.
- My pick: 24 for the nav and menu on every page, and the framework session should report whether its body moves to 24
  with it. Passed to the lead as a cross page question.
- Pictures: `img/F04-framework-phone-margin-menu-before.png` and `-after.png`, against
  `img/F04-home-phone-menu-reference-before.png`.

### F05. Framework phone end bar wraps to four lines (P1, his call)

- Page and width: framework, under 768 (checked at 390).
- Element: the end bar (previous and next case study links).
- What is wrong: "Mondai: design system case study" wraps to four lines and "Haven: LGBTQIA + youth app" to three; the
  bar is 88 px tall with the chevrons floating mid block. Haven's end bar uses short two line labels ("Mondai design /
  system CS", "Mondai / framework CS") and is 48 px tall.
- What it should be: two lines and 48 px, matching Haven.
- Source: no phone frame for either page; Haven's approved phone end bar (27 Nov board) is the reference.
- Why it needs his call: the short labels are new words. The prev label can reuse Haven's exactly; the next label needs
  a short form for Haven.
- My pick: copy Haven's phone end bar rules to the shared end bar, prev "Mondai design / system CS" (Haven's own), next
  "Haven / youth app CS", following the same "name, subject, CS" pattern Haven uses for its own links. What would change
  it: if he prefers the name alone, "Haven / case study".
- Pictures: `img/F05-framework-phone-endbar-before.png` and `-after.png`, against
  `img/F05-haven-phone-endbar-reference-before.png`.

### F06. Footer Contact label is Bold on home and Haven (P1, plain fix)

- Page and width: home and Haven, every width where the footer Contact button shows (768 and up).
- Element: the CONTACT label in the footer button.
- What is wrong: Bold (700) on home and Haven, Medium (500) on framework. Side by side the home button is about 6 px
  wider and heavier.
- What it should be: Medium on all three.
- Source: all three of his current frames draw it Medium 40: home `I6364:29051;5071:14813;4868:13536`, Haven
  `I6464:57902;4889:13573;4868:13536`, framework `I6464:63214;4889:13573;4868:13536`. The Bold comes from the older Button
  component `5812:22672`; framework already overrides it (`site/css/framework.css`, "the Contact label is Medium, not
  Bold").
- Fix: make Medium the footer button's label weight in `components.css` and drop the framework only override.
- Pictures: `img/F06-footer-contact-weight-home-before.png` and `-after.png`.

### F07. Resume is a dead link on home and Haven, hidden on framework (P1, his call)

- Page and width: home and Haven at every width; framework for comparison.
- Element: "Resume" with its arrow in the footer links.
- What is wrong: on home and Haven it looks like a link (arrow, same style as LinkedIn) but has no destination
  (`data-link-until="his resume file"`), so clicking it does nothing. Framework hides it. Because the phone footer
  spreads its rows over one screen, hiding one row on framework also moves its whole phone footer 10 px down against the
  other two pages.
- What it should be: the same on all three pages, and never a link that goes nowhere.
- Source: all three frames draw Resume (home `I6364:29051;4889:13145`, phone `6382:29264`), so his design has it once the
  file exists.
- Why it needs his call: only he has the resume file.
- My pick: hide it on all three until he sends the file, then show it on all three with the link. If the file is ready
  now, the better answer is to add it.
- Pictures: `img/F07-resume-home-before.png` and `-after.png`; `img/F07-resume-haven-phone-before.png` and `-after.png`.

### F08. Haven footer list has an extra Contact link (P1, plain fix)

- Page and width: Haven, every width from 768 up (the list is hidden on phones).
- Element: the footer link list.
- What is wrong: Haven lists Home, About, Selected works, Contact. Home and framework list Home, About, Selected works,
  with Testimonials in the markup but hidden until that section ships.
- What it should be: the same list as home and framework.
- Source: his Haven frame footer `I6464:57902` lists Home, About, Selected works, Testimonials, the same as the home and
  framework frames. No Contact. This restores his frame; it adds no new words.
- Fix: remove the Contact item and add the hidden Testimonials item, as on the other pages.
- Pictures: `img/F08-haven-footer-nav-before.png` and `-after.png`.

### F09. On tablet, Haven's Learn more drops a line and Mondai's does not (P1, his call)

- Page and width: home, from 768 to 983 (checked every 8 px from 768 to 1199; from 984 up both stay on one line).
- Element: the description and Learn more row under each work card image.
- What is wrong: Haven's card is too narrow for "LGBTQIA + youth app" and Learn more side by side, so its button wraps
  under the description while Mondai's stays on the line. The two buttons end up 30 px apart vertically, on the most
  common tablet width (768).
- What it should be: both buttons on the same line.
- Source: no tablet frame. His rule for the phone cards, 24 Nov (`site/css/home.css`, phone works): "once either card
  runs out of room, both cards drop their button", "so the two always match". The tablet rule (his ask 23 Nov) has no
  matching step.
- Why it needs his call: it extends a phone rule he set to tablet.
- My pick: apply the same rule on tablet: when either card wraps, both put Learn more on its own line at the right, 20
  under the description. The mock does this with a fixed width range; the real fix should reuse the phone's measuring
  step in `site/js/home-motion.js` so it holds for any text length.
- Pictures: `img/F09-tablet-learn-more-768-before.png` and `-after.png`; `img/F09-tablet-learn-more-900-before.png` and
  `-after.png`.

### F10. About and Current role 1.5 px low at 1440 (P2, plain fix)

- Page and width: home, 1440.
- Element: About label and body, Current role label, date and body.
- What is wrong: label and body tops at 1780.0 and 2352.0; his frame has 1778.5 and 2350.5 (`6364:28951`, `6364:28953`,
  `6364:28958`, `6364:28960`). The date is at 2377.4 against 2375.5. Everything above About is within 0.5 px, so the 1.5
  comes in at the About row's top padding.
- What it should be: 1778.5 and 2350.5.
- Source: frame "hero" `6364:28896`.
- Fix: take 1.5 px off the About row's top offset at 1200 and up. Not visible by eye; listed because it is a plain
  measurement against his frame.
- Picture: `img/F10-about-offset-1440-before.png`.

### F11. Footer bottom row 2 px low (P2, plain fix)

- Page and width: all three pages, 1200 and up.
- Element: the footer bottom row (copyright, clock, LinkedIn, Resume).
- What is wrong: text at 514.2 into the footer; his frames put it at 512.2 (home `I6364:29051;4889:13132` at 3061.7 with
  the footer top at 2549.5; Haven and framework frames the same).
- What it should be: 2 px higher, on every page (it is the shared footer).
- Source: frames "hero" `6364:28896`, "haven cs" `6464:56906` and "framework cs" `6464:58063`, footer bottom row texts
  (home `I6364:29051;4889:13132`, Haven `I6464:57902;4978:14938`, framework `I6464:63214;4978:14938`).
- Fix: in `components.css`, the space above the bottom row at desktop. Not visible by eye.
- Picture: `img/F11-footer-bottom-row-1440-before.png`.

## Figma pointers that are gone

`scripts/figma-pages.json` drives `scripts/verify-pages.mjs` (the script holds no ids itself; it reads the json). Its home
entry points at `4494:5909` in the old file `IarvWaqjIwrZ2afQmMxKm6`, and `node scripts/verify-pages.mjs boxes home` now
fails on 10 boxes against that stale frame (for example "works section: y 899.50 vs Figma 967.5", "About body: 0 matches
for [data-figma-node='5812:22920']").

What the home entry should point at now:

- `frame`: `6364:28896` ("hero") in file `5RO0m4bYYrTvbiaOgaU3tI`, page CS `5658:1061`. Its size is 1440 by 3325.5, the
  same height the entry already carries.
- `boxes`: re read from that frame. The node ids already in `site/index.html` that start with 6364 are from it; the ones
  starting 5812 and 4494 are from the old copy and should be replaced as the boxes are rebuilt.
- `image`: `site/dev/pages/figma/home.png` re exported from `6364:28896`.
- The phone frames are not in the json; if a phone entry is added, it is `6382:29154` (Hero `6382:29155`, Phone menu
  `6382:29169`, Works `6437:24298`, About `6382:29220`, Footer `6382:29240`).

For the other entries, as found (not mine to rebuild): framework `5812:16446` should be `6464:58063` ("framework cs",
1440 by 24745.6; the json still says 18743 tall); collection `5812:22999` is out of scope for this pass. `scripts/verify-figma-sync.mjs`
also names `4494:5909` and the old phone frames `4929:12379`.

## Checked and left as is

- Site cursor at rest: the same on all three pages at 1440 (a 24 px Neutral/100 dot with its drop shadow; the page cursor
  is hidden). `img` not needed; values in the measurement output.
- Nav link positions: home and framework match the Navbar frames to 0.4 px at 1440; the links and logo sit at the same x
  on all three pages at every width.
- Footer: every element except F06, F07, F08 and F11 is at the same place, size and colour on all three pages at 390,
  768, 1024, 1150, 1200 and 1440.
- End bar chevrons sit 2.7 px nearer the edge and the labels 6.7 px nearer than his strip frame `I6464:57901` (text at 68,
  live 61.3). That is his 11 Nov audit call ("the stroke sits 6 px from the edge, as the text does", `components.css`), so
  it is not a finding. The lead may want to confirm the call still stands against his 28 Nov frames.
- The footer clock shows seconds; his frames draw "10:24pm CST". The seconds are the built behaviour in `site/js/site.js`;
  no change.
- Home phone footer is drawn on Neutral/1000 (pure black) as his phone frames are; Haven and framework phone footers are
  Neutral/900. The difference is 4 of 255 in each channel and cannot be seen; no change.
- `verify-responsive` fit, overlap and size at 390, 768, 1024, 1150, 1200, 1366 and 1440: no items on home or on Haven's
  shared parts. All items are the known framework ones (Start of week side cards, test result labels).

## How this was checked

- `site/dev/final-home/measure.mjs`: boxes and computed styles of every nav, footer and end bar part on the three pages
  at 390, 768, 1024, 1150, 1200 and 1440, plus top, end and full page pictures.
- `site/dev/final-home/probe.mjs`: home element boxes at 1440 and 402, set against the Figma text boxes read with the
  Plugin API (read only).
- `site/dev/final-home/chrome-states.mjs`: end bar labels, cursor at rest, nav over scrolled content, phone bar and menu.
- `site/dev/final-home/shoot.mjs`: every picture in `img/`.
- Reduced motion on for every capture, so entrances are at rest; motion itself is the motion session's.


---

# Audit: haven

## Index

| Finding id | Title | What it recommends |
| - | - | - |
| 1 | Hero sits 35 to 38 px higher than his frame | Match his frame (plain fix) |
| 2 | Number, caption and body sit 22 to 36 px high inside The data cards | Match his frame (plain fix) |
| 3 | "Total interviews" hangs far right of the 6 | Match his frame (plain fix) |
| 4 | Wireframes row sits 32 px high | Match his frame (plain fix) |
| 5 | Key insights ticker arrows are grey; his frame has them green | Green (his call) |
| 6 | Task titles break onto one line; his frame breaks them onto two | Match his frame (plain fix) |
| 7 | Bridge panel grey is darker than his frame | Use his variable's #D2D2DB (his call) |
| 8 | Testing insight cards show his Figma text with two typos, and final-copy.md is out of date | Keep his Figma wording, fix three slips, re-pull final-copy.md (his call) |
| 9 | Security body paragraph is hidden; his new frame shows it | Show at desktop as the frame does (his call) |
| 10 | Phone Flow updates list is inset 8 px from the text above it | 24 px margin as in his frame (plain fix) |
| 11 | Chat caption is a narrow column at 768 | Stack the caption under the phone at full width (his call) |
| 12 | Line breaks differ from the frame in a few headlines | No change recommended |

## Full text of FINDINGS.md (haven)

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


---

# Audit: framework

## Index

| Finding id | Title | What it recommends |
| - | - | - |
| F1 | Test result labels and their numbers (the known item) | Fix the check, not the page |
| F2 | Rescheduling body at 1440 (the known item) | Yes: a no-break space in "on its own" (his call) |
| F3 | The test (ending) against his Figma ending frame | Keep the page |
| F4 | His Figma frame carries older layers than the page | Keep the page as is; he may tidy the frame |
| F5 | Intro paragraphs too far apart | margin-top: 29px on the second paragraph (plain fix) |
| F6 | Growth Journey headline breaks | Box 790 wide (plain fix) |
| F7 | Competitive analysis width and height | Match the frame: 342 and 863 |
| F8 | Single words on the last line on phones | Yes: text-wrap: pretty under 768 (his call) |
| F9 | Two blocks break his tablet rule | pretty on Rollover, balance on Start of week headline (plain fix) |
| F10 | Product screenshots that differ from the pictures in his frame | Re-export Foundation and Buffer; keep the other four |
| F11 | Figma pointers in the repo | Repoint to 6464:58063 and rebuild boxes (plain fix, after his calls) |
| F12 | Phone side margin (added 29 Nov, from the home audit's F04) | Yes, 24 under 768, shipped with the home nav change and F8 |

## Full text of FINDINGS.md (framework)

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


---

# Audit: motion

## Index

| Finding id | Title | What it recommends |
| - | - | - |
| 1 | Haven, 390, Flow updates list: starts before the list is on screen | Start when the list's bottom edge passes 97 percent down the screen (his call) |
| 2 | Haven and framework, every width, end bar: two behaviours for one component | Give Haven's bar the text fade (his call) |
| 3 | Haven feedback block and both end bars, 1440: the cursor nearly disappears | Dark dot (Neutral/900) over light surfaces (his call) |
| 4 | Home, every width: no arrival wait for text already on screen at load | Add the 0.35 s wait (plain fix) |
| 5 | Haven, every width, quiz phone: its fade is the odd one out | Use the shared quad out ease (plain fix) |
| 6 | All pages: the shared text ease is written three ways | One token in tokens.css (plain fix, no visible change) |
| 7 | Tooling: the shared live capture cannot see these pages | Fold the first two fixes into the shared script (plain fix, not on the site) |

## Full text of FINDINGS.md (motion)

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

