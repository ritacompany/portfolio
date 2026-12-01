# CS3 realign: deep analysis gates (his ask, 30 Nov)

- [x] G1: ANALYSIS.md holds the five parts he needs: his words on the concept, where the plot was lost, the concept restated, the outline from it, and what this lead got wrong
  CHECK: node -e "const t=require('fs').readFileSync('ANALYSIS.md','utf8');const h=['## His words','## Where the plot was lost','## The concept','## The outline','## What the last lead got wrong'];const miss=h.filter(x=>!t.includes(x));console.log(miss.length?'MISSING '+miss.join(', '):'PARTS_OK')"
  EXPECT: PARTS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/realign; path=778bb568479e/16 entries; EXPECT=matched; output-sha256=d6f4fc10d30e08a56d843d1c561a33ef57ae62339406e9e514061b5b2da3ef83; output-bytes=9
- [x] G2: Every quote of his in ANALYSIS.md carries a source (session and message id, or file and line)
  CHECK: node -e "const t=require('fs').readFileSync('ANALYSIS.md','utf8').split('\n');const q=t.filter(l=>/^> /.test(l));const bad=q.filter(l=>!/(session_|uuid|\.md:?\d*|commit|[0-9a-f]{7})/.test(l));console.log(q.length&&!bad.length?'SOURCED_OK '+q.length:'UNSOURCED '+bad.length+' of '+q.length)"
  EXPECT: SOURCED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/realign; path=778bb568479e/16 entries; EXPECT=matched; output-sha256=d2ad55652ddb064218fd01bfb0efd806a70fc9fc9430a66140238dd07c9e1469; output-bytes=14
- [x] G3: An independent agent checked every quote against its source and found none wrong
  CHECK: node -e "const t=require('fs').readFileSync('QUOTE-CHECK.md','utf8');console.log(/^WRONG: 0$/m.test(t)&&/^CHECKED: [1-9]/m.test(t)?'QUOTES_OK':'QUOTES_BAD')"
  EXPECT: QUOTES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/realign; path=778bb568479e/16 entries; EXPECT=matched; output-sha256=7755e0d79bee65b726bf7d65d9848a751c3c6ea2b239edd0bed6d956a464479b; output-bytes=10
- [x] G4: The analysis is on the remote CS3 branch
  CHECK: cd ../../.. && git fetch -q origin claude/busy-hawking-pf14c4 && test "$(git rev-parse HEAD:reference/design-system-cs/realign/ANALYSIS.md)" = "$(git rev-parse origin/claude/busy-hawking-pf14c4:reference/design-system-cs/realign/ANALYSIS.md)" && echo PUSHED_OK
  EXPECT: PUSHED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/realign; path=778bb568479e/16 entries; EXPECT=matched; output-sha256=e495d43a6efbc67041a8c877da1066334801d1f74ebf999085b82e6be0d3bd52; output-bytes=10
