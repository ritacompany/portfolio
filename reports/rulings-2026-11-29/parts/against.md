# Rulings checked against the 29 Nov board and the four final audits

Sources used: parts/home.md, haven.md, framework.md, nav-footer-endbar-cursor.md, motion-images.md (process-other had not landed when this was written), sources/boards.md, sources/board-29nov-items.md, sources/audit-findings.md, and chats/*.md for the humanizer lead. Labels for board items: "settled before the board" (he ruled earlier, so the item should not have been asked), "settled on the board" (his board answer is the ruling), "open" (no ruling). Status on main was read from origin/main on 29 Nov; all four audits only add files under site/dev, so nothing on the board has been built except where noted.

## Against the 29 Nov board

Meta: the board's saved meta says 21 total and 7 answered (sent 2026-11-29T02:38:05Z). The page itself defines 15 items. sources/boards.md does not name the other 6 ids the meta counts. It lists 8 saved docs (7 with a choice, plus testing-typos with a note and no choice) and names 7 items with no saved doc: nav-band, security-body, chat-caption, flow-timing, endbar-fade, cursor-light, plain-fixes. So 8 + 7 = 15 page items, and the 6 extra ids in the meta count are unknown.

| # | Item id and title | Ruling status | His exact words, date, source | His board answer | Status on main |
| - | - | - | - | - | - |
| 1 | nav-fixed-fw: The nav stays on screen on the framework page too | settled on the board | No earlier ruling on a fixed framework nav (earlier nav rulings cover the framework phone menu, 23 Nov, and Home's fixed nav, 10 Nov). Board: "Approve" (2026-11-29 02:28, board nav-fixed-fw) | Approve, no note | Not built. framework.css has no fixed nav, only the phone menu overlay is fixed |
| 2 | nav-band: Text runs through the nav links while you scroll | open | No ruling found | none saved | Not built. Nav is transparent |
| 3 | phone-margin: Framework phone side margin 16 to 24 | settled on the board (his 24 Nov Haven phone grid ruling pointed the same way) | Board: "Approve" (2026-11-29 02:34). Earlier, about Haven: "One column is unacceptable. What are you talking about? We had already set these up for all of them. What????" (2026-11-24, session_01NtNprpcew5uhPUT6hx7yR6) | Approve, no note | Not built. framework.css:462 still sets `--grid-margin: 16px` |
| 4 | endbar-labels: Shorter end bar labels on phones, as on Haven | settled on the board (see lead 1 below) | Board note: "i thought i told another chat to fix this it should just be "design system cs" and "lgbtqia teen app cs"" (2026-11-29 02:35). Earlier: "shorten the text so that it just says Monday. On the left one, it says like Monday design system CS and then on the right one, make it say Monday framework CS" (2026-11-23) and "Yes, this looks good. This is much, much better." (2026-11-25), both session_01NtNprpcew5uhPUT6hx7yR6 | Reject, with the note above | Not built. Haven index.html still has "Mondai design / system CS" and "Mondai / framework CS"; framework page has no short labels |
| 5 | resume: Resume is a link that goes nowhere | settled on the board (he had also said to hide it on 9 Nov) | Board: "hide it until i send the link" (2026-11-29). Earlier: "yes i will have to provide something for the resume maybe just hide it temporarily" (2026-11-09, session_01NtNprrdgkH7BwS9KC34Ed6), later replaced by a 17 Nov repo call that showed it unlinked | Other, "hide it until i send the link" | Not built. Home and Haven still show Resume with no link; only framework hides it |
| 6 | learn-more: The two Learn more buttons sit at different heights on a tablet | settled before the board | "Well, yeah, but they should be left aligned like underneath, not right aligned anymore" and "Great, that's all set. That's perfect" (2026-11-24, session_01NtNprt6qRD3DeSR94o9mBC). Board note repeats it: "i aleady settled this?" | Reject: "if the right one needs to wrap, it should align underneath the label to the left i also thought i aleady settled this? but in that case then the mondai card should adapt at the same time." | Not built at tablet. Tablet block still right aligns the button (`margin: 20px 0 0 auto`) and `.is-stacked` never applies at tablet. Phone behaviour is on main |
| 7 | ticker-green: Ticker arrows grey or green | settled on the board | Board note: "the arrws should be centered between each label so like "key insights arrow key insights arrow" go with the green." (2026-11-29 02:37). No earlier ruling | Reject, with the note (green, and centred between labels) | Not built. Arrows still grey from ticker-arrow.svg |
| 8 | bridge-grey: The grey panel is a shade darker than your frame | settled on the board | Board: "Approve" (2026-11-29 02:37). No earlier ruling | Approve, no note | Not built. `--bridge: #c9c9d4` in haven.css |
| 9 | testing-typos: Three slips in the testing card text | open (see lead 2 below) | Board note: "I just fixed this too. You need to do more research or something. I'm just going to stop this for now Like, figure out what the heck is going on and how you're missing so much" (2026-11-29 02:38). Earlier: "Yes, your Figma text" (2026-11-25, session_01NtNprrsrYZc2soxJYpiDS8) put his Figma wording on the page | No choice, note only | origin/main site/haven/index.html:159 still reads "to met their needs"; nothing fixed on any branch |
| 10 | security-body: Show the Security paragraph on desktop | open | No ruling found | none saved | Not built. `.security__body { display:none; }` in current.css:64 |
| 11 | chat-caption: The chat caption is a narrow column on a tablet | open | No ruling found | none saved | Not built |
| 12 | flow-timing: Phone flow starts before you can see where it lands | open (his 25 Nov note asks for a timing check but picks no values) | "ok thats fine for now we just need to make sure the scroll timing is proper but we can do that in a final animation review" (2026-11-25, session_01NtNprr8DDrpG8zju151QaP) | none saved | Not built. haven.js trigger unchanged; branch only adds a tuner |
| 13 | endbar-fade: The end bar fades in on one page and not the other | open | No ruling found | none saved | Not built. Framework fades, Haven does not |
| 14 | cursor-light: The cursor nearly disappears over light areas | open (the item itself says it changes his 21 Nov call) | "that circle is like way too small and ugly. Like, you should have copied the video exactly. ... You gotta copy the exact size and style of the circle in the video." (2026-11-21, session_01NtNprpF9dK81FretnK5PUi); the colour was set then to match the button | none saved | Not built. Cursor stays a Neutral/100 dot |
| 15 | plain-fixes: Small fixes that match the page to your frames (24 fixes) | open as a batch; two fixes inside it have rulings | "Yes, apply to tablet (Recommended)" for the tablet line rule (2026-11-21, session_01NtNprpn8h42gEu6mo3DqDR), which covers the "two blocks break your 21 Nov rule" fix; "ok thats fine for now" on Haven's phone flow list (2026-11-25) | none saved | None built |

Counts for the board: settled before the board 1 (item 6), settled on the board 6 (items 1, 3, 4, 5, 7, 8), open 8 (items 2, 9, 10, 11, 12, 13, 14, 15).

### The leads you asked me to check

1. End bar labels. His board reject says the labels should be "design system cs" and "lgbtqia teen app cs" and that he thought he told another chat. I found no earlier message of his with those words in any chat I read or in the ledger parts. What he did say earlier (23 Nov) was Haven's own short names "Monday design system CS" and "Monday framework CS", and on 25 Nov "Yes, this looks good." The board's proposal reused those, so the 29 Nov words replace them. Verdict: the board's wording was wrong, his new wording is the ruling, and nothing is built. Which other chat he told is not in the records read.
2. Haven testing typos. He chose no option and wrote "I just fixed this too". origin/main still has "to met" in site/haven/index.html:159, and no branch fixes it, so the fix he means is not visible in the repo. The most likely place he fixed is his Figma frame, which the audit said it left read only. The page took his Figma text on 25 Nov ("Yes, your Figma text"), so re-pulling that text is the likely route, but that is an inference, not his ruling. Left as open.
3. Humanizer. On 21 Nov 19:33 UTC in session_01NtNprpjQEbdZJq48MP1sdh he asked "Did you use humanizer on them?" about the four shortened Start of week descriptions. Claude answered at 19:34 that it had not run the full pass the first time, then ran it and showed corrected texts. He raised it again on the 27 Nov board (sow-copy, Approve with changes): "Is humanizer used on the new versions? And then I just need to see like the text and make sure it centers properly and stuff, too." That was the 27 Nov board, not the 29 Nov board, so it does not bear on the 15 items. Related earlier rulings: he said "I never asked anyone to do a footer humanizer." (20 Nov), and on 27 Nov "I dont need any recommendatiosn on any of the non case study related text do not fix that."
4. 24 px phone margin. Approved on the board for the framework page (item 3). His 24 Nov words about Haven ("We had already set these up for all of them") show he treats 24 as the phone grid everywhere, so the board should arguably not have needed to ask, but the quote names Haven, so I counted it as settled on the board.
5. Tablet Learn more. Settled before the board on 24 Nov ("left aligned like underneath, not right aligned anymore", "Great, that's all set"). He noticed this himself on the board ("i aleady settled this?"). The board proposal and the home audit F09 mock put the button on the right, which contradicts that ruling. The ask he added, that the Mondai card adapts at the same time, matches the proposal's "both drop together".

## Against the four final audits

Ruling column: "settled" means a ruling of his decides the point (quote given). "contradicted" means a ruling conflicts with what the finding recommends. "open" means no ruling found. "Checked and fine" and "no change" findings are included.

### Home audit (11 findings)

| Audit | Finding | Title | Settled by a ruling | Contradicted by a ruling |
| - | - | - | - | - |
| home | F01 | Haven nav sits 5 px lower than everywhere else | open | no |
| home | F02 | The framework nav scrolls away; home and Haven keep it | settled: "Approve" on nav-fixed-fw (2026-11-29, board) | no |
| home | F03 | The fixed nav links run over the page under them | open (board nav-band unanswered) | no |
| home | F04 | Framework phone nav and menu use a 16 px margin; home and Haven use 24 | settled: "Approve" on phone-margin (2026-11-29, board); also "We had already set these up for all of them" (2026-11-24, Haven chat) | no |
| home | F05 | Framework phone end bar wraps to four lines | settled: "design system cs" and "lgbtqia teen app cs" (2026-11-29, board note) | yes: it recommends "Mondai design / system CS" and "Haven / youth app CS"; his answer is the plain names, and he rejected the item |
| home | F06 | Footer Contact label is Bold on home and Haven | open | no |
| home | F07 | Resume is a dead link on home and Haven, hidden on framework | settled: "hide it until i send the link" (2026-11-29, board) | no, it recommends hiding on all three until the file exists |
| home | F08 | Haven footer list has an extra Contact link | open | no |
| home | F09 | On tablet, Haven's Learn more drops a line and Mondai's does not | settled: "Well, yeah, but they should be left aligned like underneath, not right aligned anymore" (2026-11-24); board note 2026-11-29 | yes, in part: it puts the dropped button "at the right, 20 under the description"; he wants it left under the label. "Both drop together" agrees with him |
| home | F10 | About and Current role 1.5 px low at 1440 | open | no |
| home | F11 | Footer bottom row 2 px low | open | no |
| home | Checked and left as is | cursor, nav positions, footer, end bar chevrons (11 Nov call), clock seconds, home phone footer colour | open (no new rulings; the end bar chevron note rests on his 11 Nov audit call, quoted in the finding) | no |

The home audit's "Figma pointers that are gone" section recommends repointing scripts/figma-pages.json. See framework F11 below for the ruling that bears on it.

### Haven audit (12 findings)

| Audit | Finding | Title | Settled by a ruling | Contradicted by a ruling |
| - | - | - | - | - |
| haven | 1 | Hero sits 35 to 38 px higher than his frame | open | no |
| haven | 2 | Number, caption and body sit 22 to 36 px high inside The data cards | open | no |
| haven | 3 | "Total interviews" hangs far right of the 6 | open | no |
| haven | 4 | Wireframes row sits 32 px high | open | no |
| haven | 5 | Key insights ticker arrows grey, frame has them green | settled: "go with the green." and "the arrws should be centered between each label" (2026-11-29, board) | no on colour; the finding does not mention his added centring ask, so it is incomplete |
| haven | 6 | Task titles break onto one line; his frame breaks them onto two | open | no |
| haven | 7 | Bridge panel grey is darker than his frame | settled: "Approve" on bridge-grey (2026-11-29, board) | no |
| haven | 8 | Testing insight cards: two typos and final-copy.md out of date | open: "I just fixed this too. You need to do more research or something." (2026-11-29, board) | no, but his note says he fixed it and main still has "to met"; the page took his Figma text on his 25 Nov "Yes, your Figma text" |
| haven | 9 | Security body paragraph hidden; his new frame shows it | open | no |
| haven | 10 | Phone Flow updates list inset 8 px from the text above | settled: "One column is unacceptable. What are you talking about? We had already set these up for all of them. What????" (2026-11-24, Haven phone grid, 24 margin) | no, 24 px agrees. The "not a finding" note on the step order rests on his 25 Nov yes |
| haven | 11 | Chat caption is a narrow column at 768 | open | no |
| haven | 12 | Line breaks differ from the frame in a few headlines (no change) | open | no |
| haven | Checked and not a finding | no sideways scroll, mid animation overlaps, frame end bar still reads "Explore more case studies" | settled for the end bar: "Just get rid of the explore more case studies button for all breakpoitns for now." (2026-11-27, board footer) | no |

### Framework audit (12 findings)

| Audit | Finding | Title | Settled by a ruling | Contradicted by a ruling |
| - | - | - | - | - |
| framework | F1 | Test result labels and their numbers (false alarm from the check) | open | no |
| framework | F2 | Rescheduling body at 1440 breaks "time on / its own" on his Mac | settled in principle: "I'm seeing the issue here still on the reschedule an action item, at least on the desktop." (2026-11-21, session_01NtNprpF2S84rwN3GY1iDpG); the no-break space is the audit's method | no |
| framework | F3 | The test (ending) against his Figma ending frame | settled: his yes of 20 Nov on the example results ending, quoted in the finding and the commit ("his ask 14 Nov, his yes 20 Nov"); his exact words are not in the ledger | no, it recommends keeping the page |
| framework | F4 | His Figma frame carries older layers than the page | settled: Capacity text cut and no two sections sharing a title (20 Nov, session_01NtNprpF2S84rwN3GY1iDpG) | no, it recommends keeping the page |
| framework | F5 | Intro paragraphs too far apart | open | no |
| framework | F6 | Growth Journey headline breaks | open | no |
| framework | F7 | Competitive analysis width and height | open | no |
| framework | F8 | Single words on the last line on phones | open: his rule is for tablet only. "I don't want it to ever wrap so there's like two words underneath like a bottom row. And right now, 768, like it's doing that for the tablet" (2026-11-21, session_01NtNprpn8h42gEu6mo3DqDR) | no |
| framework | F9 | Two blocks break his tablet rule | settled: "Yes, apply to tablet (Recommended)" (2026-11-21, same session) | no |
| framework | F10 | Product screenshots differ from the pictures in his frame | settled for Foundation order: Pathway order Branding then Networking (21 Nov); the re-export choices are open | no |
| framework | F11 | Figma pointers in the repo | open, with a conflict below | yes, in part: "you need to get rid of like this logic of always living in one place because each time I go back and forth, then I have an issue of like fixing all the documentation" (2026-11-27, board registry reject) and "Yes, close it (Recommended)" on the registry (2026-11-27). CLAUDE.md now says no list of Figma locations is kept. Repointing a standing list of frame ids goes against that; fixing a checker's own config may not, and he has not said which |
| framework | F12 | Phone side margin (added 29 Nov) | settled: "Approve" on phone-margin (2026-11-29, board) | no |
| framework | Checked and fine | other sections within 2 px, 1200 and 1366 scale, Calendar setup laptop, Start of week carousel, nav letters | open (no new ruling; the carousel rests on his 13 Nov pick quoted in the audit) | no |

### Motion audit (7 findings)

| Audit | Finding | Title | Settled by a ruling | Contradicted by a ruling |
| - | - | - | - | - |
| motion | 1 | Haven 390 Flow updates list starts before the list is on screen | open: "ok thats fine for now we just need to make sure the scroll timing is proper but we can do that in a final animation review" (2026-11-25) asks for the review but picks no values | no |
| motion | 2 | End bar fades on framework, not on Haven | open | no |
| motion | 3 | Cursor nearly disappears over light areas | open: the finding itself flags that it changes his 21 Nov colour call ("copy the exact size and style of the circle in the video") | no ruling contradicts it, but it asks to change one |
| motion | 4 | Home: no arrival wait for text on screen at load | open | no |
| motion | 5 | Haven quiz phone fade is on a linear ease | open | no |
| motion | 6 | Shared text ease written three ways | open | no |
| motion | 7 | Tooling: the shared live capture cannot see these pages | open | no |
| motion | Table 1 and Checked and fine | entrances, home media entrance "none (his call, 16 Nov)", link hover instant "(his ruling, 9 Nov)", reduced motion | open (these cite his rulings, nothing new found) | no |
| motion | For the lead | End bar labels at 390 differ between pages | settled: "design system cs" and "lgbtqia teen app cs" (2026-11-29, board note) | yes: it points at Haven's "Mondai design system CS" as the model |

### Counts

- Board items (15): settled before the board 1 (item 6), settled on the board 6 (items 1, 3, 4, 5, 7, 8), open 8 (items 2, 9, 10, 11, 12, 13, 14, 15).
- Findings (42 numbered findings, checked and fine rows not counted): settled 14, open 28, contradicted 3.
  - home (11): settled 5 (F02 F04 F05 F07 F09), open 6 (F01 F03 F06 F08 F10 F11), contradicted 2 (F05 and F09, both also counted settled).
  - Haven (12): settled 3 (5 7 10), open 9, contradicted 0 (finding 5 is incomplete because it misses his centring ask, not contradicted).
  - framework (12): settled 6 (F2 F3 F4 F9 F12, plus F10 for the Foundation order only), open 6 (F1 F5 F6 F7 F8 F11), contradicted 1 (F11, in part, also counted open).
  - motion (7): settled 0, open 7, contradicted 0 (the "for the lead" note on 390 end bar labels is contradicted but is not a numbered finding).

### Added from process-other.md (landed after the first draft)

- 29 Nov, session_01NtNprqanrDvV7rCrpQQrEx: "Because you like included a lot of stuff we've already settled and discussed in other areas. That's my whole point". Board items 3 and 6 and the end bar item are the clearest cases of asking again.
- 10 Nov, session_01NtNprrht1dkXbpZeWyyttF: "looking at our desktop grid, what the best options would be for our tablet and mobile column grids". The grid is 4 columns on mobile (docs/DECISIONS.md line 15), which supports the 24 px phone margin but does not state the margin.
- 8 Nov: "Humanizer needs to be used every single time" (Portfolio: CS2 tactics and case study bank pass, session_01NtNprqdnBFYZURyvhiA8Un). This sits behind the humanizer lead: he expects the full pass on any rewritten copy.
- No process-other row changes any board item or finding label.
