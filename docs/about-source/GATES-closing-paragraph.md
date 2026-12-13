# Gates: About section, closing paragraph options

OWNS: docs/about-source/closing-paragraph.md, docs/about-source/GATES-closing-paragraph.md, scripts/about-close-check.mjs, .claude/skills/about-page/SKILL.md

Scope: three structurally different endings for the About section's last paragraph, built on his two fixed sentences, sized to match paragraphs one and two, humanized, with his rulings from 13 Dec recorded in the about-page record.

- [x] G1: every option opens with his two fixed sentences, word for word
  CHECK: node scripts/about-close-check.mjs fixed
  EXPECT: FIXED OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=63ad0aef76f4/16 entries; EXPECT=matched; output-sha256=19ceb8c3dbf7e02f521f3d04ee3eab7b6658f030145fd906592df5930c252070; output-bytes=9

- [x] G2: no option is longer than the longer of paragraphs one and two, measured from the file
  CHECK: node scripts/about-close-check.mjs length
  EXPECT: LENGTH OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=63ad0aef76f4/16 entries; EXPECT=matched; output-sha256=d458d130c0354a577b2000ce486584324131b2ccda0b65c8777cb54d613a6196; output-bytes=142

- [x] G3: no dash, double hyphen or Oxford comma in any option, and the detector fails on a planted bad line first
  CHECK: node scripts/about-close-check.mjs punctuation
  EXPECT: PUNCTUATION OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=63ad0aef76f4/16 entries; EXPECT=matched; output-sha256=2dc050bfa9a6a8ec60bd71abdd8aec42d31590f1dd369a8cfeccbf7770384b6b; output-bytes=15

- [x] G4: no option uses copy he has rejected, and the detector fails on a planted rejected phrase first
  CHECK: node scripts/about-close-check.mjs rejected
  EXPECT: REJECTED OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=63ad0aef76f4/16 entries; EXPECT=matched; output-sha256=8b8fbc7dfff02599392a80e90b887afd4874575614527b74b8fde15db3d03395; output-bytes=12

- [x] G5: his 13 Dec rulings are in part one of the about-page record, in his words
  CHECK: node scripts/about-close-check.mjs rulings
  EXPECT: RULINGS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=63ad0aef76f4/16 entries; EXPECT=matched; output-sha256=033026eceacd2746cc94eec056f65f50740634f626461b7a802b8b4c05bc0e56; output-bytes=11

- [x] G6: each idea he said he wants the paragraph to carry is mapped to the options that carry it, and none is claimed where the option does not say it
  EVIDENCE: manual; every quoted phrase in the map table checked against the final A, B and C lines; "factoring that into my decisions" recorded as carried by none

- [x] G7: each option went through the humanizer pass (draft, audit, final) and the audit is written down
  EVIDENCE: manual; draft, two audits and final for A, B and C plus a final audit of all three in the Humanizer pass section
