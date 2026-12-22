# Gates: rebus motion sources

OWNS: docs/rebus/motion-sources/**

Scope: one private page showing the original source and real motion of every reference behind the rebus boards, with the source list and notes in git.

- [x] G1: sources.json lists every reference named in the board titles and every web pick, each with status, link or a stated absence, maker, evidence, motion note and board numbers, and no board is missing
  CHECK: node docs/rebus/motion-sources/check.mjs data
  EXPECT: data ok
  EVIDENCE: check.mjs data: data ok, 20 references, 56 boards, 45 named

- [x] G2: every clip decodes, has real change between frames, is under 6 MB and every page video plays muted and looping in place at 390 and 1440 wide with no sideways scroll
  CHECK: node docs/rebus/motion-sources/check.mjs page
  EXPECT: page ok
  EVIDENCE: check.mjs page: page ok at 390 and 1440 with 10 clips, the largest under 2 MB (re-recorded 22 Dec)

- [x] G3: a person looking at the frames of each clip sees the named motion, not a loader, cookie banner or blank page (manual, one line per clip)
  EVIDENCE: 14 to 21 frames of each re-recorded clip viewed on 22 Dec. All show the named motion with the section before and after where one exists. GASS is a still

- [x] G4: each zip reference was compared by eye with its found original before being called confirmed (manual)
  EVIDENCE: the nine web picks were compared with references-web stills and match, except ROVE, whose headline has changed. No zip image was available, so no zip reference is called confirmed

- [ ] G5: the tool-defaults checker passes and an independent verifier found no contradicted claim left on the page (manual, reports noted here)
  EVIDENCE: tool-check passed on 22 Dec. The independent claim check did not run

ABANDON: G5 the project's agent limit (cs2-cost-guard) refused the independent verifier, so timings were read from each site's code by the author only. Handoff: run verify-claims on sources.json
