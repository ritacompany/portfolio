# Pull requests on ritacompany/portfolio

Read 29 Nov 2026. 24 open PRs (one page of 100, so complete). All are drafts. `git fetch origin` was run; origin/main is at 06fbb24 (Merge #59). Commit counts are `git rev-list --count origin/main..origin/<head>`. Comments were read on all 24: only #54 and #30 have comments, both Claude's CI notes with no ruling of Chadwick's. No PR has a review. Chadwick's rulings appear only as references inside PR bodies, noted per PR and marked "from PR text".

Caution on counts: main gets squash and merge commits (#57, #59), so a large commit count does not always mean the work is missing. Where that matters I also checked whether a file the PR adds exists on main.

## Open PRs, newest first

### #64 Final pass: framework audit
- Head claude/final-framework, base main (on main). Draft. Created 2026-11-29.
- Holds: wave 1 audit of /mondai/framework/ at six widths against his frame "framework cs" 6464:58063. FINDINGS.md with 11 findings (P0 0, P1 8, P2 3), six need his call; overlap-check.patch; proposal pages under site/dev/final-framework/; GATES.md. Body: "Do not merge; the lead brings the calls to Chadwick."
- Rulings quoted: none.
- On main: NO. 3 commits not on main.

### #63 Final pass: motion audit
- Head claude/final-motion, base main. Draft. Created 2026-11-29.
- Holds: report only. 7 findings (0 P0, 3 P1, 4 P2) plus a table of every entrance on home, Haven and framework; a flow timing tuner under site/dev/final-motion/; style guide and review log in docs/motion/final-pass/. Three need his call: Haven phone flow trigger, end bar fading on framework but not Haven, cursor dot on light surfaces. Body: "Do not merge until he decides on the board."
- Rulings quoted: none.
- On main: NO. 4 commits not on main.

### #62 Final pass: haven audit
- Head claude/final-haven, base main. Draft. Created 2026-11-28.
- Holds: audit of /haven/ at six widths. 12 findings (0 P0, 6 P1, 6 P2), 5 need his call. Notes two typos in the testing insight cards and that reference/haven/final-copy.md is out of date. Body: "Merge nothing from this PR".
- Rulings quoted: none.
- On main: NO. 4 commits not on main.

### #61 Final pass: home audit
- Head claude/final-home, base main. Draft. Created 2026-11-28.
- Holds: audit of home plus the shared nav, footer, end bar and cursor. 11 findings (0 P0, 8 P1, 3 P2), 6 need his call. Mock and measuring scripts under site/dev/final-home/. Body: "Do not merge".
- Rulings quoted: none.
- On main: NO. 3 commits not on main (reports/final-home-2026-11-28/FINDINGS.md is not on main).

### #60 Final pass: lead plan and gates
- Head claude/final-pass-lead, base main. Draft. Created 2026-11-28.
- Holds: the lead's plan and gates for the final audit, review, fix and animation pass. No site changes. Body: "Not for merging until the pass ends".
- Rulings quoted: none.
- On main: NO. 10 commits not on main.

### #58 CS2 process retrospective and a CS3 process proposal
- Head claude/upbeat-albattani-gh2yyz, base main. Draft. Created 2026-11-28.
- Holds: reports/CS2 process retrospective.md, reports/cs2-retro/CS3_PROCESS_PROPOSAL.md, four evidence notes under research_notes/, gates and a blind claim check (30 claims, 23 supported). No hook or process file changed.
- Rulings quoted: none. Body says one call waits on Chadwick.
- On main: NO. 8 commits not on main ("reports/CS2 process retrospective.md" is not on main).

### #55 Mondai collection, updated 1 and updated 2
- Head claude/mondai-collection-v2, base claude/mondai-collection (PR #30's branch, NOT on main: 4 commits). Draft. Created 2026-11-27.
- Holds: two versions of the Mondai card on Home and the collection page, named after Figma frames "Mondai case study collection updated 1" and "updated 2". So far only gates (reports/mondai-collection-v2/GATES.md) and check scripts. Blocked on reading the Figma frames (View seat allowance used up). Branched from PR #54's branch, so its diff includes that.
- Rulings quoted: none ("nothing goes into site/ until Chadwick says yes to a video" is the body's wording).
- On main: NO. 15 commits not on main; base also not on main.

### #54 Page transition research: plain fade through the page colour
- Head claude/page-transition-research, base claude/mondai-collection (not on main). Draft. Created 2026-11-26.
- Holds: research and a plan only, reports/page-transition-research/ (PLAN.md, CLAIMS.md with 21 quotes, GATES.md). Recommends a plain fade through the page colour, old page out 200 ms, new page in 300 ms, dropping the shared title morph. One comment: Claude's note that the red `checks` job is the image check and not this PR.
- Rulings quoted: none.
- On main: NO. 14 commits not on main; base not on main.

### #52 Status audit, 25 Nov: done, open and next
- Head claude/portfolio-status, base main. Draft. Created 2026-11-25.
- Holds: reports/status-2026-11-25/STATUS.md, a read only audit of where each page's newest version lives and what is open. Nothing under site/ changed.
- Rulings quoted: none.
- On main: NO. 5 commits not on main (STATUS.md not on main).

### #51 CS3 research: image library from the twenty case studies
- Head claude/design-system-cs-images, base claude/design-system-cs-draft (PR #11's branch, NOT on main). Draft. Created 2026-11-25.
- Holds: IMAGE-LIBRARY.md (271 images kept from twenty pages, 99 dropped, link to a private library). No images or page text committed.
- Rulings quoted: none.
- On main: NO. 487 commits not on main; base not on main (484).

### #48 Design system CS: ten more examples chosen for visuals
- Head claude/design-system-cs-visual, base claude/design-system-cs-draft (not on main). Draft. Created 2026-11-24.
- Holds: research only. VISUAL-EXAMPLES.md (ten more references), VISUAL-STUDY.md (devices and what CS3 can borrow), a capture script, three checks, VISUAL-GATES.md. G4 marked abandoned; three pages never independently passed.
- Rulings quoted: none.
- On main: NO. 486 commits not on main; base not on main (VISUAL-STUDY.md not on main).

### #47 Design system CS: plan for comparing the reference sets against CS3
- Head claude/busy-hawking-pf14c4, base claude/design-system-cs-draft (not on main). Draft. Created 2026-11-24.
- Holds: STRATEGY.md, the brief for an organizer session: nine dimension rubric, five lenses, gap matrix. Plan only, nothing run.
- Rulings quoted: none.
- On main: NO. 497 commits not on main; base not on main (STRATEGY.md not on main).

### #41 Home: one version, preview motion and site cursor moved into the site
- Head claude/sharp-turing-jy21r2, base claude/relaxed-ride-5mlbdu (on main: 0 commits). Draft. Created 2026-11-22.
- Holds: merges the three home versions (working branch, main's cursor #34, #40) and moves approved preview work into site/: home-motion.js, site-cursor.js, Lenis at Haven's setting. Left out on purpose: extra gap above Selected works and the Product Designer exit. Still preview only: proposals.css, cards-phone.js, scroll-feel.js, scroll-fixes.js. GATES 11 of 11. Body says "Supersedes #40 if this merges" (#40 merged 28 Nov).
- Rulings referenced, from PR text (not exact quotes of his words): "(his yes, 22 Nov)"; "No card rise: his 16 Nov call beats the 21 Nov cursor branch"; "Learn more is now sized to his 16 Nov Small button (130 by 34)".
- On main: YES. 0 commits not on main, and its base is on main (it reached main through #57).

### #39 Card to collection transition on the new collection page: three directions
- Head card-to-collection-transition, base claude/mondai-collection (not on main). Draft. Created 2026-11-21.
- Holds: preview of three ways the Mondai card on Home opens the collection page (A Title, B Card recommended, C Open): site/dev/preview/card-transition.js and .css, cursor-one.js, check script, docs/motion/card-transition/. Preview only.
- Rulings referenced, from PR text: "main's site cursor (main, picked 21 Nov)"; "nothing in the shipped site changes until Chadwick says yes".
- On main: NO. 10 commits not on main; base not on main.

### #30 Mondai collection page from the new frame, cursor button, provisional page change
- Head claude/mondai-collection, base claude/relaxed-ride-5mlbdu (on main). Draft. Created 2026-11-20.
- Holds: /mondai/ rebuilt from Figma 6331:27875 (Framework CS live, Operations and Design system locked, "(Coming soon)"); old Multi-CS list retired; cursor button over card images with proposed labels "View collection" and "View case study"; provisional page change (clicked title grows into next page's title). Open: his answers on labels, the transition and the cursor feel. One comment: Claude's note on the image check failing on the base branch.
- Rulings referenced, from PR text: "Outline while following, white while the mouse is down (his 10 Nov ruling)".
- On main: NO. 4 commits not on main; its base is on main.

### #25 Framework footer: humanizer review and recommended copy (awaiting his yes)
- Head claude/fw-footer-humanizer, base claude/relaxed-ride-5mlbdu (on main). Draft. Created 2026-11-20.
- Holds: reports/footer-humanizer-2026-11-20/REVIEW.md, GATES.md and check.mjs: line by line review of footer and strip copy in his frame 6331:20607 with one recommended rewrite. Report only; no site or Figma change until he approves the words.
- Rulings quoted: none.
- On main: NO. 1 commit not on main (REVIEW.md not on main).

### #19 Mesh drift background on the current homepage, with a live editor
- Head claude/sharp-euler-pz7rhv, base claude/relaxed-ride-5mlbdu (on main). Draft. Created 2026-11-09.
- Holds: site/dev/shader/mesh-drift.js and .css (21st.dev shader as homepage background plus an editor panel), scripts/build-shader-preview.mjs. `site/dev` never ships; nothing in the real site changes. Body notes its diff also shows main's Haven commits.
- Rulings quoted: none.
- On main: NO. 546 commits not on main, but most of that is the branch's old ancestry; the PR's own files (site/dev/shader/mesh-drift.js) are not on main.

### #17 Contact button: gooey split plus liquid outline, from both recordings
- Head claude/contact-button-gooey-recording, base claude/lucid-carson-u56t7v (that branch's work is on main via #57, though 536 commits show; site/css/tokens.css is on main). Draft. Created 2026-11-09.
- Holds: site/motion-lab/contact-goo-next.js (the next site/js/contact-goo.js), a footer lab page, docs/motion/contact-button/, a fix record. Not straight into site/js because the review gate needs his yes. On his yes, copy the lab module over site/js/contact-goo.js. Artifact link in body.
- Rulings quoted: none.
- On main: NO. 540 commits not on main; contact-goo-next.js is not on main.

### #15 Contact button: gooey split timed from the recording, tuner and gates
- Head claude/contact-button-liquid, base claude/lucid-carson-u56t7v. Draft. Created 2026-11-09.
- Holds: site/js/contact-goo.js spring replaced by a back ease, tuner, verify scripts. Body: "Not done: Chadwick has not felt it yet. Stays a draft until he has tuned it". Superseded in part by #17.
- Rulings quoted: none.
- On main: NO. 517 commits not on main; a diff of site/js/contact-goo.js against main still shows 42 added and 11 removed lines, so the change is not on main.

### #13 Site build: plan, Phase 0 components, Phase 1 Collection and Home
- Head claude/lucid-carson-u56t7v, base main. Draft. Created 2026-11-08.
- Holds: SITE_BUILD_PLAN, Phase 0 tokens.css, grid.css, components.css and a component sheet, Phase 1 Collection and Home built from Figma. Draft until Phase 1 complete and he reviews each page.
- Rulings referenced, from PR text: "Phase 0 (approved 8 Nov)".
- On main: LIKELY YES in substance. 536 commits not on main by count, but site/css/tokens.css and scripts/verify-contact-goo.mjs are on main (reached main through the relaxed-ride-5mlbdu route in #57). The raw commit test says not on main.

### #11 Design system CS: first draft
- Head claude/design-system-cs-draft, base main. Draft. Created 2026-11-07.
- Holds: reference/design-system-cs/draft/ with FRAME.md, DRAFT.md (about 1,600 words), CLAIMS.md (23 claims), VERIFY.md, check-draft.mjs. Not approved; awaiting his review. Open: which two 2024 to 2025 build decisions he would defend first; whether he worked on Peer Connect on 21 Sep.
- Rulings quoted: none.
- On main: NO. 484 commits not on main; reference/design-system-cs/draft/DRAFT.md is not on main.

### #8 Going live: costs, domain move and review process
- Head claude/portfolio-deployment-costs-ne3wd7, base main. Draft. Created 2026-11-06.
- Holds: learn/going-live/ (three lessons, glossary, launch sheet, mission, resources, notes). Key finding: chadwickfenner.com is registered at Wix and expires 26 Nov 2026; recommends Porkbun by 14 Nov (about $11.81) and Vercel's free plan. No site or deploy change.
- Rulings quoted: none.
- On main: NO. 449 commits not on main; learn/going-live is not on main.

### #6 CS2: voice pass on sections 7, 8, 9 and 11 for Chadwick's read
- Head claude/busy-volta-7hv5my, base main. Draft. Created 2026-10-22.
- Holds: reference/cs2/draft/CS2-voice-pass-22oct.md (humanizer and no-ai-slop pass on old CS2 sections), HANDOFF.md rewritten. Section 9 block 3 left as is. Predates the 27 Aug restart and the 7 Nov review; likely stale.
- Rulings referenced, from PR text: "Built on his 22 Oct edits for 7, 8 and 11".
- On main: NO. 194 commits not on main; the voice pass file is not on main.

### #1 Implement the responsive homepage and make it canonical
- Head claude/optimistic-euler-q7025d, base codex/homepage-responsive (not on main; 21 commits not on main). Draft. Created 2026-09-13.
- Holds: older canonical homepage (site/index.html, styles.css, main.js) with compact, tablet and mobile composition and a full screen menu. Stale: the site has since been rebuilt from Figma frames.
- Rulings quoted: none. Open items in body are the MENU and CLOSE labels, footer button copy and LinkedIn URL.
- On main: NO. 19 commits not on main; site/styles.css is not on main.

## Open PRs holding work not on main (by the commit test)
#64, #63, #62, #61, #60, #58, #55, #54, #52, #51, #48, #47, #39, #30, #25, #19, #17, #15, #13 (see note), #11, #8, #6, #1.
On main: #41 only (0 commits). #13 shows 536 commits but its main files are on main, so treat it as merged in substance.

## Merged or closed since 20 Nov 2026
- #59 CS3 process in force: working file, CLAUDE.md route, copy guard on CS3 pages: merged 2026-11-28
- #40 Home: sync to Figma "Mondai home newest": merged 2026-11-28
- #57 Everything approved, onto main: merged 2026-11-28
- #27 Figma location registry: one home for where each live design is: closed, not merged, 2026-11-27 (his call, 27 Nov, per CLAUDE.md)
- #38 Start of week: shorter template descriptions, three lines at most: merged 2026-11-27
- #56 End bar without Explore more case studies, plus the review board: merged 2026-11-27
- #36 Framework headlines: three lines from 768 to 1159: merged 2026-11-27
- #37 Framework round 2: tablet images load under any folder, Rescheduling image renamed: merged 2026-11-27
- #24 Review previews: the real page at 390, 768 and 1440 in one published viewer: merged 2026-11-27
- #35 Start of week carousel at tablet: readable cards, scaling edge fade: merged 2026-11-27
- #53 Image check green: sharper laptop and capacity card, lighter Haven textures: merged 2026-11-26
- #46 Every section divider is Neutral/700: merged 2026-11-25
- #45 Link states lab, and LinkedIn and Resume hover like the nav: merged 2026-11-25
- #43 Framework page on a phone: audit and proposal for your yes: merged 2026-11-25
- #42 Home tablet: description and Learn more on one line under the image, wrapping at 24 px: merged 2026-11-25
- #44 Haven on a phone: hover, tap flash, quiz labels, journey flow, phone menu, ending cards and ending bar: merged 2026-11-25
- #50 Haven testing cards: Figma insight text and cards that hug their text: merged 2026-11-25
- #49 Haven journey flow: schedule a chat before the intro chat: merged 2026-11-25
- #34 Site cursor: dot that becomes Learn more over the work cards (preview): merged 2026-11-21
- #4 Design system CS readiness: research, library state and what to capture before the token publish: closed, not merged, 2026-11-21
- #9 Design system case study: reference board: closed, not merged, 2026-11-21
- #10 Design system CS: concept research, decision inventory and case study map: closed, not merged, 2026-11-21
- #32 Falling behind: his v4 Rollover row animates in with the section: merged 2026-11-21
- #31 Framework page: version audit and sync to his 20 Nov frame: merged 2026-11-21
- #29 Framework: Rescheduling popover gradient starts under the selected card: merged 2026-11-21
- #28 Framework page tablet: his four tablet frames built, merged with #26 and #32: merged 2026-11-21
- #26 Framework tablet round 4: Capacity card stays as at desktop: merged 2026-11-21
- #33 Framework page: Foundation diagram comes in Pathway by Pathway once it is on screen: merged 2026-11-21
- #23 Footer clock on tabular digits, Haven headings on text-wrap pretty, taste check as a build step: merged 2026-11-20

Note: many of these merged into claude/relaxed-ride-5mlbdu or claude/sharp-turing-jy21r2 and reached main together through #57 on 28 Nov.
