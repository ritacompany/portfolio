# CS3 realign, pass 2: full context (his yes, 1 Dec)

- [ ] G1: CONTEXT.md holds the five parts: the system as he built it, the case study talks, his words, the concept and the outline, and what pass 1 missed
  CHECK: node -e "const t=require('fs').readFileSync('CONTEXT.md','utf8');const h=['## The system as he built it','## The case study talks','## His words','## The concept and the outline','## What pass 1 missed'];const m=h.filter(x=>!t.includes(x));console.log(m.length?'MISSING '+m.join(', '):'PARTS_OK')"
  EXPECT: PARTS_OK
- [ ] G2: The mondaihistory conversations were read, with a list of every one used
  CHECK: node -e "const t=require('fs').readFileSync('READ-LOG.md','utf8');const n=(t.match(/mondaihistory\/claude\/conversations\//g)||[]).length;console.log(n>=20?'READ_OK '+n:'TOO_FEW '+n)"
  EXPECT: READ_OK
- [ ] G3: An independent agent checked every quote in QUOTES-2.json and found none wrong
  CHECK: node -e "const t=require('fs').readFileSync('QUOTE-CHECK-2.md','utf8');console.log(/^WRONG: 0$/m.test(t)&&/^CHECKED: [1-9]/m.test(t)?'QUOTES_OK':'QUOTES_BAD')"
  EXPECT: QUOTES_OK
