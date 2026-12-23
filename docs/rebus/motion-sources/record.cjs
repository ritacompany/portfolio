// node record.cjs <name> <out dir>: records a live page one frame at a time.
// The page's own clock is held still and moved on by exactly 1/30 s per frame, so a slow computer cannot drop frames.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');const {execFileSync}=require('child_process');
const FPS=30,DT=1000/FPS;
// Held clock: Date, performance.now, timers and animation frames only move when __step is called.
const clock=()=>{
  const RAF=window.requestAnimationFrame.bind(window),RD=Date,t0=RD.now();let now=0,id=1,raf=new Map(),tm=new Map();
  performance.now=()=>now;
  class D extends RD{constructor(...a){a.length?super(...a):super(t0+now)}static now(){return t0+now}}window.Date=D;
  window.requestAnimationFrame=f=>{raf.set(++id,f);return id};window.cancelAnimationFrame=i=>raf.delete(i);
  const add=(f,ms,a,rep)=>{tm.set(++id,{f,at:now+Math.max(+ms||0,1),a,rep:rep?Math.max(+ms||0,4):0});return id};
  const realST=window.setTimeout.bind(window);
  window.setTimeout=(f,ms,...a)=>add(f,ms,a,0);window.setInterval=(f,ms,...a)=>add(f,ms,a,1);
  window.clearTimeout=window.clearInterval=i=>tm.delete(i);
  const run=(f,a)=>{try{typeof f==='function'?f(...a):(0,eval)(f)}catch(e){console.error(e)}};
  const seen=new WeakMap(),vids=new WeakMap();
  // Hold every new animation at its first frame until the next step.
  const realRAF=RAF;const hold=()=>{for(const a of document.getAnimations())if(a.timeline===document.timeline&&!seen.has(a)&&a.playState!=='paused'){a.pause();a.currentTime=0;seen.set(a,1)}realRAF(hold)};document.addEventListener('DOMContentLoaded',()=>realRAF(hold));
  window.__step=async dt=>{
    const end=now+dt;
    for(let k=0;k<400;k++){let n=null;for(const [i,t] of tm)if(t.at<=end&&(!n||t.at<n[1].at))n=[i,t];if(!n)break;const [i,t]=n;now=Math.max(now,t.at);t.rep?t.at=now+t.rep:tm.delete(i);run(t.f,t.a)}
    now=end;const q=raf;raf=new Map();for(const f of q.values())run(f,[now]);
    const go=()=>{for(const a of document.getAnimations()){if(a.timeline!==document.timeline)continue;if(!seen.has(a)){if(a.playState==='paused')continue;a.pause();a.currentTime=0;seen.set(a,1);continue}
      if(seen.get(a)===2)continue;const cs=a.effect.target&&a.animationName?getComputedStyle(a.effect.target,a.effect.pseudoElement||null).animationPlayState:'running';if(cs==='paused'&&a.effect.getTiming().iterations===Infinity)continue;
      const e=a.effect.getComputedTiming().endTime,c=(a.currentTime||0)+dt;if(c>=e){seen.set(a,2);try{a.finish()}catch{}}else a.currentTime=c}};go();
    const w=[];for(const v of document.querySelectorAll('video')){const r=v.getBoundingClientRect();if(v.preload!=='auto'&&r.top<innerHeight*3)v.preload='auto';if(!(v.duration>0)||r.bottom<-50||r.top>innerHeight+50||!isFinite(v.duration))continue;
      if(!vids.has(v)){vids.set(v,v.currentTime);v.pause();v.play=()=>Promise.resolve()}const c=(vids.get(v)+dt/1000)%v.duration;vids.set(v,c);
      w.push(new Promise(r=>{v.addEventListener('seeked',r,{once:true});realST(r,window.__vw||1500);v.currentTime=c}))}
    await Promise.all(w);await new Promise(r=>realST(r,0));
  };
};
// seekable: the page's own videos are re-encoded so any frame can be reached at once. Same footage, 640 px wide.
const S={
  rechabite:{u:'https://therechabite.com.au/',warm:0,s:[['wait',7.5],['scroll',950,3.2],['wait',1.2]]},
  geoform:{u:'https://geoform.co/',warm:.3,s:[['wait',.8],['click',760,300],['wait',.9],['click',760,320],['wait',.9],['click',760,340],['wait',.9],['click',760,360],['wait',.9],['scroll',4400,7],['wait',.8]]},
  monuments:{u:'https://possiblemonuments.se/',warm:.5,s:[['wait',.8],['move',800,60,.1],['scroll',840,2.4],['wait',.5],['move',800,250,.4],['wait',2.6],['move',760,480,.5],['wait',2.6],['move',1000,20,.3],['scroll',2600,4],['wait',2.2],['drag',360,600,820,230,1],['wait',1.6]]},
  buena:{u:'https://buenasuerte.cl/',warm:0,s:[['wait',7],['move',720,450,.3],['scroll',1700,6],['wait',.8]]},
  uxerflow:{u:'https://uxerflow.com/',warm:0,s:[['wait',4.5],['move',720,600,.2],['scroll',1500,6],['wait',1.2]]},
  editorial:{u:'https://editorialstory.framer.website/',warm:0,s:[['wait',4]]},
  rove:{u:'https://www.rovebeyond.com/',warm:13,vw:120,pre:1050,s:[['wait',.8],['scroll',830,2.8],['wait',3],['scroll',1300,3.4],['wait',.8]]},
  roveWork:{u:'https://www.rovebeyond.com/work',warm:3,s:[['wait',6.5],['move',1150,560,.2],['wait',.5],['move',690,330,.4],['wait',2],['move',400,560,.3],['scroll',900,2.6],['wait',.6]]},
  replicate:{u:'https://replicate.com/',warm:2,jump:5250,seekable:1,settle:4000,s:[['wait',.7],['scroll',950,2.8],['wait',5],['scroll',1100,2.8],['wait',.7]]},
  videotext:{u:'https://www.framer.com/marketplace/components/video-in-text/',warm:3,ok:'Okay',click:'Show Preview',s:[['wait',4],['scroll',1000,3],['wait',.8]]},
};
(async()=>{const [,,k,out]=process.argv,c=S[k],d=`${out}/fr_${k}`;fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900}});await ctx.addInitScript(clock);if(c.vw)await ctx.addInitScript(`window.__vw=${c.vw}`);
if(c.seekable){const got={};await ctx.route(/\.mp4(\?|$)/,async r=>{const u=r.request().url();got[u]??=(async()=>{const f=`${d}_v${Object.keys(got).length}`;fs.writeFileSync(f+'.src',await(await r.fetch({headers:{...r.request().headers(),range:''}})).body());execFileSync('ffmpeg',['-y','-v','error','-i',f+'.src','-an','-vf','scale=640:-2','-c:v','libx264','-preset','veryfast','-crf','20','-g','1','-movflags','+faststart',f+'.mp4']);return fs.readFileSync(f+'.mp4')})();
  const b=await got[u],m=/bytes=(\d+)-(\d*)/.exec(r.request().headers().range||''),a=m?+m[1]:0,z=m&&m[2]?Math.min(+m[2],b.length-1):b.length-1;
  await r.fulfill({status:m?206:200,headers:{'content-type':'video/mp4','accept-ranges':'bytes','content-length':String(z-a+1),...(m?{'content-range':`bytes ${a}-${z}/${b.length}`}:{})},body:b.subarray(a,z+1)}).catch(()=>{})})}const p=await ctx.newPage();const cdp=await ctx.newCDPSession(p);
