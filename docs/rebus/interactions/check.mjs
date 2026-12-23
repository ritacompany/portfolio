// node check.mjs <data|rest|use|smooth|keep|shots> . PAGE is the built page (default: built into the temp folder), KIT the harness starter.
import {readFileSync,mkdirSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {createServer} from 'node:http';import {createRequire} from 'node:module';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';import {tmpdir} from 'node:os';
const here=dirname(fileURLToPath(import.meta.url)),mode=process.argv[2],only=process.argv[3],D=JSON.parse(readFileSync(join(here,'alternatives.json'),'utf8')),ids=D.flatMap(b=>b.alts.map(a=>b.id+a.k)).filter(i=>!only||i===only||i.startsWith(only)&&!/^[A-H]$/.test(only)&&i.slice(0,-1)===only);
const bad=[],fail=m=>bad.push(m),done=(n,m)=>{if(bad.length){console.log(bad.join('\n'));process.exit(1)}console.log(`${n} ok: ${m}`)};
if(mode==='data'){
  const urls=new Set();
  if(D.length!==5)fail('not 5 boards');
  for(const b of D){if(b.alts.length!==(b.id==='51'?8:3))fail(b.id+' has the wrong count');if(!b.alts.some(a=>a.k===b.pick)||!b.why)fail(b.id+' has no pick');if(!b.alts.some(a=>a.click.startsWith('Nothing')))fail(b.id+' has no alternative without a click');
    for(const a of b.alts){for(const f of ['name','does','start','click','phone','still','src','url','took'])if(!a[f]&&!(a.url===null&&/^(src|url)$/.test(f)))fail(b.id+a.k+' lacks '+f);if(a.url===null)continue;if(!/^https:\/\/21st\.dev\/@/.test(a.url))fail(b.id+a.k+' link');if(urls.has(a.url)&&b.id+a.k!=='51F')fail('reused '+a.url);urls.add(a.url)}}
  const t=JSON.stringify(D);if(/[\u2013\u2014]|--/.test(t))fail('dash in copy');
  done('data',`${ids.length} alternatives, ${urls.size} different 21st components`);process.exit()
}
const req=createRequire(import.meta.url);let pw;for(const w of [undefined,'/opt/node22/lib/node_modules'])try{pw=req(w?req.resolve('playwright',{paths:[w]}):'playwright');break}catch{}
const kit=process.env.KIT||'/home/user/ritacompany/claude-harness/skills/tool-defaults/starter';let page=process.env.PAGE;
if(!page){page=join(tmpdir(),'rebus-interactions.html');execFileSync('node',[join(here,'build.mjs'),kit,page])}
// Served over http: Chromium can drop a file page's saved data on reload when the machine is busy.
const server=createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(readFileSync(page))}).listen(0);server.unref();await new Promise(r=>server.once('listening',r));
const url='http://localhost:'+server.address().port,br=await pw.chromium.launch();
const SIZES={d:[1440,900],t:[768,1024],m:[390,844]};
async function open(id,size,touch,opt={}){
  const ctx=await br.newContext({viewport:{width:SIZES[size][0],height:SIZES[size][1]},hasTouch:touch,isMobile:touch,reducedMotion:opt.calm?'reduce':'no-preference',deviceScaleFactor:opt.dpr||1});
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.addInitScript(([id,hide,phone])=>{if(!localStorage.getItem('rebus-interactions-v1'))localStorage.setItem('rebus-interactions-v1',JSON.stringify({at:id,panelHidden:hide,size:phone?'phone':'desk'}))},[id,!!opt.hide,!!opt.frame]);
  await p.goto(url);await p.waitForSelector('.bd',{timeout:6000});await p.waitForTimeout(opt.wait??250);
  if(touch){p.cdp=await ctx.newCDPSession(p);p.touch=async(type,pts)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y])=>({x,y}))})}
  p.frame=!!opt.frame;return p}
