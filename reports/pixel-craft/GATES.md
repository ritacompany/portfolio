# Gates: why our pixels look like boxes, and what to do instead

OWNS: reports/pixel-craft/**

Scope: find why Claude's pixel, voxel and dithered visuals show every box, how others avoid it, prove a better way on the hybrid laptop's screen and broken corner, and hand over a report, a checklist, pictures and one private page. Nothing under site/ or prototypes/laptop-styles/ changes.

Running list (from the request): test the suspected cause and say if it is wrong; judge C and D separately from B and F; four research areas with sources opened, not snippets; every claim linked; an independent agent checks the main claims; F's screen and broken corner as it is now beside two or three versions that differ in approach; real card size and enlarged; rest and hovered; dark and light card; blunt judgment; README with causes, checklist, sources and one recommendation; private page; draft pull request to main; summary to the parent session. No FLORA, no paid generation, no skill edits, no timers.

- [x] G1: the suspected causes in F and B are switched off one at a time and the share of block borders that can be seen is measured for each
  CHECK: node test/check.cjs causes
  EXPECT: causes check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/pixel-craft; path=3359fdeafdcd/16 entries; EXPECT=matched; output-sha256=d6281cd4735cb65694e901d5f9033b2e7d62cae0edd0a6a7eeb3b15aea36560b; output-bytes=1028

- [x] G2: every version draws without a page error at rest and hovered, on the dark and the light card, at card size and enlarged, and all pictures are saved
  CHECK: node test/check.cjs shots
  EXPECT: shots check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/pixel-craft; path=3359fdeafdcd/16 entries; EXPECT=matched; output-sha256=da669c34f4a74c5dfc11daa99ffe4e017e2a2b1268bf177e8b6a65cf7fe2a43b; output-bytes=19

- [x] G3: on the screen of each new version far fewer block borders can be seen than on F now, measured the same way
  CHECK: node test/check.cjs seams
  EXPECT: seams check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/pixel-craft; path=3359fdeafdcd/16 entries; EXPECT=matched; output-sha256=b2ef8969a86b0bca68afb291d821c4a10f5ba468f584b1a2b101e5ec186c4e1b; output-bytes=166

- [x] G4: the report has the causes, checklist, sources and one recommendation, every source link is in the checked claims list, and no dash or Oxford comma is in it
  CHECK: node test/check.cjs report
  EXPECT: report check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/pixel-craft; path=3359fdeafdcd/16 entries; EXPECT=matched; output-sha256=fdcc456d2fe4a74b7afa085e4472761d4a4a5f2ff8e42dbd8c4251ecb8c77024; output-bytes=20

- [x] G5: nothing under site/ or prototypes/laptop-styles/ differs from main
  CHECK: node test/check.cjs untouched
  EXPECT: untouched check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/pixel-craft; path=3359fdeafdcd/16 entries; EXPECT=matched; output-sha256=f9e7946371ba904cc31fa00cfd7b4b3d280847903ad28ac94ea7dd1e8353cfd8; output-bytes=23

- [x] G6: the page passes the tool-defaults checker
  CHECK: node test/check.cjs page
  EXPECT: page check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/pixel-craft; path=3359fdeafdcd/16 entries; EXPECT=matched; output-sha256=c8c82851bfaebe86f1223b138249a6e54f79ec2cfb7afbfe527ba90adc914840; output-bytes=108

- [x] G7: an agent that did not gather the claims opened the sources and checked the main ones; failures were fixed or dropped
  EVIDENCE: two agents, 28 Dec. The first session's agent: 23 of 28 supported, 4 overstated, 1 page it could not open. This session's agent: 20 supported, 7 partly, the same page refused, and the verdict on Drawn too kind. All corrected in README.md, claims.json and the page. The turtle pictures are marked as seen by one reader only. The nine quotes added later were found on their pages by script and have not had a second reader.

- [x] G8: the pictures were looked at large and at card size, and each version has a blunt verdict in the report
  EVIDENCE: looked at all four versions at rest and hovered, on the dark and the light card, at card size and enlarged, plus five points of the hover for Drawn and Carved and one phone width for Drawn. Verdicts are in README.md.

- [x] G9: the page is published private, the branch is pushed with a draft pull request to main, and the summary is sent to the parent session
  EVIDENCE: page private at https://claude.ai/artifact/45uWhSNQBiUNUZbqPkDFA9; draft pull request https://github.com/ritacompany/portfolio/pull/144 to main; summary sent to the parent session. Page and report updated afterwards with what other people use, from Chadwick's question the same day.
