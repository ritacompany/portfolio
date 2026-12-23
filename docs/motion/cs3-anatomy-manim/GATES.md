# Gates: two CS3 ideas with video examples

Written after the first video was made, not before.

- [ ] G1: the greys clip passes its review log
  CHECK: node scripts/motion-check.mjs log docs/motion/cs3-anatomy-manim/greys/review_log.md
  EXPECT: PASS
- [ ] G2: the delivered greys clip is the render whose two hashes matched
  CHECK: node -e "const h=require('crypto').createHash('sha256').update(require('fs').readFileSync('docs/motion/cs3-anatomy-manim/greys/cs3-greys-lean-green.mp4')).digest('hex');console.log(h.startsWith('7d5db53b670d7206')?'HASH_OK':'HASH_DIFFERS')"
  EXPECT: HASH_OK
- [ ] G3: the proving bench clip exists, made from real Anatomy output (blocked: the skill is not in this session)
  CHECK: node -e "console.log(require('fs').existsSync('docs/motion/cs3-anatomy-manim/bench/cs3-proving-bench.mp4')?'BENCH_OK':'BENCH_MISSING')"
  EXPECT: BENCH_OK
- [ ] G4: one private page holds both videos and the short case for each (waits on G3)
