# Gates: portfolio live behind a password

OWNS: reports/go-live-2026-11-30/**, functions/**, site/gate/**, site/dev/gate/**, package.json, vercel.json, scripts/build.mjs, site/robots.txt, site/sitemap.xml, docs/SITE_SETUP.md, wrangler.toml, .gitignore

Scope: chadwickfenner.com serves the current site from main behind a server side password only Chadwick holds, with his email records intact and indexing off.

Written by the lead before handover; made runnable by the go live session on 30 Nov. Scripts are in
`checks/`. test-gate.mjs needs wrangler: set WRANGLER to its path or have `npx wrangler` reachable.

- [x] G1: DECISION.md names the host, with each pricing and terms claim linked to the vendor's current page and checked by an independent claim check
  CHECK: node checks/check-decision.mjs
  EXPECT: DECISION_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=3fdc907bffda31bba5056d13b18bbfc6288279b8107c27d3ee0c0db981574018; output-bytes=95

- [x] G2: Without the password, every path (home, /haven, /mondai, /mondai/framework, an image, a CSS file) returns the gate page or a redirect to it, never site content
  CHECK: node checks/test-gate.mjs
  EXPECT: GATE_TEST_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=6a6af137456fc67ffbce7ba3ffcde6f8bb488b69c03ab24498cd0af08f6cb3aa; output-bytes=123

- [x] G3: With the right password, every path in G2 returns its content, and the cookie keeps him in on the next visit (same run as G2: it logs in, then fetches each path and a second visit with the cookie)
  CHECK: node checks/test-gate.mjs
  EXPECT: GATE_TEST_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=6a6af137456fc67ffbce7ba3ffcde6f8bb488b69c03ab24498cd0af08f6cb3aa; output-bytes=123

- [x] G4: No password or secret appears anywhere in git history (chat side: the password is only ever typed by him into Cloudflare; STEPS.md tells him never to send it)
  CHECK: node checks/check-repo.mjs secrets
  EXPECT: SECRETS_CLEAN
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=060e91fd4abdb0453c7a298bc2c29c8ac5484aa4cb5c82887e25eb7232886bad; output-bytes=88

- [x] G5: Indexing stays off while gated: noindex header or meta present and robots.txt disallows everything
  CHECK: node checks/check-repo.mjs noindex
  EXPECT: NOINDEX_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=e1bb913dedcef98683bd95a9ad2cf0c6eca1d653ee389101938d8a4412a88fd1; output-bytes=146

- [x] G6: The gate page passed the site review loop: preview shown at 390, 768 and 1440, his yes recorded in his words
  EVIDENCE: manual, 30 Nov. Preview https://claude.ai/artifact/DFdti74dzqicWaDTY867gm version 2, checked at 390, 768 and 1440. First version rejected in his words: "this is way too big and crazy ... make it like 44 pixels high. Make the corner radiuses like 16 pixels and then put like a submit button below it in white. its just a login screen." Rebuilt to that spec; asked "Can this login screen go into the real site as it is? [site change]"; his answer: "yes."

- [ ] G7: chadwickfenner.com and www both resolve to the new host and load the gate over HTTPS
  CHECK: node checks/check-live.mjs site
  EXPECT: LIVE_GATE_OK
  EVIDENCE: pending

- [ ] G8: The five Google MX records and both TXT records are unchanged after the DNS switch (compare with the 30 Nov values in BRIEF.md)
  CHECK: node checks/check-live.mjs email
  EXPECT: EMAIL_RECORDS_UNCHANGED
  EVIDENCE: pending (the same check passed on 30 Nov and 1 Dec before any change, as the baseline; it counts only after the switch)

- [x] G9: `npm run check` passes on the branch that ships, and the deployed build contains no site/dev or site/motion-lab files
  CHECK: node checks/check-repo.mjs build
  EXPECT: BUILD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=d4675ae148be2ed7bbbe069c94eaaee5cbc94d1ee83a051e0ae883236be48587; output-bytes=130
