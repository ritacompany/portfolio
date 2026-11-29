# Portfolio: final motion pass

Your piece is `motion`, your port 4404. Goal: make sure every scroll entrance, carousel, flow, hover and cursor motion on home, Haven and framework feels finished and consistent across the three pages, and list everything that does not.

Read `.claude/motion-rules.md`, `.claude/motion-patterns.md` and load the `code-motion` skill before anything else. Use their review loop: `scripts/live-capture.mjs` per section at 1440 and 390 with motion on and reduced motion on, your own P0, P1 and P2 list, and a fresh eyes Sonnet subagent that sees only the review images and the rules. Also check 768. Log rounds in `docs/motion/final-pass/review_log.md`.

You own, for this wave: `reports/final-motion-2026-11-28/`, `docs/motion/final-pass/`, `site/dev/final-motion/`. Pages: `/`, `/haven/`, `/mondai/framework/`, plus the shared site cursor and end bar motion.

Known items:
1. Haven phone journey flow (the "Flow updates" list under 768): his words, 25 Nov, "we just need to make sure the scroll timing is proper but we can do that in a final animation review". It uses the desktop trigger (starts 450 ms after the list top passes 80 percent up the screen), and the phone list is 281 px tall against the desktop row's 177 px. Read `reports/haven-flow-order/FINDINGS.md`, last two sections. Measure when it starts and ends on a 390 by 844 screen at normal scrolling speed, and propose a trigger with a video or capture of before and after. Any interactive or timing piece he has to feel goes on a tuner page in `site/dev/final-motion/` using the shared edit panel (`site/dev/preview/edit-panel.js`); load the tool-defaults skill for that page (read `skills/tool-defaults/SKILL.md` from public repo `ritacompany/claude-harness` if it is not loaded).
2. Consistency: list every entrance with its duration, ease, delay and stagger per page in one table, and flag where the same kind of thing moves differently on two pages without a reason.

Not yours: static layout (the three audit sessions), the home to collection transition and the collection page, the hero illustration.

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
