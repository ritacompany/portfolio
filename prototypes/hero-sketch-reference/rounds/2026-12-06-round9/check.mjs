// Look checks for hero round 9. Usage: node check.mjs <natural|variety|angles|spring|depth|frame|lead|rules|all> [statsPrefix] [versions]
// statsPrefix defaults to "stats-" and versions to "ab"; control.mjs points it at round 8.
import fs from 'node:fs';
const mode=process.argv[2]||'all',pre=process.argv[3]||'stats-',vs=(process.argv[4]||'abc').split('');
const W=1200,H=1600;
// same camera as scene.js: position (-3.6,1.5,26), lookAt (.1,-.05,0), fov 28, aspect 3:4
const eye=[-3.6,1.5,26],tgt=[.1,-.05,0];const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),nrm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const fwd=nrm(sub(tgt,eye)),rt=nrm(cross(fwd,[0,1,0])),up=cross(rt,fwd),f=1/Math.tan(14*Math.PI/180);
const proj=p=>{const d=sub(p,eye),z=dot(d,fwd);return[(dot(d,rt)*f/(W/H)/z+1)/2*W,(1-dot(d,up)*f/z)/2*H]};
const load=v=>{const d=JSON.parse(fs.readFileSync(`${pre}${v}.json`,'utf8'));
  d.stems=d.stems||[...(d.puffStems||[]).map(p=>({kind:'puff',pts:p})),...(d.flowerStems||[]).map(p=>({kind:'bloom',pts:p}))];
  d.heads=(d.heads||[]).map(h=>{const face=h.face||h.facing||[0,0,1];const c=proj(h.pos),e=proj([h.pos[0]+(h.size||.5)*.95,h.pos[1],h.pos[2]]);return{...h,face,sx:c[0],sy:c[1],sr:Math.hypot(e[0]-c[0],e[1]-c[1])}});
  d.wraps=d.wraps||[];return d};
