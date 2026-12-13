const { chromium } = require('/home/user/portfolio/node_modules/playwright');
const grab=()=>{const out={};const els=[...document.querySelectorAll('main .t, main .para, main dd')].filter(e=>!e.querySelector('.para'));
els.forEach((e,i)=>{const r0=e.getBoundingClientRect();if(!r0.width)return;const tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const words=[];let n;while((n=tw.nextNode())){const re=/[^\s ]+/g;let m;while((m=re.exec(n.textContent))){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const rr=rg.getClientRects()[0];if(rr)words.push([m[0],Math.round(rr.top)])}}
const lines=[];for(const [wd,y] of words){const L=lines[lines.length-1];if(!L||Math.abs(y-L.y)>4)lines.push({y,ws:[wd]});else L.ws.push(wd)}
const sec=e.closest('section');out[i+' '+(sec?sec.getAttribute('aria-label'):'')+' '+(e.textContent.trim().slice(0,30))]=lines.map(l=>l.ws.join(' '))});
const secs=[...document.querySelectorAll('main > section')].map(s=>[s.getAttribute('aria-label'),Math.round(s.getBoundingClientRect().height)]);return {out,secs,H:document.documentElement.scrollHeight}};
(async()=>{const b=await chromium.launch();
for (const w of [390,768,834,1024,1150,1200,1366,1440]){const R={};for(const [k,u] of [['main','/mondai/framework/'],['fix','/dev/final-framework/fixes/']]){const p=await b.newPage({viewport:{width:w,height:900}});await p.emulateMedia({reducedMotion:'reduce'});await p.goto('http://localhost:4403'+u,{waitUntil:'networkidle'});R[k]=await p.evaluate(grab);await p.close();}
const ch=[];for(const key of Object.keys(R.main.out)){const a=R.main.out[key],c=R.fix.out[key];if(JSON.stringify(a)!==JSON.stringify(c)){ch.push(`  ${key.split(' ').slice(1,4).join(' ')}...: ${a.length}->${c.length} lines; last "${a[a.length-1].split(' ').slice(-3).join(' ')}" -> "${c[c.length-1].split(' ').slice(-3).join(' ')}"`)}}
const sh=R.main.secs.map((s,i)=>s[1]!==R.fix.secs[i][1]?`${s[0]} ${s[1]}->${R.fix.secs[i][1]}`:null).filter(Boolean);
console.log(`== ${w}: ${ch.length} blocks rebreak; section heights changed: ${sh.join(', ')||'none'}; page ${R.main.H}->${R.fix.H}`);ch.forEach(x=>console.log(x));}
await b.close();})();
