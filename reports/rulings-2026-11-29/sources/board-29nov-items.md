# 29 Nov board: every item in page order

Source: `reports/final-pass-2026-11-28/board/index.html` on `origin/claude/final-pass-lead`. Text copied from the page data (`ITEMS` array). The page has 15 items in 5 groups. The three standard options for every "Approve" item are: Approve (Do it as shown), Approve with changes (Say what in the note), Reject (Leave it as it is). Each item also has a note box.

## Group: Nav, footer and end bar on every page

### 1. The nav stays on screen on the framework page too

- Key (id): nav-fixed-fw
- Page it concerns: Framework case study · every width · home audit F02
- What it asks him: On home and Haven the nav stays at the top while you scroll, and on a phone a black bar with the menu drops in. On the framework page the nav scrolls away, so on a page that long there is no way back to the menu until the end.
- Pictures: img/F02-framework-nav-1440-before.webp ("Now, 1440: scrolled down, no nav"); img/F02-framework-nav-1440-after.webp ("Proposed, 1440: nav stays, as on home and Haven"); img/F02-framework-nav-390-before.webp ("Now, 390: no bar"); img/F02-framework-nav-390-after.webp ("Proposed, 390: the same bar as home and Haven")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. A long case study with no way back to the menu is the bigger problem. It only copies what the other two pages already do.

### 2. Text runs through the nav links while you scroll

- Key (id): nav-band
- Page it concerns: Home and Haven · 768 and up · home audit F03
- What it asks him: The nav has no background, so on home the About text passes straight through ABOUT, WORK and CONTACT ME, and on Haven the links sit over the light phone screens. For a moment neither can be read.
- Pictures: img/F03-nav-over-text-home-before.webp ("Home now"); img/F03-nav-over-text-home-after.webp ("Home proposed: a dark band behind the links that fades out below them"); img/F03-nav-over-text-haven-before.webp ("Haven now"); img/F03-nav-over-text-haven-after.webp ("Haven proposed")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. The band is the page black for 52 px, the height of your Navbar frame, then fades clear, so the top of the page looks the same and the clash is gone. If you want the nav fully see through, the other way is hiding it while scrolling down and bringing it back on scroll up; say so in the note.

### 3. Framework phone side margin: 16 to 24

- Key (id): phone-margin
- Page it concerns: Framework case study · phones · home audit F04, framework audit F12
- What it asks him: On a phone, home and Haven sit 24 px in from the edge, the same as your phone frame. The framework page's nav, menu and body sit at 16, so opening the menu on two pages shows the same screen shifted 8 px. The 16 was there to match Haven, but Haven has since moved to 24.
- Pictures: img/F04-framework-phone-margin-menu-before.webp ("Framework menu now, 16"); img/F04-framework-phone-margin-menu-after.webp ("Menu proposed, 24, as home and Haven"); img/phone-margin-390-top-before.webp ("Framework page top now, 16"); img/phone-margin-390-top-after.webp ("Page top proposed, 24")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. 24 for the nav, menu and body together, so the page lines up with itself and with the other two. On a phone 39 blocks rebreak and the page grows 109 px; nothing changes at tablet or desktop. Best shipped with the single word fix below, which clears the six new one word last lines.

### 4. Shorter end bar labels on phones, as on Haven

- Key (id): endbar-labels
- Page it concerns: Framework case study · phones · home audit F05
- What it asks him: On a phone the framework end bar wraps “Mondai: design system case study” to four lines, so the bar is 88 px tall with the arrows floating. Haven's uses short labels on two lines and is 48 px. This uses the same short labels on both pages. It is new wording for the Haven link.
- Text changes shown (now / proposed):
  - Left link: now "Mondai: design system case study" / proposed "Mondai design / system CS (Haven's own label)"
  - Right link: now "Haven: LGBTQIA + youth app" / proposed "Haven / youth app CS"
- Pictures: img/F05-framework-phone-endbar-before.webp ("Framework now, 390"); img/F05-framework-phone-endbar-after.webp ("Proposed, 390")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. It matches the Haven bar you approved. If you would rather name the project alone, the right link can read “Haven / case study”; say so in the note.

### 5. Resume is a link that goes nowhere

- Key (id): resume
- Page it concerns: Footer · every page · home audit F07
- What it asks him: On home and Haven the footer shows Resume with an arrow, like LinkedIn, but there is no file behind it, so clicking does nothing. The framework page hides it. All three of your frames show it, once the file exists.
- Pictures: img/F07-resume-home-before.webp ("Home now: Resume shows"); img/F07-resume-home-after.webp ("Hidden until the file exists")
- Options offered: Hide it on all three until I send the file / I will send the file now (Say where in the note) / Other (Say what in the note)
- Recommendation shown: Hide it everywhere for now. Only you have the file. If it is ready, send it and it goes live on all three pages instead.

