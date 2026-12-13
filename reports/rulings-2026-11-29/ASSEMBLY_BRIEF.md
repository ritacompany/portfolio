# Brief for each area assembler

You build one part of RULINGS.md: every ruling or ask of Chadwick's about the portfolio site in your
areas, with where each stands now. Work in /home/user/portfolio. Do not change the checked out branch,
do not commit, do not touch site/. Keep helper scripts in your own folder outside the repo.

## Inputs

- `reports/rulings-2026-11-29/chats/*.md`: one file per chat. Rows look like
  `- <date time> · <area> · "<his words>" · <what it was about> [CARD] [BOARD] [RELAYED]`.
  Take every row whose area is yours. Also scan rows marked other, process or with a missing area for
  ones that belong to your areas. The file's first lines give the session title and id.
- `reports/rulings-2026-11-29/sources/repo.md`: rulings recorded in the repo, tagged HIS WORDS or
  SESSION SUMMARY.
- `reports/rulings-2026-11-29/sources/boards.md`: saved answers on review boards (may still be in
  progress; use it if present).
- `reports/rulings-2026-11-29/sources/prs.md` and `sources/branches.md` (branches.md is large: grep it
  for your topics, do not read it whole).

## Rules

1. One row per distinct ruling or ask. Merge duplicates of the same ask (keep the earliest date as
   "first asked" in the words column only if useful; the date column is the date of the words you quote).
2. RELAYED rows are not his words. Use one only when no row of his own covers the ask, and say
   "relayed by a session" in the words column.
3. Quote him exactly, typos kept. CARD means he picked an option in a question card: quote the option
   and note "(card)". BOARD means a saved board answer: quote it and note "(board)".
4. Status, decided by checking the real thing, not the story:
   - **on main**: the change is in `origin/main` now. Check with `git show origin/main:<file>` or
     `git grep <distinctive value> origin/main -- site/`. Name the file and the value you found.
   - **on a branch only**: the change exists on a branch or open PR but not on main. Name the branch
     or PR and what you found there.
   - **agreed but not built**: he ruled or asked, and no branch or main has it.
   - **overridden later**: a later ruling of his replaced it. Name the later ruling's date.
   - **unclear**: you could not decide. Say what you checked.
   Newest ruling wins when two conflict. Mark the older one overridden.
   A pure process ask (how sessions should work) is on main when the repo's rules or hooks hold it;
   otherwise agreed but not built, unless it was a one off that was done in its chat (then "done in
   chat" in the evidence column, status on main is wrong; use unclear only if you cannot tell).
5. No em or en dashes and no doubled hyphens in your own words. No Oxford commas. Sentence case.
   Inside table cells replace any `|` in his words with `/`.

## Output

Write `reports/rulings-2026-11-29/parts/<your part>.md` containing only a Markdown table with this
header, newest first within each area:

| Area | What he decided or asked | His exact words | Date | Source | Status | Evidence |
|---|---|---|---|---|---|---|

Source is the session title and id, or the commit, PR or board. Evidence is the file and value checked,
or the branch, or the later ruling. Then, below the table, a short list headed "Unclear and why".

Reply with the row count per status.
