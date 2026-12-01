# What only Chadwick can do to put the site live

**Done, 1 Dec.** The domain is live on Cloudflare and shows Coming soon; there is no password, so steps 8 to 11 no longer apply. Kept as the record of how it was done. Current state: HANDOFF.md.

One action per line. Nothing here touches your email until step 13, and step 12 checks that your email
records are copied before anything switches. If your computer is attached to a Claude session, your browser
Claude can do the clicking.

The site code is on main (merged 1 Dec).

## Do these yourself first (about 5 minutes)

Browser Claude can do steps 2 to 19, but not these four.

A. Make the Cloudflare account yourself at dash.cloudflare.com/sign-up, with your own email, and click the
   link in the email they send. It is your account, so Claude should not create it. This is step 1.
B. In the Chrome window Claude will use, sign in to Cloudflare, GitHub and Porkbun. Then Claude never needs
   your logins.
C. Pick the site password. At step 9 you can type it in yourself or give it to Claude in that chat.
D. Tell browser Claude: "Do the go live steps in reports/go-live-2026-11-30/STEPS.md on main, starting at
   step 2. Read reports/go-live-2026-11-30/HANDOFF.md first."

## Part 1: Cloudflare hosting (about 10 minutes)

1. Open dash.cloudflare.com/sign-up and make a free account. Skip if you have one.
2. Go to **Workers & Pages**, click **Create application**, then **Get started** (or **Continue to Pages**) next to Pages, then **Import an existing Git repository**. Cloudflare may suggest Workers instead; stay with Pages.
3. Click **GitHub**, sign in, and allow access to the **ritacompany/portfolio** repo only.
4. Pick **portfolio**, then **Begin setup**.
5. Project name: `chadwick-portfolio`. Production branch: `main`. Framework preset: **None**.
6. Build command: `npm run build`. Build output directory: `dist`. Click **Save and Deploy**.
7. The first deploy will show "This site is not set up yet." That is expected: there is no password yet, so it stays locked.
8. In the project, click **Settings**, then **Variables and Secrets**, then **Add**.
9. Variable name: `GATE_PASSWORD`. Value: the password you choose. Use four or more random words, and do not send it to anyone in a chat, Claude included. Click **Encrypt** (that makes it a secret), then **Save**.
10. Still in **Settings**, open **Runtime**, find **Fail open / closed** and choose **Fail closed**. This keeps the site locked even on a day the free limit runs out.
11. Click **Deployments**, then the three dots on the latest one, then **Retry deployment**. When it finishes, open `chadwick-portfolio.pages.dev`: you should see the password page, and your password should let you in.

## Part 2: point chadwickfenner.com at Cloudflare (about 15 minutes, then a wait)

12. In Cloudflare go to **Domains**, click **Onboard a domain**, type `chadwickfenner.com`, keep the option that scans for your existing DNS records, click **Continue** and choose the **Free** plan.
    Cloudflare shows the records it copied from Porkbun. Check the list has **five MX records** (aspmx.l.google.com and alt1 to alt4) and **two TXT records** (one starting `v=spf1`, one starting `google-site-verification`). If any is missing, stop and send Claude a screenshot of the list. Then delete the records that point at Framer: the two **A** records for `chadwickfenner.com` (31.43.160.6 and 31.43.161.6) and the **CNAME** for `www` (sites.framer.app). Click **Continue**.
13. Cloudflare shows two nameservers (two names ending in `ns.cloudflare.com`). Copy them exactly.
14. In another tab, log in to porkbun.com, open **Domain Management**, click **Details** next to chadwickfenner.com.
15. If **DNSSEC** shows as on, turn it off first and save.
16. Next to **Authoritative Nameservers** click **Edit**, delete the Porkbun ones, paste the two Cloudflare ones, and save.
17. Back in Cloudflare click **Check nameservers now**. It can take from a few minutes to 24 hours; Cloudflare emails you, and the domain shows **Active** under **Domains**.
18. When it is active: **Workers & Pages**, then `chadwick-portfolio`, then **Custom domains**, then **Set up a custom domain**: type `chadwickfenner.com`, click **Continue**, then **Activate domain**.
19. Do step 18 again with `www.chadwickfenner.com`.
20. Tell Claude it is done. Claude then checks both addresses load the password page over HTTPS, every page stays locked without the password, your email records are unchanged and nothing can be indexed.

Menu names checked against Cloudflare's docs on 1 Dec. If a label on screen differs a little, pick the closest match.

## If something goes wrong

- Email stops arriving: in Cloudflare open **DNS**, then **Records**, and compare with the five MX and two TXT
  values above. Adding a missing one fixes it. Putting the Porkbun nameservers back at Porkbun undoes the whole
  switch.
- You forget the password: change the `GATE_PASSWORD` secret (step 8), then retry the deployment (step 11).
  Everyone, you included, signs in again with the new one.
