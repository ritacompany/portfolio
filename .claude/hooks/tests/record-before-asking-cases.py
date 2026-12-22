#!/usr/bin/env python3
"""Cases for record-before-asking.py, against the record as it stood before 22 Dec 19:00 UTC."""
import os, subprocess, sys
H = os.path.join(os.path.dirname(__file__), "..", "record-before-asking.py")
cases = [
  ("Should the harness get its own section again, right after setting it up?", 2),
  ("When a design lead closes this case study, what is the one thing they should remember about you?", 2),
  ("The four problem cards used to tie the whole page together, and they're gone. What should tie it together now?", 2),
  ("Should I export this transcript to a private gist instead of the repo?", 0),
  ("Do you want the onboarding checklist in Notion?", 0),
]
env = dict(os.environ, RECORD_BEFORE="2026-12-22T19")
bad = 0
for q, want in cases:
    got = subprocess.run([sys.executable, H, "--question", q], env=env, stdin=subprocess.DEVNULL, capture_output=True).returncode
    ok = got == want; bad += not ok
    print(("ok  " if ok else "FAIL"), want, got, q)
print("CASES OK" if not bad else f"CASES FAIL {bad}")