### 6. The two Learn more buttons sit at different heights on a tablet

- Key (id): learn-more
- Page it concerns: Home · tablet, 768 to 983 · home audit F09
- What it asks him: On a tablet Haven's card is too narrow for its description and the button side by side, so its button drops a line while Mondai's does not. On phones you set a rule for this on 24 Nov: once either card runs out of room, both drop their button. This brings that rule to tablet.
- Pictures: img/F09-tablet-learn-more-768-before.webp ("Now, 768"); img/F09-tablet-learn-more-768-after.webp ("Proposed, 768: both drop together")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. It is your own phone rule applied one size up.

## Group: Haven

### 7. Ticker arrows: grey, or green as in your newer frame

- Key (id): ticker-green
- Page it concerns: Haven · Key insights strip · Haven audit 5
- What it asks him: The arrows in the Key insights strip are grey on the page. Your newer “haven cs” frame has them in the page's green, the green of the 35 and 40 and Select a Confidante.
- Pictures: img/05-ticker-arrows-before.webp ("Now: grey"); img/05-ticker-arrows-after.webp ("Proposed: green, as your frame")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. The frame is your latest, and it ties the strip to the page's one accent. Reject if the green in the frame was a copy, not a change.

### 8. The grey panel is a shade darker than your frame

- Key (id): bridge-grey
- Page it concerns: Haven · the grey panel before the solutions · Haven audit 7
- What it asks him: The full screen grey panel (“Each solution below is tagged with...”) is #C9C9D4 on the page. Your frame fills it with a colour variable that is #D2D2DB.
- Pictures: img/07-bridge-colour-before.webp ("Now, #C9C9D4"); img/07-bridge-colour-after.webp ("Proposed, #D2D2DB from your variable")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. It is a token in your file and the page should follow tokens. Reject if you picked the darker grey on purpose.

### 9. Three slips in the testing card text

- Key (id): testing-typos
- Page it concerns: Haven · Usability testing cards · Haven audit 8
- What it asks him: Since 25 Nov the cards carry your Figma text, which has three slips. This fixes only those, on the page and in the copy file. The same slips are in your Figma frame for you to fix there; nothing in Figma is touched.
- Text changes shown (now / proposed):
  - Insight 3: now "...security details to met their needs." / proposed "...security details to meet their needs."
  - Insight 4: now "Users wanted to have a more information..." / proposed "Users wanted to have more information..."
  - Insight 4: now "...choose between confidantes." / proposed "...choose between Confidantes."
- Pictures: img/08-testing-copy-before.webp ("Now"); img/08-testing-copy-after.webp ("Proposed")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. Keeps your wording and removes the only errors a reader would notice.

### 10. Show the Security paragraph on desktop

- Key (id): security-body
- Page it concerns: Haven · Security features · desktop · Haven audit 9
- What it asks him: Security features is the only solution section with no body paragraph: it is hidden at every width. Your newer frame shows it to the right of the two phones. The copy file marks it hidden on purpose since 28 Oct, but no ruling of yours on it was found. This shows it on desktop only.
- Pictures: img/09-security-body-before.webp ("Now, 1440: no paragraph"); img/09-security-body-after.webp ("Proposed, 1440: as your frame")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. Every other solution section has one and the frame is the newer source. Reject if it is a paragraph you already dropped.

### 11. The chat caption is a narrow column on a tablet

- Key (id): chat-caption
- Page it concerns: Haven · Chat based interactions · tablet · Haven audit 11
- What it asks him: At 768 the caption beside the phone runs 192 px wide, three or four words a line over eight lines. Other paragraphs on the page at that width run 484 to 704 px. This puts the caption under the phone at full width, as the page already does on a phone.
- Pictures: img/11-chat-caption-768-before.webp ("Now, 768"); img/11-chat-caption-768-after.webp ("Proposed, 768 (a rough mock: the phone would be centred in the real fix)")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. It reads at a normal line length and matches the phone layout. Approve with changes if you would rather keep them side by side with a smaller phone.

## Group: Motion

### 12. Phone flow starts before you can see where it lands