const D=vs.map(load);const bad=[],need=(c,t)=>{if(!c)bad.push(t)},note=[];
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
 // in-between angles only: no bloom head within 25 deg of facing the viewer, none within 25 deg of side on (his 6 Dec rule)
 angles(){D.forEach(d=>d.heads.filter(h=>h.kind!=='puff').forEach(h=>{const a=deg(Math.acos(dot(nrm(h.face),camDir.map(x=>-x))));need(a>=25&&a<=65,`${d.v} ${h.name} at ${a.toFixed(0)} deg (needs 25 to 65)`)}))},
 // stems go into the spring: at least three stems start inside the coil at the right opening, and no braid or plugs
 spring(){D.forEach(d=>{const n=d.stems.filter(s=>{const p=(s.full||s.pts)[0];return s.origin==='spring'&&Math.abs(p[0]-1.55)<.3&&p[1]<-.35&&p[1]>-1.5&&Math.abs(p[2])<.3}).length;
   need(n>=3,`${d.v} only ${n} stems start inside the spring`);need(!d.items.some(x=>/braid|plug/i.test(x)),`${d.v} has a braid or plugs`)})},
 // every head is at least half visible: no nearer head covers more than half of its circle on screen
 visible(){const eyeD=p=>Math.hypot(...sub(p,eye));const lens=(r,R,dd)=>{if(dd>=r+R)return 0;if(dd<=Math.abs(R-r))return Math.PI*Math.min(r,R)**2;
   const a=r*r*Math.acos((dd*dd+r*r-R*R)/(2*dd*r)),b=R*R*Math.acos((dd*dd+R*R-r*r)/(2*dd*R)),c=.5*Math.sqrt((-dd+r+R)*(dd+r-R)*(dd-r+R)*(dd+r+R));return a+b-c};
   D.forEach(d=>d.heads.forEach(h=>{let cov=0;d.heads.forEach(o=>{if(o===h||eyeD(o.pos)>=eyeD(h.pos))return;cov+=lens(h.sr,o.sr,Math.hypot(h.sx-o.sx,h.sy-o.sy))});
     need(cov/(Math.PI*h.sr*h.sr)<=.5,`${d.v} ${h.name} is ${Math.round(100*cov/(Math.PI*h.sr*h.sr))} percent hidden`)}))},
 // grown, not aimed (7 Dec): a real stem rises before it leans. It gains more height than it travels sideways, and it reaches its head from below (last stretch within 55 deg of straight up), never from the side.
 // stems show (8 Dec): every flower's stem can be seen from the rim to its head. Visible length counts stem points on screen outside the pipe and outside every head (80 percent of its radius); each stem needs 90 px. Heads face up or out, never down.
 stemshow(){D.forEach(d=>{const R=d.pipeRects||[];d.stems.filter(s=>s.kind!=='puff').forEach((s,i)=>{const sp=s.pts.map(proj);let vis=0;
   for(let k=1;k<sp.length;k++){const m=[(sp[k][0]+sp[k-1][0])/2,(sp[k][1]+sp[k-1][1])/2];
     const inPipe=R.some(([x0,y0,x1,y1])=>m[0]>=x0&&m[0]<=x1&&m[1]>=y0&&m[1]<=y1),inHead=d.heads.some(h=>Math.hypot(m[0]-h.sx,m[1]-h.sy)<h.sr*.8);
     if(!inPipe&&!inHead)vis+=Math.hypot(sp[k][0]-sp[k-1][0],sp[k][1]-sp[k-1][1])}
   need(vis>=90,`${d.v} ${s.name} ${i} stem barely shows (${vis.toFixed(0)} px)`)});
  d.heads.forEach((h,i)=>need(nrm(h.face)[1]>=0,`${d.v} ${h.name} ${i} faces down`))})},
 // no flower parked on another's middle (8 Dec): a head's center stays outside 85 percent of any bigger head's radius on screen.
 apart(){D.forEach(d=>d.heads.forEach((h,i)=>d.heads.forEach((o,j)=>{if(i===j||o.sr<=h.sr)return;const dd=Math.hypot(h.sx-o.sx,h.sy-o.sy);need(dd>=o.sr*.85,`${d.v} ${h.name} ${i} sits on the middle of ${o.name} ${j}`)})))},
 // the lead is clearly the biggest (8 Dec): every other head is at most 1/1.2 of the lead's radius on screen. Bursts do not bunch: two bursts sit at least 1.1 times their radii apart.
 leadsize(){D.forEach(d=>{const L=d.heads.reduce((m,h)=>h.sr>m.sr?h:m);d.heads.forEach((h,i)=>{if(h!==L)need(h.sr<=L.sr/1.2,`${d.v} ${h.name} ${i} is nearly as big as the lead`)});
  const B=d.heads.filter(h=>h.kind==='burst');B.forEach((a,i)=>B.slice(i+1).forEach(b=>need(Math.hypot(a.sx-b.sx,a.sy-b.sy)>=(a.sr+b.sr)*1.1,`${d.v} bursts bunch together`)))})},
 // no hole in the bouquet (8 Dec, his red circle): inside the outline of the right side heads, the biggest empty circle (outside every head at 90 percent of its radius) is under 80 px across its radius.
 gap(){D.forEach(d=>{const R=d.heads.filter(h=>h.side==='right'||h.sx>600);if(R.length<3)return;const P=R.map(h=>[h.sx,h.sy]);
  const hull=(()=>{const p=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const q of p){while(lo.length>1&&cr(lo.at(-2),lo.at(-1),q)<=0)lo.pop();lo.push(q)}for(const q of [...p].reverse()){while(up.length>1&&cr(up.at(-2),up.at(-1),q)<=0)up.pop();up.push(q)}return lo.slice(0,-1).concat(up.slice(0,-1))})();
  const inside=q=>{let s=0;for(let i=0;i<hull.length;i++){const a=hull[i],b=hull[(i+1)%hull.length];const c=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);if(c!==0){if(s===0)s=Math.sign(c);else if(Math.sign(c)!==s)return false}}return true};
  let best=0,at=null;for(let x=0;x<1200;x+=6)for(let y=0;y<1600;y+=6){if(!inside([x,y]))continue;const r=Math.min(...d.heads.map(h=>Math.hypot(x-h.sx,y-h.sy)-h.sr*.9));if(r>best){best=r;at=[x,y]}}
  need(best<80,`${d.v} hole in the bouquet ${best.toFixed(0)} px at ${at&&at.join(',')}`);note.push(`${d.v} gap ${best.toFixed(0)}`)})},
 grown(){D.forEach(d=>d.stems.filter(s=>s.kind!=='puff').forEach((s,i)=>{const p=s.pts,a=p[0],b=p.at(-1),q=p.at(-6);const side=Math.hypot(b[0]-a[0],b[2]-a[2]),rise=b[1]-a[1];
   need(rise>=side,`${d.v} ${s.name} ${i} reaches sideways (up ${rise.toFixed(1)}, across ${side.toFixed(1)})`);
   const t=nrm(sub(b,q)),ang=deg(Math.acos(Math.max(-1,Math.min(1,t[1]))));need(ang<=55,`${d.v} ${s.name} ${i} meets its head from the side (${ang.toFixed(0)} deg off up)`);
   let lean=0;for(let k=6;k<p.length;k+=3){const u=nrm(sub(p[k],p[k-6]));lean=Math.max(lean,deg(Math.acos(Math.max(-1,Math.min(1,u[1])))))}const h=d.heads.reduce((m,x)=>Math.hypot(...sub(x.pos,b))<Math.hypot(...sub(m.pos,b))?x:m,d.heads[0]);const fa=deg(Math.acos(Math.max(-1,Math.min(1,dot(nrm(h.face),t)))));const sp=s.scr,sq=sp.at(-6),se=sp.at(-1),hf=nrm(h.face),ta=deg(Math.atan2(dot(hf,rt),dot(hf,up))),sa=deg(Math.atan2(se[0]-sq[0],sq[1]-se[1]));let sd=Math.abs(ta-sa);sd=Math.min(sd,360-sd);need(sd<=35,`${d.v} ${h.name} ${i} turns ${sd.toFixed(0)} deg away from its stem on screen`);
   need(lean<=60,`${d.v} ${s.name} ${i} runs sideways partway (${lean.toFixed(0)} deg off up)`)}))},
 // depth: heads overlap, and something sits behind
 depth(){D.forEach(d=>{const hs=d.heads.filter(h=>h.kind!=='puff'||h.size>.25);let ov=0,behind=0;
   for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++){const a=hs[i],b=hs[j];if(Math.hypot(a.sx-b.sx,a.sy-b.sy)<(a.sr+b.sr)*.85){ov++;const back=a.pos[2]<b.pos[2]?a:b,front=back===a?b:a;if(front.pos[2]-back.pos[2]>=.6)behind++}}
   need(ov>=2,`${d.v} only ${ov} overlapping pairs`);need(behind>=1,`${d.v} nothing clearly behind something else`)})},
 // nothing cut off by the frame
 frame(){D.forEach(d=>d.heads.forEach(h=>need(h.sx-h.sr>=15&&h.sx+h.sr<=W-15&&h.sy-h.sr>=15,`${d.v} ${h.name} cut off by the frame`)))},
 // one lead bloom, clearly bigger than the next
 lead(){D.forEach(d=>{const s=d.heads.filter(h=>h.kind!=='puff'&&h.kind!=='burst').map(h=>h.size).sort((a,b)=>b-a);need(s.length>=2&&s[0]>=1.2*s[1],`${d.v} no clear lead (${s.slice(0,2).map(x=>x.toFixed(2))})`)})},
 // his standing rules: one of each picked shape and nothing else, grey, settled parts unchanged
 rules(){const kit=fs.readFileSync('kit.js','utf8'),old=fs.readFileSync('../2026-11-27-cartoon/kit.js','utf8');need(kit===old,'kit.js changed: settled parts must stay as 27 Nov');
   const W={a:['cup bloom','ruffle bloom','burst','noodle puff','pom puff'],b:['cup bloom','ruffle bloom','burst','noodle puff','pom puff'],c:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','burst','burst'],d:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom'],e:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','ruffle bloom'],f:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','cup bloom','cup bloom','burst','burst'],g:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','cup bloom'],h:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','orchid'],i:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','hibiscus'],j:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','iris'],k:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','carnation'],l:['ruffle bloom','ruffle bloom','ruffle bloom','burst','burst','burst','cup bloom','cup bloom','hellebore']};
   D.forEach(d=>{const want=W[d.v]||W.a;const names=d.heads.map(h=>h.name).sort();need(JSON.stringify(names)===JSON.stringify([...want].sort()),`${d.v} heads are ${names.join(', ')}`);
     d.items.forEach(n=>need(!/coral|metal|tiny|wavy|leaf|braid|plug|veined|iris|purple/i.test(n),`${d.v} has ${n}`));
     need(d.grey===true,`${d.v} not drawn in grey`);need(d.photoTextures===0,`${d.v} has photo textures`)})}};
const run=mode==='all'?Object.keys(checks):[mode];run.forEach(m=>checks[m]());
if(process.env.VERBOSE)console.error(note.join('\n'));
console.log(bad.length?'BAD '+[...new Set(bad)].join('; '):(mode==='all'?'ALL':mode.toUpperCase())+'_OK');process.exit(bad.length?1:0);
