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
