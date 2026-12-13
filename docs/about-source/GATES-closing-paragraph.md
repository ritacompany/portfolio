# Gates: About section, closing paragraph options

OWNS: docs/about-source/closing-paragraph.md, docs/about-source/GATES-closing-paragraph.md, scripts/about-close-check.mjs, .claude/skills/about-page/SKILL.md, TRACKER.md

Scope: round two. Three structurally different endings for the About section's last paragraph that carry his systems idea through his two superpowers, pattern recognition and quietly moving the needle, sized to match paragraphs one and two, humanized, with his 13 Dec rulings recorded. Round one's gates were all met; that ledger is in git history.

- [x] G1: every option keeps his "I'm the guy" line word for word, and A and C keep both his sentences word for word
  CHECK: node scripts/about-close-check.mjs fixed
  EXPECT: FIXED OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0b933817779f/16 entries; EXPECT=matched; output-sha256=19ceb8c3dbf7e02f521f3d04ee3eab7b6658f030145fd906592df5930c252070; output-bytes=9

- [x] G2: no option is longer than the longer of paragraphs one and two, measured from the file
  CHECK: node scripts/about-close-check.mjs length
  EXPECT: LENGTH OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0b933817779f/16 entries; EXPECT=matched; output-sha256=6e8b09e37e016b1e41a2cf4b0b1cc1a7a4acae0499193cd5248300b84a1228bb; output-bytes=142

- [x] G3: no dash, double hyphen or Oxford comma in any option, and the detector fails on a planted bad line first
  CHECK: node scripts/about-close-check.mjs punctuation
  EXPECT: PUNCTUATION OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0b933817779f/16 entries; EXPECT=matched; output-sha256=2dc050bfa9a6a8ec60bd71abdd8aec42d31590f1dd369a8cfeccbf7770384b6b; output-bytes=15

- [x] G4: no option uses copy he has rejected, and the detector fails on a planted rejected phrase first
  CHECK: node scripts/about-close-check.mjs rejected
  EXPECT: REJECTED OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0b933817779f/16 entries; EXPECT=matched; output-sha256=8b8fbc7dfff02599392a80e90b887afd4874575614527b74b8fde15db3d03395; output-bytes=12

- [x] G5: every option carries both superpowers he named, and the detector rejects round one's line that carried neither
  CHECK: node scripts/about-close-check.mjs superpowers
  EXPECT: SUPERPOWERS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0b933817779f/16 entries; EXPECT=matched; output-sha256=2435fa34c42a17fdaf65c7051db69c15dfde6f13310b4f26f9a6cd5d49d401b2; output-bytes=15

- [x] G6: his 13 Dec rulings, including the superpower cut, are in part one of the about-page record in his words
  CHECK: node scripts/about-close-check.mjs rulings
  EXPECT: RULINGS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0b933817779f/16 entries; EXPECT=matched; output-sha256=033026eceacd2746cc94eec056f65f50740634f626461b7a802b8b4c05bc0e56; output-bytes=11

- [x] G7: the idea map quotes only what each option actually says, and B's change to his first sentence is labelled in the file and in the chat
  EVIDENCE: manual; all ten quoted phrases in the map table found in the A, B and C lines; label under Options in the file and in the reply

- [x] G8: each option went through the humanizer pass (draft, audit, final) and the audit is written down
  EVIDENCE: manual; draft, audit and final for A, B and C plus a final audit of all three in the Humanizer pass section
