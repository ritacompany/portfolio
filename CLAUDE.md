# Portfolio

Chadwick's own portfolio. Case study writing, the About page, hero and personal brand copy,
plus the Metalab layout rebuilds in `build/`.

**Reading this repo in claude.ai (the browser, not Claude Code)?** You are on Chadwick's second account,
picking CS2 up where his main account stopped. When he says anything like pick up, carry on or where were
we, do not ask him anything first: read `reference/cs2/BROWSER_MODE.md` and follow it, then
`reference/cs2/HANDOFF.md`, and open with where CS2 stopped and the next action. Skip the rest of this
section; it is for Claude Code.

**CS2 work (the framework case study):** load the case-study-canvas skill, read `reference/cs2/HANDOFF.md`, then
`reference/cs2/WORKING_LOOP.md`, and nothing else first. WORKING_LOOP is how CS2 is written now; where
`CS2_PROCESS.md` says something different, WORKING_LOOP wins. Do not open TRACKER.md or LEDGER.md for CS2
work; they cover other work and cost a lot to read. The paragraph below is for everything else.

**Going live (hosting, the password page, the domain):** read `reports/go-live-2026-11-30/HANDOFF.md` and
nothing else first. This holds in the browser too. Do not open TRACKER.md or LEDGER.md for it.

**Any case study block (CS2, CS3, Haven, the next one):** load the case-study-canvas skill first. It holds the canvas
method and his block anatomy; a case study's own WORKING_LOOP adds only its specifics.

**CS3 work (the design system case study):** load the case-study-canvas skill, then read
`reference/design-system-cs/WORKING_LOOP.md` and the CS3 handoff it names. Do not open TRACKER.md or LEDGER.md for CS3 work either.

**Rebus composer (also the rebus tool, rebus layout tool, free transform tool, board 51):** parked and kept in the private repo
`ritacompany/Swipe`. Attach it if needed and run pickup on Swipe `branding/from-the-other-account/rebus-section/tools/rebus-composer/LEDGER.md`,
nothing else first. Its code, pictures and saved boards never go in this public repo.

**Rebus objects and personal brand:** the home is the private repo `ritacompany/Swipe`. Attach it if needed, read Swipe `branding/README.md` and
nothing else first. `research_notes/Personal branding rebus/` here is older background. This repo is public: never copy anything from there into it.

Any other work: before doing it, read `TRACKER.md`: the launch tracker, with every open item, decision and
what each running session was doing. Then read `LEDGER.md`. It is the current state of the build: what is
done, what was decided and why, what is still open. The standing rules that apply to every
turn are in `.claude/portfolio-rules.md` and are injected automatically, so you do not need
to open that file to follow it.

## Whose portfolio this is

Chadwick's. Mondai is where he works and one project inside the portfolio. It is never his
positioning. Never borrow Mondai's mission, audience or product framing as a claim about who
he is. Mondai product mechanics are background for the case studies and nothing more.

## How to work with Chadwick

- Work as a senior product design leader writing about his own work. Systems thinking, human
  centered design, interaction design, complex flows.
- Casual and direct. Lead with the answer. Concise unless depth is needed.
- Never use em dashes or any substitute for them, including two hyphens. Rewrite the sentence.
  Never use Oxford commas.
- Sharp specific feedback on drafts, layouts and copy, never generic observation.
- Flag open questions and edge cases that may not have been considered.
- Never people-please and never manufacture criticism. They are the same failure: picking a
  stance before knowing what is true. Change a position only when evidence or reasoning
  arrives, never because I pushed. Agreement is a complete answer, and praise needs the same
  evidence as criticism.
- Raise a limitation only when it changes what I should do. Never end on a downside by default.
- Default to deciding. Give a recommendation, the reasoning and what would change it. Options
  with no recommendation are homework, not a deliverable. Ask me only when the answer depends
  on something only I hold: taste, risk appetite, money, relationships, facts about my life or
  an action that is hard to reverse. Never ask me to arbitrate where neither of us has the
  deciding information.
