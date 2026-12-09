# Type system audit: full state, 6 Dec (end of day)

Everything about the type system work so far, written so a session with no memory of it can pick it up. All of it lives on branch `haven-ticker-label-12` (PR #100, not merged). `main` does not have any of it yet.

- Branch preview (Cloudflare): https://haven-ticker-label-12.chadwick-portfolio.pages.dev/haven/
- Comparison page (Figma styles, Haven, Jon Howell, Metalab): https://claude.ai/artifact/Wvre4WoRyUtXQrwkHjjfsy, built from `data/` by `build-page.mjs`
- Files in this folder: `HAVEN_TYPE_PLAN.md` (Haven mapped to the saved styles), `SCALES.md` (scales against the standard ratios), `LABELS.md` (label patterns across the three sites), `data/` (raw browser measurements and the JSON built from them), `verify.mjs`, `build-data.mjs`, `build-page.mjs`, `scale-fit.mjs`, `GATES.md`

## Why this started

Chadwick felt he had too many font sizes and that the hierarchy was confusing, especially caps against sentence case: a 12px caps label ("CASE STUDY COLLECTION") looked bigger than 12px sentence case beside it. Caps has no short letters, so at the same pixel size it reads about one step larger (roughly like 14 lowercase, by his eye maybe more). He asked for an audit of his system against two he likes, Jon Howell (jonhowell.com) and Metalab (metalab.com), before changing anything.

## His system

All Satoshi. 14 saved Figma text styles: Display/212 (400), Display/96 (500), Heading/64, Heading/40, Heading/24, Heading/20 (all 500), Body/20 (400), Body/16 (400), Body/16 M (500), Label/14 (400), Label/14 C (400, caps), Label/14 C M (500, caps), Label/12 (400), Label/12 C (400, caps). Site tokens are in `site/css/tokens.css` (for example `--label-12-c`).

## His rules for the audit (settled)

- A style is size plus weight plus case. Letter spacing never counts; he tunes it by hand per piece of text. Color does not count.
- Left out of the system: data numbers (the big "35"), phone mockups, the Contact button and the Learn more cursor (button type comes later).
- Display sizes matter less than text sizes. Display is a few big moments, and both outside sites tune those by eye.

## Changes already made on the branch (all his approval, all pushed)

1. KEY INSIGHTS ticker on Haven: 16 caps to Label/12 C (`site/haven/haven.css`).
2. Haven bridge line ("Each solution below is tagged with the interview and testing insights that shaped it."): Heading/64 at 700 to Heading/40 at 500 with a 0.45px text stroke, so dark text on the light band reads as heavy as 500 on black. His line break rule: always exactly three lines on desktop and tablet, "Each solution below is tagged / with the interview and testing / insights that shaped it.", and no line ever under three words. On phone (28px) it runs four lines of 3 or more words, glued with non breaking spaces: "Each solution below / is tagged with the / interview and testing / insights that shaped it." Checked at 1440, 800, 390 and 360.
3. Home About paragraph on phone: Body/16 M to Body/16 (`site/css/home.css`). On desktop and tablet that paragraph is Heading/20 and was not touched. The hero lede is still Body/16 M; he said leave it for now.

Any edit under `site/` is blocked by a hook until he approves it in a question card with "[site change]" in the question and an approving option starting with "Yes". The main checkout (`~/Code/portfolio`) is on another session's branch with its files modified, so every commit for this work was made in a temporary git worktree on `origin/haven-ticker-label-12`, pushed, and the worktree removed.

## What the comparison found

Sizes at 1440.

| | Text sizes | Display sizes | Fonts |
|---|---|---|---|
| His | 12, 14, 16, 20, 24 | 40, 64, 96, 212 | Satoshi only |
| Jon Howell | 10 (mono caps labels), 20 body, 24 | 80 page titles, 40 footer email, 201 footer handle on every page; 60, 72, 44 once each | KH Teka Medium for everything, Cartograph CF mono only for 10px labels |
| Metalab | 12, 16, 20 | 64, 88, 140 | PP Eiko serif (light weights) only for headlines; Basis Grotesque for body, nav and labels |

Scales (`SCALES.md`): his text sizes sit on a minor third (1.2) from 16, 1.7% average off. His display 24, 40, 64, 96 sits on about 1.6 (near the golden ratio), 2.6% off. That is the closest to a scale of the three. Metalab is as tight inside each ramp but jumps 3.2 times from 20 to 64. Jon's display is a loose doubling (40, 80, 201) plus one offs. 212 is his only off scale size; the ratio's next sizes after 96 are about 160 and 260.

Labels (`LABELS.md`): each outside site uses one signal to mark a label. Jon uses a different font (the mono; caps comes with it, and his timestamps in the mono are not caps). Metalab uses lighter weight and grey, all sentence case, no caps styles. Both use their second font for exactly one layer: Jon's for labels, Metalab's for headlines. Haven uses caps, size and weight together. Neither outside site uses both 12 and 14: Metalab has 12 and 16, Jon has 10 and 20.

Where he landed in conversation: caps can be treated as his second voice, like their second font. Caps may appear on display titles (for example a caps case study title with sentence case section headers below it) and on small tags, because those sizes are far apart and cannot be confused. What blurs is caps at neighbouring sizes doing the same job. He has not formally signed off on the rule.

## The 12 and 14 question (his view, end of day)

He does not think the system should have both 12 and 14: neither outside site does, and 12 caps already reads close to 14 lowercase. Folding Label/14 C into Label/12 C was the first step proposed. Taken all the way, every 14 goes and the text ramp becomes 12, 16, 20, 24 (Metalab's ramp plus his 24), which also stays on his minor third scale except for the 12 to 16 jump. Where each 14 would go is not decided. The obvious mapping: caps tags at 14 to Label/12 C; sentence 14 reading text (card body) to Body/16; sentence 14 notes to Label/12; links at 14 C M to a new 12 caps at 500 (caps 12 reads about like 14).

## Decided after the handoff was first written (his calls, 6 Dec)

- Nav bar text: he is changing it himself. Leave it.
- Footer caps 14 ("Back to top" and the footer meta line, `components.css` lines 288, 353, 364): move to Label/12 C. Not built yet.
- "Neither site uses both 12 and 14" means small sizes 2px apart. Metalab's small sizes are 12 and 16 (one font); Jon's only small size is the 10px mono label, then 20 body. It is about size steps, not fonts.

## The system as it stands after 6 Dec (target, not built)

Nine styles, down from 14. Rows marked "not built" are agreed direction, not yet on the site.

| Style | Size, weight, case | Use case |
|---|---|---|
| Display/212 | 212, 400 | Case study page title. One off, off scale by choice |
| Display/96 | 96, 500 | Ending title |
| Heading/40 | 40, 500 | Section headings, Haven bridge line |
| Heading/24 | 24, 500 | Flow titles, statement lines, footer links |
| Heading/20 | 20, 500 | Eyebrows, card titles, step numbers, footer "currently living in" line, Home About on desktop |
| Body/16 | 16, 400 | All reading text, including card body now at 14 (not built) and Home About on phone |
| Label/12 | 12, 400 | Notes, legends, scope lines, field labels |
| Label/12 C | 12, 400, caps | Tags and names: source labels, interview pills, ticker, kickers, footer meta (not built), data card titles (or Heading/20, his call) |
| Label/12 C M | 12, 500, caps | New style, not in Figma yet. Small links: source links, card links, ending bar links, link blocks. The nav is his to redo |

Dropped: Heading/64 (he deleted it in Figma on 6 Dec; the site still uses it for the Home works title, `home.css` line 64, and the shared context block title, `components.css` line 162, so those need Heading/40 or Display/96 before the token goes), Body/20 (unused), Body/16 M (he said it is not needed; the Home hero lede keeps it for now and Haven flow boxes still use it), Label/14, Label/14 C, Label/14 C M.

Rules behind it:
- Text sizes 12, 16, 20, 24 (about 1.2 steps from 16). Display 24, 40, 64, 96 (about 1.6). No two small sizes 2px apart.
- Caps is a second voice: tags and names at 12, or display titles. Never a sentence, never at neighbouring sizes doing the same job.
- At label size, 500 means you can click it.
- Contrast: anything a reader needs (body, links, labels, captions) meets WCAG AA (4.5 to 1, or 3 to 1 at 24px and up). Mood text can stay dark by choice: the footer "currently living in" line (grey 590, 2.37 to 1), copyright and clock. His call after the 6 Dec check; Jon Howell makes the same trade.

## Sizes against Jon Howell and Metalab after the cleanup (1440)

| Job | His | Jon Howell | Metalab |
|---|---|---|---|
| Biggest display | 212 | 201 | 140 |
| Second display | 96 | 80 | 88 |
| Other display | none | 72, 60, 44 one offs | 64 |
| Section heading | 40 | 40 | none |
| Sub heading | 24 | 24 | none |
| Small heading, eyebrow | 20 | none | 20 serif |
| Body | 16 | 20 | 16 |
| Small text and labels | 12 (plain, caps, caps 500) | 10 mono caps | 12 |
| Distinct sizes | 7 | 9 | 6 |

His small end now matches Metalab (16 body, 12 labels). He is the only one with a full heading ladder (40, 24, 20), which case study section structure needs.

## Where 14 is used today, and what moves if it goes

Shared across every page (`site/css/components.css`):
- Nav links: Label/14 C M (line 67, made 22 Nov for the navbar on black).
- `.link-block`: 700 14px caps, set by hand, not a token (line 59).
- `.footer__back` "Back to top" and footer meta: Label/14 C (line 288, and 353, 364).
- Ending bar previous and next links: Label/14 C forced to 700 (line 420), plus Body/16 at 700 (line 425).

Framework case study (`site/mondai/framework/index.html`, `site/css/framework.css`): 32 Heading/20, 31 Body/16, 13 Heading/40, 8 Label/14 C, 8 Label/12 C, 3 Label/12, 1 Label/14, 1 Heading/24, 1 Display/96, 1 Display/212.
- Label/14 C does two jobs: numbered kickers in the overview ("01. Progress", "02. Calendar in", "03. Home screen", "04. Timing") and green callout titles in the diagrams ("Pathway target", "Pathway pace", "Ahead of", "Rollover").
- Label/12 C does the same kicker and tag job elsewhere on the page ("Example:", "What I tested", "How", "What I changed", the ending tags "Capacity", "Target and pace", "Rollover"). So the page already has one job at two caps sizes, which is the exact overlap he described.
- Label/14 sentence once: an example body under "Example:" ("Aisha's ca..."), reading text.
- Label/12 sentence: field labels "Role", "Affiliate", "Focus".
- Many of these are absolutely positioned at Figma coordinates with fixed widths, so a size change can shift the diagrams.

Haven (`site/haven/`, see `HAVEN_TYPE_PLAN.md`): Label/14 for card body and data body (21 uses), Label/14 C for the data card title "Affirming spaces" and footer meta (6), Label/14 C M planned for source links and the Mondai card link (11). Card body moving to 16 makes the cards taller.

## Other hierarchy issues found

- Bridge line is now Heading/40, the same as section headings. It used to be the one 64 on Haven. Heading/64 is now unused on Haven; it is still used in `components.css` line 162 and redefined in `framework.css` line 128.
- Data card titles on Haven are caps 14 while every other card title on the site is Heading/20 sentence case.
- Links do not agree: nav at caps 14 500, footer links at caps 14 400, ending bar links at caps 14 700, `.link-block` at 700.
- Bold 700 still in use off the system: `.link-block-sm` and badges (`components.css` 125, 147, 148), ending bar links, Haven `.flow__num` (16 at 700), `.flow.is-vertical .flow__label` (20 at 700), end captions (`finale.css`, 16 at 700, and 15 on phone), `.ending__close b` and `.fw-end__close b`. Most are dark text on a light background, where bold was the fix for dark on light reading thinner. The 0.45px stroke used on the bridge line is the other fix.
- Off scale 15px: Haven `.role__text` on phone (`haven.css` 507) and the end caption on phone (`finale.css` 79).
- Body/16 M is still used by the Home hero lede, Haven flow diagram boxes and the planned end captions. Body/20 is defined but used nowhere.

## Parked (his call, later)

- Satoshi reads lighter as dark on light than as light on dark. Whether that is a Satoshi trait, and whether Plus Jakarta Sans would do better. He is keeping Satoshi. Not now.
- Whether labels ever move to a mono like Jon's.
- 212 stays as a one off or moves to about 260 on scale. Taste.
- The Mondai case study page was never measured the same way as Haven.