// What the board looks like as numbers: every moving thing's box, clip and colour.
const snap=p=>p.evaluate(()=>[...document.querySelectorAll('.bd *')].slice(0,700).map(e=>{const r=e.getBoundingClientRect(),b=document.querySelector('.bd').getBoundingClientRect(),s=getComputedStyle(e);return [r.left-b.left,r.top-b.top,r.width,r.height].map(v=>Math.round(v*2)/2).join()+s.clipPath.slice(0,60)+s.backgroundColor+s.backgroundImage.slice(0,60)+s.opacity+e.textContent.slice(0,14)}));
const diff=(a,b)=>{let n=Math.abs(a.length-b.length);for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])n++;return n};
const mid=(p,sel,i=0)=>p.evaluate(([sel,i])=>{const v=[...document.querySelectorAll('.bd '+sel)].map(e=>e.getBoundingClientRect()).filter(r=>r.top>150&&r.bottom<innerHeight-40&&r.width);const r=v[i]||v[0];return [Math.max(20,Math.min(innerWidth-20,r.left+r.width/2)),r.top+r.height/2]},[sel,i]);
const target={'51C':'.band','52bC':'.row','58C':'.x','58.5C':'.r','59C':'.s1'};
async function scrollBy(p,dy,touch){if(!touch){await p.mouse.move(p.frame?540:400,500);await p.mouse.wheel(0,dy)}else{let y=700;await p.touch('touchStart',[[190,y]]);for(let i=0;i<8;i++){y-=dy/8;await p.touch('touchMove',[[190,y]]);await p.waitForTimeout(16)}await p.touch('touchEnd',[])}}
// Uses an alternative the way a person would. Returns while it is still moving.
async function act(p,id,touch,k=1){
  if(/A$|51F/.test(id)){await p.waitForTimeout(700);return}
  if(id==='51B'||id==='58.5B'||(/51[DEGH]/.test(id)&&(touch||p.frame))){await scrollBy(p,id==='51B'?300:420,touch);await p.waitForTimeout(id==='51B'?60:350);return}
  if(/51[DEGH]/.test(id)){await p.mouse.move(300,250);await p.waitForTimeout(80);await p.mouse.move(420,700,{steps:20});await p.waitForTimeout(330);return}
  if(id==='52bB'||id==='58B'||id==='59B'){const w=p.viewportSize().width,x1=touch?w*.8:w*.55;if(p.frame){await p.mouse.move(400,400);await p.mouse.down();await p.mouse.move(640,520,{steps:14});p.held=true}else if(!touch){await p.mouse.move(120,300);await p.mouse.move(x1,520,{steps:14})}else{await p.touch('touchStart',[[60,400]]);for(let i=1;i<=10;i++){await p.touch('touchMove',[[60+(x1-60)*i/10,400+i]]);await p.waitForTimeout(16)}}await p.waitForTimeout(200);return}
  const [x,y]=await mid(p,target[id],1);
  if(id==='58C'||id==='51C'){const dx=(x>p.viewportSize().width/2?-1:1)*(touch?120:260),dy=id==='58C'?70:0;if(!touch){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y+dy,{steps:10})}else{await p.touch('touchStart',[[x,y]]);for(let i=1;i<=10;i++){await p.touch('touchMove',[[x+dx*i/10,y+dy*i/10]]);await p.waitForTimeout(16)}}await p.waitForTimeout(120);p.held=true;return}
  if(!touch)await p.mouse.click(x,y);else{await p.touch('touchStart',[[x,y]]);await p.touch('touchEnd',[])}await p.waitForTimeout(id==='59C'?1500:700)}
const release=async(p,touch)=>{if(p.held){if(touch)await p.touch('touchEnd',[]);else await p.mouse.up();p.held=false}};

