# Brief for each chat reader

You read one or more Claude Code sessions on Chadwick's account and pull out every message of his that
rules on, asks for, rejects or approves something about his portfolio site or its case study pages.

## How to read a session

1. Load the tool: ToolSearch with query `select:mcp__claude-code-remote__list_events` if it is not already
   callable.
2. Call `mcp__claude-code-remote__list_events` with `session_id`, `kinds: ["user"]`, `limit: 100`.
   With no cursor it returns the NEWEST page. While `has_more` is true, call again with
   `before_id` set to the `first_id` of the page you hold. Keep going until `has_more` is false.
   That is "reached the start". Count pages and events as you go.
3. His own messages are the ones he typed. Skip tool results (content that is a tool_result), system
   notices, synthetic messages, hook output, `<system-reminder>` text and messages relayed from other
   sessions (they arrive marked as sent by another session, or start with a brief written by Claude).
   The first message of a child session is usually a brief written by a lead Claude session: that is
   NOT his words. Record it only as context ("brief from lead said ...") if it quotes him, and mark it
   RELAYED.
4. Question card answers (AskUserQuestion results) come back in the user stream as tool results with
   his chosen option or notes. Count those as his answers: mark them CARD, quote the option he picked
   and any notes exactly, and give the question in Claude's wording.
5. When you need to know what a short message ("yes", "do it", "1 and 3") was answering, read
   `kinds: ["assistant"]` events near it (page with before_id / after_id) and give one line of context.
6. If a page fails or the tool errors, retry once. If it still fails, say so in the coverage line.

## What to write

Write one file per session to `/home/user/portfolio/reports/rulings-2026-11-29/chats/<session id>.md`:

```
# <session title>
Session: <id> · created <date>

## Rulings and asks
- <YYYY-MM-DD HH:MM UTC> · <area> · "<his exact words, typos kept>" · <one line: what it was about,
  and what it answered if it was short> [CARD] [RELAYED] where they apply
...

## Other things he said that matter (optional)
...

Coverage: pages read N, events read N, reached the start: yes
```

Area is one of: home, Haven, framework, nav, footer, end bar, cursor, motion, images, process, other.
Use "other" for anything about the portfolio that fits none (domain, hosting, CS1 copy, about page).

Quote him exactly. Do not fix spelling. Do not paraphrase inside the quotes. Long voice notes: quote the
whole relevant passage, and split it into one row per distinct ask, each row quoting its own part.
If a session has nothing of his about the portfolio site, still write the file with "None" under
Rulings and the coverage line.

Do not write anything else, do not commit, do not touch any other file. No em or en dashes and no
doubled hyphens in what you write (his quotes stay as he typed them). Reply to me with only the
coverage line for each session and the count of rows.
