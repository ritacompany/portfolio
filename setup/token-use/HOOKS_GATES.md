# Gates: hooks right the first time

OWNS: .claude/hooks/**, .claude/settings.json, setup/token-use/HOOKS.md, setup/token-use/HOOKS_GATES.md, setup/token-use/harness-hooks-first-time.patch

Scope: every hook keeps its rule and its strictness; only when and how it speaks changes, so a first attempt complies and nothing is sent twice. Harness changes travel as a patch because this session has no push access to ritacompany/claude-harness.

- [ ] G1: the portfolio hook suites that passed before still pass
  CHECK: node .claude/hooks/tests/case-study-canvas-guard-cases.mjs | tail -1 && node .claude/hooks/tests/cost-guard-cases.mjs | tail -1 && node .claude/hooks/tests/cost-guard-stop-cases.mjs | tail -1 && node .claude/hooks/tests/figma-home-cases.mjs | tail -1 && node .claude/hooks/tests/site-review-gate-cases.mjs | tail -1 && python3 .claude/hooks/tests/question-box-cases.py | tail -1 && echo SUITES_ALL_RAN
  EXPECT: CASES_OK\nCOST_GUARD_CASES_PASS\nCOST_GUARD_STOP_CASES_PASS\nFIGMA_HOME_OK 20/20\nSITE_GATE_OK 29/29\n10 planted, 7 clean, 0 wrong\nSUITES_ALL_RAN

- [ ] G2: for every portfolio hook touched, a planted violation is still caught and the compliant first attempt passes with no block (unlazy, usage check, agent model, agent cap, process doc)
  CHECK: node .claude/hooks/tests/first-time-cases.mjs | tail -1
  EXPECT: FIRST_TIME_CASES_PASS

- [ ] G3: the harness suites pass with the patch applied, including new first-touch and brief cases
  CHECK: cd /home/user/ritacompany/claude-harness && node tests/kit-cases.mjs | tail -1 && node tests/kit-relay-cases.mjs | tail -1 && node tests/turn-check-cases.mjs | tail -1 && bash tests/run.sh 2>&1 | tail -1
  EXPECT: KIT CASES OK\nRELAY CASES OK\nTURN CASES OK\nHARNESS TESTS OK

- [ ] G4: the harness patch in this repo applies cleanly to the harness main branch
  CHECK: d=$(mktemp -d) && git clone -q -b main /home/user/ritacompany/claude-harness "$d/h" && cd "$d/h" && git apply --check /home/user/portfolio/setup/token-use/harness-hooks-first-time.patch && echo PATCH_APPLIES
  EXPECT: PATCH_APPLIES

- [ ] G5: HOOKS.md has a row for every hook wired in settings.json and every harness hook
  CHECK: node -e "const fs=require('fs');const t=fs.readFileSync('setup/token-use/HOOKS.md','utf8');const s=fs.readFileSync('.claude/settings.json','utf8');const names=[...new Set([...s.matchAll(/hooks\/([\w.-]+\.(?:mjs|sh|py))/g)].map(m=>m[1]).concat(['first-touch.mjs','brief.mjs','words.mjs','kit-relay.mjs','turn-check.mjs','unlazy-stop.sh','usage-guard.sh','auto-update.sh','portfolio-rules.md']))];const miss=names.filter(n=>!t.includes(n));if(miss.length){console.log('missing',miss);process.exit(1)}console.log('rows ok '+names.length)"
  EXPECT: rows ok

- [ ] G6: HOOKS.md says how the unlazy hook decides substantial, and has no em dash, en dash or double hyphen in prose
  CHECK: node -e "const t=require('fs').readFileSync('setup/token-use/HOOKS.md','utf8');if(!/## How the unlazy hook decides substantial/.test(t)){console.log('no section');process.exit(1)}const p=t.replace(/\x60[^\x60]*\x60/g,'');if(/[\u2013\u2014]|\s\u002d\u002d\s/.test(p)){console.log('dash');process.exit(1)}console.log('hooks doc ok')"
  EXPECT: hooks doc ok

- [ ] G7: branch claude/setup-hooks-first-time is pushed and matches local
  CHECK: git fetch -q origin claude/setup-hooks-first-time && test "$(git rev-parse HEAD)" = "$(git rev-parse origin/claude/setup-hooks-first-time)" && echo pushed-match
  EXPECT: pushed-match

- [ ] G8: draft PR open and the parent session messaged with the link and one line per hook changed
