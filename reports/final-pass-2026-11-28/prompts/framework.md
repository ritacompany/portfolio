# Portfolio: final framework audit

Your piece is `framework`, your port 4403. Goal: find everything broken, inconsistent or off his Figma on the framework case study page.

You own: `/mondai/framework/` (`site/mondai/framework/`, `site/css/framework.css` and its JS), every section's static layout, images and line breaks. Widths 390, 768, 1024, 1150, 1200 and 1440. Write only under `reports/final-framework-2026-11-28/` and `site/dev/final-framework/`.

Two known items he has not ruled on; each needs a clear finding with before and after pictures and your recommendation:
1. The test result labels ("Rollover", "Capacity", "Target and pace" and others) overlap their "6 of 8" and "7 of 8" numbers; `node scripts/verify-responsive.mjs overlap all` lists them at 1200 and 1366 and more widths. He has never looked at it. Find the cause, show what his Figma frame does, propose the fix.
2. The Rescheduling body at 1440 breaks one word later than his frame: `reports/fw-fixes-round2-2026-11-21/FINDINGS.md`, item 1 under 1440. Show both and recommend.
The Start of week side cards sitting off screen is by design (a carousel); do not report it as broken.

Not yours: the shared nav, footer, end bar and cursor (the home session), anything that moves including the Start of week carousel's motion (the motion session), `/mondai/` collection page.

Also report: `scripts/figma-pages.json` and `scripts/verify-pages.mjs` point at frame ids that are gone; say what the framework entries should point at now.

## Who you are working for and how

You are a child session of the lead for Chadwick's final audit and animation pass on his portfolio site. The lead is session `session_01NtNprqanrDvV7rCrpQQrEx`; report only to it, with `mcp__claude-code-remote__send_message`, when you are done or blocked, in a few lines. Do not ask Chadwick questions; put anything that needs his call in your findings with your recommendation, and the lead brings it to him on one board. Keep your session title exactly as given; do not rename it.

Read first, in this order: `CLAUDE.md`, `.claude/portfolio-rules.md` (injected every turn), `reports/final-pass-2026-11-28/LEAD_BRIEF.md` and `reports/final-pass-2026-11-28/PLAN.md` on branch `claude/final-pass-lead` (`git fetch origin claude/final-pass-lead` and read them with `git show`), `reports/go-live-check-2026-11-27/REPORT.md`, `docs/REVIEW_PREVIEW.md`. Do not open TRACKER.md, NEXT.md or LEDGER.md: they are out of date.

Rules that hold for you: no em or en dashes and no doubled hyphens anywhere, no Oxford commas, sentence case. Gates first with the unlazy skill: start from `reports/final-pass-2026-11-28/gates/leaf-<piece>.md` on the lead branch, copy it to your report folder as GATES.md, add any gates your piece needs. Nothing runs unasked: no scheduled tasks, no check ins, no PR watching; if opening your PR subscribes you to its activity, unsubscribe at once with `unsubscribe_pr_activity`. Subagents name their model: Sonnet or Haiku for measuring and picture comparison, the main model for judgment.

## Setup

- Work on branch `claude/final-<piece>` from `main`.
- `npm i --no-save --silent playwright@1.63.0 pngjs@7.0.0 pixelmatch@5.3.0` once, in one command, before any check.
- Serve with `PORT=<port> node scripts/serve.mjs site` (your port is below).
- Standing checks, all green on main 06fbb24 on 28 Nov, which you must keep green: `npm run check` (site check OK, 21 pages), `node scripts/check-images.mjs all` (IMAGES_OK 221), `node scripts/verify-responsive.mjs health all` (RESPONSIVE_HEALTH_OK 20), `node scripts/verify-hover-still.mjs site` (HOVER_STILL_OK 50). Also run `verify-responsive.mjs fit all` and `overlap all` and report items on your pages.

## Figma, read only

Load the figma-use skill, call `create_session` for file `5RO0m4bYYrTvbiaOgaU3tI`, never edit anything. His View seat has a call limit: read only the frames your piece needs, and say so in your report if the limit is hit. The lead checked the file on 28 Nov. The frames the repo still points at (`5812:16446`, `5812:21569`, `4494:5909`, the ids in `scripts/figma-pages.json`) no longer exist; he replaced them. Current frames on page CS (`5658:1061`):
- Home desktop 1440: "hero" `6364:28896`. Home phone at 402: "Mobile frames" `6382:29154` (Hero `6382:29155`, Phone menu `6382:29169`, Works `6437:24298`, About `6382:29220`, Footer `6382:29240`).
- Haven desktop 1440: "haven cs" `6464:56906`. Haven phone flow: "haven update journey mobile" `6445:24415` (not "Haven phone, journey flow" `6394:30516`, the older one with a similar name).
- Framework desktop 1440: "framework cs" `6464:58063` (not "BACKUP 20 Nov ..." `6297:25872`). Framework tablet 768: section "Tablet sections for Chadwick, 20 Nov" `6340:30057`.
- No Figma frame was found for the other widths (home tablet, Haven tablet and phone, framework phone). There, the source is the page he approved on the 27 Nov board and the written rules, not Figma; say which you used for every finding.
If a frame you need does not match what you find, list both in your findings; never pick one silently.

## Out of scope: do not touch, do not plan around

The Mondai collection page `/mondai/` and the home to collection transition (his branches `claude/mondai-collection-v2`, `claude/page-transition-research`), the hero illustration, the design system case study (CS3) and its branches, footer and nav words outside the case studies (no recommendations on them), deploying.

## This is wave 1: audit only

Report, do not fix. Anything under `site/` outside `site/dev/` and `site/motion-lab/` needs his yes first, and a hook enforces it. If a finding is clearer with a proposal, build it in `site/dev/final-<piece>/` with before and after pictures.

A finding names the page, the width, the element, what is wrong and what it should be, with the source (Figma node id, his approved build or a written rule, quoted). It carries a before picture, and an after picture or mock where the fix is visual. Rank findings: P0 broken (cropped, overlapping, sideways scroll, unreadable, missing), P1 off his Figma or inconsistent across pages, P2 polish. For each, mark whether it needs his call (taste, copy, a change to something he approved) or is a plain fix against his Figma; give your recommendation for every one that needs his call. Vague findings ("spacing feels off") get sent back.

## Deliverable

`reports/final-<piece>-2026-11-28/FINDINGS.md`, its pictures in `img/` beside it, GATES.md with evidence, pushed to `claude/final-<piece>` with a draft PR into `main` titled "Final pass: <piece> audit". Merge nothing. Then send the lead a few lines: how many findings by rank, how many need his call, the PR number, anything blocked.
