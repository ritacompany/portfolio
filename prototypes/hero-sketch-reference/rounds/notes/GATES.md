# Gates for style-term.md (written after the work, at the stop hook's request)
- [x] G1: no em dash, en dash or double hyphen in the note
  CHECK: node -e 'const t=require("fs").readFileSync("style-term.md","utf8");const h=String.fromCharCode(45);console.log([String.fromCharCode(8211),String.fromCharCode(8212),h+h].some(d=>t.includes(d))?"FAIL":"NODASH_OK")'
  EXPECT: NODASH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Library/Application Support/Claude/side-session-notes/local_0fd5fb7d-216a-4d8c-ade5-d17f2015d30e; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=a7c16f00179aadfbd6ee51dc306a0e060316f2439ef546e96768bf7536dd209e; output-bytes=10
- [x] G2: 5 to 10 numbered references and 3 backups with the tested search links
  CHECK: node -e 'const t=require("fs").readFileSync("style-term.md","utf8");const r=t.split("## References")[1].match(/^\d+\. /gm).length;const b=t.split("## Backups")[1].split("## Skip")[0].match(/q=[^)]+/g);console.log(r>=5&&r<=10&&b.length==3&&b[0]=="q=biotech%20flower%203d"?"COUNT_OK "+r:"FAIL")'
  EXPECT: COUNT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Library/Application Support/Claude/side-session-notes/local_0fd5fb7d-216a-4d8c-ade5-d17f2015d30e; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=c6020881469a1361e8551fc9825421c65bba32471c5f40789a492e2b9fdf02c4; output-bytes=11
- [x] G3: direct reference links load
  CHECK: node -e 'const t=require("fs").readFileSync("style-term.md","utf8");const u=t.match(/https:\/\/(i\.pinimg|everyday-practice)[^)]+/g);Promise.all(u.map(x=>fetch(x).then(r=>r.status))).then(s=>console.log(u.length==6&&s.every(c=>c==200)?"LINKS_OK":"FAIL "+s))'
  EXPECT: LINKS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Library/Application Support/Claude/side-session-notes/local_0fd5fb7d-216a-4d8c-ade5-d17f2015d30e; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=dd07c07105ad4fb9d10c707a7c0dde4d37535138c1ce5665f172a038ae2bdbce; output-bytes=9
