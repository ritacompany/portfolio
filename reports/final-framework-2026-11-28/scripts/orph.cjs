const { chromium } = require('/home/user/portfolio/node_modules/playwright');
(async()=>{const b=await chromium.launch();
for (const w of [390,768,1024,1150,1200,1440]){const p=await b.newPage({viewport:{width:w,height:900}});await p.emulateMedia({reducedMotion:'reduce'});
await p.goto('http://localhost:4403/mondai/framework/',{waitUntil:'networkidle'});
const r=await p.evaluate(()=>{const out=[];const els=[...document.querySelectorAll('main .t, main .para, main dd')].filter(e=>!e.querySelector('.para'));
for(const e of els){if(e.closest('[aria-hidden="true"]'))continue;const r0=e.getBoundingClientRect();if(!r0.width)continue;const tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const words=[];let n;while((n=tw.nextNode())){const re=/\S+/g;let m;while((m=re.exec(n.textContent))){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const rr=rg.getClientRects()[0];if(rr)words.push([m[0],Math.round(rr.top)])}}
const lines=[];for(const [wd,y] of words){const L=lines[lines.length-1];if(!L||Math.abs(y-L.y)>4)lines.push({y,ws:[wd]});else L.ws.push(wd)}
if(lines.length>=2&&lines[lines.length-1].ws.length===1){const sec=e.closest('section');out.push(`${sec?sec.getAttribute('aria-label'):'?'}: "...${lines[lines.length-2].ws.slice(-3).join(' ')} / ${lines[lines.length-1].ws[0]}" (${lines.length} lines, ${getComputedStyle(e).fontSize})`)}}return out});
console.log(`== ${w}: ${r.length}`);r.forEach(x=>console.log('  '+x));await p.close();}
await b.close();})();
