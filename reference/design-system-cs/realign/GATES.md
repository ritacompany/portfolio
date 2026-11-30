# CS3 realign: deep analysis gates (his ask, 30 Nov)

- [ ] G1: ANALYSIS.md holds the five parts he needs: his words on the concept, where the plot was lost, the concept restated, the outline from it, and what this lead got wrong
  CHECK: node -e "const t=require('fs').readFileSync('ANALYSIS.md','utf8');const h=['## His words','## Where the plot was lost','## The concept','## The outline','## What the last lead got wrong'];const miss=h.filter(x=>!t.includes(x));console.log(miss.length?'MISSING '+miss.join(', '):'PARTS_OK')"
  EXPECT: PARTS_OK
- [ ] G2: Every quote of his in ANALYSIS.md carries a source (session and message id, or file and line)
  CHECK: node -e "const t=require('fs').readFileSync('ANALYSIS.md','utf8').split('\n');const q=t.filter(l=>/^> /.test(l));const bad=q.filter(l=>!/(session_|uuid|\.md:?\d*|commit|[0-9a-f]{7})/.test(l));console.log(q.length&&!bad.length?'SOURCED_OK '+q.length:'UNSOURCED '+bad.length+' of '+q.length)"
  EXPECT: SOURCED_OK
- [ ] G3: An independent agent checked every quote against its source and found none wrong
  CHECK: node -e "const t=require('fs').readFileSync('QUOTE-CHECK.md','utf8');console.log(/^WRONG: 0$/m.test(t)&&/^CHECKED: [1-9]/m.test(t)?'QUOTES_OK':'QUOTES_BAD')"
  EXPECT: QUOTES_OK
- [ ] G4: The analysis is on the remote CS3 branch
  CHECK: cd ../../.. && git fetch -q origin claude/busy-hawking-pf14c4 && test "$(git rev-parse HEAD:reference/design-system-cs/realign/ANALYSIS.md)" = "$(git rev-parse origin/claude/busy-hawking-pf14c4:reference/design-system-cs/realign/ANALYSIS.md)" && echo PUSHED_OK
  EXPECT: PUSHED_OK
