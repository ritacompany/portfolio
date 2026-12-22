#!/usr/bin/env python3
"""Search Chadwick's own record before a question reaches him.

Runs two ways:
  Stop hook: reads the last assistant reply; if it asks him something (the question box or a
  closing "?"), takes the question.
  PreToolUse hook on AskUserQuestion: takes the questions in the card.
It then searches every message he typed (.claude/harness/words/*.md) and the exported transcripts
(reference/**/transcript-*.md), plus the approved outline and its change log (asks/APPROVED.md,
asks/wave*/OUTLINE.md), for the question's rarer words. If one of his messages carries most
of them, it blocks and shows the matching passages, so the session answers from his record instead
of asking him again. Waiver, after reading the passages: a line "record: checked, <why they do not
settle it>" in the reply (Stop) or in a question's text (card).
Added 22 Dec 2026 (fixes/2026-12-22-asking-what-the-record-answers.md): new CS3 sessions asked him
what the outline and his messages already settled ("yes duh? how do you not know that?").
Exit 2 blocks with the reason on stderr; any read failure exits 0.
Test: python3 .claude/hooks/tests/record-before-asking-cases.py"""
import glob, json, math, os, re, sys

ROOT = os.environ.get("CLAUDE_PROJECT_DIR") or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STOP = set("""a about above after again all also am an and any are as at be because been before being below between both
but by can could did do does doing done down during each few for from further had has have having he her here hers him his
how i if in into is it its itself just let like me more most my no nor not now of off on once only or other our ours out over
own same she should so some such than that the their them then there these they this those through to too under until up
very was we were what when where which while who whom why will with would you your yours yes go get got make made want need
use keep still one two three new right now way thing things really just also okay should shall maybe much many back stay
read means mean says said call why matters pick case study section sections page""".split())

def words(s):
    return [w for w in re.findall(r"[a-z][a-z']{3,}", s.lower()) if w not in STOP]

def his_messages():
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, ".claude/harness/words/*.md"))):
        for part in re.split(r"\n## ", open(f, encoding="utf-8", errors="ignore").read())[1:]:
            head, _, body = part.partition("\n")
            cut = os.environ.get("RECORD_BEFORE")   # tests only: ignore messages from this date on
            stamp = re.search(r"\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?", head)
            if cut and stamp and stamp.group(0) >= cut: continue
            if body.strip(): out.append((os.path.relpath(f, ROOT) + " | " + head.strip()[:60], body))
    for f in sorted(glob.glob(os.path.join(ROOT, "reference/**/transcript-*.md"), recursive=True)):
        for part in re.split(r"\n## (?=[^\n]*Chadwick)", open(f, encoding="utf-8", errors="ignore").read())[1:]:
            head, _, rest = part.partition("\n")
            body = re.split(r"\n\*\*[^\n]*Assistant:\*\*|\n## ", rest)[0]
            if body.strip(): out.append((os.path.relpath(f, ROOT) + " | " + head.strip()[:40], body))
    # The approved record: the outline he said yes to and every change he made to it, by paragraph.
    for pat in ("reference/*/asks/APPROVED.md", "reference/*/asks/wave*/OUTLINE.md"):
        for f in sorted(glob.glob(os.path.join(ROOT, pat))):
            for i, para in enumerate(re.split(r"\n\s*\n", open(f, encoding="utf-8", errors="ignore").read())):
                if len(para) > 60: out.append((os.path.relpath(f, ROOT) + f" | paragraph {i + 1}", para))
    return out

def search(question, msgs):
    q = sorted(set(words(question)))
    if len(q) < 2 or not msgs: return []
    sets = [set(words(b)) for _, b in msgs]
    n = len(sets)
    idf = {w: math.log((n + 1) / (1 + sum(w in s for s in sets))) + 0.1 for w in q}
    total = sum(idf.values())
    hits = []
    for (src, body), s in zip(msgs, sets):
        got = [w for w in q if w in s]
        score = sum(idf[w] for w in got)
        if len(got) >= 2 and score >= 0.5 * total:
            hits.append((score, src, body, got))
    hits.sort(key=lambda h: -h[0])
    return hits[:3]

def excerpt(body, got):
    b = re.sub(r"\s+", " ", body)
    i = min([m.start() for w in got for m in [re.search(re.escape(w), b.lower())] if m] or [0])
    return b[max(0, i - 120): i + 280]

def last_reply(path):
    text = ""
    for l in open(path, encoding="utf-8", errors="ignore"):
        try: r = json.loads(l)
        except Exception: continue
        if r.get("type") != "assistant" or r.get("isSidechain"): continue
        for b in (r.get("message") or {}).get("content") or []:
            if isinstance(b, dict) and b.get("type") == "text" and b.get("text", "").strip(): text = b["text"]
    return text

def question_of(reply):
    lines = [re.sub(r"[*_`]", "", l.strip()) for l in reply.strip().splitlines() if l.strip()]
    for l in lines:
        m = re.match(r">?\s*your call\s*:\s*(.+)", l, re.I)
        if m: return m.group(1)
    body = [l for l in lines if not re.match(r"^\[.*\]$", l)]
    if body and body[-1].rstrip().endswith("?"): return body[-1]
    return ""

def main():
    try: data = json.load(sys.stdin)
    except Exception: data = {}
    if len(sys.argv) > 2 and sys.argv[1] == "--question":
        qs, waived = [sys.argv[2]], False
    elif data.get("tool_name") == "AskUserQuestion":
        items = (data.get("tool_input") or {}).get("questions") or []
        qs = [i.get("question", "") for i in items]
        waived = any(re.search(r"record:\s*checked", json.dumps(i), re.I) for i in items)
    else:
        try: reply = last_reply(data.get("transcript_path", ""))
        except Exception: return 0
        qs, waived = [question_of(reply)], bool(re.search(r"record:\s*checked", reply, re.I))
    if waived: return 0
    try: msgs = his_messages()
    except Exception: return 0
    found = []
    for q in qs:
        for score, src, body, got in search(q, msgs):
            found.append(f"- {src} (matched: {', '.join(got)}): \"{excerpt(body, got)}\"")
    if not found: return 0
    print("BLOCKED by .claude/hooks/record-before-asking.py: Chadwick's own record may already answer this question. "
          "Read these passages and answer from them instead of asking:\n" + "\n".join(found[:5]) +
          "\nIf they truly do not settle it, keep the question and add a line 'record: checked, <why they do not settle it>'.",
          file=sys.stderr)
    return 2

if __name__ == "__main__": sys.exit(main())
