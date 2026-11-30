# Gates: portfolio live behind a password

OWNS: reports/go-live-2026-11-30/**, functions/**, site/gate/**, package.json, vercel.json, scripts/build.mjs, site/robots.txt, site/sitemap.xml, docs/SITE_SETUP.md, wrangler.toml

Scope: chadwickfenner.com serves the current site from main behind a server side password only Chadwick holds, with his email records intact and indexing off.

Written by the lead before handover. The session doing the work turns every gate a command can decide into a
runnable one (CHECK and EXPECT, with a script under this folder) before it starts building, and lints the
ledger with the unlazy gate-lint script.

- [ ] G1: DECISION.md names the host, with each pricing and terms claim linked to the vendor's current page and checked by an independent claim check
  EVIDENCE: pending

- [ ] G2: Without the password, every path (home, /haven, /mondai, /mondai/framework, an image, a CSS file) returns the gate page or a redirect to it, never site content
  EVIDENCE: pending

- [ ] G3: With the right password, every path in G2 returns its content, and the cookie keeps him in on the next visit
  EVIDENCE: pending

- [ ] G4: No password or secret appears anywhere in git history or in a chat message
  EVIDENCE: pending

- [ ] G5: Indexing stays off while gated: noindex header or meta present and robots.txt disallows everything
  EVIDENCE: pending

- [ ] G6: The gate page passed the site review loop: preview shown at 390, 768 and 1440, his yes recorded in his words
  EVIDENCE: pending

- [ ] G7: chadwickfenner.com and www both resolve to the new host and load the gate over HTTPS
  EVIDENCE: pending

- [ ] G8: The five Google MX records and both TXT records are unchanged after the DNS switch (compare with the 30 Nov values in BRIEF.md)
  EVIDENCE: pending

- [ ] G9: `npm run check` passes on the branch that ships, and the deployed build contains no site/dev or site/motion-lab files
  EVIDENCE: pending
