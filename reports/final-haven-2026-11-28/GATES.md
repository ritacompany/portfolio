# Gates: final-haven audit (wave 1)

Copied from `reports/final-pass-2026-11-28/gates/leaf-haven.md` on `claude/final-pass-lead`. G3's check moved into
`site-untouched.mjs` beside this file (same logic) so the gate file carries no doubled hyphen.

OWNS: reports/final-haven-2026-11-28/**, site/dev/final-haven/**

Scope: an audit of the haven piece that reports only; no edits under site/ outside site/dev/final-haven/.

- [x] G1: FINDINGS.md in reports/final-haven-2026-11-28/ lists every finding with page, width, element, what is wrong, what it should be and its source (Figma node id or written rule); each finding has a before picture
  EVIDENCE: FINDINGS.md, 12 findings. Pictures in img/: 01 to 11 cover findings 1 to 11 by number; findings 5, 7, 8,
  9 and 11 (his call) also have <n>-...-before.png and <n>-...-after.png from site/dev/final-haven/shoot.mjs. Finding 12 is a line break note that recommends no change; its
  evidence is the 1440 text measurements quoted in it, no picture.

- [x] G2: the four standing checks still pass on the branch
  CHECK: node scripts/check-site.mjs
  EXPECT: site check OK
  EVIDENCE: checks.txt, run on this branch 28 Nov: site check OK (21 pages), IMAGES_OK 221, RESPONSIVE_HEALTH_OK 20,
  HOVER_STILL_OK 50; fit, overlap and size on haven OK at 5 widths. site check rerun after the commit: site check OK
  (21 page(s)). The branch adds only files under reports/, so the other three cannot change.

- [x] G3: nothing under site/ changed outside site/dev/
  CHECK: node reports/final-haven-2026-11-28/site-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: SITE_UNTOUCHED after the findings commit.

- [x] G4: branch claude/final-haven pushed with a draft PR into main and the lead told with send_message
  EVIDENCE: pushed; draft PR #62 into main (https://github.com/ritacompany/portfolio/pull/62); unsubscribed from its
  activity; send_message to session_01NtNprqanrDvV7rCrpQQrEx returned delivered.

## Added for this piece

- [x] G5: Figma read only, and every finding says which source it used where no frame exists
  EVIDENCE: three reads of 6464:56906 and one of 6445:24415, no edit calls; call limit not hit. FINDINGS.md "Sources
  and how they were read"; finding 11 names the approved build and the readable text rule.

- [x] G6: every item a subagent raised was rechecked before it reached the findings
  EVIDENCE: FINDINGS.md "Checked and not a finding" lists each Sonnet item and why it did not hold; the one that held
  is finding 11, remeasured (.cr-para 192 px at 768).
