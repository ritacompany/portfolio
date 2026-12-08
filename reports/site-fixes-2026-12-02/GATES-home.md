# Gates: Home and buttons, site fixes A1 to A4 (2 Dec)

OWNS: site/css/home.css, site/css/components.css, site/haven/haven.css, site/js/site-cursor.js, site/js/contact-goo.js, site/index.html, scripts/site-fixes/**, reports/site-fixes-2026-12-02/GATES-home.md

Scope: his four Home and site wide notes of 2 Dec, built on his yes (plan card answered Yes; logo look corrected by him: brighter on hover, darker when pressed).

- [x] A1: CHDWCK wordmark meets the bottom of the first screen and bleeds 22.9 percent of its height off it, the footer wordmark's cut at 1440 (his follow up, 2 Dec), at 1440x900, 1440x789, 1470x840, 1366x768, 1280x720, 1280x800, 1536x864, 1680x950, 1920x1080 and 1200x700; tablet 768x1024 and phone 390x844 fully on screen; text above moves with it (text to wordmark distance unchanged)
  CHECK: node scripts/site-fixes/home-gates.mjs a1
  EXPECT: A1_OK
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=bde5342a3f35/16 entries; EXPECT=matched; output-sha256=d4dcd119b1d2999000ba541ae8061668a4a57106bf8b6f9b279500f9f1966825; output-bytes=731

- [x] A4: CW logo in the nav brightens on hover, goes darker than rest when pressed and still links home (Home and the framework page; Haven over its light bridge gains contrast on hover, loses it on press)
  CHECK: node scripts/site-fixes/home-gates.mjs a4
  EXPECT: A4_OK
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=bde5342a3f35/16 entries; EXPECT=matched; output-sha256=53bcf009026f034939548e1eb28be380ba0f43f6c94e32d3f086927098c00deb; output-bytes=97

- [x] A2: Learn more on both work cards turns white on click and stays white until the next page shows (pill brightness sampled for 1.25 s after the click with the next page held). Built only on main after the Mondai collection merge.
  CHECK: node scripts/site-fixes/home-gates.mjs a2
  EXPECT: A2_OK
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=bde5342a3f35/16 entries; EXPECT=matched; output-sha256=c33829a865ee01e412e4b3e32e3f1d3849565b07e5b1cedcd579cd920c7f7ec6; output-bytes=171

- [x] A3: Footer Contact button fills white on hover, changes again on press like the other buttons, and its icon and label do not move in and out. Built only on main after the Mondai collection merge.
  CHECK: node scripts/site-fixes/home-gates.mjs a3
  EXPECT: A3_OK
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=bde5342a3f35/16 entries; EXPECT=matched; output-sha256=ce75e6eb43d8f014cf0ce61c7af913f36cecfe5c2be1fe764b913c646faddad7; output-bytes=140

- [x] A0: He tries A1 to A4 on the test link and says yes (site review loop)
  EVIDENCE: his "yes", 2 Dec, to the question to put all four fixes on the live site; his "yes", 2 Dec, to the wordmark bleed on the test link

- [ ] C1: After a click that changes page (Home card to the Mondai collection, Framework card to the case study) the site cursor is drawn on the new page at the same spot before any mouse move, and the Framework card's label reads Framework CS (his note, 3 Dec)
  CHECK: node scripts/site-fixes/home-gates.mjs c1
  EXPECT: C1_OK
  CWD: ../..
  EVIDENCE: pending
