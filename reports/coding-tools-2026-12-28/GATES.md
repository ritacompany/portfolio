# Gates: coding tools that find faults before he does

- [x] G1: the faults he found are reproduced on the old versions before any tool is judged on them
  CHECK: node reports/coding-tools-2026-12-28/check-report.mjs faults
  EXPECT: FAULTS_OK
  EVIDENCE: 28 Dec, FAULTS_OK
- [x] G2: three to five candidates ran on the real code, each with faults caught, false alarms, time and what it asks of him recorded in results.json
  CHECK: node reports/coding-tools-2026-12-28/check-report.mjs trials
  EXPECT: TRIALS_OK
  EVIDENCE: 28 Dec, TRIALS_OK, seven ways and 26 runs
- [x] G3: nothing that caught none of the known faults is recommended, and every count on the page matches results.json
  CHECK: node reports/coding-tools-2026-12-28/check-report.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: 28 Dec, PAGE_OK
- [x] G4: every claim about a tool that was read, not tested, was checked against its own source by someone other than the finder
  EVIDENCE: 28 Dec, 19 claims checked by a second reader, 7 corrected, verdicts in claims.md
- [x] G5: Swipe, his installed skills and his repos were searched, and the page says plainly what is there
  EVIDENCE: 28 Dec, Swipe main and the installed skills searched, the result is under What you already have on the page
- [x] G6: the page passes the tool-defaults checker, was looked at on phone and desktop, and its words had the humanizer pass
  EVIDENCE: 28 Dec, tool-check passed, screenshots looked at for 1440 and 390, every control used at three widths, humanizer pass run on the words
- [x] G7: nothing outside this folder changed on the branch, and nothing was installed in his setup
  CHECK: node reports/coding-tools-2026-12-28/check-report.mjs scope
  EXPECT: SCOPE_OK
  EVIDENCE: 28 Dec, SCOPE_OK. Trials ran in a scratch folder
- [x] G8: pushed, the page is published privately and the session that asked has the pick and the link
  EVIDENCE: 28 Dec, pushed, page private at https://claude.ai/artifact/YFF96TXDkS7rivvGE5VdUv, message sent to the session that asked
