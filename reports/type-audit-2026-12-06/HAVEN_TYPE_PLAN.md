# Haven type plan, 6 Dec

How Haven's text maps to the saved Figma text styles, after his decisions on 6 Dec. A plan only: on the site so far, the KEY INSIGHTS ticker and the bridge line have changed (PR #100).

All text is Satoshi. A row matches a saved style when its size, weight and case match. Letter spacing is left out, since he tunes it by hand per piece of text.

| Use case | Size | Weight | Case | Saved | Style | Plan change | Uses |
|---|---|---|---|---|---|---|---|
| Page title "Haven CS" | 212 | 400 | sentence | ✓ | Display/212 | | 1 |
| Ending title | 96 | 500 | sentence | ✓ | Display/96 | | 1 |
| Section headings, bridge line | 40 | 500 | sentence | ✓ | Heading/40 | bridge was 64 at 700 (PR #100) | 17 |
| Flow titles, footer links | 24 | 500 | sentence | ✓ | Heading/24 | | 8 |
| Eyebrows, card titles, step numbers | 20 | 500 | sentence | ✓ | Heading/20 | | 29 |
| Main body text, footer label | 16 | 400 | sentence | ✓ | Body/16 | | 23 |
| Flow diagram boxes, end captions | 16 | 500 | sentence | ✓ | Body/16 M | captions were 700 | 9 |
| Nav, source links, Mondai card link | 14 | 500 | caps | ✓ | Label/14 C M | links were 700 | 11 |
| Card body, data body | 14 | 400 | sentence | ✓ | Label/14 | | 21 |
| "Affirming spaces", footer meta | 14 | 400 | caps | ✓ | Label/14 C | | 6 |
| Scope, legends, pill tips | 12 | 400 | sentence | ✓ | Label/12 | | 24 |
| Source labels, interview pills, KEY INSIGHTS ticker | 12 | 400 | caps | ✓ | Label/12 C | ticker was 16 (PR #100) | 32 |

12 styles, all saved, two weights (400 and 500). Haven uses 12 of the 14 Figma styles; Body/20 and Heading/64 are the two it does not use.

## Line break rule, bridge line (his call, 6 Dec)

Always three lines on desktop and tablet, set by hand: "Each solution below is tagged / with the interview and testing / insights that shaped it." No line ever has fewer than three words. On phone it runs four lines of three or more words, held together with non breaking spaces. Dark on the light band gets a 0.45px text stroke instead of bold so it reads as heavy as 500 on black.

## Left out of the system, his calls

- Data numbers ("35"): not part of the system; he may edit them later.
- Phone mockups, including the "Select a Confidante" button: mockups never count.
- Contact button and Learn more cursor: button type is undecided and comes later.
- Letter spacing: tuned by hand, so never a reason a style does not match.