if(mode==='rest'){
  const files={'51':'Bands','52b':'NamesDark','58':'ThingsLines','58.5':'Hybrid','59':'Stamps'},sel='.big,.nm,.t,.k,.tile,.ph,.ob,.x,.e,.two,.s1,.birds,.obj,.nav,.hd,.lab,.lc,.btns,.sd,.wm,.lg,.ft,.check,.mid';let n=0;
  const read=(root,skip)=>p=>p.evaluate(([root,sel])=>{const b=document.querySelector(root),o=b.getBoundingClientRect(),k=o.width/1440;return [...b.querySelectorAll(sel)].filter(e=>!e.closest('[aria-hidden]')).concat([...b.querySelectorAll('.grow')]).map(e=>{if(e.className==='grow'){const [t,x,m,l]=getComputedStyle(e).clipPath.match(/[\d.-]+/g).map(Number);return ['two',l,t,1440-l-x,b.offsetHeight-t-m]}const r=e.getBoundingClientRect();return [e.className.split(' ')[0],...[r.left-o.left,r.top-o.top,r.width,r.height].map(v=>v/k)]})},[root,sel]);
  for(const b of D){
    const ref=await br.newPage({viewport:{width:1440,height:900}}),f=w=>'data:font/woff2;base64,'+readFileSync(join(here,`fonts/satoshi-${w}.woff2`)).toString('base64');
    await ref.setContent(readFileSync(join(here,b.id==='58'?'boards':'../canvas/project',files[b.id]+'.dc.html'),'utf8').replace(/<script[\s\S]*?<\/script>/g,'').replace(/url\("\/_blob\/a7[^"]*"\)/,`url(${f(500)})`).replace(/url\("\/_blob\/17[^"]*"\)/,`url(${f(700)})`));await ref.evaluate(()=>document.fonts.ready);await ref.waitForTimeout(200);
    const R=await read('x-dc>div')(ref);
    for(const a of b.alts){const id=b.id+a.k;if(!ids.includes(id))continue;const p=await open(id,'d',false,{calm:/[AFH]/.test(a.k),hide:true,wait:500}),P=await read('.bd')(p);
      // Every word and picture on the canvas board has a match in the live one. Off screen spares do not count.
      for(const r of R){const vis=q=>[Math.max(0,q[1]),Math.min(1440,q[1]+q[3])];const [l,z]=vis(r);if(z-l<1||/51[FH]/.test(id)&&r[0]==='tile')continue;const hit=P.some(q=>{const [l2,z2]=vis(q);return q[0]===r[0]&&Math.abs(l-l2)<2&&Math.abs(z-z2)<2&&Math.abs(q[2]-r[2])<2&&Math.abs(q[4]-r[4])<2});n++;if(!hit)fail(`${id}: ${r[0]} at ${r.slice(1).map(Math.round)} has moved`)}
      await p.context().close()}
    await ref.close()}
  await br.close();done('rest',n+' words and pictures in place')}

if(mode==='use'){
  let n=0;const runs=[['d',false],['d',false,true],['t',false],['t',true],['m',true]];
  for(const id of ids)for(const [s,touch,frame] of runs){
    const p=await open(id,s,touch,{frame,wait:id==='59B'?2600:400}),tag=`${id} ${SIZES[s][0]} ${frame?'phone preview':touch?'touch':'mouse'}`;
    if(id==='59B')await p.waitForTimeout(1200);
    const a=await snap(p);if(/A$|51F/.test(id))await p.waitForTimeout(id==='52bA'?2300:900);await act(p,id,touch);const b=await snap(p),d=diff(a,b);n++;
    if(!d)fail(tag+': nothing changed');
    await release(p,touch);await p.waitForTimeout(id==='51C'?1900:300);
    if(id==='51C'){const off=await p.evaluate(()=>[...document.querySelectorAll('.bd .entry')].map(e=>{const w=[...e.querySelectorAll('.big')].map(x=>x.getBoundingClientRect().left);return Math.min(...w.map(Math.abs))}));if(off.some(x=>x>innerWidthGuess(s)))fail(tag+': a word did not land')}
    if(s==='m'){await p.evaluate(()=>scrollTo(0,260));await p.waitForTimeout(60);if(await p.evaluate(()=>Math.abs(document.querySelector('.bars').getBoundingClientRect().top))>1)fail(tag+': the bar scrolls away')}
    const over=await p.evaluate(()=>document.scrollingElement.scrollWidth-innerWidth);if(over>1)fail(tag+': scrolls sideways by '+over);
    if(p.errs.length)fail(tag+': '+p.errs[0]);await p.context().close()}
  // Less motion: left alone, nothing moves.
  for(const id of ids){const p=await open(id,'d',false,{calm:true,wait:600}),a=await snap(p);await p.waitForTimeout(1800);const d=diff(a,await snap(p));if(d)fail(`${id} moves by itself with less motion on (${d})`);
    if(target[id]){const [x,y]=await mid(p,target[id],1);await p.mouse.click(x,y);await p.waitForTimeout(150);if(!diff(a,await snap(p)))fail(id+': click does nothing with less motion on')}if(p.errs.length)fail(id+' calm: '+p.errs[0]);await p.context().close()}
  await br.close();done('use',`${n} runs with mouse and touch, ${ids.length} with less motion`)}
