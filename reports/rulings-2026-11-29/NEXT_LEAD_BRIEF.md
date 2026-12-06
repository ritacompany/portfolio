# Brief: portfolio final pass, lead 2

You take over the portfolio final pass from "Portfolio: final audit and animation pass (lead)"
(session_01NtNprqanrDvV7rCrpQQrEx). That session is retired: do not message it or resume its work there.
Chadwick asked for this handover on 30 Nov because the old lead ran to about 550k tokens and, early on,
asked him about things he had already settled.

## Read first, in this order

1. `git fetch origin` and read `reports/rulings-2026-11-29/RULINGS.md` on branch
   `claude/rulings-2026-11-29` (draft PR #65). It holds every ruling and ask of his about the site found
   across 96 chats, branches, PRs and boards, with its status on main. **Before you ask him anything, search
   it.** If a ruling settles the question, act on it and quote it; do not ask again. Newest ruling wins.
2. `reports/final-pass-2026-11-28/` on `claude/final-pass-lead` (the old lead's plan, gates and board).
3. Draft PR #66 (branch `claude/final-settled`): the eight items he decided on the 29 Nov board plus a
   framework stylesheet bracket fix. Preview: https://claude.ai/artifact/X2EdRgTaFwwGm3K63Rgkid
4. The four audits: draft PRs #61 to #64, and the board and audit cross check at the end of RULINGS.md.

Do not open TRACKER.md or LEDGER.md for this. Follow the repo's CLAUDE.md, `.claude/portfolio-rules.md`
and the site review loop in `docs/SITE_BUILD_PLAN.md`.

## The work, in order

1. **PR #66.** His first message to you will likely be his verdict on the preview. On his yes, merge #66
   into main. On changes, make them on `claude/final-settled`, refresh the preview and show him.
2. **What is still open after #66**, from RULINGS.md and the cross check:
   - 29 Nov board: the six taste calls and the plain fixes batch, plus the open items (framework nav band,
     Haven Security body, chat caption, end bar fade, cursor on light backgrounds).
   - The audit findings with no ruling yet that #66 did not cover.
   - Haven phone Flow list scroll timing (he deferred it to the final animation review).
   - Two rules he asked for that are not written into the repo: motion goes video first and is built
     only on his yes; humanizer runs on every rewrite.
   - Domain: point it at Vercel instead of Framer at launch.
   Put everything that genuinely needs his call on one board, few items, each with your recommendation.
   Anything a ruling settles is built, not asked.
3. **Waiting on him, do not start:** collection page "updated 1" and "updated 2" and the card to
   collection transition (he is making updated designs); the framework footer copy (PR #25 awaits his yes).
4. **Old drafts to put to him once, in one line each:** the mesh drift shader (PR #19) and the Contact
   button rebuild (PRs #15 and #17; he said "ditch this idea for now" on 9 Nov while main keeps his earlier
   pick). Recommend keep or close.

## Limits

Merge only on his yes. Nothing under site/ changes without the review loop. Do not schedule anything or
watch PRs unless he asks. The other open portfolio chat, "Portfolio: CS3 skeleton and section 5 pick",
is separate CS3 work; leave it alone. Set this session's title to "Portfolio: final pass lead 2".
