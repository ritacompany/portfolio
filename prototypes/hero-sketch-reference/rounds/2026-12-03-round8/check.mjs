// Look checks for a hero round. Usage: node check.mjs <natural|variety|fusion|depth|frame|rules|lead|control|all> [statsPrefix]
// statsPrefix defaults to "stats-"; "control-" reads the 27 Nov cartoon round's stats.
import fs from 'node:fs';
const mode=process.argv[2]||'all',pre=process.argv[3]||'stats-';
const W=1200,H=1600;
// same camera as scene.js: position (-3.6,1.5,26), lookAt (.1,-.05,0), fov 28, aspect 3:4
const eye=[-3.6,1.5,26],tgt=[.1,-.05,0];const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),nrm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const fwd=nrm(sub(tgt,eye)),rt=nrm(cross(fwd,[0,1,0])),up=cross(rt,fwd),f=1/Math.tan(14*Math.PI/180);
const proj=p=>{const d=sub(p,eye),z=dot(d,fwd);return[(dot(d,rt)*f/(W/H)/z+1)/2*W,(1-dot(d,up)*f/z)/2*H]};
const load=v=>{const d=JSON.parse(fs.readFileSync(`${pre}${v}.json`,'utf8'));
  d.stems=d.stems||[...(d.puffStems||[]).map(p=>({kind:'puff',pts:p})),...(d.flowerStems||[]).map(p=>({kind:'bloom',pts:p}))];
  d.heads=(d.heads||[]).map(h=>{const face=h.face||h.facing||[0,0,1];const c=proj(h.pos),e=proj([h.pos[0]+(h.size||.5)*.95,h.pos[1],h.pos[2]]);return{...h,face,sx:c[0],sy:c[1],sr:Math.hypot(e[0]-c[0],e[1]-c[1])}});
  d.wraps=d.wraps||[];return d};
const D=['a','b','c'].map(load);const bad=[],need=(c,t)=>{if(!c)bad.push(t)},note=[];
const deg=r=>r*180/Math.PI;
function shape(p){const a=p[0],b=p.at(-1),ab=sub(b,a),L=Math.hypot(...ab),u=ab.map(x=>x/L);let dev=0;
  for(const q of p){const r=sub(q,a),t=dot(r,u),o=r.map((x,i)=>x-t*u[i]);dev=Math.max(dev,Math.hypot(...o))}
  let kink=0;for(let i=1;i<p.length-1;i++){const s1=nrm(sub(p[i],p[i-1])),s2=nrm(sub(p[i+1],p[i]));kink=Math.max(kink,deg(Math.acos(Math.max(-1,Math.min(1,dot(s1,s2))))))}
  return{bend:dev/L,kink,L}}
