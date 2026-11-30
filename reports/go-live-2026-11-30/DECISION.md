# Decision: where the portfolio is hosted

Written 30 Nov 2026 by the go live session. Every vendor claim below was read on the vendor's own page on
30 Nov and then rechecked by a second, independent agent (claim check at the end).

## The pick: Cloudflare Pages, with Cloudflare running the domain's DNS

The site is built from main and served by Cloudflare Pages. A Pages Function (`functions/_middleware.js`)
sits in front of every request and shows the password page until the right password is in. Porkbun stays
the registrar; only the domain's nameservers move from Porkbun to Cloudflare. His email records are copied
across first and checked before the switch (gate G8).

**Why Cloudflare over Vercel, in one line each**

1. **Commercial use.** Vercel's free plan is personal or non commercial only, by its terms. Cloudflare's
   terms have no such limit. He may freelance from this site (his reason, 6 Nov), so Vercel would mean Pro
   at $20 a month.
2. **The password costs nothing on Cloudflare.** Vercel's own password protection is not offered on the free
   plan and is $20 per project per month on Pro. On Cloudflare the gate is a small function on the free plan.
3. **The free limit is far above what a gated portfolio needs.** 100,000 function requests a day. One full
   visit to the home page asks for about 45 files (counted from the built page and its stylesheets), so the
   limit is roughly 2,000 full visits a day.

**What Cloudflare costs us, and why it is still the pick.** Cloudflare Pages can only serve the bare
domain (chadwickfenner.com, not just www) if Cloudflare runs the domain's DNS. That means changing the
nameservers at Porkbun, which touches every record, including his email. Vercel would not need that: it
can serve the bare domain from one A record changed at Porkbun. The nameserver move is a one time step, and
the email risk is handled by copying the five MX and two TXT records into Cloudflare, checking them there
before the switch, and checking them again after (G8, script `checks/check-live.mjs email`). That is a
smaller cost than a paid plan every month for as long as the site is up.

**What would change this.** If he is certain he will never freelance or sell from the site, Vercel's free
plan with a hand written middleware gate becomes allowed, and it avoids the nameserver move. If he does not
want Cloudflare running his DNS at all, the fallback is Vercel Pro at $20 a month.

## The claims, with sources

| # | Claim | What the page says | Source |
|---|---|---|---|
| C1 | Vercel's free plan is personal or non commercial only | "You shall only use the Services under a Hobby plan for your personal or non-commercial use." | https://vercel.com/legal/terms (section Hobby Plan) |
| C2 | Vercel's pricing points freelancers at Pro | "Pro is designed for professional developers, freelancers, and businesses" | https://vercel.com/pricing (FAQ) |
| C3 | Vercel password protection is not on the free plan; $20 per project per month on Pro | "Available on Pro for $20 per month per protected project and included on Enterprise at the team level. Not available on Hobby" | https://vercel.com/docs/security/deployment-protection |
| C4 | Vercel can serve the bare domain from an A record without moving nameservers | "If you're using an Apex domain (e.g. example.com), you will need to configure it with an A record" and nameservers are one method among two | https://vercel.com/docs/domains/working-with-domains/add-a-domain |
| C5 | Cloudflare's terms have no non commercial limit on free plans | No such clause in the Self-Serve Subscription Agreement; the free plan limits are about reselling, getting around usage limits and card data | https://www.cloudflare.com/terms/ |
| C6 | Static files on Pages are free and unlimited | "On both free and paid plans, requests to static assets are free and unlimited." | https://developers.cloudflare.com/pages/functions/pricing/ |
| C7 | Function requests share the Workers free limit of 100,000 a day | "Requests to your Pages Functions count towards your quota for the Workers Free plan ... 100,000 daily request usage." | https://developers.cloudflare.com/pages/functions/pricing/ |
| C8 | A `functions/_middleware.js` runs in front of every path, static files included | "If you want to run a middleware on your entire application, including in front of static files, create a functions/_middleware.js file." | https://developers.cloudflare.com/pages/functions/middleware/ |
| C9 | Once functions exist, every request invokes them, and each counts toward the limit | "once you add Functions on a Pages project, all requests by default will invoke your Function." | https://developers.cloudflare.com/pages/functions/routing/ |
| C10 | The bare domain needs Cloudflare to run the domain's DNS | "If you are deploying to an apex domain (for example, example.com), then you will need to add your site as a Cloudflare zone and configure your nameservers." | https://developers.cloudflare.com/pages/configuration/custom-domains/ |
| C11 | Free plan builds: 500 a month | Limits table, Builds per month: 500 on Free | https://developers.cloudflare.com/pages/platform/limits/ |
| C12 | Above the daily limit, Pages either fails open (serves files without the function) or fails closed | "'Fail open' means that static assets will continue to be served, even if Pages Functions would ordinarily have run first. 'Fail closed' means an error page will be returned" | https://developers.cloudflare.com/pages/functions/routing/ |

C12 matters for safety: failing open would serve the site without the gate on a day the limit is hit. The
setup steps set it to fail closed (see the claim check for where the setting lives and its default).

## How the gate works

- One shared password, set by him as the secret `GATE_PASSWORD` in the Cloudflare dashboard. Never in the
  repo, never in a chat. If the secret is missing, every request gets an error page, so a missed step can
  never leave the site open.
- Any path without a valid cookie returns the password page with status 401. That covers pages, images,
  stylesheets and scripts. Only the password page's own files, the logo, the three Satoshi font files and
  robots.txt pass without the password.
- The right password sets a signed cookie for 30 days (HttpOnly, Secure, SameSite Lax) and sends him back to
  the page he asked for. Changing the password signs everyone out.
- Every response carries `X-Robots-Tag: noindex, nofollow`, robots.txt disallows everything and no sitemap
  ships. Indexing stays off until he says the site is open to the public.

Tested in Cloudflare's own local runtime by `checks/test-gate.mjs` (GATE_TEST_OK), with a negative control:
the same test fails when the middleware is removed.

## Launch PR #68

Its build change is kept (`npm run build` ships `site/`). Its removal of noindex, the open robots.txt and
the sitemap are not taken while the site is gated. PR #68 can be closed once this branch merges.

## Claim check

A second agent, given only the claims and the links, opened each page on 30 Nov and reported:

- **C1 to C12: all CONFIRMED** with the quoted wording found on the page. Notes it added:
  - C4: the page never says "without moving nameservers" in those words. It does say "Changing only the
    website's A or CNAME record at your current DNS provider does not require moving the rest of your DNS
    records."
  - C5: Cloudflare's Self-Serve Subscription Agreement (last updated 12 Sep 2025) was read in full; it brings
    in separate Service-Specific Terms by reference, which neither agent read.
  - C1: the Vercel terms page was cut off near the end, but the Hobby clause sat in the part read word for word.
- **Fail open or closed, where and what default.** The setting is under Workers & Pages, the project, then
  Settings, Runtime, "Fail open / closed" (https://developers.cloudflare.com/pages/functions/routing/). No
  default is stated, so the setup steps set it to fail closed explicitly.
- **Rate limiting.** The free plan includes one rate limiting rule (10 second window, counted per IP), from
  https://developers.cloudflare.com/waf/rate-limiting-rules/. Optional: a strong password matters more.
