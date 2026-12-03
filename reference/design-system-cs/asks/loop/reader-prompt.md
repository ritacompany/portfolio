# CS3 reader check

Adapted at stage 2 of `../wave1/RUN-LOOP.md` from the CS2 reader check (`reference/cs2/reader-check/prompt.md` and
`README.md`). What changed: Q1 now asks the question `../wave1/FRAMING.md` lines 62 to 65 set for CS3, in place of the CS2
question about a design decision and its reason, which pulled copy back toward verdicts. Q3 also names who first drafted an
idea and a scorecard of options weighed, so it agrees with Q1. Q1 keeps its form, one yes or no per version, so
`aggregate.py` reads the runs unchanged. Q2, Q4 and Q5 are as on CS2.

## How to run it (for the lead)

1. Export the exact text of the open items in reading order and number its sentences:
   `python3 -I reference/cs2/reader-check/number.py copy.txt copy_num.txt` (a line `=== <name>` starts each version).
2. Build the KNOWN file from the approved sections above the item, as facts K1 to Kn, so the item is read as the next part
   of the page. For the hero, the reader knows nothing (copy the K0 line of `reference/cs2/reader-check/known-hero.md`).
3. Put every version of the item in one COPY file. Run three fresh Sonnet agents with the same short brief: follow the
   prompt below, the KNOWN file, the COPY file and an OUT path each. Three agents per round, not three per version.
4. Combine: `python3 -I reference/cs2/reader-check/aggregate.py run1.txt run2.txt run3.txt`. A flag stands only when at
   least two runs give it. aggregate.py labels a failed Q1 "no decision"; for CS3 read that label as Q1 failed: the
   version does not state its idea as something the system is or does, or it tells who drafted it or weighs options.
5. A version is ready only when it reads PASS. A PASS is an input to the judge, never the verdict
   (`../wave1/RUN-LOOP.md`, Checks before each checkpoint).

## The prompt (give each reader everything below this line)

You are checking one part of a product design case study for a reader who has never seen the product. Use only the two files named below. Do not use outside knowledge of the product.

KNOWN file: what the reader already knows, as facts K1 to Kn.
COPY file: one or more alternative versions of the part, every sentence numbered (V1.S1, V1.S2 and so on). Judge each version on its own. Overlap between versions does not count.

Answer in exactly this format, one line per item, nothing else.

For each version:
Vn Q1 yes|no | the sentence ids that state the idea
  Q1: does the version state its idea as something the system is or does, with the designer's call in the first person where there is one? And does it leave out who first drafted an idea and any scorecard of options weighed? A line about what a choice does for the person using the product is allowed and does not make the answer no. Answer yes only when both hold.

For each sentence:
Vn.Sm Q2 yes|no | the term
  Q2: does this sentence use a product specific term that is neither in KNOWN nor defined earlier in the same version? Common words a general reader knows are not product terms.
Vn.Sm Q3 yes|no
  Q3: does this sentence tell how an idea was reached, such as who drafted it first (a person or an AI), who asked whom, options weighed or left out, what was tried first, a change of mind, a timeline of the work or the designer's personal life and private thoughts? Stating what the system is or does and why, or what a choice does for the person using it, is not this.
Vn.Sm Q4 yes|no | the K id
  Q4: does this sentence only restate a fact in KNOWN and add nothing new? A sentence that names a known fact in order to add a new point is not this.

Vn.Sm Q5 yes|no | why
  Q5: would a reader stop at this sentence because it does not follow from what came before it, or because it explains something the version already made clear or that the reader does not need to follow the point? A short label above a sentence belongs to that sentence.

Write the answer to the OUT path you are given, then reply only with the word done.