await p.goto(c.u,{waitUntil:'load',timeout:45000}).catch(e=>console.log(k,e.message.split('\n')[0]));await new Promise(r=>setTimeout(r,2500));
const step=ms=>p.evaluate(ms=>window.__step(ms),ms);
for(let t=0;t<c.warm*1000;t+=100){await step(100);if(t%500===0)await new Promise(r=>setTimeout(r,60))}
if(c.ok){for(let i=0;i<20;i++)await step(100);await p.getByRole('button',{name:c.ok}).first().click({timeout:3000}).catch(()=>console.log('no '+c.ok))}
if(c.click){await p.getByText(c.click).first().click({force:true}).catch(e=>console.log(e.message.split('\n')[0]));await new Promise(r=>setTimeout(r,2500));for(let i=0;i<20;i++)await step(100)}
if(c.jump){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),c.jump);await new Promise(r=>setTimeout(r,2000));for(let i=0;i<10;i++)await step(100)}
if(c.settle)await new Promise(r=>setTimeout(r,c.settle));let mx=1300,my=20;await p.mouse.move(mx,my);
if(c.pre){for(let i=0;i<30;i++){await p.mouse.wheel(0,c.pre/30);await step(50)}for(let i=0;i<25;i++)await step(50)}
let n=0,ys=[];const shot=async()=>{const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:88,optimizeForSpeed:true});fs.writeFileSync(`${d}/${String(n++).padStart(5,'0')}.jpg`,Buffer.from(r.data,'base64'))};
const frame=async()=>{await step(DT);await shot()};const ez=x=>x<.5?2*x*x:1-(2-2*x)**2/2;
const glide=async(x,y,s,f)=>{const n=Math.round(s*FPS),x0=mx,y0=my;for(let i=1;i<=n;i++){mx=x0+(x-x0)*ez(i/n);my=y0+(y-y0)*ez(i/n);await p.mouse.move(mx,my);await frame()}};
const wait=async s=>{for(let i=0;i<s*FPS;i++)await frame()};
for(const [a,...v] of c.s){
  if(a==='wait')await wait(v[0]);
  if(a==='move')await glide(...v);
  if(a==='click'){await p.mouse.move(v[0],v[1]);await p.mouse.down();await p.mouse.up();mx=v[0];my=v[1]}
  if(a==='scroll'){const n=Math.round(v[1]*FPS);let last=0;for(let i=1;i<=n;i++){const y=v[0]*ez(i/n);await p.mouse.wheel(0,y-last);last=y;await frame()}}
  if(a==='drag'){await glide(v[0],v[1],.4);await p.mouse.down();await glide(v[2],v[3],v[4]);await p.mouse.up()}
}
await b.close();execFileSync('ffmpeg',['-y','-v','error','-framerate',''+FPS,'-i',d+'/%05d.jpg','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p',`${out}/${k}.mp4`]);console.log(k,'frames',n,'secs',(n/FPS).toFixed(1))})().catch(e=>{console.log(process.argv[2],e.message.split('\n')[0]);process.exit(1)});
