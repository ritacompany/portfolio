# Brief: get the portfolio live behind a password

Written 30 Nov by "Portfolio: final pass lead 2" (session_01NtNprpr4azbTpgmDqCXnxC) on Chadwick's ask:
"I want to get the portfolio up and running, and we can always put it behind like some kind of wall page ...
maybe it's like a password or something, right? So I can like access it." He also asked that a new session
take over, work out whether Vercel is needed at all, and finish this properly. He asked for /unlazy: write
and work the gates in `GATES.md` beside this file.

Set this session's title to "Portfolio: go live behind a password".

## Read first

Follow the repo's CLAUDE.md and `.claude/portfolio-rules.md`. Do not open TRACKER.md or LEDGER.md; this
brief carries what you need from them. His past rulings are in `reports/rulings-2026-11-29/RULINGS.md` on
branch `claude/rulings-2026-11-29`; search it before asking him anything. He is tired of being asked about
things he has settled and of detail questions: ask only for what only he can do (accounts, logins, the
password itself, money).

## Full history, checked 30 Nov

What was checked is marked CHECKED, with how. The rest comes from the chat records in
`reports/rulings-2026-11-29/chats/` (RECORD) and is not independently confirmed.

1. **The site.** Plain HTML and CSS in `site/`, built by `scripts/build.mjs` into `dist/`. Main is ready to
   ship as it stands (final pass PR #66 merged 30 Nov). CHECKED: origin/main 9f776bf, `npm run check` OK.
2. **The holding scaffold, 7 Sep.** `npm run build` copies a holding page from `public/` into `dist/`;
   `vercel.json` sends `noindex, nofollow`; both robots files disallow everything. The decision record says it
   exists "to verify the GitHub and Vercel path" (docs/DECISIONS.md, 7 Sep). CHECKED: files on main.
3. **No sign that Vercel ever deployed this repo.** GitHub has no deployments and no commit statuses for the
   repo, which the Vercel GitHub integration would leave. NEXT.md still lists "Set up Vercel as a separate
   deployment task" as queued. docs/SITE_BUILD_PLAN.md says "Vercel already deploys this repo", but nothing
   backs it. CHECKED: `gh api repos/ritacompany/portfolio/deployments` and `.../commits/main/statuses` both
   empty on 30 Nov. Whether he has a Vercel account at all is unknown; he said "Unless they made Versal
   account" on 30 Nov. Ask him once only if the decision below needs it.
4. **Domain.** chadwickfenner.com, registrar Porkbun, renewed to 26 Nov 2027. Nameservers are Porkbun's.
   The apex A records point at Framer (31.43.160.6 and 31.43.161.6), www is a CNAME to sites.framer.app (his
   old Framer portfolio), and five Google MX records carry his email. CHECKED: Verisign RDAP and Google DNS,
   30 Nov. RECORD: moved from Wix to Porkbun around 25 to 26 Nov by his browser Claude, all 10 records kept,
   two TXT records too. **The MX and TXT records must survive any DNS change: they are his email.**
   Values on 30 Nov (CHECKED, Google DNS): MX 10 aspmx.l.google.com, 20 alt1, 30 alt2, 40 alt3 and 50 alt4
   .aspmx.l.google.com; TXT `v=spf1 include:_spf.google.com ~all` and a `google-site-verification` record.
5. **Hosting choice is open.** RECORD, 6 Nov: he leaned to Cloudflare "from the get-go" because Vercel's free
   plan is for non commercial use and he may freelance; a relayed 7 Nov brief records Cloudflare Pages as
   decided, with Porkbun or Cloudflare as registrar. RECORD, 26 Nov: "we should just be able to reconnect or
   put Versal in the place of framer. I don't know how that part works", which reads as a question, not a
   ruling. RULINGS.md treats hosting as open. Cost research for year one (about $12, the domain) is on
   draft PR #8 (`learn/going-live/`).
6. **Launch PR #68** (branch `claude/launch-ready`, draft, CI green): makes `npm run build` ship `site/`,
   removes the noindex header and robots meta tags, opens robots.txt and adds a sitemap. It was written for an
   open launch on Vercel. **Behind a password, indexing must stay off**, so rework it: keep the build change,
   keep noindex and the disallow until he says the site is open to the public.

## What to decide, then build

**My lean, to verify before you act on it:** Cloudflare Pages, not Vercel. Reasons: the free plan allows
commercial use (his 6 Nov reason), and a password gate costs nothing there, either as a Pages Function
middleware or with Cloudflare Access. On Vercel, password protection for a whole deployment has been a paid
add on, and the Hobby plan is non commercial. These pricing and terms claims are from memory: check each on
the vendor's own current pages (independent claim check, per his rules) and record what you found, with
links, in `DECISION.md` beside this file. If the facts say Vercel, use Vercel and say why.

**The gate he asked for:** a real password, checked on the server, never a script in the page that anyone can
read around. One shared password he sets himself; it is never written into the repo or a chat. A good
default: a middleware that serves a small designed password page, checks the password against a secret set
in the host's dashboard, sets a signed cookie that lasts 30 days, and protects every path including images
and the case study pages. The password page is new screen copy and a new design in his site's style: dark,
Satoshi, his tokens, one input and one button, no extra copy. Run the humanizer skill's full pass on its few
words. Load the tool-defaults skill only if you build him a tool; the gate page is site UI, so follow the
site review loop in docs/SITE_BUILD_PLAN.md and show him a preview before it goes on the domain.

**Order:**
1. Verify hosting facts; write DECISION.md.
2. Build the gate and the reworked launch change on one branch; preview it; local checks green.
3. Write him a short step list for what only he can do (create the host account if he has none, connect
   GitHub, set the password secret, point DNS), one action per line, plain words, with exactly what to click
   or paste. If his computer is attached, his browser Claude can do the clicking, as it did the Porkbun move.
4. After he has done them: confirm the site loads on chadwickfenner.com and www, the gate blocks without
   the password and lets him in with it, email records are unchanged, and nothing is indexed.

## Limits

Merge to main only on his yes. Never change DNS or any account yourself without his go ahead for that exact
step; keep the MX and TXT records. Do not schedule anything or watch PRs unless he asks. Leave the other
portfolio chats alone (CS3 work). Mondai is cloned at /home/user/mondai in the lead's session only; this work
does not need it.