function innerWidthGuess(s){return SIZES[s][0]*.45}

if(mode==='smooth'){
  const rows=[];
  for(const id of ids){const p=await open(id,'d',false,{wait:id==='59B'?200:500});
    await p.evaluate(()=>{window.F=[];let l=0;const f=n=>{if(l)F.push(n-l);l=n;requestAnimationFrame(f)};requestAnimationFrame(f)});
    await act(p,id,false);await release(p,false);if(id==='51B'||id==='58.5B')for(let i=0;i<4;i++){await p.mouse.wheel(0,160);await p.waitForTimeout(120)}await p.waitForTimeout(1200);
    const F=(await p.evaluate(()=>F)).sort((a,b)=>a-b),q=x=>F[Math.floor(F.length*x)];rows.push(`${id} ${q(.5).toFixed(0)}/${q(.95).toFixed(0)}`);if(q(.5)>20||q(.95)>40)fail(`${id}: median ${q(.5).toFixed(1)} ms, worst 5% ${q(.95).toFixed(1)} ms`);await p.context().close()}
  await br.close();console.log(rows.join('  '));done('smooth','median and 95th frame in ms above')}

if(mode==='keep'){
  const p=await open('51A','d',false);await p.click('#fav');await p.fill('#note','Test note one');await p.click('h2');const seen=[];
  for(let i=0;i<20;i++){seen.push(await p.textContent('#where'));await p.keyboard.press('ArrowRight');await p.waitForTimeout(60)}
  if(new Set(seen).size!==20)fail('arrow keys reach '+new Set(seen).size);
  await p.keyboard.press('ArrowLeft');await p.waitForTimeout(80);const at=await p.textContent('#where');await p.reload();await p.waitForSelector('.bd');if(await p.textContent('#where')!==at)fail('view not kept');
  await p.keyboard.press('ArrowRight');if(await p.inputValue('#note')!=='Test note one')fail('note not kept');if(await p.getAttribute('#fav','aria-pressed')!=='true')fail('favourite not kept');
  await p.click('#sendBtn');const t=await p.textContent('#sendDialog pre');if(!/Board 51 Bands: favourite A/.test(t)||!/Test note one/.test(t))fail('send text wrong: '+t);await p.click('[data-close]');
  await p.click('[data-size=phone]');await p.waitForTimeout(200);if(!await p.$('.screen .bd.mob'))fail('phone preview missing');
  await br.close();done('keep','20 by arrow keys, favourite, note, view and send text')}

if(mode==='shots'){
  const out=process.env.OUT||join(tmpdir(),'rebus-shots');mkdirSync(out,{recursive:true});
  for(const id of ids)for(const [s,touch,frame] of [['d',false],['m',true],['d',false,true]]){const p=await open(id,s,touch,{frame,wait:id==='59B'?2400:300});if(id==='52bA')await p.waitForTimeout(0);await act(p,id,touch);await p.screenshot({path:join(out,`${id}-${frame?'p':s}.png`)});await p.context().close()}
  await br.close();console.log('shots in '+out)}
