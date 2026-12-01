# Go live: where it stands and the next action

Updated 1 Dec 2026, checked live that evening. Read this first for any go live work, in Claude Code or in the browser.

## Where it stands (checked 1 Dec)

- chadwickfenner.com and www are live on Cloudflare Pages over HTTPS and show "Coming soon." on every path. No
  password anywhere (his call, 1 Dec). Checked: `check-live.mjs site` prints LIVE_SOON_OK.
- chadwick-portfolio.pages.dev serves the full site, open, while he finishes it. Every response carries noindex
  and robots.txt disallows everything, so nothing is indexed.
- His email is safe: nameservers are Cloudflare's (ajay and beth .ns.cloudflare.com) and the five Google MX and two
  TXT records match 30 Nov. Checked: `check-live.mjs email` prints EMAIL_RECORDS_UNCHANGED.
- Gates (`GATES.md`): 8 of 9 met. Open: G6, his yes on the live Coming soon page.

## Next actions, all on his word

1. His yes on the live Coming soon page (G6).
2. Launch: empty SOON_HOSTS in `functions/_middleware.js` so the domain shows the full site.
3. Open to search engines: drop the noindex header and the robots disallow, add a sitemap.
4. Set up hello@chadwickfenner.com as a Google Workspace alias of chadwick@.
5. Tidy: delete the unused GATE_PASSWORD secret in Cloudflare (Settings, Variables and Secrets).

STEPS.md is the record of how the switch was done; all of it is done or no longer applies.

## History

### 1 Dec, later: the domain is live on Cloudflare

Steps 12 to 19 done with his OK on the email records first. Cloudflare copied 5 MX and 2 TXT; only the two Framer A
records and the www Framer CNAME were deleted. DNSSEC was already off at Porkbun. Nameservers are
ajay.ns.cloudflare.com and beth.ns.cloudflare.com (he clicked Save at Porkbun). chadwickfenner.com and www are
custom domains on chadwick-portfolio and show Coming soon over HTTPS. G7 and G8 pass. G6 waits only for his yes on
the live page. Open: launch (empty SOON_HOSTS) on his word; opening to search engines on his word; hello@ alias;
the unused GATE_PASSWORD secret can be deleted.

### 1 Dec: no password; the domain shows Coming soon

His call, 1 Dec: no password on any address. chadwickfenner.com and www show site/soon/ ("Coming soon.", his spec)
on every path; chadwick-portfolio.pages.dev serves the full site while he finishes it. `functions/_middleware.js`
does the routing (SOON_HOSTS). The password gate, its page and its test are removed. STEPS.md 8 to 11 no longer
apply; the GATE_PASSWORD secret in Cloudflare is unused and can be deleted. Next: STEPS.md 12 to 19, with his OK on
the email records before Porkbun. Launch later: empty SOON_HOSTS.

### 30 Nov: paused before the domain switch (superseded above)

- Steps 2 to 11 are done. Project chadwick-portfolio is on Cloudflare Pages; GATE_PASSWORD is set (typed by him);
  Fail closed is on. He tested the password on pages.dev and it worked.
- His call: hold at chadwick-portfolio.pages.dev while he finishes the site, and leave that address open with no
  password. `functions/_middleware.js` OPEN_HOSTS skips the gate for that one host only; noindex stays on.
  chadwickfenner.com and any other host stay locked.
- Domain switch (steps 12 to 19) not started. Porkbun, DNS and email untouched. Before step 12, ask him whether
  the live domain keeps the password; if yes, nothing in code changes; to lock pages.dev too, empty OPEN_HOSTS.
- Later, after go live: set up hello@chadwickfenner.com as a Google Workspace alias of chadwick@.

### 1 Dec, morning: code merged, nothing live yet (superseded)

- The site code is on main (PR #69, merged 1 Dec). `npm run build` ships `site/`; `functions/_middleware.js`
  locks every page behind one password; the login screen is `site/gate/` (his yes, 1 Dec, after he asked for a
  plain form: 44 px field, 16 px corners, white button below).
- Host: Cloudflare Pages, not Vercel. Why, with vendor sources: `DECISION.md`. Nothing deploys to Vercel.
- Nothing is live yet. chadwickfenner.com still points at his old Framer site. His email (Google MX and TXT
  records) is untouched.
- Gates: `GATES.md`. 7 of 9 met. Open: G7 (domain live on Cloudflare) and G8 (email records unchanged after the
  nameserver switch). Both need his steps first.
- PR #68 (the old open launch on Vercel) is closed; do not reopen it. Indexing stays off while the site is locked.

## Rules if anyone changes DNS or Cloudflare again

- The password: he may type it himself or give it to you in that chat (his call, 1 Dec: "I can send my own password, I don't care"). Enter it only in the Cloudflare secret at step 9. Never write it into the repo, a file or a commit, and never repeat it back.
- Never create an account or sign in for him. If a login screen appears, stop and ask him.
- At step 12, before deleting anything or clicking Continue, confirm the copied records include five MX records
  (aspmx.l.google.com and alt1 to alt4 .aspmx.l.google.com) and two TXT records (one `v=spf1 include:_spf.google.com ~all`,
  one `google-site-verification=...`). If any is missing, stop and show him.
- Delete only the two Framer A records (31.43.160.6, 31.43.161.6) and the www CNAME to sites.framer.app. Touch no
  other record.
- Change nameservers at Porkbun only after step 12 checks out, and only with his go ahead in that chat.

## Checks

`node reports/go-live-2026-11-30/checks/check-live.mjs site` and `... email`, then the gate checker on `GATES.md`.
