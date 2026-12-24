# Plan: final audit, review, fix and animation pass

Scope: final-pass. Lead session: `session_01NtNprqanrDvV7rCrpQQrEx`, titled "Portfolio: final audit and animation pass (lead)".
Brief: `LEAD_BRIEF.md` in this folder. Mode: orchestrated, tree 2. Kept in git (his logs rule), not in `.unlazy/`.

## Contract

- Pages in scope: home `/`, Haven `/haven/`, framework `/mondai/framework/`, plus shared nav, footer, end bar and site
  cursor. Widths 390, 768, 1440 always; 1024 and 1200 where layouts change.
- Out of scope: `/mondai/` collection page and the home to collection transition, the hero illustration, CS3, footer and
  nav words outside the case studies, deploying.
- Children: one cloud session each, from `main`, own branch `claude/final-<piece>`, draft PR into main, merge nothing,
  nothing scheduled, report to the lead with `send_message`.
- Wave 1 (audits) only writes under its own `reports/final-<piece>-2026-11-28/` and, for proposals, `site/dev/final-<piece>/`.
  No two children write the same path.
- Wave 2 (fixes) edits `site/` only after his yes on the board. Page children own their page files; the motion child
  edits a page's motion code only after that page's layout fixes are merged, so no file has two writers at once.
- A finding names page, width, element, what is wrong and what it should be, with his Figma frame or a written rule as
  the source. Anything else is sent back.
- Figma is read only for everyone (figma-use skill, a Figma session, no edits). Each piece names its own link.
- Checks every branch keeps passing (baseline on main `06fbb24`, run by the lead 28 Nov): `npm run check` (site check OK,
  21 pages), `node scripts/check-images.mjs all` (IMAGES_OK 221), `node scripts/verify-responsive.mjs health all`
  (RESPONSIVE_HEALTH_OK 20), `node scripts/verify-hover-still.mjs site` (HOVER_STILL_OK 50). `fit all` and `overlap all`
  report the known framework items; a branch may lower those counts, never raise them.

## Inventory (contract revision 1)

| ID | Required outcome or constraint | Owner | Observed by | Disposition |
|---|---|---|---|---|
| C1 | Audit of home and shared chrome | home | R1 | ACTIVE |
| C2 | Audit of Haven | haven | R1 | ACTIVE |
| C3 | Audit of framework, including the test result labels overlapping "6 of 8" and the Rescheduling line break at 1440 | framework | R1 | ACTIVE |
| C4 | Animation pass on all three pages: every scroll entrance, carousel, flow and hover finished and consistent, including the Haven Flow updates scroll timing on phones | motion | R1, R4 | ACTIVE |
| C5 | One review board with every item that needs his call, the 27 Nov pattern | lead | R2 | ACTIVE |
| C6 | Approved fixes built, checks passing on each branch | children | R3 | WAITING on C5 |
| C7 | Approved PRs merged into main only with his yes, one PR per piece | lead | R5 | WAITING on C6 |
| C8 | TRACKER, NEXT and LEDGER rewritten from what is true | lead, after merges | R6 | WAITING on C7 |
| C9 | Plain words report to him: what changed, what is left and why | lead | R7 | WAITING |

C8 moved to the end on purpose: rewritten now, the files would be wrong again as soon as the fixes land.

## Tree

- 1 final pass .............................. gates/root.md
  - 1.1 audit wave (w1): home, haven, framework, motion .. gates/leaf-<piece>.md
  - 1.2 review board (lead)
  - 1.3 fix wave (w2): same children, approved items only
  - 1.4 merge, docs rewrite, report (lead)

## Leaf dispatch table

| Leaf | Branch | Owns (wave 1) | Needs | Tier | Wave | State |
|---|---|---|---|---|---|---|
| home | claude/final-home | reports/final-home-2026-11-28/**, site/dev/final-home/** | Figma links | judgment | 1 | WAITING |
| haven | claude/final-haven | reports/final-haven-2026-11-28/**, site/dev/final-haven/** | Figma links | judgment | 1 | WAITING |
| framework | claude/final-framework | reports/final-framework-2026-11-28/**, site/dev/final-framework/** | Figma links | judgment | 1 | WAITING |
| motion | claude/final-motion | reports/final-motion-2026-11-28/**, docs/motion/final-*/**, site/dev/final-motion/** | Figma links | judgment | 1 | WAITING |
| board | claude/final-pass-lead | reports/final-pass-2026-11-28/** | all four audits verified | judgment | 2 | WAITING |

All wave 1 children run on the main model (judgment). Picture comparisons and measuring inside a child may use Sonnet
subagents; the motion fresh eyes review is Sonnet per motion-rules.

## Status log

Append only, newest last.

- 28 Nov: plan written, baseline checks run on main 06fbb24, all four green. Waiting on his Figma links before wave 1.
- 28 Nov: Figma read by the lead (file 5RO0m4bYYrTvbiaOgaU3tI, page CS). Repo pointers 5812:16446, 5812:21569, 4494:5909 and every id in scripts/figma-pages.json are gone. Current: home 1440 "hero" 6364:28896, home phone "Mobile frames" 6382:29154, Haven 1440 "haven cs" 6464:56906, Haven phone flow 6445:24415, framework 1440 "framework cs" 6464:58063, framework tablet section 6340:30057. No frames found for home tablet, Haven tablet and phone, framework phone: those widths are checked against his approved build and the rules. Child prompts in prompts/.
- 29 Nov: home audit returned (PR #61, 11 findings, 6 need his call). Lead reverified on the branch: site check OK 21, IMAGES_OK 221, RESPONSIVE_HEALTH_OK 20, HOVER_STILL_OK 50, nothing under site/ outside site/dev/; looked at F03, F05, F09 pictures, all match the text. Framework audit asked to add the phone body margin question (F04).
- 29 Nov: Haven audit returned (PR #62, 12 findings, 5 need his call). Lead reverified: four checks green, site/ untouched; pictures 01 and 11 match the text. Sent back for after mocks on the his call items and to drop the Figma edit from 8.
- 29 Nov: motion audit returned (PR #63, 7 findings, 3 need his call, tuner site/dev/final-motion/flow-timing/ loads the shared edit panel). Lead reverified: four checks green (site 22 with the tuner), site/ untouched, motion-check log PASS; flow 150 px/s strip and cursor mock match the text. Its 390 end bar note duplicates home F05; the board merges them.
- 29 Nov: framework F12 (phone body margin) returned, added to the board's margin item. Waiting on the motion tuner fix before publishing.
- 29 Nov: board published (21 items, db empty and readable), tuner published from claude/final-motion 0fba746. Waiting on his answers.
- 29 Nov: he answered 7 of 21 and stopped ('figure out what is going on'). Branch search for his past rulings: settled items removed, board version 2 has 15 items. Fix record fixes/2026-11-29-board-asked-settled-items.md (not verified).
- 29 Nov: rulings search (PR #65) verified on spot checks. His yes on two [site change] cards: the 8 decided items built on claude/final-settled (PR #66), checks green, preview https://claude.ai/artifact/X2EdRgTaFwwGm3K63Rgkid. Found and closed a missing bracket in framework.css that had switched off his 21 Nov tablet headline widths on main since the 27 Nov merge. Board still to be trimmed to the open items.
