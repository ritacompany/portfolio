# Gates: chadwickfenner.com shows Coming soon; the site is finished on pages.dev

OWNS: reports/go-live-2026-11-30/**, functions/**, site/soon/**, site/dev/gate/**, package.json, vercel.json, scripts/build.mjs, site/robots.txt, site/sitemap.xml, docs/SITE_SETUP.md, wrangler.toml, .gitignore

Scope (changed 1 Dec, his call): no password anywhere. chadwickfenner.com and www show a Coming soon page on every path; chadwick-portfolio.pages.dev serves the full site from main while he finishes it; his email records stay intact and indexing stays off. Launch later means emptying SOON_HOSTS in functions/_middleware.js.

Written by the lead before handover; made runnable by the go live session on 30 Nov. Scripts are in
`checks/`. test-gate.mjs needs wrangler: set WRANGLER to its path or have `npx wrangler` reachable.

- [x] G1: DECISION.md names the host, with each pricing and terms claim linked to the vendor's current page and checked by an independent claim check
  CHECK: node checks/check-decision.mjs
  EXPECT: DECISION_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=3fdc907bffda31bba5056d13b18bbfc6288279b8107c27d3ee0c0db981574018; output-bytes=95

- [x] G2: On chadwickfenner.com and www, every path (home, /haven, /mondai, /mondai/framework, a CSS file, an image) returns the Coming soon page, never site content
  CHECK: node checks/test-routing.mjs
  EXPECT: ROUTING_OK
  EVIDENCE: 1 Dec, exit=0, ROUTING_OK; the same test fails on the 30 Nov middleware (lookalike host case)
- [x] G3: chadwick-portfolio.pages.dev and every other host serve the full site with no password, and every response carries noindex (same run as G2)
  CHECK: node checks/test-routing.mjs
  EXPECT: ROUTING_OK
  EVIDENCE: 1 Dec, exit=0, ROUTING_OK
- [x] G4: No password or secret appears anywhere in git history (chat side: the password is only ever typed by him into Cloudflare; STEPS.md tells him never to send it)
  CHECK: node checks/check-repo.mjs secrets
  EXPECT: SECRETS_CLEAN
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=060e91fd4abdb0453c7a298bc2c29c8ac5484aa4cb5c82887e25eb7232886bad; output-bytes=88

- [x] G5: Indexing stays off while gated: noindex header or meta present and robots.txt disallows everything
  CHECK: node checks/check-repo.mjs noindex
  EXPECT: NOINDEX_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=e1bb913dedcef98683bd95a9ad2cf0c6eca1d653ee389101938d8a4412a88fd1; output-bytes=146

- [x] G6: The Coming soon page matches his spec of 1 Dec (the site's black background, "Coming soon." in bold Satoshi at 16 px, neutral 200) and he says yes to it on the real domain
  EVIDENCE: manual, 1 Dec. Live on chadwickfenner.com (LIVE_SOON_OK). Asked "Is the Coming soon page on chadwickfenner.com good as it is?"; his answer: "yes".
- [x] G7: chadwickfenner.com and www both resolve to Cloudflare and show the Coming soon page over HTTPS
  CHECK: node checks/check-live.mjs site
  EXPECT: LIVE_SOON_OK
  EVIDENCE: 1 Dec, exit=0, LIVE_SOON_OK: apex and www on Cloudflare over HTTPS, every path shows Coming soon, noindex header, robots disallow

- [x] G8: The five Google MX records and both TXT records are unchanged after the DNS switch (compare with the 30 Nov values in BRIEF.md)
  CHECK: node checks/check-live.mjs email
  EXPECT: EMAIL_RECORDS_UNCHANGED
  EVIDENCE: 1 Dec, after the nameserver switch (registry and Google DNS show ajay and beth.ns.cloudflare.com), exit=0, EMAIL_RECORDS_UNCHANGED: 5 Google MX records and 2 TXT records (SPF and site verification) match 30 Nov

- [x] G9: `npm run check` passes on the branch that ships, and the deployed build contains no site/dev or site/motion-lab files
  CHECK: node checks/check-repo.mjs build
  EXPECT: BUILD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/go-live-2026-11-30; path=156ccbcb5e5a/16 entries; EXPECT=matched; output-sha256=d4675ae148be2ed7bbbe069c94eaaee5cbc94d1ee83a051e0ae883236be48587; output-bytes=130