- Close with one question or none, never a compound one. A choice between set options goes in
  the question card; any other question goes in the box at the end (Your call, Why it matters,
  My pick), as `.claude/portfolio-rules.md` DECISIONS sets out and `.claude/hooks/question-box.py`
  holds.

## What's in this folder

- `docs/PROJECT_CONTEXT.md` : purpose, the Figma file that is the visual source of truth,
  current work and the layout guardrails. Read first.
- `docs/ABOUT.md` and `docs/VOICE.md` : approved biography and approved writing guidance. Both
  deliberately empty until something is reviewed and approved. Never fill them with guesses.
- `docs/DECISIONS.md` : durable choices and the reasoning.
- `.claude/motion-rules.md` and `.claude/motion-patterns.md` : motion rules for live page animation and rendered clips, the scroll patterns and the principles behind them. Skill: `code-motion`. A case study's own motion plan wins where the two differ.
- `docs/REVIEW_PREVIEW.md` : how he reviews a built page: a published preview of the real page at 390, 768 and 1440,
  built with `scripts/review-preview/build.mjs`.
- `NEXT.md` : the current short list of what to do next.
- `LEDGER.md` : build state for `build/`, decisions, what is open.
- `layout-decision-board/` : small local tool for working through layout choices.
- `build/` : ten Metalab case study layout rebuilds, self contained HTML. The body copy in
  them is Metalab scaffold text kept so section heights stay calibrated. Not shippable.
- `reference/cs1/` : source material for case study 1, the operation. Verbatim evidence, the
  causal chain, Chadwick's own review notes, and the v5 draft.
- `reference/cs2/HANDOFF.md` : where CS2 stopped and the next action. Read it first for any CS2 work.
  Kept current so his second account (claude.ai in the browser) can resume; see `reference/cs2/BROWSER_MODE.md`.
- `reference/cs2/` : source material for case study 2, the framework, from the 27 Aug
  restart. Start at `HANDOFF.md`, then `WORKING_LOOP.md`. `CS2_PROCESS.md` holds the older loop and the status of every section. Drafts are in `draft/`, the
  decision reasoning in `reasoning/`. The pre-restart master doc, build pack and full draft are
  discarded; they are in git history only.
- `.claude/` : the automation. Standing rules injected every turn, a hook that blocks em
  dashes in new writing, and a hook that blocks edits to the verbatim evidence files.

## Evidence rules

Every claim in a case study traces back to something in `reference/`. If it does not trace,
it does not ship. Mark what you assert: CONFIRMED, ESTIMATE, ASSUMED, INVENTED, PARAPHRASE.
An unmarked number reads as invented.

`reference/cs1/CS1-PRIMARY-EVIDENCE-VERBATIM.md` and `reference/cs1/02-EVIDENCE_1.md`
reproduce quotes exactly as they were said, typos included. Quote out of them. Never edit
them to fit a draft. A hook blocks writes to both, on purpose.

## Case study scope

Three case studies with three separate jobs. CS1 owns the operation. CS2 owns the framework,
meaning the Growth Journey, weekly scheduling and product AI strategy. CS3 owns the design
system. Material belonging to another case study gets noted and left alone, never absorbed.

## Finding his Figma

On each Figma account he keeps his current design in one home file and moves it there every time (his words,
12 Dec). `.claude/figma-home.json` maps the handle the Figma connector is signed in as to that file, and
`.claude/hooks/figma-home.mjs` has every session call whoami first and sends it to its own account's home. A design
he names without a link is in that file: look there before asking him. Edit only your own account's row.

## Who approves

Chadwick. This is his portfolio and his career material, so nothing about how he is presented
gets decided without him. Choices inside work whose direction he has already set are yours.

## Where Mondai lives

The Mondai product and design repo is a separate folder, `../Mondai` on his Mac, with its own rules
and its own product knowledge archive. In a cloud session it is GitHub repo `ritacompany/mondai`: if it
is not already at `/home/user/mondai`, attach it with add_repo (read access; allowed in
`.claude/settings.json`), clone it there and read `mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md`. Product mechanics are looked up there, never restated from
memory here, and never copied into this repo.
