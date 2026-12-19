# Gates: token use findings

OWNS: setup/token-use/**

Scope: measured findings and a ranked set of changes on why sessions fill context and slow down, written, published, pushed with a draft PR and reported to the parent session.

- [x] G1: FINDINGS.md has the measured table, the injected text sizes, the why, the ranked changes and a measured versus inferred split
  CHECK: node -e "const t=require('fs').readFileSync('setup/token-use/FINDINGS.md','utf8');const need=['## What was measured','## What is injected automatically','## Why a turn gets slower','## Changes, ranked','## Measured versus inferred'];const miss=need.filter(h=>!t.includes(h));if(miss.length){console.log('missing',miss);process.exit(1)}console.log('sections ok')"
  EXPECT: sections ok
  EVIDENCE: sections ok, exit 0, 19 Dec

- [x] G2: no em dash, en dash or double hyphen in FINDINGS.md prose
  CHECK: node -e "const t=require('fs').readFileSync('setup/token-use/FINDINGS.md','utf8').replace(/`[^`]*`/g,'');if(/[\u2013\u2014]|\s\u002d\u002d\s/.test(t)){console.log('dash found');process.exit(1)}console.log('dashes clean')"
  EXPECT: dashes clean
  EVIDENCE: dashes clean, exit 0, 19 Dec

- [x] G3: branch claude/setup-token-use is pushed and matches local
  CHECK: git fetch -q origin claude/setup-token-use && test "$(git rev-parse HEAD)" = "$(git rev-parse origin/claude/setup-token-use)" && echo pushed-match
  EXPECT: pushed-match
  EVIDENCE: pushed-match, exit 0, 19 Dec

- [x] G4: draft PR open, private page published, parent messaged with link and top three changes
  EVIDENCE: draft PR #128; page https://claude.ai/artifact/Py4t4n8FNC7n3w9Kr6w3MV; parent messaged 19 Dec
