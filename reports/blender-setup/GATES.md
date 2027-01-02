# Gates: plan for our own Blender setup

OWNS: reports/blender-setup/**

Scope: a short plan for a repeatable Claude and Blender setup, with FLORA and Gemini compared, that does not interrupt the laptop board. FLORA itself is not opened.

- [x] G1: every linked page opens and still says what the plan takes from it
  CHECK: node check.mjs
  EXPECT: links check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/blender-setup; path=4021e12caed2/16 entries; EXPECT=matched; output-sha256=d7482cacc24fe7a14fd76e8756e4edec20d5aa4ee1f20e55078faf42284da2bc; output-bytes=19

- [x] G2: the plan answers FLORA against Gemini with one recommendation, says what is untested and sets nothing up
  EVIDENCE: read back 28 Dec. FLORA recommended. Untested: a FLORA 3D model of the laptop and its price. Only public pages were read.
