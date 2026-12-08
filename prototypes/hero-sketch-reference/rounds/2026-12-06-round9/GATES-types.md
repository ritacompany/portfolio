# Gates: three other flower types in G's gap spot (8 Dec)

- [x] G1: Orchid, carnation and hellebore versions pass every scene check
  CHECK: for v in h k l; do node check.mjs all stats- $v | grep -q ALL_OK || { echo "FAIL $v"; exit 1; }; done; echo TYPES_ALL_OK
  EXPECT: TYPES_ALL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=b62688e5103b7a14cc92c20e66f3552f1640d96041e39d900cb1b3c4f067ec20; output-bytes=13
- [x] G2: Each fills the hole on the rendered picture (70 px limit)
  CHECK: for v in h k l; do python3 gapcheck.py $v | grep -q GAP_OK || { echo "FAIL $v"; exit 1; }; done; echo TYPES_GAP_OK
  EXPECT: TYPES_GAP_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=e68fa9b783118df2b061cac4ebefcb1641557f891963ccc54c2e9a3f5f3ee87b; output-bytes=13
- [x] G3: Review page opens on the three new tabs with their images
  CHECK: cd ../2026-12-03-round8/page && for v in h k l; do grep -q "data-t=\"r9$v\"" index.html && test -s img/r9-$v.jpg || { echo "FAIL $v"; exit 1; }; done; grep -q "let cur='r9h'" index.html && echo PAGE_OK
  EXPECT: PAGE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=27d70e7b791ffa73931451a64ea1ef4afc0a7ed7269e41c2931f328955f4092c; output-bytes=8
- [x] G4: None of the three is the left pipe's veined type
  CHECK: grep -E "^V_\.(h|k|l)=" scene.js | grep -q veined && echo FAIL || echo NOT_VEINED_OK
  EXPECT: NOT_VEINED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=62c304bdf1ab7f43f66ec6baf2dca3e0c4e521b22fbefb2972b2772789faa881; output-bytes=14
- [ ] G5: His pick among H, K and L (manual)
