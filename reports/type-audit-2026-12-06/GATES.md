# Gates: type audit, 6 Dec

OWNS: reports/type-audit-2026-12-06/**

Scope: measure his Figma text styles, the Haven page, jonhowell.com and Metalab the same way, and publish one comparison page with caps against sentence case as the focus. No recommendations.

- [x] G1: every saved Figma text style is recorded with name, font and size
  CHECK: node reports/type-audit-2026-12-06/verify.mjs figma
  EXPECT: FIGMA_OK
  EVIDENCE: verify.mjs figma exit 0, FIGMA_OK 14 styles, 6 Dec

- [x] G2: Haven page measured at 1440 and 390
  CHECK: node reports/type-audit-2026-12-06/verify.mjs haven
  EXPECT: HAVEN_OK
  EVIDENCE: verify.mjs haven exit 0, HAVEN_OK 60 rows, 6 Dec

- [x] G3: jonhowell.com measured on 3 or more pages including a case study
  CHECK: node reports/type-audit-2026-12-06/verify.mjs jon
  EXPECT: JON_OK
  EVIDENCE: verify.mjs jon exit 0, JON_OK 4 pages, 6 Dec

- [x] G4: Metalab measured on 3 or more pages including a case study
  CHECK: node reports/type-audit-2026-12-06/verify.mjs metalab
  EXPECT: METALAB_OK
  EVIDENCE: verify.mjs metalab exit 0, METALAB_OK 4 pages, 6 Dec

- [x] G5: comparison page has all four sources and the caps section, no em dashes
  CHECK: node reports/type-audit-2026-12-06/verify.mjs compare
  EXPECT: COMPARE_OK
  EVIDENCE: verify.mjs compare exit 0, COMPARE_OK; no sideways scroll at 1440 and 390, Satoshi loaded, 6 Dec

- [x] G6: comparison published and the link opens
  EVIDENCE: published as artifact f25e0834, https://claude.ai/artifact/Wvre4WoRyUtXQrwkHjjfsy, 6 Dec
