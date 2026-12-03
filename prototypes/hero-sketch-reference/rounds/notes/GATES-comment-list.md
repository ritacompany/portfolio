# Gates: complete list of his comments (written before the list)

OWNS: scratchpad ledger folder

- [x] G1: Every typed chat message and every written board or sheet note feeds at least one item
  CHECK: python3 -I check.py sources
  EXPECT: SOURCES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/ledger; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=d94fa6e2e63b8e479209931804b83ae7de9204d6505af63774129d0490f0b87b; output-bytes=14
- [x] G2: Every quote in the list is word for word in the source it names
  CHECK: python3 -I check.py quotes
  EXPECT: QUOTES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/ledger; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=fb7c50b8a115948357e00fe4e4b0481daad7e13fcef16efb7a6d9819dae65dee; output-bytes=29
- [x] G3: No stretch of 4 or more of his words is left out, unless listed as filler with a reason
  CHECK: python3 -I check.py coverage
  EXPECT: COVERAGE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/ledger; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=b0c20cc57f73ea3be89246048925e34fc738abc4e368990bad74cea2dbfe2fd7; output-bytes=12
- [x] G4: Every saved tap on both pages appears in the tap tables, matched against the database files
  CHECK: python3 -I check.py taps
  EXPECT: TAPS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/ledger; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=d8be2a671e5ff594f80ab16c817ee2b50258a64d9644ddbffc1f2a6a223f27f2; output-bytes=11
- [x] G5: The coverage check can fail: it fails when one item is removed
  CHECK: python3 -I check.py control
  EXPECT: CONTROL_FAILS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/private/tmp/claude-501/-Users-chadwickfenner-Code-portfolio/e36c0f7e-5d42-4a40-9dce-37712ca61ebb/scratchpad/ledger; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=0081174e95403bb072fb6f2f2023c046c2aaeb13074cb7e6843857edeb4bf145; output-bytes=17
