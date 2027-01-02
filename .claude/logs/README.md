# Logs kept with the work

`agent-models.jsonl`: one line per Agent call that would run on the main model, written by `.claude/hooks/cs2-cost-guard.mjs`: time, model, Kind line, words matched, whether it was a fresh tester, pass or refuse and the reason. This repo is public, so the log never holds a description, brief text or session id. Chadwick audits labels from here. Commit it with the work.