const camDir=fwd;
const checks={
 // stems are grown curves: no ruler lines, no kinks, and each picture has at least one clearly curving stem
 natural(){D.forEach(d=>{const S=d.stems.map(s=>({...s,...shape(s.pts)}));let best=0;
   S.forEach((s,i)=>{const min=s.kind==='puff'?.04:.1;need(s.bend>=min,`${d.v} ${s.name||s.kind} ${i} too straight (${s.bend.toFixed(3)})`);need(s.bend<=.45,`${d.v} ${s.name||s.kind} ${i} loops (${s.bend.toFixed(2)})`);need(s.kink<=10,`${d.v} ${s.name||s.kind} ${i} kinks ${s.kink.toFixed(1)} deg`);if(s.kind!=='puff')best=Math.max(best,s.bend)});
   need(best>=.15,`${d.v} no clearly curving stem (best ${best.toFixed(3)})`);note.push(`${d.v} bends ${S.map(s=>s.bend.toFixed(2)).join(' ')}`)})},
 // no parallel fans: stems arrive from different directions, heads face different ways, at most one faces straight out
 variety(){D.forEach(d=>{// a fan is neighbouring stems arriving in parallel; stems on opposite sides of the picture may share a direction
   const st=d.stems.filter(s=>s.kind!=='puff').map(s=>{const a=proj(s.pts.at(-6)),b=proj(s.pts.at(-1));return{ang:deg(Math.atan2(b[1]-a[1],b[0]-a[0])),end:b}});
   for(let i=0;i<st.length;i++)for(let j=i+1;j<st.length;j++){if(Math.hypot(st[i].end[0]-st[j].end[0],st[i].end[1]-st[j].end[1])>400)continue;let x=Math.abs(st[i].ang-st[j].ang)%360;x=Math.min(x,360-x);need(x>=15,`${d.v} neighbouring stems ${i} and ${j} arrive parallel (${x.toFixed(0)} deg)`)}
   const big=d.heads.filter(h=>['big','left','burst'].includes(h.kind));const on=big.filter(h=>deg(Math.acos(dot(nrm(h.face),camDir.map(x=>-x))))<20);need(on.length<=1,`${d.v} ${on.length} heads stare straight out`);
   need(big.some(h=>h.face[0]<-.2)&&big.some(h=>h.face[0]>.2),`${d.v} heads all face one way`);
   const ph=d.stems.filter(s=>s.kind==='puff').map(s=>shape(s.pts).L);if(ph.length>1)need(Math.max(...ph)/Math.min(...ph)>=1.5,`${d.v} puffs same height`)})},
 // hardware becomes plant: at least two blooms ride on cables that start inside the glass, and wire wraps something
 fusion(){D.forEach(d=>{const fromPipe=d.stems.filter(s=>s.origin==='pipe'&&s.full&&(()=>{const p=s.full[0];return p[1]<-.05&&Math.abs(p[0]-1.55)<.56})());
   need(fromPipe.length>=2,`${d.v} only ${fromPipe.length} blooms grow from cables in the pipe`);need(d.wraps.length>=1,`${d.v} no wire wraps anything`);
   need(d.items.includes('cable braid'),`${d.v} cables do not twist together`)})},
 // depth: heads overlap, and something sits behind
 depth(){D.forEach(d=>{const hs=d.heads.filter(h=>h.kind!=='puff'||h.size>.25);let ov=0,behind=0;
   for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++){const a=hs[i],b=hs[j];if(Math.hypot(a.sx-b.sx,a.sy-b.sy)<(a.sr+b.sr)*.85){ov++;const back=a.pos[2]<b.pos[2]?a:b,front=back===a?b:a;if(front.pos[2]-back.pos[2]>=.6)behind++}}
   need(ov>=2,`${d.v} only ${ov} overlapping pairs`);need(behind>=1,`${d.v} nothing clearly behind something else`)})},
 // nothing cut off by the frame
 frame(){D.forEach(d=>d.heads.forEach(h=>need(h.sx-h.sr>=15&&h.sx+h.sr<=W-15&&h.sy-h.sr>=15,`${d.v} ${h.name} cut off by the frame`)))},
 // one lead bloom, clearly bigger than the next
 lead(){D.forEach(d=>{const s=d.heads.filter(h=>h.kind!=='puff'&&h.kind!=='burst').map(h=>h.size).sort((a,b)=>b-a);need(s.length>=2&&s[0]>=1.2*s[1],`${d.v} no clear lead (${s.slice(0,2).map(x=>x.toFixed(2))})`)})},
 // his standing rules from BRIEF.md
 rules(){const src=fs.readFileSync('scene.js','utf8'),kit=fs.readFileSync('kit.js','utf8'),old=fs.readFileSync('../2026-11-27-cartoon/kit.js','utf8');
   need(kit===old,'kit.js changed: the settled parts and the straight bottom run must stay as 27 Nov');
   D.forEach(d=>{d.items.forEach(n=>need(!/leaf|sorrel|lily|curl|carnation|see-through|orchid|hibiscus|beaded|thread|caterpillar|rose/i.test(n),`${d.v} has ${n}`));
     need(d.materials.every(t=>['MeshToonMaterial','ShaderMaterial','MeshBasicMaterial','LineBasicMaterial'].includes(t))&&d.photoTextures===0,`${d.v} not one cartoon style`);
     d.tiny.forEach(t=>d.tips.forEach(e=>need(Math.hypot(...sub(t,e))>.35,`${d.v} flower on a coral end`)));
     need(d.heads.some(h=>/veined bloom/.test(h.name)&&h.side==='right'&&h.size>=1.5),`${d.v} no big veined bloom on the right`);
     need(d.heads.some(h=>/purple iris/.test(h.name)&&h.size>=1.3),`${d.v} purple flower missing or small`)});
   need(!/\bleaf\(|beaded\(|F\.(sorrel|orchid|hibiscus|carnation|ghost|curl|minilily)/.test(src),'removed part called in scene.js')}};
const run=mode==='all'?Object.keys(checks):[mode];run.forEach(m=>checks[m]());
if(process.env.VERBOSE)console.error(note.join('\n'));
console.log(bad.length?'BAD '+[...new Set(bad)].join('; '):(mode==='all'?'ALL':mode.toUpperCase())+'_OK');process.exit(bad.length?1:0);
