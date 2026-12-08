# Gates: three ways to fill the hole in D's right flower set (8 Dec)

His ask: "the right flower set ... there's like a weird gap ... add one more flower maybe ... like one of the bow ones in that open space ... give me like three different ways to fill the gap ... visually". Each option is D plus one flower, everything else as in D.

- [x] G1: The hole check fails D as it stands
  CHECK: python3 gapcheck.py d || echo HOLE_IN_D
  EXPECT: HOLE_IN_D
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=ee1d3969c74c11d941a6bcc68468e0c51b1a354fce7a7f68a47ec762b438cfd5; output-bytes=54
- [x] G2: Option E (a fourth ruffle bloom) fills the hole and passes every check
  CHECK: python3 gapcheck.py e && node check.mjs all stats- e
  EXPECT: ALL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=c630a83399ea2963b9f9fb5f345b257ad94614d4d78195fd5adc82a832270dc1; output-bytes=27
- [ ] G3: Option F (a tall burst) fills the hole and passes every check
  CHECK: python3 gapcheck.py f && node check.mjs all stats- f
  EXPECT: ALL_OK
- [x] G4: Option G (a veined cup bloom on the right) fills the hole and passes every check
  CHECK: python3 gapcheck.py g && node check.mjs all stats- g
  EXPECT: ALL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=e6b7e5088a2feeb68b18f240d6acea81d835d077c5209575552d5e9c0c082da7; output-bytes=27
- [x] G5: The three options sit side by side on the review page, D's tab beside them, grey, published
  EVIDENCE: 8 Dec, review page version 15, tabs Gap fill E, F, G then Round 9 D; all grey.
- [x] G6: He has seen the three and picked one or named what to change
  EVIDENCE: 8 Dec, his words: "its better if its just like another purple flower instead. just do that so gap fill E". Orchid, carnation and hellebore (H, K, L) are dropped.