- Key (id): flow-timing
- Page it concerns: Haven · Flow updates list · phones · motion F1
- What it asks him: Your 25 Nov note: make sure the scroll timing is proper. On a phone at a slow read, the green chip starts moving while step 5, where it lands, is still below the screen. This starts it once the list's bottom edge is on screen. Desktop and tablet keep today's timing.
- Link: Feel it: two phones side by side on the real page, with scroll speed and the start point as controls (https://claude.ai/artifact/QrRYhGsfF3d7dHLeSCw5eD)
- Pictures: img/flow-phone-before-150.webp ("Now, slow scroll: the chip moves at 7.8 s with step 5 off screen"); img/flow-phone-after-150.webp ("Proposed: the whole list is on screen when it moves")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. At a normal scroll it starts where it does today; only slow readers see the difference, and they see the whole move. If the tuner feels better at other values, use Copy values and paste them in the note.

### 13. The end bar fades in on one page and not the other

- Key (id): endbar-fade
- Page it concerns: Haven and framework · end bar · motion F2
- What it asks him: On the framework page the end bar fades in like the page's text. On Haven it is simply there. Same component, two behaviours.
- Pictures: img/endbar-haven.webp ("Haven now: no entrance"); img/endbar-framework.webp ("Framework now: fades in over 1.4 s")
- Options offered: Fade on both / No fade on either / Other (Say what in the note)
- Recommendation shown: Fade on both. It arrives like the rest of each page's text. No fade on either is just as consistent; pick that if you prefer.

### 14. The cursor nearly disappears over light areas

- Key (id): cursor-light
- Page it concerns: Every page · site cursor · motion F3
- What it asks him: The cursor is a light dot (your 21 Nov colour, to match the button). Over Haven's light feedback block and the light end bars only its shadow shows. This turns it dark while over a light area, the same way the Haven nav already does.
- Pictures: img/cursor-bridge-before-after.webp ("Haven feedback block: now left, proposed right")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve. A pointer people lose on a full screen light block is worth one exception to the colour. It changes your 21 Nov call, so it is yours.

## Group: Plain fixes to your Figma

### 15. Small fixes that match the page to your frames

- Key (id): plain-fixes
- Page it concerns: All three pages · 24 small fixes
- What it asks him: None needs a taste call: each one moves the page to your current Figma frame or your written rules, and every page check stays green. Each has a before picture in its audit if you want to look. Approve them as a batch, or name any to leave out in the note.
- Fixes in the batch:
  - Haven nav sits 5 px lower than on home, framework and your frame
  - Footer Contact label Bold on home and Haven, Medium in every frame
  - Haven footer lists an extra Contact link your frame does not have
  - Home About and Current role 1.5 px low at 1440
  - Footer bottom row 2 px low on all three pages
  - Haven hero 35 to 38 px higher than your frame
  - Haven data cards: number, caption and body 22 to 36 px high in the card
  - Haven “6 Total interviews” label 109 px right of your frame
  - Haven wireframes row 32 px high
  - Haven task titles 02 and 03 break onto two lines, as your frame
  - Haven phone Flow updates list inset 8 px from the text above
  - Framework intro paragraphs 11 px further apart than your frame
  - Framework Growth Journey headline breaks one word later than your frame
  - Framework tablet: two blocks break your 21 Nov rule (one or two word last line)
  - Framework phones: your 21 Nov tablet rule (no one word last line) carried to phones, as Haven already does
  - Framework Rescheduling line breaks “time / on its own” as in your frame on every machine (an invisible joining space, no copy change)
  - Framework Competitive analysis Linear text at 342 wide, as both of your frames have it (the section ends 42 px higher)
  - Framework Foundation and Buffer pictures re-exported from your frame (“Focus Areas”, “Every Action Item”)
  - Home waits 0.35 s before fading text already on screen, as Haven and framework do
  - Haven quiz phone fades on the same ease as everything else, not a flat one
  - One shared setting for the text fade ease, written three ways today
  - The page check that reports labels over “6 of 8”: the page is fine, the check measured empty space above the numbers. Fix the check
  - Repoint the repo's Figma references at your current frames
  - The motion capture tool cannot load the site's scripts; fix it
- Pictures: img/01-hero-1440.webp ("The largest one: Haven hero, page left, your frame right (35 px higher on the page)")
- Options offered: Approve / Approve with changes / Reject (standard set)
- Recommendation shown: Approve all. Each one is measured against your frame or your rule. None changes anything you have not already seen in Figma.

## Other files under reports/final-pass-2026-11-28/ on origin/claude/final-pass-lead

- LEAD_BRIEF.md: "Lead brief: final audit, review, fix and animation pass", written 28 Nov, the brief for the session that leads the pass.
- PLAN.md: "Plan: final audit, review, fix and animation pass", scope, lead session and contract.
- board/README.md: "Final pass review board, 29 Nov", links to the live board and the flow timing tuner, and notes on how the board was built.
- board/index.html: the board itself (the 15 items above).
- board/img/ (49 .webp files): before and after pictures and Figma comparisons shown on the board items.
- gates/root.md: "Gates: final pass (root)".
- gates/leaf-home.md, gates/leaf-haven.md, gates/leaf-framework.md, gates/leaf-motion.md: one gates file per audit leaf (leaf-home is "Gates: final-home audit (wave 1)").
- prompts/home.md, prompts/haven.md, prompts/framework.md, prompts/motion.md: the brief for each audit child session.
- prompts/rulings.md: "Portfolio: rulings and unfinished work search", the brief for the rulings search child.
