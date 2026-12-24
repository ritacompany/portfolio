# Gates: Mondai collection page (session: Mondai collection)

OWNS: reports/site-fixes-2026-12-02/GATES-mondai-collection.md, reports/site-fixes-2026-12-02/check-mondai-a5.mjs, reports/mondai-collection-v2/**, site/mondai/index.html, site/css/collection.css, site/assets/collection/**, site/css/page-transition.css, site/js/mondai-motion.js (collection selectors only), site/css/mondai-motion.css (collection selectors only), site/index.html (head link only, step 1), site/mondai/framework/index.html (head link only), scripts/check-collection.mjs

Scope: his note of 2 Dec, A5. Step 1 ships the collection page built 20 Nov (frame 6331:27875) with the page fade he approved 26 Nov, on main's site cursor (his yes 22 Nov), so the Home session can start. Step 2 films UPDATED 1 (6486:25332) and UPDATED 2 (6486:25986), he picks one, it is built and shipped. Step 3 simplifies the Mondai card header on Home after the Home session's fixes are on main.

Plan approved by him, 2 Dec: "Yes, go ahead and begin".

Needs the dev server for browser checks: PORT=4318 node scripts/serve.mjs

## Step 1: the 20 Nov page reaches the site

- [x] G1: A5, step 1: https://chadwick-portfolio.pages.dev/mondai/ serves the collection page from frame 6331:27875 with the page fade and the site cursor.
  CHECK: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs live
  EXPECT: LIVE PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=757a509219b7/16 entries; EXPECT=matched; output-sha256=294a4d6c2670013f5ed2f80a00fe20ec3faa11f557181888d0d9213daf17c9ae; output-bytes=10

- [x] G2: At 1440 the wordmark, card headers and image slots sit within 2 px of frame 6331:27875.
  CHECK: node scripts/check-collection.mjs boxes
  EXPECT: BOXES PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=39b8913b4b933c7b224bfc92e5bd5dc0e36a7840e761d4cbf08882186ae1649c; output-bytes=11

- [x] G3: No sideways scroll and no overlapping text on /mondai/ at 390, 768, 1024 and 1440.
  CHECK: node scripts/check-collection.mjs fit
  EXPECT: FIT PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=137ba1b85e7ba40cd3afee6e182b9ffa6200dc1b041022b26ab88c32235ce089; output-bytes=9

- [x] G4: Over the Framework image the site cursor becomes the button reading "View case study"; over the two locked cards it stays a dot and they are not links.
  CHECK: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs cursor
  EXPECT: CURSOR PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=9fa4a4914ee3303c24483585d774696a2f368d58784bd85d3ab3133bccf417fd; output-bytes=12

- [x] G5: With reduced motion on, nothing on /mondai/ animates or stays hidden on load.
  CHECK: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs reduced
  EXPECT: REDUCED PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=9f5ac0eb8402548c310126d007bd2b3f32d4d2eceb7916e9d61cf60caf027247; output-bytes=13

- [x] G6: Home differs from main only by the page fade stylesheet link (Home session's files untouched otherwise).
  CHECK: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs home
  EXPECT: HOME PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=02fd556f2a594497e0284821f7641031e37661a245ef39c2811c5a5485c70dfe; output-bytes=10

- [x] G7: The page fade is linked on Home, the collection and the framework page, and the old cursor button files are gone from site/.
  CHECK: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs fade
  EXPECT: FADE PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=3ecebcfedbb95db9d23c0b8cd2f1d24dc03e62d02d31c1c2ff9b038f0bf213ee; output-bytes=10

- [x] G8: The grey box no longer shows behind the Framework picture before it opens (its slot has no fill).
  CHECK: node reports/site-fixes-2026-12-02/check-mondai-a5.mjs greybox
  EXPECT: GREYBOX PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=3ef45e464d6693d6d7e8eb5b6604f07e99978fce46bae493223b6762bc386174; output-bytes=13

- [x] G9: Copy on the page passes the dash and Oxford comma rules and sentence case; the old list frame is retired.
  CHECK: node scripts/check-collection.mjs copy && node scripts/check-collection.mjs retired
  EXPECT: RETIRED PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=617a6b8b70b3/16 entries; EXPECT=matched; output-sha256=32fc5d1737a52b836ace51f4736d60f0f96976d7a613c9a3ede7fcd413bd084c; output-bytes=23

- [x] G10: The real page on this branch is open for him to try (Cloudflare branch preview, so the shared preview other sessions use is not overwritten), and his yes to a [site change] card before merging to main.
  EVIDENCE: branch preview https://claude-mondai-collection-a5.chadwick-portfolio.pages.dev/mondai/ serves 6331:27875 with the fade and site cursor (curl 200, 2 Dec); PR 81. His yes to the [site change] card, 2 Dec: "Yes, merge (Recommended)".

## Step 2: UPDATED 1 or UPDATED 2

- [x] G11: One real time desktop video per version (Home, hover the Mondai card, click, the collection arrives), each 1440x900 and 3 to 8 seconds, filmed from a copy of the site.
  CHECK: node reports/mondai-collection-v2/check-videos.mjs
  EXPECT: VIDEOS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=757a509219b7/16 entries; EXPECT=matched; output-sha256=3be694568cccef39b77f04cae12f440c8a638418ff534a74a4347fa5854c69d8; output-bytes=132

- [x] G12: Stills from each video match its frame: header line with "Tech career navigator" on the right, spacing per version, no card labels, button with the case study name and arrow, locked cards per version with the filled lock.
  EVIDENCE: 2 Dec, stills at 1.2, 1.9, 2.4, 3.6 and 4.9 s from both clips viewed. Measured in the copies at 1440: header 40,106 1360x14, "Tech career navigator" at 1261.6, cards 426.67x507.86 at x 40, 506.67, 973.33; tops 176 (UPDATED 1) and 135.7 (UPDATED 2), matching 6486:25332 and 6486:25986. UPDATED 1: lock and Coming soon on the locked cards, cursor stays a dot. UPDATED 2: plain cards, darker button with the name and a lock. Copies built by reports/mondai-collection-v2/build/build.py.

- [x] G13: His pick between the two versions, quoted here.
  EVIDENCE: 2 Dec, his answer to the [site change] card: "UPDATED 2 spacing, UPDATED 1 locks (Recommended)".

- [x] G14: The picked version is built on /mondai/, checked against its frame at 1440 within 2 px, previewed, and merged on his yes.
  EVIDENCE: built and checked (G17); branch preview https://claude-mondai-collection-a5-vciy.chadwick-portfolio.pages.dev/mondai/; his yes to the [site change] card, 2 Dec: "Yes, merge (Recommended)". PR 83 merged (b7056fc); live check `check-mondai-a5.mjs live 6486:25986` printed LIVE PASS, 2 Dec.

- [x] G17: The picked build on /mondai/ passes: header and cards within 2 px of 6486:25986 at 1440, fit at four widths, copy, the old layout retired, the cursor reads "Framework case study" with the arrow and stays a dot over the two locked cards (lock and Coming soon on them), reduced motion, and Home's files untouched except the Mondai card description rule (the site cursor only gains lines).
  CHECK: node scripts/check-collection.mjs boxes && node scripts/check-collection.mjs fit && node scripts/check-collection.mjs copy && node scripts/check-collection.mjs retired && node reports/site-fixes-2026-12-02/check-mondai-a5.mjs cursor && node reports/site-fixes-2026-12-02/check-mondai-a5.mjs reduced && node reports/site-fixes-2026-12-02/check-mondai-a5.mjs home2
  EXPECT: HOME2 PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=757a509219b7/16 entries; EXPECT=matched; output-sha256=8d9727a3a76916ea3f562be8f1e3dc0deff16049e148a42a0829849a6d2ea57d; output-bytes=79

## Step 3: Home card header

- [x] G15: After the Home session's fixes are on main, the Mondai card header on Home matches his frame (one line, "Tech career navigator" on the right, the work container's height), previewed and merged on his yes.
  EVIDENCE: Home fixes merged as PR 82 (Home session's message, 2 Dec); main merged into this branch. At 1440 the description ends at 919, the card's right edge, header 14 tall; 1024, 768 and 390 unchanged against main (measured). His yes to the [site change] card, 2 Dec: "Yes, merge (Recommended)".

- [ ] G16: A5 closed: he has the exact pages.dev link for each merge and confirms the page.
  EVIDENCE: links sent 2 Dec: https://chadwick-portfolio.pages.dev/mondai/ after PR 81 and after PR 83, and https://chadwick-portfolio.pages.dev/ for the Home header. His confirmation: pending
