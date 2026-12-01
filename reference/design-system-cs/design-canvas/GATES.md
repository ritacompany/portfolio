# CS3 on the Claude Design canvas (his ask, 1 Dec)

- [x] G1: Every artboard in the canvas index has its file written (hero plus the blocks, top down)
  CHECK: node -e "const fs=require('fs'),p='/tmp/claude-0/-home-user/0c3c3c35-e7f8-5372-817d-9a2f72f7d3c1/scratchpad/cs3dc/project/';const c=JSON.parse(fs.readFileSync(p+'canvas.json','utf8'));const b=Object.keys(c.boards);const miss=b.filter(f=>!fs.existsSync(p+f));console.log(b.length>=12&&!miss.length?'BOARDS_OK '+b.length:'MISSING '+miss.join(','))"
  EXPECT: BOARDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/design-canvas; path=d60fcf0c65ee/16 entries; EXPECT=matched; output-sha256=ac76aad17d20e6666d90c12271028fe856acffe51583ea18a6166982e7eb5258; output-bytes=13
- [ ] G2: The copy on every artboard passes the portfolio copy check (no dashes, no Oxford commas)
  CHECK: node -e "const fs=require('fs'),p='/tmp/claude-0/-home-user/0c3c3c35-e7f8-5372-817d-9a2f72f7d3c1/scratchpad/cs3dc/project/';let bad=[];for(const f of fs.readdirSync(p).filter(f=>f.endsWith('.dc.html'))){const t=fs.readFileSync(p+f,'utf8').replace(/<(script|style|helmet)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,' ');if(/[–—]| -- /.test(t))bad.push(f+' dash');if(/\w+, \w+(?: \w+)?, and \w+/.test(t))bad.push(f+' oxford')}console.log(bad.length?'BAD '+bad.join(';'):'COPY_OK')"
  EXPECT: COPY_OK
