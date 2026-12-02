# Fix check 1

2 Dec 2026. Independent read of RUN-LOOP, CORE-2, FRAMING, WAVE2-BRIEF-NOTES and the last line of ../ASKS.md against the
JUDGE-1 Verdict. No git history here, so "added" is judged from the text as it stands.

## Fixes

**1, one problem per section: FIXED.**
- RUN-LOOP line 35: "the check counts them for presence and spread, never one per section, and does not fix where".
- RUN-LOOP line 131 (`page` check): "at least three sections carry a problem and they do not all sit in the opening third; no rule that every section carries one".
- RUN-LOOP line 79: "a pressure where the part answers one"; line 93 (checkpoint 3 card): "any problem it carries".
- Matches FRAMING line 165: "Not every part needs one" and "does not ask for one per section".

**2, CORE-2 facts past the sources: FIXED.**
- Line 21: "That is what it is built for; the record does not yet show it as a result."
- Line 23: "colours named for the job they do and offered only as those jobs, spacing on one ladder named by value with a guide to which step suits which job, descriptions on the components".
- Line 29: "colours named by job, components described by use".
- Line 56: "Spacing and radius are one ladder named by pixel value, with the job deciding the step ... (the 17 Oct job names for spacing were withdrawn on 19 Oct). Components described for use: N22."
- N21 and N24 no longer back the claim. N21 appears only under "Not verified" (line 76), as code names.
- Residual, minor: line 9 still says "each part says what it is for", broader than colour roles plus component descriptions. It is the framing sentence, not a cited fact, but it could be scoped.

**3, decision log sentence: FIXED (dropped).** "Decision log" and "shared thinking" appear in none of CORE-2, FRAMING or RUN-LOOP. CORE-2 line 27 keeps only "his calls are recorded with their reasons", which the DECISIONS entry format (a Why line and a Decided by line) supports.

**5, reader check question: FIXED.** FRAMING lines 62 to 65 now ask whether the text leaves out "who first drafted an idea and any scorecard of options weighed, while still allowing a line about what a choice does for the user". "What was set aside" is gone. It fails a verdict spine or an options history and allows a user-facing alternative.

**6, the two after lines: FIXED.**
- Line 75 now reads "reaches for a selected state rather than a shade" (no "never").
- Line 84 now reads "A check catches what a script can test, and anything that needs judgment comes to me" (no "the system holds it").
- Residual, minor: principle 4's title (line 49) and line 212 still say "the standard the system holds". That is a principle label, not an after line, and its body (lines 50 to 52) is scoped to checks and his review.

**7, ledger his later messages and black and white note, brief notes: FIXED, with one caveat.**
- ASKS.md last line: "his later messages and his note before the 2 Dec message (`source/2026-12-02-later-messages.md`) carry forward too: the black and white framing note ... Each wave brief cites them by line." The line before it carries the 1 Dec notes and the black and white synthesis note.
- WAVE2-BRIEF-NOTES line 3: REFERENCES and HIS-PATTERN "never as a source of how he thinks (A7)"; line 9: his later messages and the black and white note "are cited by line from `source/2026-12-02-later-messages.md`".
- Caveat: they are held as `Context:` lines, not as per sentence rows (`source/2026-12-02-later-messages.md` has 16 lines). A row by row check against those sentences would need rows. The judge's wording ("ledger ... now") is met in the ledger's own convention for non asks. Say so if you want rows.

## Fix 2 against DECISIONS.md (Mondai repo)

- **Colour by job: supported.** 17 Oct "Token names: one name, one value, one job": "every token name says what it paints or spaces, its job, then its state, and means one value". 22 Oct "Colour tokens: roles only in the pickers": "people and agents pick from the Color roles only". 12 Nov dividers entry adds two roles, "Border/Divider (Neutral/650) or Border/Divider subtle (Neutral/700)", so colour roles by job still holds in November.
- **Spacing as one ladder named by value with a guide by job: supported.** 12 Nov: "One spacing ladder, named by its pixel value" and "The job decides the step, not the name ... (the guide on Grids & spacing says which steps suit a small container, a large one and the core frame)". 19 Oct amendment inside the 17 Oct entry: "do whatever clicks with the way that I set up my spacing ... the 17 Oct changes to both were withdrawn", which is why CORE-2 line 56 is right to cite the withdrawal. 12 Nov "Replaces: 2026-10-02 ... and its 19 Oct amendment as far as spacing names go."
- **Component descriptions: not supported by these four entries.** The only "descriptions" in them are role descriptions (12 Nov dividers, Affects: "Border/Default, Border/Subtle and Surface/Raised descriptions"). CORE-2 rests this claim on N22 ("4 of 94 to 105 of 106" components with a description), not on DECISIONS, and line 56 cites N22 for it. That is correct sourcing. The 22 Oct entries cited do not say anything about component descriptions.
- Note: the 19 Oct item exists only as amendments on 17 Oct entries (DECISIONS lines 278 and 286), not as its own entry.

## Cross-file contradiction on "every section carries a problem"

None. RUN-LOOP (lines 35, 131), CORE-2 (line 33: pressures "come back at the part of the system that answers it", with the opening carrying the situation) and FRAMING (line 165) all say presence and spread, not one per section. WAVE2-BRIEF-NOTES line 8 agrees ("never one per section (A15)"). RUN-LOOP's "at least three" is a minimum count, not a per section rule.

## Dashes and Oxford commas

- No em dash, en dash or double hyphen in prose in any of the four files (searched by character; the only `--` hits are table rules and CLI flags such as `--selftest`).
- One Oxford comma pattern found: FRAMING line 201, inside a quoted NNG sentence ("explain tradeoffs, justify decisions, or connect solutions to business outcomes"). It is a verbatim quote and original, not added. No Oxford commas in the files' own prose.
- Limit: the regex catches three item lists; a four item list could slip past it.
