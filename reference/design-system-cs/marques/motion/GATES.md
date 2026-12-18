# Gates: Marques motion analysis and rebuild

OWNS: reference/design-system-cs/marques/motion/**

Scope: a measured spec of every animation on the Marques design system page, the shared primitives, our own rebuild of each driven by those primitives, and a private comparison page.

- [ ] G1: ANALYSIS.md has a spec (trigger, elements, timeline table in ms, easings, properties) for every animated or interactive part found, plus the primitive list with named parameters and measured defaults
  CHECK: node reference/design-system-cs/marques/motion/check/analysis-check.mjs
  EXPECT: ANALYSIS_OK
  EVIDENCE: pending

- [ ] G2: her timelines were measured frame by frame in the browser, and the measured curves agree with the timings written in ANALYSIS.md (max opacity error under 0.06, max move error under 1 px, across every sampled frame)
  CHECK: node reference/design-system-cs/marques/motion/check/measure-check.mjs
  EXPECT: MEASURE_OK
  EVIDENCE: pending

- [ ] G3: every rebuild page loads without errors, exposes seek(t), plays from our primitives module, and shows the finished state with reduced motion
  CHECK: node reference/design-system-cs/marques/motion/check/rebuild-check.mjs
  EXPECT: REBUILD_OK
  EVIDENCE: pending

- [ ] G4: each rebuild, sampled at the same moments as her recording, matches her measured values within the G2 tolerances
  CHECK: node reference/design-system-cs/marques/motion/check/match-check.mjs
  EXPECT: MATCH_OK
  EVIDENCE: pending

- [ ] G5: nothing of hers is committed: no copied labels from her diagrams, no links to her assets, no images or recordings in the folder, no dash punctuation
  CHECK: node reference/design-system-cs/marques/motion/check/clean-check.mjs
  EXPECT: CLEAN_OK
  EVIDENCE: pending

- [ ] G6: a private Artifact page shows her recording beside our rebuild for each animation, with the primitive list and the frame by frame differences
  EVIDENCE: pending

- [ ] G7: branch pushed, draft pull request open, parent session sent the page link and branch
  EVIDENCE: pending
