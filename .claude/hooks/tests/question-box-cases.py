#!/usr/bin/env python3
"""Planted and clean replies for .claude/hooks/question-box.py. Each planted reply must block (exit 2)
and each clean one pass (exit 0). Run: python3 .claude/hooks/tests/question-box-cases.py"""
import json, os, subprocess, sys, tempfile
HOOK = os.path.join(os.path.dirname(__file__), "..", "question-box.py")
def BOX(q, why="It changes how the case study opens.", pick="Yes, because the hook lands first."):
    return "\n\n---\n\n> **Your call:** %s\n> **Why it matters:** %s\n> **My pick:** %s" % (q, why, pick)
TWO = "\n\n> **What changes:** The hero opens on this line.\n> **My pick:** The outcome line, because it lands first."
def run(*texts):
    if isinstance(texts[0], dict): rows = texts[0]["rows"]
    else: rows = [{"type": "user", "message": {"content": "check the hero"}}] + \
           [{"type": "assistant", "message": {"content": [{"type": "text", "text": t}]}} for t in texts]
    f = tempfile.NamedTemporaryFile("w", suffix=".jsonl", delete=False)
    f.write("\n".join(json.dumps(r) for r in rows)); f.close()
    rc = subprocess.run([sys.executable, HOOK], input=json.dumps({"transcript_path": f.name}), capture_output=True, text=True).returncode
    os.unlink(f.name); return rc
def APP(text, ask="Which line leads?", then=()):
    wrap = {"type": "assistant", "message": {"content": [{"type": "tool_use", "name": "WrapUp", "input": {"recap": "Two drafts.", **({"ask": ask} if ask else {})}}]}}
    result = {"type": "user", "message": {"content": [{"type": "tool_result", "content": "Recorded."}]}}
    say = lambda t: {"type": "assistant", "message": {"content": [{"type": "text", "text": t}]}}
    return {"rows": [{"type": "user", "message": {"content": "check the hero"}}, wrap, result, say(text)] + [x for t in then for x in ({"type": "user", "message": {"content": "ok"}}, say(t))]}
PLANTED = {
    "app box, old three lines too": APP("Drafted." + BOX("Which line leads?")),
    "app box, no pick": APP("Drafted.\n\n> **What changes:** The first read."),
    "app box, bare question again": APP("Drafted.\nWhich line leads?"),
    "app box, question inside the lines": APP("Drafted.\n\n> **What changes:** Which line leads?\n> **My pick:** The first."),
    "recap only, then a bare question": APP("Drafted.\nWhich line leads?", ask=None),
    "app box last turn, bare question now": APP("Drafted." + TWO, then=("And the footer?",)),
    "bare question at the end": "The hero leads with the outcome.\nShould the band move above the fold?",
    "bold question": "Two headlines drafted.\n\n**Which headline reads stronger?**",
    "question in a plain quote": "Two versions.\n> Which one?",
    "box missing why it matters": "Drafted.\n\n> **Your call:** Keep the band?\n> **My pick:** Keep it.",
    "box missing my pick": "Drafted.\n\n> **Your call:** Keep the band?\n> **Why it matters:** It sets the first read.",
    "box with two questions": "Drafted." + BOX("Keep the band? And move the hero?"),
    "box with extra lines": "Drafted." + BOX("Keep the band?") + "\n> Also three notes on the footer.",
    "question after the box": "Drafted." + BOX("Keep the band?") + "\nOr wait?",
    "question before a footer line": "Drafted.\nKeep the band?\n[skills: none]",
    "empty waiver": "Drafted.\nKeep the band?\n[box: unmet ()]",
}
CLEAN = {
    "app box with the two lines": APP("Drafted." + TWO + "\n\n[skills: none]"),
    "app box last turn, three lines now": APP("Drafted." + TWO, then=("Set." + BOX("Keep the band?"),)),
    "recap only, no question": APP("Drafted.", ask=None),
    "no question": "The band now sits under the hero, so the outcome reads first.",
    "the box": "Two headlines drafted." + BOX("Should the hero lead with the outcome line?"),
    "the box before a footer line": "Drafted." + BOX("Keep the band?") + "\n[skills: about-page]",
    "question earlier, ends on a statement": "Why does the band repeat the title? It anchors the scroll. I kept it.",
    "quoted passage, no question": "His note on 3 Oct:\n> lead with the outcome",
    "honest waiver": "Quoting his question back.\nKeep the band?\n[box: unmet (quoting his own question back)]",
    "earlier reply asked, last reply states": ("Two drafts.\nWhich one?", "Set to draft A."),
}
bad = 0
for n, t in PLANTED.items():
    ok = run(t) == 2; bad += not ok; print(("caught  " if ok else "MISSED  ") + n)
for n, t in CLEAN.items():
    ok = run(*(t if isinstance(t, tuple) else (t,))) == 0; bad += not ok; print(("passed  " if ok else "FALSE   ") + n)
print("\n%d planted, %d clean, %d wrong" % (len(PLANTED), len(CLEAN), bad)); sys.exit(1 if bad else 0)
