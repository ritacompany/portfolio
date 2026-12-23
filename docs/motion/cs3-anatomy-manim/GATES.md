# Gates: two CS3 ideas with video examples

Written after the first video was made, not before.

- [x] G1: the greys clip passes its review log
  CHECK: node ../../../scripts/motion-check.mjs log greys/review_log.md
  EXPECT: has no open P0 and a fresh eyes entry
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=5a21b35a8c15/16 entries; EXPECT=matched; output-sha256=b6faf23d60c840c42349fc8f191638fd61cf3a02de147c41aaba7656f925e0ae; output-bytes=73
- [x] G2: the delivered greys clip is the render whose two hashes matched
  CHECK: node -e "const h=require('crypto').createHash('sha256').update(require('fs').readFileSync('greys/cs3-greys-lean-green.mp4')).digest('hex');console.log(h.startsWith('7d5db53b670d7206')?'HASH_OK':'HASH_DIFFERS')"
  EXPECT: HASH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=5a21b35a8c15/16 entries; EXPECT=matched; output-sha256=1bc8e079a4a39350c25697a9a65a1c5e998857362550b85ddcb094d665d563cf; output-bytes=8
- [ ] G3: the proving bench clip exists, made from real Anatomy output (blocked: the skill is not in this session)
  CHECK: node -e "console.log(require('fs').existsSync('bench/cs3-proving-bench.mp4')?'BENCH_OK':'BENCH_MISSING')"
  EXPECT: BENCH_OK
- [ ] G4: one private page holds both videos and the short case for each (waits on G3)
