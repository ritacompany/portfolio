// 8 Dec: also scores stem show (each stem visible 90 px outside the pipe and every head, as check.mjs stemshow).
// Searches stem settings for version D against the same rules check.mjs uses (arrival, grown, angles, frame, visible), before rendering.
const W=1200,H=1600,eye=[-3.6,1.5,26],tgt=[.1,-.05,0];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),nrm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const fwd=nrm(sub(tgt,eye)),rt=nrm(cross(fwd,[0,1,0])),up=cross(rt,fwd),f=1/Math.tan(14*Math.PI/180),deg=r=>r*180/Math.PI;
const proj=p=>{const d=sub(p,eye),z=dot(d,fwd);return[(dot(d,rt)*f/(W/H)/z+1)/2*W,(1-dot(d,up)*f/z)/2*H]};
function grow(root,{len,lx,lz,droop=.1,k=1,bow=0},seg=48){let p=root,d=[0,1,0];const pts=[p];for(let i=1;i<=seg;i++){const t=i/seg;d=nrm([lx*t**1.4*k+bow*Math.sin(Math.PI*t)*(1-t),1-droop*t*t,lz*t**1.6*k]);p=add(p,mul(d,len/seg));pts.push(p)}return{pts,tip:p,dir:d}}
const F=[['ruffle',2.0,[1.42,-1.2,.05],'big'],['ruffle',1.45,[1.68,-1.15,-.1],'big'],['ruffle',1.25,[1.72,-1.0,.1],'big'],['burst',.78,[1.55,-1.1,-.18],'burst'],['burst',.62,[1.38,-1.0,.15],'burst'],['burst',.48,[1.6,-.9,.2],'burst'],['cup',1.35,[-2.0,.45,-.15],'big'],['cup',1.05,[-2.12,.45,-.05],'big']];
const base=JSON.parse(process.argv[2]);let rs=7;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647};
function score(G){let pen=Math.max(0,Math.abs(G[2].lx)-.15)*40;const S=F.map(([t,s,r],i)=>{const g=grow(r,G[i]);const c=proj(g.tip),e=proj(add(g.tip,[s*.95*1.0,0,0])),q=proj(g.pts.at(-6)),b=proj(g.tip);return{...g,s,sx:c[0],sy:c[1],sr:Math.hypot(e[0]-c[0],e[1]-c[1]),arr:deg(Math.atan2(b[0]-q[0],q[1]-b[1])),end:b}});let bad=0;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){if(Math.hypot(S[i].end[0]-S[j].end[0],S[i].end[1]-S[j].end[1])>400)continue;const x=Math.abs(S[i].arr-S[j].arr);if(x<17)bad+=17-x}
 S.forEach((h,i)=>{const t=nrm(sub(h.tip,h.pts.at(-6)));const a=deg(Math.acos(t[1]));if(a>52)bad+=a-52;const c=deg(Math.acos(dot(h.dir,mul(fwd,-1))));if(c<27)bad+=27-c;if(c>63)bad+=c-63;
  if(h.sx-h.sr<25||h.sx+h.sr>W-25||h.sy-h.sr<25)bad+=20;let cov=0;const eD=p=>Math.hypot(...sub(p,eye));S.forEach(o=>{if(o===h||eD(o.tip)>=eD(h.tip))return;const dd=Math.hypot(h.sx-o.sx,h.sy-o.sy);if(dd<h.sr+o.sr)cov+=Math.max(0,Math.min(1,(h.sr+o.sr-dd)/(2*h.sr)))});if(cov>.42)bad+=(cov-.42)*40;
  const side=Math.hypot(h.tip[0]-h.pts[0][0],h.tip[2]-h.pts[0][2]),rise=h.tip[1]-h.pts[0][1];if(rise<side)bad+=5});
 const bend=p=>{const a=p[0],b=p.at(-1),ab=sub(b,a),L=Math.hypot(...ab),u=mul(ab,1/L);let dv=0;for(const q of p){const r=sub(q,a),t=dot(r,u);dv=Math.max(dv,Math.hypot(...sub(r,mul(u,t))))}return dv/L};
 const bs_=S.map(h=>bend(h.pts));bs_.forEach(b=>{if(b<.11)bad+=(.11-b)*100});if(Math.max(...bs_)<.17)bad+=(.17-Math.max(...bs_))*100;{let beh=0;for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i],b=S[j];if(Math.hypot(a.sx-b.sx,a.sy-b.sy)<(a.sr+b.sr)*.85&&Math.abs(a.tip[2]-b.tip[2])>=.65)beh++}if(!beh)bad+=3}
 {const R=[[-2.61,-2.55,-1.49,1.0],[.99,-4.95,2.11,-.05]].map(([x0,y0,x1,y1])=>{const a=proj([x0,y1,0]),b=proj([x1,y0,0]);return[a[0],a[1],b[0],b[1]]});
  S.forEach(h=>{const sp=h.pts.map(proj);let vis=0;for(let k=1;k<sp.length;k++){const m=[(sp[k][0]+sp[k-1][0])/2,(sp[k][1]+sp[k-1][1])/2];if(R.some(([x0,y0,x1,y1])=>m[0]>=x0&&m[0]<=x1&&m[1]>=y0&&m[1]<=y1))continue;if(S.some(o=>Math.hypot(m[0]-o.sx,m[1]-o.sy)<o.sr*.8))continue;vis+=Math.hypot(sp[k][0]-sp[k-1][0],sp[k][1]-sp[k-1][1])}if(vis<90)bad+=(90-vis)/10});
  S.forEach(h=>S.forEach(o=>{if(o===h||o.sr<=h.sr)return;const dd=Math.hypot(h.sx-o.sx,h.sy-o.sy);if(dd<o.sr*.95)bad+=(o.sr*.95-dd)/10}));
  S.slice(1).forEach(o=>{if(o.sr>S[0].sr/1.2)bad+=(o.sr-S[0].sr/1.2)/5});
  const B=S.filter((_,i)=>i>=3&&i<=5);B.forEach((a,i)=>B.slice(i+1).forEach(b=>{const dd=Math.hypot(a.sx-b.sx,a.sy-b.sy);if(dd<(a.sr+b.sr)*1.1)bad+=((a.sr+b.sr)*1.1-dd)/10}))}
 return bad+pen}
let best=base,bs=score(base);for(let it=0;it<120000&&bs>0;it++){const c=best.map(g=>({...g}));const i=Math.floor(rnd()*c.length),key=['lx','lz','droop','len','k'][Math.floor(rnd()*5)];c[i][key]=(c[i][key]??1)+(rnd()-.5)*(key==='len'?.6:.2);if(key==='k')c[i].k=Math.max(1,Math.min(3,(c[i].k??1)));if(key==='droop')c[i].droop=Math.max(0,Math.min(.35,c[i].droop));if(key==='lz')c[i].lz=Math.max(.2,c[i].lz);if(key==='len')c[i].len=Math.max(base[i].len*.85,Math.min(base[i].len*1.15,c[i].len));const sc=score(c);if(sc<=bs){bs=sc;best=c}}
console.error('score',bs.toFixed(2));console.log(JSON.stringify(best.map(g=>Object.fromEntries(Object.entries(g).map(([k,v])=>[k,+v.toFixed(2)])))));
