# Gates: hooks right the first time

OWNS: .claude/hooks/**, .claude/settings.json, setup/token-use/HOOKS.md, setup/token-use/HOOKS_GATES.md

Scope: every hook keeps its rule and its strictness; only when and how it speaks changes, so a first attempt complies and nothing is sent twice. Harness changes travel as a patch because this session has no push access to ritacompany/claude-harness.

- [x] G1: the portfolio hook suites that passed before still pass
  CHECK: node .claude/hooks/tests/case-study-canvas-guard-cases.mjs | tail -1 && node .claude/hooks/tests/cost-guard-cases.mjs | tail -1 && node .claude/hooks/tests/cost-guard-stop-cases.mjs | tail -1 && node .claude/hooks/tests/figma-home-cases.mjs | tail -1 && node .claude/hooks/tests/site-review-gate-cases.mjs | tail -1 && python3 .claude/hooks/tests/question-box-cases.py | tail -1 && echo SUITES_ALL_RAN
  EXPECT: /^CASES_OK\s+COST_GUARD_CASES_PASS\s+COST_GUARD_STOP_CASES_PASS\s+FIGMA_HOME_OK 20\/20\s+SITE_GATE_OK 29\/29\s+10 planted, 7 clean, 0 wrong\s+SUITES_ALL_RAN/
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=d94143696b37/16 entries; EXPECT=matched; output-sha256=750ce2374c6aeb5d4bc2d26dd67cf0ae8a4e175d4746d71442a03469ca4e9d0e; output-bytes=141

- [x] G2: for every portfolio hook touched, a planted violation is still caught and the compliant first attempt passes with no block (unlazy, usage check, agent model, agent cap, process doc)
  CHECK: node .claude/hooks/tests/first-time-cases.mjs | tail -1
  EXPECT: FIRST_TIME_CASES_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=d94143696b37/16 entries; EXPECT=matched; output-sha256=e337a8dc61bf7b88d9fdd93d1ac2c1611df2a49c21b899d5ac089ea5240d48fa; output-bytes=22

- [x] G3: the harness suites pass with the patch applied, including new first-touch and brief cases
  CHECK: cd /home/user/ritacompany/claude-harness && node tests/kit-cases.mjs | tail -1 && node tests/kit-relay-cases.mjs | tail -1 && node tests/turn-check-cases.mjs | tail -1 && bash tests/run.sh 2>&1 | tail -1
  EXPECT: /^KIT CASES OK\s+RELAY CASES OK\s+TURN CASES OK\s+HARNESS TESTS OK/
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=d94143696b37/16 entries; EXPECT=matched; output-sha256=7adc3e0038e39072284891c6c8cd70d00bf204114f0f6c748e85a8d2e4749404; output-bytes=59

- [x] G4: the harness kit change is on harness main: first-touch delivers on Read
  CHECK: d=$(mktemp -d) && git clone -q --depth 1 https://github.com/ritacompany/Claude-Harness "$d/h" && grep -q 'hookEventName: "PostToolUse", additionalContext: msg' "$d/h/kit/hooks/first-touch.mjs" && echo KIT_ON_MAIN
  EXPECT: KIT_ON_MAIN
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=516157d2309f/16 entries; EXPECT=matched; output-sha256=c8ae115fcdaa4bd26317222f3c255bf920b1d550b4160005fdff4ff45d5d28f4; output-bytes=12

- [x] G5: HOOKS.md has a row for every hook wired in settings.json and every harness hook
  CHECK: node -e "const fs=require('fs');const t=fs.readFileSync('setup/token-use/HOOKS.md','utf8');const s=fs.readFileSync('.claude/settings.json','utf8');const names=[...new Set([...s.matchAll(/hooks\/([\w.-]+\.(?:mjs|sh|py))/g)].map(m=>m[1]).concat(['first-touch.mjs','brief.mjs','words.mjs','kit-relay.mjs','turn-check.mjs','unlazy-stop.sh','usage-guard.sh','auto-update.sh','portfolio-rules.md']))];const miss=names.filter(n=>!t.includes(n));if(miss.length){console.log('missing',miss);process.exit(1)}console.log('rows ok '+names.length)"
  EXPECT: rows ok
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=d94143696b37/16 entries; EXPECT=matched; output-sha256=e12a4729c55a1103d2e7f1eddf7bbbeeeb72493ec1ff938bf8031d813cfab161; output-bytes=11

- [x] G6: HOOKS.md says how the unlazy hook decides substantial, and has no em dash, en dash or double hyphen in prose
  CHECK: node -e "const t=require('fs').readFileSync('setup/token-use/HOOKS.md','utf8');if(!/## How the unlazy hook decides substantial/.test(t)){console.log('no section');process.exit(1)}const p=t.replace(/\x60[^\x60]*\x60/g,'');if(/[\u2013\u2014]|\s\u002d\u002d\s/.test(p)){console.log('dash');process.exit(1)}console.log('hooks doc ok')"
  EXPECT: hooks doc ok
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=d94143696b37/16 entries; EXPECT=matched; output-sha256=4734a0b25b295d40aedb694e5d72078cb50b216fb4001c11c2df7fd9010de827; output-bytes=13

- [x] G7: branch claude/setup-hooks-first-time is pushed and matches local
  CHECK: git fetch -q origin claude/setup-hooks-first-time && test "$(git rev-parse HEAD)" = "$(git rev-parse origin/claude/setup-hooks-first-time)" && echo pushed-match
  EXPECT: pushed-match
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/setup/token-use; path=d94143696b37/16 entries; EXPECT=matched; output-sha256=772d840f6402c0ab04c0f6b6df696af1455c0e0442c6c3406f8717473a468666; output-bytes=13

- [x] G8: draft PR open and the parent session messaged with the link and one line per hook changed
  EVIDENCE: draft PR #129 stacked on #128; parent messaged 19 Dec (delivered)

- [x] G9: the agent model rule matches his personal CLAUDE.md and still refuses what it should: no model refused, Opus on mechanical work refused, a judgment agent on the main model passes, the count cap holds
  CHECK: node .claude/hooks/tests/first-time-cases.mjs | grep -cE "^ok   cost guard: (planted, a mechanical agent on Opus is still refused|planted, a judgment line does not excuse a missing model|a judgment agent on the main model goes through|planted, a fourth agent in a turn is still refused)"
  EXPECT: /^4\s*$/
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=16071d0031f1/16 entries; EXPECT=matched; output-sha256=7de1555df0c2700329e815b93b32c571c3ea54dc967b89e81ab73b9972b72d1d; output-bytes=2

- [x] G10: the Kind label is checked against the brief: real mislabelled mechanical briefs and a mixed brief are refused, honest critique and build briefs pass, main model calls are logged, earlier catches hold
  CHECK: node .claude/hooks/tests/first-time-cases.mjs | node -e "const t=require('fs').readFileSync(0,'utf8');const need=t.split('\n').filter(l=>/^(ok|FAIL) +(label check|cost guard)/.test(l));const bad=need.filter(l=>l.startsWith('FAIL'));console.log(need.length>=19&&!bad.length?'LABEL_CHECK_OK '+need.length:'LABEL_CHECK_BAD '+bad.join(';'))"
  EXPECT: LABEL_CHECK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=b1be2c42f4ce/16 entries; EXPECT=matched; output-sha256=a0164dab645c916b8a275ab57d3383467074f6a22272b2fc6dea881b5a1cf262; output-bytes=18

- [x] G11: the 21 Dec live test gaps are closed: an honest "make the" build brief passes, "make sure" does not count, a judgment word in the description cannot carry a brief, a mechanical word there still catches a mislabel
  CHECK: node .claude/hooks/tests/first-time-cases.mjs | node -e "const t=require('fs').readFileSync(0,'utf8');const names=['an honest build brief that says make passes','planted, make sure is not a request for work','planted, a judgment word in the description does not carry the brief','planted, a mechanical word in the description still catches a mislabel'];const ok=names.filter(n=>t.includes('ok   label check: '+n));console.log(ok.length===4&&/FIRST_TIME_CASES_PASS/.test(t)?'LIVE_GAPS_CLOSED':'LIVE_GAPS_OPEN '+ok.length)"
  EXPECT: LIVE_GAPS_CLOSED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0bbfdf2f1e14/16 entries; EXPECT=matched; output-sha256=a2719d64bad8268ae896d43799fc1625bedd569cd3fbdd4d85d002e755fa1f89; output-bytes=17

- [x] G12: the 2 Jan recheck clashes are fixed: the harness fresh tester prompt passes on the main model, it is refused with no model, and the public agent log holds no description or session id
  CHECK: node .claude/hooks/tests/first-time-cases.mjs | node -e "const t=require('fs').readFileSync(0,'utf8');const n=['the harness fresh tester prompt on the main model passes, with no Kind line','planted, the fresh tester prompt with no model is still refused','planted, the fresh tester line buried inside another brief does not excuse it','the public log holds no description, brief text or session id'];const ok=n.filter(x=>t.includes('ok   label check: '+x));console.log(ok.length===4&&/FIRST_TIME_CASES_PASS/.test(t)?'RECHECK_FIXED':'RECHECK_OPEN '+ok.length)"
  EXPECT: RECHECK_FIXED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=516157d2309f/16 entries; EXPECT=matched; output-sha256=f36a63fd6cbe9eaf4e357331342385f67f6ac852e3aba3076b2876911a52c3b3; output-bytes=14

