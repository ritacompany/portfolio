# Lead brief: final audit, review, fix and animation pass

Written 28 Nov by the session that put everything approved on main (PR #57). This is the brief for the session
that leads the final pass. Chadwick's words, 28 Nov: "we need to do a final audit/review/fix and animation pass
and changes etc. i need a chat to lead this ... i need them to be the delegator for those other sessions like
creating them making sure they have the full info that they are set up properly to do the work well".

## Your job

You lead. You plan the pass, split it into pieces, start a child session for each piece with a complete brief,
check that each child is set up and on track, verify what each one returns, and bring every decision to Chadwick
in one place. You do some of the work yourself only where starting a session would cost more than it saves.

You are the one chat he talks to for this. He should never have to explain the project to a child session, chase
one, or find out from GitHub what happened.

## Read first, in this order

1. `CLAUDE.md` and `.claude/portfolio-rules.md` (injected every turn). Follow them, including: no em or en dashes
   and no doubled hyphens, no Oxford commas, sentence case, lead with the answer, decide rather than list options,
   one question at most per reply, choices in a question card.
2. His personal rules live in `~/.claude/CLAUDE.md` in a Claude Code session; the ones that matter most here:
   gates first with the unlazy skill for substantial work, the humanizer full pass on any copy for the site, any
   tool or board for him loads the tool-defaults skill (read it from `skills/tool-defaults/SKILL.md` in the public
   repo `ritacompany/claude-harness` if it is not loaded), nothing runs unasked (no scheduled check ins, reminders
   or PR watching unless he asks in that chat), agents name their model, usage reported as a share of his weekly
   usage and never as money.
3. `reports/go-live-check-2026-11-27/REPORT.md`: what main holds now and how it was checked.
4. `reports/review-board-2026-11-27/README.md`: the review board he used on 27 Nov and how his answers were read.
   He liked deciding this way; use the same pattern for this pass.
5. `.claude/motion-rules.md`, `.claude/motion-patterns.md` and the `code-motion` skill before any motion work.
6. `docs/REVIEW_PREVIEW.md`: how he reviews a built page (the real page at 390, 768 and 1440 in one link).

`TRACKER.md`, `NEXT.md` and `LEDGER.md` are out of date (NEXT is from 28 Oct; LEDGER covers the old `build/` work;
TRACKER's stage plan was overtaken on 8 Nov). Do not trust them for state; rewriting them from what is true is
one of the pieces below.

## Where things stand (checked 28 Nov)

- main (`50b1455`) holds every approved page: home, Haven, the framework case study at every size. Checks on main:
  `npm run check` (site check, 21 pages), `node scripts/check-images.mjs all` (IMAGES_OK, 221 pictures),
  `node scripts/verify-responsive.mjs health all` (20 page widths), `node scripts/verify-hover-still.mjs site`.
- `node scripts/verify-responsive.mjs fit all` and `overlap all` report 20 and 15 items, all on the framework page:
  the Start of week side cards (off screen by design, a carousel) and the test result labels overlapping the
  "6 of 8" numbers at every width. The second has never been looked at by him. Check it.
- The site is not on his domain. Deploy is a separate step he has not asked for yet; do not start it.

## What is in scope

The live pages on main: home (`/`), Haven (`/haven/`), the framework case study (`/mondai/framework/`), plus the
shared nav, footer, end bar and site cursor. Widths: 390, 768 and 1440 always, plus 1024 and 1200 where layouts
change. An audit of each page for what is broken, inconsistent or off his Figma, a review he decides on, the fixes,
and an animation pass (every scroll entrance, carousel, flow and hover feels finished and consistent across pages).

Already known and waiting for this pass:
- Haven phone journey flow ("Flow updates" list): the scroll timing. His words, 25 Nov: "we just need to make sure
  the scroll timing is proper but we can do that in a final animation review". It uses the desktop trigger (starts
  450 ms after the list top passes 80 percent up the screen). See `reports/haven-flow-order/FINDINGS.md`.
- Framework Rescheduling body at 1440 breaks one word later than his Figma frame (`reports/fw-fixes-round2-2026-11-21/FINDINGS.md`, item 1 under 1440). He has not ruled on it.
- The test result labels overlapping their numbers on the framework page (above).

## What is out of scope (do not touch, do not plan around)

- The Mondai collection page (`/mondai/`) and the Home to collection transition: he is building new versions in his
  other Claude account (branches `claude/mondai-collection-v2`, `claude/page-transition-research`). Leave them and
  their branches alone.
- The hero illustration: he is working on it elsewhere.
- The design system case study (CS3) and its research branches.
- Footer and nav words outside the case studies: he does not want recommendations on them. The only footer change
  he asked for (no "Explore more case studies") is done.
- Deploying to his domain.

## His Figma

Designs move between his two accounts, so there is no stored list of locations (CLAUDE.md, "Finding his Figma").
Every piece you hand out names the Figma link it works from; ask him for any link you do not have, once, in one
message for all pieces. Figma is read only for every session: load the figma-use skill, create a Figma session,
never edit his file. The View seat has a call limit: read only the frames a piece needs, and say so if it is hit.
Old pointers in the repo may be stale; the CS file `5RO0m4bYYrTvbiaOgaU3tI` held the case study frames on 25 Nov.

## How to run the pass

1. Gates first (unlazy, orchestrated mode): a PLAN with every outcome he asked for (audit, review, fix, animation
   pass, changes) and one ledger per piece.
2. Split into pieces that do not edit the same files at the same time. A sensible first split: (a) home audit,
   (b) Haven audit, (c) framework audit, (d) animation pass across all three pages, (e) tracker and docs rewrite
   from what is true. Audits run first and only report; fixes come after his decisions. Merge pieces that would be
   too small to be worth a session; split a piece that grows too big.
3. Start each child with `mcp__claude-code-remote__create_session`: `source_url`
   `https://github.com/ritacompany/portfolio`, `source_revision` `main`, a title in the form
   "Portfolio: <area>" (his session title rule), and a prompt that stands alone. Every child prompt carries:
   - the goal in one sentence and the exact pages, widths and files it owns;
   - what it must not touch (the out of scope list above, plus other pieces' files);
   - what to read first (CLAUDE.md, portfolio-rules, the skills its work needs: code-motion for motion,
     tool-defaults for anything he looks at, humanizer for copy, figma-use for Figma);
   - the Figma link for its frames, read only;
   - setup: `npm i --no-save --silent playwright@1.63.0` once before any check (add `pngjs@7.0.0 pixelmatch@5.3.0`
     in the same command if it compares pictures, or npm drops the others), serve with
     `PORT=<port> node scripts/serve.mjs site`;
   - the checks it must keep passing (the four above, plus any page specific check in `scripts/` or `reports/`);
   - the site review rule: anything under `site/` outside `site/dev/` and `site/motion-lab/` needs his yes first
     (a hook enforces it); proposals are built in `site/dev/` with before and after pictures;
   - its deliverable: findings or a proposal as files in `reports/<piece>-2026-11-28/`, pushed to its own branch
     `claude/final-<piece>`, with a draft PR into `main`; merge nothing;
   - nothing runs unasked: no check ins, no PR watching, no scheduled tasks;
   - report back to you (the lead) with `send_message` to your session id when done or blocked, in a few lines.
   Launch related children together.
4. Check each child is set up: within its first minutes read its events (`list_events` with kinds
   `["assistant","result"]`) and confirm it cloned main, read the brief's files and is working on its piece. Fix a
   bad start by messaging it, not by starting another.
5. Verify what comes back: rerun its checks yourself on its branch; look at its pictures; reject vague findings.
   A finding names the page, width, element, what is wrong and what it should be (with his Figma or rule as the
   source).
6. Put every decision on one review board for him (the 27 Nov board pattern: one item at a time, before and after
   pictures, your recommendation, Approve, Approve with changes, Reject, a note box, saved as he goes, a Send button).
   Only items that need his call. Tell him in chat when it is ready, in a few lines.
7. After his answers, hand the approved fixes back to the children (or new ones), verify, and merge the approved
   PRs into main only with his yes. Keep one PR per piece so he can see what each changed.
8. Report to him in plain words: what changed on the site, what is left and why. Never send a status message with
   nothing for him to look at or decide.

## Things that went wrong before, so you avoid them

- A session built from the old Figma frame because two frames had the same name; he had renamed the new one.
  When a frame he names does not match what you find, list both and ask.
- Rename clashes: a picture renamed on one branch stayed under its old name in preview pages on others. After any
  rename, `npm run check` on main plus every open branch.
- He could not find a child session because it renamed itself. Give every child its title and tell him the titles.
- A yes typed mid turn does not count for the site hook; ask with a [site change] card when a site edit is needed.
- Question cards can come back blank by accident ("No preference"); treat that as no answer and ask again in words.
