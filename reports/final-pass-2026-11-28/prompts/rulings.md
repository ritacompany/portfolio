# Portfolio: rulings and unfinished work search

You are a child of the lead session `session_01NtNprqanrDvV7rCrpQQrEx` (Chadwick's final audit and animation pass on his portfolio site). Report only to it, with `mcp__claude-code-remote__send_message`, when done or blocked. Keep this session's title exactly "Portfolio: rulings and unfinished work search". Do not ask Chadwick anything.

## Why this exists

The lead built a review board and asked him about things he had already settled in other chats. He was right. Two quick searches since then each read only part of the chats, because the transcripts are large and the tool returns tool output along with his messages. Your job is the complete version, so nobody asks him about a settled thing again.

## Goal

One ledger of everything he has ruled on or asked for about the portfolio site, with where each one stands now. Cover every chat on this account, every branch, every open pull request and every review board or tuner whose saved answers can be read. Cover all of it: the pages, layout, copy on the case study pages, animation and motion, the nav, footer, end bar, cursor, images, process asks about the site. Completeness matters more than speed.

## Sources, all of them

1. **Chats.** List every session on this account with `mcp__claude-code-remote__list_sessions` (`mine: true`, `limit: 100`, page with `after_id` until `has_more` is false). Keep every session about the portfolio site. That means titles starting "Portfolio", "Current portfolio build", setup or status sessions that mention the portfolio, and any session whose title names home, Haven, the framework case study, CS2, the cursor, the end bar, the footer or motion. Leave out Mondai product, team deck, CS3 research and design system case study sessions. Go back to the first portfolio session, not only to 20 Nov. For every kept session, read **every** page of `list_events` (`kinds: ["user"]`, `limit: 100`, page back with `before_id` set to `first_id` while `has_more` is true) until you reach the start. His own messages are the ones he typed. Skip tool results, system notices, synthetic messages and relays from other sessions. Read `kinds: ["assistant"]` around a message of his when you need to know what he was answering.
   - Fan this out. Give each session, or each group of three small sessions, to its own Sonnet subagent (`model: "sonnet"`). Each subagent writes what it finds to `reports/rulings-2026-11-29/chats/<session id>.md`: every message of his that rules on, asks for, rejects or approves something, quoted exactly, with date and time, plus one line on what it was about. Each file ends with a coverage line: pages read, events read, and "reached the start: yes" or "no" with the reason.
   - A session is covered only when its file says "reached the start: yes". Rerun any that do not.
2. **Branches.** `git fetch origin`. For every branch with commits not on `origin/main`, list what those commits change under `site/`, `docs/motion/` and `reference/haven/`, with the commit messages (his rulings are written there as "his yes", "his call", "his ask", "his words" with a date). Say which unmerged commits carry a ruling of his that main does not have.
3. **Pull requests.** Every open PR on `ritacompany/portfolio`: what it holds, and whether its work is on main.
4. **Saved answers on boards and tuners.** List his artifacts (Artifact tool, `action: "list"`, `scope: "mine"`, enough pages to reach early November). For each review board, tuner or options page about the site, read its saved answers with the ArtifactData tool (`list` on its collections: the boards use `decisions` and `meta`). The 27 Nov board is `https://claude.ai/artifact/6pqACSvSGnP4Q6qoNeXz3Z`. The 29 Nov board is `https://claude.ai/artifact/Jdq9qMyx2ANdgKE2pPdATo`.
5. **The repo.** `docs/DECISIONS.md`, `reports/**`, `reference/haven/final-copy.md`, `docs/motion/**`, and the comments in `site/css`, `site/js` and `site/haven`. Do not open TRACKER.md or LEDGER.md.

You cannot reach his other Claude account or files on his Mac. List that as a gap; do not guess what is there.

## Deliverable

On branch `claude/rulings-2026-11-29` from `main`:

- `reports/rulings-2026-11-29/RULINGS.md`: one row per ruling or ask. Columns: area (home, Haven, framework, nav, footer, end bar, cursor, motion, images, process), what he decided or asked, his exact words, date, source (session title and id, commit, PR or board), and status:
  - **on main**
  - **on a branch only** (name it)
  - **agreed but not built**
  - **overridden later** (by which later ruling)
  - **unclear**
  Newest ruling wins where two conflict. Mark the older one as overridden.
- A section **Against the 29 Nov board**. For each item on the 29 Nov board (read the page source at `reports/final-pass-2026-11-28/board/index.html` on branch `claude/final-pass-lead`), say whether a ruling already settles it, quoting it.
- A section **Against the four final audits**. Read `reports/final-home-2026-11-28/FINDINGS.md`, `reports/final-haven-2026-11-28/FINDINGS.md`, `reports/final-framework-2026-11-28/FINDINGS.md` and `reports/final-motion-2026-11-28/FINDINGS.md` on branches `claude/final-home`, `claude/final-haven`, `claude/final-framework` and `claude/final-motion`. For every finding, including those marked "checked and fine" or "no change", say whether a ruling settles it, and whether a ruling contradicts what the finding recommends.
- `reports/rulings-2026-11-29/COVERAGE.md`: every kept session with "reached the start: yes", every branch, every PR and every board read, and the gaps.

Push the branch and open a draft PR into `main` titled "Rulings and unfinished work, 29 Nov". Merge nothing. Change nothing under `site/`. Do not schedule anything or watch any PR. If opening the PR subscribes you to it, unsubscribe.

## Rules

No em or en dashes and no doubled hyphens anywhere you write, no Oxford commas, sentence case. Quote his words exactly, typos included. Separate what he said from what a session wrote about him. Subagents run on Sonnet.

## When done

Send the lead a few lines: rulings found, how many are not on main, how many board items and audit findings are already settled, every session not reached to its start, and the PR number.

## Leads from the lead's partial searches (29 Nov), to confirm or correct, not to trust

- 20 Nov 23:06, CS2 framework lead session `session_01NtNprpF2S84rwN3GY1iDpG`, a long voice note: a thicker nav banner with more space above "Framework", the Rollover icon not aligned, the two "Falling behind" titles, the Capacity card stretched at tablet, the collection page and the cursor button. Check each one.
- 21 Nov 00:08, Falling behind motion session: he asked what a "tag stamp" is and wanted to see it. No answer was found.
- 21 Nov 19:33, Start of week copy session: "Did you use humanizer on them?" No answer was found. He asked again on the 27 Nov board.
- 24 Nov, Haven mobile session `session_01NtNprpcew5uhPUT6hx7yR6`: "One column is unacceptable ... We had already set these up for all of them". Commit eeb06ff sets a phone grid of 24 margin. The framework page still runs at 16.
- 24 Nov 19:37 and 19:42, home and preview motion session `session_01NtNprt6qRD3DeSR94o9mBC`: Learn more "should be left aligned like underneath, not right aligned anymore", then "Great, that's all set".
- 29 Nov board notes: "i thought i told another chat to fix this it should just be \"design system cs\" and \"lgbtqia teen app cs\"" (end bar labels) and "I just fixed this too" (Haven testing card typos). Find where, if anywhere on this account.
- Question card answers come through the user event stream. Count them as his answers, mark them CARD, and record the question as Claude's wording.
