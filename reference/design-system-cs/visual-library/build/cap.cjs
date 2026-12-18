const { chromium } = require('playwright'); const fs=require('fs');
const OUT=process.argv[2]; const pages=JSON.parse(fs.readFileSync('pages.json')).filter(p=>process.argv.length<4||process.argv.slice(3).includes(p[0]));
const UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
(async()=>{const b=await chromium.launch();
await Promise.all([0,1,2,3].map(async w=>{for(let k=w;k<pages.length;k+=4){const [id,url]=pages[k];const dir=`${OUT}/${id}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const ctx=await b.newContext({viewport:{width:1440,height:1000},userAgent:UA});const p=await ctx.newPage();
 try{const r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(4000);
  let H=await p.evaluate(()=>document.documentElement.scrollHeight);
  for(let y=0;y<H;y+=600){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(300);H=await p.evaluate(()=>document.documentElement.scrollHeight);}
  await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(2000);
  await p.evaluate(()=>{document.querySelectorAll('[role=dialog],[aria-modal=true]').forEach(e=>e.style.setProperty('display','none','important'));for(const e of document.querySelectorAll('body *')){const c=getComputedStyle(e);if((c.position==='fixed'||c.position==='sticky'))e.style.setProperty('visibility','hidden','important');}});
  const items=await p.evaluate(()=>{const out=[];const hs=[...document.querySelectorAll('h1,h2,h3,h4')];
   const els=[...document.querySelectorAll('img,video,svg,canvas,picture')].filter(e=>!(e.tagName==='IMG'&&e.closest('picture')&&false));
   const seen=new Set();
   for(const e of els){if(e.tagName==='svg'&&e.closest('svg')!==e)continue; if(e.tagName==='IMG'&&e.parentElement.tagName==='PICTURE')continue;
    const r=e.getBoundingClientRect();if(r.width<260||r.height<140)continue;
    const y=r.top+scrollY;const key=Math.round(r.left)+':'+Math.round(y);if(seen.has(key))continue;seen.add(key);
    let head='';for(const h of hs){const hr=h.getBoundingClientRect();if(hr.top+scrollY<=y+5)head=h.innerText.trim().slice(0,140);}
    const img=e.tagName==='PICTURE'?e.querySelector('img'):e;
    const fig=e.closest('figure');let cap=fig&&fig.querySelector('figcaption')?fig.querySelector('figcaption').innerText.trim():'';
    if(!cap){let n=(fig||e).nextElementSibling;if(n&&n.innerText&&n.innerText.length<300)cap=n.innerText.trim();}
    out.push({tag:e.tagName,src:(img&&(img.currentSrc||img.src))||(e.tagName==='VIDEO'?(e.currentSrc||e.poster||''):''),alt:(img&&img.alt)||'',head,cap:cap.slice(0,300),x:r.left,y,w:r.width,h:r.height});}
   return out.sort((a,b)=>a.y-b.y);});
  const text=await p.evaluate(()=>document.body.innerText);
  fs.writeFileSync(`${dir}/page.txt`,`${url}\nstatus ${r.status()}\n\n`+text);
  let n=0;const kept=[];
  for(const it of items){if(n>=60)break;const h=Math.min(it.h,1800);
   try{await p.evaluate(y=>window.scrollTo(0,Math.max(0,y-100)),it.y);await p.waitForTimeout(350);
    const sy=await p.evaluate(()=>scrollY);
    const f=`${String(++n).padStart(2,'0')}.jpg`;
    await p.screenshot({path:`${dir}/${f}`,type:'jpeg',quality:70,clip:{x:Math.max(0,it.x),y:it.y-sy,width:Math.min(it.w,1440),height:h},fullPage:false,captureBeyondViewport:true});
    kept.push({...it,file:f});}catch(e){n--;}}
  fs.writeFileSync(`${dir}/items.json`,JSON.stringify(kept,null,1));
  console.log(id,r.status(),'images',kept.length,'of',items.length,'words',text.split(/\s+/).length);
 }catch(e){console.log(id,'ERR',e.message.split('\n')[0]);}
 await ctx.close();}}));
await b.close();})();
