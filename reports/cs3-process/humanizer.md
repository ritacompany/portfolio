# Humanizer pass on PROCESS.md (and the same fixes in RETROSPECTIVE.md)

Run 28 Nov as the humanizer skill, file mode: draft, audit, final. No writing sample of his was used for the process document, since it is a working document for sessions, not his copy; plain register.

## Draft

The draft is the first full version of PROCESS.md as written before this pass (kept in the session scratchpad, not in git). It already had sentence case headings, straight quotes and no dashes or Oxford commas.

## Audit

What still read as AI in the draft, and the fact check:

- Negative parallelism: "makes that the way CS3 is written from the start, not something reached after two months".
- Tailing negations and stacked fragments in step 3: "No tactics, no polish, no opening or ending yet. One draft, not three."
- Aphorism formula: "A pick is only as good as its options."
- Subjectless fragments opening steps 1 and 3 ("One page. For each section: ..."; "Every content section drafted once ...").
- Passive dodge: "A round is never a fresh draft."
- A send off line at the end: "Kept for good: ..."
- An ambiguous time reference: "the next day" after naming both 8 and 20 Nov.
- In RETROSPECTIVE.md, two manufactured punchlines: "He did something stronger: he picked it as the thing to repeat." and "His voice was never far off; the sessions kept moving it."
- Checked and kept: the bold role labels and the Where, Now, Proposed, Why, Source list. They are a format sessions must follow, not decoration. The "Settled when" lines repeat on purpose so each step ends the same way.
- AI vocabulary scan (crucial, pivotal, key, delve, showcase, valuable, vibrant, landscape, testament, underscore, additionally, ensure, seamless): no hits in either file.
- Facts: the rewrite adds no fact, date, number or quote. Every change rewords a sentence already there.

## Final

Each item above rewritten in PROCESS.md and RETROSPECTIVE.md (see git diff of this commit against the draft). Final scan for em and en dashes, double hyphens and commas before and/or: none (gate G9, `check.mjs punct`).
