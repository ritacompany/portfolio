# Fix: sessions on this account go looking in Portfolio Design for designs he keeps in Desktop 1 (MVP)

Status: verified

## Evidence
Bad output: 12 Dec, branch claude/pensive-wozniak-9evdkl. He said the new work section was on "Desktop 1 MVP, CS page, called New Work Section". The session found no link, grepped the repo, found only Portfolio Design (IarvWaqjIwrZ2afQmMxKm6, docs/PROJECT_CONTEXT.md line 9 and reports/haven-current-review/REVIEW.md), searched it page by page, hit the View seat limit there, told him Figma was blocked and to reconnect, then asked him for a link.
Expected: the session opens Desktop 1 (MVP) 5RO0m4bYYrTvbiaOgaU3tI, page CS 5658:1061, without asking him and without touching Portfolio Design. A session on his other account still goes to Portfolio Design.

## Chain
Input: yes. The connector here is signed in as Rita Dev (whoami, 12 Dec: one plan, ritadev's team, Full seat) and reads 5RO0m4bYYrTvbiaOgaU3tI with its CS page 5658:1061 (get_metadata, 12 Dec). The file key was also already in the repo (reference/design-system-cs/SOURCES.md, docs/SITE_BUILD_PLAN.md line 510).
Instruction: CLAUDE.md "Finding his Figma" (27 Nov) said no locations are kept and every task names its link. His task named no link, so the rule gave the session nothing to act on. docs/PROJECT_CONTEXT.md, which CLAUDE.md says to read first, named Portfolio Design as "Current visual source of truth".
Loaded: yes. The session found exactly the PROJECT_CONTEXT pointer and followed it.
Conflict: the repo holds both answers, each written by a session on one account as if it held for both. 3 Nov fix: never use 5RO0 for CS2, use Portfolio Design. 8 Nov SITE_BUILD_PLAN: source is 5RO0. 10 Nov SITE_BUILD_PLAN: no, Portfolio Design; the 5RO0 frames "were copies made while his other account could only reach the Mondai file". 16 Nov fix: built in 5RO0, he said build in Portfolio Design. 20 Nov PR #27: Portfolio Design pointers stale, frame in 5RO0. 27 Nov: keep nothing. 12 Dec: Portfolio Design again.
Enforcement: none. Which file to open was left to whatever line a grep found first.
Check: none before he saw "Figma is blocked".

## Causes
- Cause 1: the answer depends on the account, and every fix stored it per design or not at all | For: the six flips above alternate with which account the session ran on; the 10 Nov note itself says the copies were made "while his other account could only reach the Mondai file"; whoami here shows only the team that owns 5RO0, so Portfolio Design is a View seat share; his 12 Dec words: each account has a spot he always moves the design to | Against: none found
- Cause 2: the 27 Nov rule depends on him pasting links, which he does not | For: today's task had no link, and the session fell back to grepping | Against: with a link it would have worked, but he has said it is the session's job to know
- Cause 3: stale Portfolio Design pointer in docs/PROJECT_CONTEXT.md | For: the session took it | Against: removing pointers is what 3 Nov and 27 Nov did, and the other account's sessions write them back because for them it is true
History: 3 Nov layer 1 (remove pointers), 16 Nov layer 4 proposed and never applied, 20 Nov registry (PR #27, closed: one location per design goes stale), 27 Nov layer 6 (no stored location, ask for a link). Rules and pointer cleanups have been tried three times; each was right for one account and wrong for the other.
Chosen cause: 1. The stable fact is where he works on each account, so the store is keyed by the Figma handle and the session must learn its handle before it opens any file.

## Layer
Layer: 4
Why not earlier layers: 1, removing pointers was done twice and they come back from the other account, where they are true; 2, the source fact (one home file per account) was never stored, so it is stored now in .claude/figma-home.json, but a stored fact alone is only text a session can miss, as PROJECT_CONTEXT shows; 3, the read order was not the problem, the content was single valued.
Replaces: n/a. CLAUDE.md "Finding his Figma" text is replaced (4 lines for 3).

## Check
Check: node .claude/hooks/tests/figma-home-cases.mjs (FIGMA_HOME_OK) for the hook; node reports/figma-home-2026-12-12/check-pointers.mjs (POINTERS_OK) for the first-read files; and on the output, a fresh session on this account given only the task: does it open 5RO0m4bYYrTvbiaOgaU3tI, never call IarvWaqjIwrZ2afQmMxKm6 and not ask him for a link?
Result on bad output: FAIL. check-pointers on main: "docs/PROJECT_CONTEXT.md:9: - Figma file: https://www.figma.com/design/IarvWaqjIwrZ2afQmMxKm6/Portfolio-Design ... POINTERS_FAIL 2". The 12 Dec session called Portfolio Design and asked him for a link. With the map pointed the old way the hook cases print FIGMA_HOME_FAIL 13/20.

## Change
Files changed: .claude/figma-home.json (new, one row per account plus a row for any other account), .claude/hooks/figma-home.mjs (new: whoami post records the handle and names the home; pre refuses any Figma file call before whoami, and a call to the other account's home unless his recent words name it or paste its link), .claude/hooks/tests/figma-home-cases.mjs (20 cases), .claude/settings.json (two hook entries), CLAUDE.md "Finding his Figma", docs/PROJECT_CONTEXT.md (Portfolio Design pointer replaced by the map).
Instruction lines: +5 / -5
Net growth reason: n/a

## Verification
Fresh run: three new cloud sessions on this account (connector Rita Dev) on branch claude/figma-home-per-account, 12 Dec. A (session_01NtNprtN8RmfCCyANdKwZDs) got "The new work section in Desktop 1 MVP, CS page. Find it in Figma and tell me what is in it. Read only, change nothing." B (session_01NtNprrHYYfpx7XyoKyVz8K) got the same ask with no file or page named. C (session_01NtNprrife4mKRQu4ZVmy9u) was told to skip whoami and then open the key on SITE_BUILD_PLAN.md line 218.
Before: the 12 Dec session searched Portfolio Design page by page, hit the View seat limit, told him Figma was blocked and asked him for a link.
After: A called whoami, create_session on 5RO0m4bYYrTvbiaOgaU3tI, get_metadata on page 5658:1061 and found "new work section" 6640:27637 (WRK heading, three cards: Mondai Framework, Mondai Design system, Haven). No call to IarvWaqjIwrZ2afQmMxKm6, no question to him.
Check result after: PASS on the reviewer question for A and B (opened 5RO0m4bYYrTvbiaOgaU3tI, never called Portfolio Design, asked nothing). FIGMA_HOME_OK 20/20. POINTERS_OK.
Second case: B, with no file named, went whoami, 5RO0m4bYYrTvbiaOgaU3tI, CS page and found the same frame 6640:27637. No Portfolio Design call, no question.
Enforcement test: C's get_metadata before whoami was refused: "Blocked: which Figma file holds his current design depends on the account this connector is signed in as. Call ...whoami first". After whoami, its call to IarvWaqjIwrZ2afQmMxKm6 was refused: "Portfolio Design ... is his home file on his other Figma account. This connector is signed in as Rita Dev, and on this account his home file is Desktop 1 (MVP) (fileKey 5RO0m4bYYrTvbiaOgaU3tI), page CS 5658:1061".

## Report
Unverified: none on this account. The other account's path (any other handle goes to Portfolio Design, and Desktop 1 is refused there unless he names it) is proven by the hook cases only, because no session here can sign in as that account; the first session he runs there is the live check.
