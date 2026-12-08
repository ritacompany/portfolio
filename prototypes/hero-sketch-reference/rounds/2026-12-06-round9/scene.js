import {THREE,V,COL,F,pipe,guts,tube,mat,aim,spray,plate,lumpArm,tiny,stamens,reseed,rnd,skin,petalMat,petalGeo} from './kit.js';
/* Round 9 (6 Dec). One cup bloom, one ruffle bloom, one burst, a noodle puff and a pom puff. No braid, no plugs: stems go down into the spring.
   Only in-between angles: no head faces straight out and none is side on. Drawn in grey so shape is judged before color. */
const which=new URLSearchParams(location.search).get('v')||'a';
const W=1200,H=1600;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);document.body.appendChild(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color('#050508');
const cam=new THREE.PerspectiveCamera(28,W/H,5,60);cam.position.set(-3.6,1.5,26);cam.lookAt(.1,-.05,0);cam.updateMatrixWorld();
const key=new THREE.DirectionalLight('#ffffff',1.9);key.position.set(-5,8,11);S.add(key);S.add(new THREE.AmbientLight('#ffffff',.85));

const stats={v:which,heads:[],stems:[],wraps:[],items:[],tiny:[],tips:[],metal:0};
const parts=[];
const scr=p=>{const q=V(...(Array.isArray(p)?p:p.toArray())).project(cam);return[(q.x+1)/2*W,(1-q.y)/2*H]};
function put(obj,pos,face,roll,info){obj.position.set(...pos);if(face)aim(obj,face,roll||0);S.add(obj);parts.push(info.name);
  if(info.kind){const s=info.size||.5,c=scr(pos),e=scr(V(...pos).add(V(s*.95,0,0)));stats.heads.push({...info,pos,face:face||[0,0,1],sx:c[0],sy:c[1],sr:Math.hypot(e[0]-c[0],e[1]-c[1])})}return obj}

/* a grown stem: leaves its root along dir0, arrives at the back of the head along its facing, and sags a little under the head's weight */
function growPts(from,dir0,to,face,{sag=.12,s0=.38,s1=.34,twist=0}={}){const A=V(...from),B=V(...to),L=A.distanceTo(B),d0=V(...dir0).normalize(),f=V(...face).normalize();
  const P1=A.clone().addScaledVector(d0,L*s0),P2=B.clone().addScaledVector(f,-L*s1).add(V(twist*L,-sag*L,0));
  const c=new THREE.CubicBezierCurve3(A,P1,P2,B);return c.getPoints(48)}
function stemFrom(pts,r,col,info){const t=tube(pts,r,mat(col,{glow:.06}),{taper:.45,seg:120,rad:12});S.add(t);
  stats.stems.push({...info,pts:pts.map(p=>p.toArray()),scr:pts.map(scr),r0:r,r1:r*.55});return t}
/* a ribbed band where cable turns into plant */
function band(p,dir,col,n=3,r=.11){const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize());for(let i=0;i<n;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.03,10,28),mat(col,{glow:.12}));t.position.copy(p).addScaledVector(dir.clone().normalize(),(i-(n-1)/2)*.075);t.quaternion.copy(q);t.rotateX(Math.PI/2);S.add(t)}}
/* thin wire wound around a path */
function wrap(pts,col,turns,rad,from=.1,to=.8,name='wire wrap'){const cv=new THREE.CatmullRomCurve3(pts.map(p=>Array.isArray(p)?V(...p):p));const out=[];
  for(let i=0;i<=200;i++){const t=from+(to-from)*i/200,p=cv.getPointAt(t),tg=cv.getTangentAt(t),n=V(0,0,1).cross(tg).normalize(),b=tg.clone().cross(n).normalize(),a=t*turns*6.283;out.push(p.clone().addScaledVector(n,Math.cos(a)*rad).addScaledVector(b,Math.sin(a)*rad))}
  S.add(tube(out,.026,mat(col,{glow:.3}),{seg:500,rad:6}));stats.wraps.push({name,turns,col});parts.push(name)}
/* the cables leave the right mouth, twist round each other and each one becomes a stem */
function braid(cols,axisTo,turns=1.6){const M=V(1.55,-.4,0),T=V(...axisTo),ax=new THREE.CubicBezierCurve3(M,M.clone().add(V(0,.9,0)),T.clone().add(V((M.x-T.x)*.35,-.5,0)),T);
  const starts=[[-.22,-.18],[0,.2],[.23,-.05]],ends=[];
  cols.forEach((col,i)=>{const a0=Math.atan2(starts[i][1],starts[i][0]),r0=Math.hypot(...starts[i]),pts=[];
    for(let k=0;k<=80;k++){const t=k/80,p=ax.getPointAt(t),tg=ax.getTangentAt(t),n=V(0,0,1).cross(tg).normalize(),b=tg.clone().cross(n).normalize(),a=a0+t*turns*6.283,rr=THREE.MathUtils.lerp(r0,.12,Math.min(1,t*3));pts.push(p.clone().addScaledVector(n,Math.cos(a)*rr).addScaledVector(b,Math.sin(a)*rr))}
    S.add(tube(pts,.068,mat(col,{glow:.14}),{seg:160,rad:12}));ends.push({p:pts.at(-1),d:pts.at(-1).clone().sub(pts.at(-4)).normalize(),col,path:pts})});
  parts.push('cable braid');return ends}
/* one cable carries on from the braid, gets a band, then is a plant stem up to its head */
function cableBloom(e,to,face,type,size,stemCol,name,o={},g={}){const pts=growPts(e.p.toArray(),e.d.toArray(),to,face,g);const cut=Math.round(pts.length*(o.cableShare??.28));
  S.add(tube(pts.slice(0,cut+1),.068,mat(e.col,{glow:.14}),{seg:60,rad:12}));band(pts[cut],pts[cut+1].clone().sub(pts[cut]),'#f4f1ea');
  const full=[...e.path.slice(0,-1),...pts];
  stemFrom(pts.slice(cut),.1,stemCol,{kind:o.kind||'bloom',name,origin:'pipe',full:full.map(p=>p.toArray())});
  return put(F[type](size*1.1,o.look||{}),to,face,o.roll||0,{name,kind:o.headKind||'big',size:size*1.1,side:to[0]>-.3?'right':'left'})}
function puff(from,dir0,to,type,size,col,stemCol,g={},origin='pot'){const pts=growPts(from,dir0,to,[0,1,.2],{sag:.04,s0:.45,s1:.3,...g});stemFrom(pts,.05,stemCol,{kind:'puff',name:type+' puff',origin});
  put(F[type](size,type==='noodle'?{col}:{col,col2:'#ffe08a'}),to,null,0,{name:type+' puff',kind:'puff',size})}
const metal=(p,s)=>{put(spray([0,0,0],s,11),p,null,0,{name:'metal'});stats.metal++};
function coral(arms,colA,colB,flowers){arms.forEach(([pts,r])=>{S.add(lumpArm(pts,r,colA,colB));stats.tips.push(pts.at(-1));parts.push('coral arm')});
  const hues=[['#ffd95a','#d9482f'],['#c9a6ff','#ffe08a'],['#ff9fc9','#fff0a8'],['#8ff0dc','#7a2a8a']];
  flowers.forEach(([p,s],i)=>{const f=tiny(s,...hues[i%4]);f.position.set(...p);aim(f,[rnd(-.5,.5),rnd(-.1,.5),1],rnd(0,3));S.add(f);stats.tiny.push(p)});parts.push('tiny flowers')}
const along=(pts,t,front)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));const p=c.getPointAt(t);return[p.x+rnd(-.1,.1),p.y,p.z+front]};
function leftBloom(type,size,to,face,stemCol,name,g={},look={}){const from=[-2.05+rnd(-.12,.12),.45,-.15+rnd(-.1,.1)];const pts=growPts(from,[-(to[0]+2.05)*.35,1,rnd(-.2,.2)],to,face,{sag:.1,s0:.42,...g});stemFrom(pts,.085,stemCol,{kind:'bloom',name,origin:'pot'});
  return{pts,head:put(F[type](size,look),to,face,0,{name,kind:type==='starburst'?'burst':'left',size,side:'left'})}}
function wavePlate(p,r,tip,turn,c,stemCol){const l=plate(r,...c,6,.2);l.position.set(...p);l.rotation.set(tip+.82,turn,0);S.add(l);
  const g=new THREE.Group();stamens(g,r*.95,'#fff0c8','#ffd95a',9);g.position.set(p[0],p[1]+.12,p[2]+.18);aim(g,[turn*-.5,.55,1]);S.add(g);
  const pts=growPts([-2.05+rnd(-.1,.1),.45,-.2],[-(p[0]+2.05)*.4,1,0],p,[turn*-.6,.8,.4],{sag:.12,s0:.45,twist:p[0]>-2.05?-.3:.32});stemFrom(pts,.1,stemCol,{kind:'bloom',name:'wavy veined bloom',origin:'pot'});
  parts.push('wavy veined bloom');const c2=scr(p),e=scr(V(...p).add(V(r,0,0)));stats.heads.push({name:'wavy veined bloom',kind:'left',pos:p,face:[turn*-.6,.8,.4],size:r,sx:c2[0],sy:c2[1],sr:Math.hypot(e[0]-c2[0],e[1]-c2[1]),side:'left'});return pts}

pipe(S);

/* color: ?color=1 draws in his five families; without it the round stays grey so shape is judged first */
const colorOn=new URLSearchParams(location.search).get('color')==='1';
/* the ruffle bloom with its own palette: same petals and the same random draws as kit's iris, so the grey shape does not move */
function ring(G,n,geoOpt,m,{start=0,tilt=0,z=0,jit=.08,r=.02}={}){Array.from({length:n},(_,i)=>start+i*360/n).forEach((a,i)=>{const h=new THREE.Group();h.rotation.z=THREE.MathUtils.degToRad(a-90)+rnd(-jit,jit);
  const p=new THREE.Mesh(petalGeo({...geoOpt,phase:i*1.7+rnd(0,3)}),m);p.castShadow=p.receiveShadow=true;p.rotation.x=tilt+rnd(-jit,jit);p.position.set(0,r,z+i*.006);p.scale.setScalar(rnd(.93,1.07));h.add(p);G.add(h)})}
const RUF={
 violet:{up:{base:COL.butter,mid:COL.violet,tip:'#e59af2',vein:COL.navy,edge:'#ffe9fb'},low:{base:'#f6d94a',mid:'#6b2fc0',tip:'#46209e',vein:'#f0c2ff',edge:'#f3c9ff'},st:['#fff0a8','#f6d94a']},
 peri:{up:{base:'#eef0ff',mid:COL.peri,tip:'#c9c9ff',vein:COL.navy,edge:'#f4f4ff'},low:{base:'#c9ccff',mid:'#4a3cc0',tip:COL.navy,vein:'#d8dcff',edge:'#dcdcff'},st:['#fff0c8',COL.butter]},
 pink:{up:{base:'#fff0f3',mid:COL.pink,tip:'#f7b8c4',vein:COL.red,edge:'#fff4f6'},low:{base:'#f7c6cf',mid:COL.red,tip:'#7a1020',vein:'#ffd2da',edge:'#ffdbe1'},st:['#fff0c8','#ffd95a']}};
F.ruffle=function(s,o={}){const P=RUF[o.pal||'violet'],G=new THREE.Group();
  const up=petalMat(skin({...P.up,veins:11,veinW:1.5,edgeW:11})),low=petalMat(skin({...P.low,veins:11,veinW:1.5,edgeW:11}));
  ring(G,3,{len:s*1.02,wid:s*.6,cup:.12,across:.18,shape:'cut',ruffle:.14,waves:3.2},low,{start:270,tilt:.1,jit:.04});
  ring(G,3,{len:s*.8,wid:s*.48,cup:.3,across:.28,shape:'cut',ruffle:.15,waves:3.2},up,{start:90,tilt:.34,z:s*.09,jit:.04});
  stamens(G,s*.8,...P.st,9);return G};
/* a stem that starts down inside the spring and grows up out of the right opening */
const SP=[1.55,-.35,-1.5];
function springStem(off,to,face,r,col,info,g={}){const from=[SP[0]+off[0],off[1],off[2]];const pts=growPts(from,[0,1,0],to,face,{s0:.36,...g});
  stemFrom(pts,r,col,{...info,origin:'spring',full:pts.map(p=>p.toArray())});return pts}
function bloom(type,size,off,to,face,roll,name,kind,g={},look={}){const pts=springStem(off,to,face,.09,COL.green,{kind:'bloom',name},g);
  put(F[type](size,look),to,face,roll,{name,kind,size,side:to[0]>-.3?'right':'left'});return pts}
function sPuff(type,size,off,to,g={}){const pts=springStem(off,to,[0,1,.2],.05,COL.olive,{kind:'puff',name:type+' puff'},{sag:.04,s0:.45,s1:.3,...g});
  put(F[type](size,type==='noodle'?{col:'#f0673c'}:{col:'#f3b52c',col2:'#ffe08a'}),to,null,0,{name:type+' puff',kind:'puff',size});return pts}
const pink={base:'#7c0f3a',mid:'#f58bb0',tip:'#ffd2de',vein:'#b81f5c'};
const V_={
/* A. Two sides lean in: C's layout. The spring holds the cup bloom, the ruffle bloom and the pom; the pot holds the burst and the noodle. */
a(){reseed(33);guts(S,COL.pink,[COL.peri,COL.green,COL.pink,COL.violet]);
 const c=bloom('veined',1.75,[-.12,-1.2,.1],[.35,3.6,.75],[-.6,.4,.7],.35,'cup bloom','big',{sag:.05,s0:.42,s1:.36,twist:.3},pink);
 bloom('iris',1.3,[.13,-1.05,-.12],[2.55,4.35,-.9],[.6,.35,.7],-.15,'ruffle bloom','big',{sag:.04,twist:.05});
 sPuff('pom',.3,[.02,-.9,.16],[1.55,1.95,1.15],{sag:.06,twist:-.1});
 leftBloom('starburst',.85,[-1.35,2.75,.45],[-.4,.45,.8],COL.olive,'burst',{sag:.05,twist:.04});
 puff([-2.0,.5,-.1],[.05,1,0],[-2.65,5.1,-.7],'noodle',.3,'#f0673c',COL.olive,{sag:.02,twist:-.06});
 wrap(c,'#c244f4',2.5,.12,.2,.7,'wire round the cup stem')},
/* B. One bouquet: all five stems go down into the spring and the heads gather above the right opening. */
b(){reseed(21);guts(S,COL.violet,['#ff7a45',COL.violet,COL.green,COL.pink]);
 const c=bloom('veined',1.75,[-.14,-1.25,.1],[.85,3.45,.65],[-.55,.35,.75],.2,'cup bloom','big',{sag:.05,s0:.4,twist:.12},pink);
 bloom('iris',1.3,[.15,-1.1,-.1],[2.55,4.45,-.75],[.55,.45,.7],-.3,'ruffle bloom','big',{sag:.04,twist:-.06});
 bloom('starburst',.85,[0,-1.0,-.17],[-.85,2.2,1.0],[-.7,.3,.6],0,'burst','burst',{sag:.18,s0:.55,s1:.3,twist:-.1});
 sPuff('pom',.3,[.12,-.95,.13],[2.25,2.1,1.05],{sag:.05,twist:.08});
 sPuff('noodle',.3,[-.1,-.9,-.14],[-.7,5.05,.9],{sag:.03,twist:-.2});
 wrap(c,'#c244f4',2.5,.12,.2,.7,'wire round the cup stem')}};

/* C. Fuller bouquet (7 Dec, second pass): a ruffle bloom leads, with two more on the right; four bursts from the spring and two from the pot on the left; no cup bloom, no puffs. */
V_.c=function(){reseed(47);guts(S,COL.violet,['#ff7a45',COL.violet,COL.green,COL.pink]);
 const c=bloom('ruffle',2.0,[-.15,-1.25,.08],[1.05,3.45,.55],[-.5,.35,.78],.2,'ruffle bloom','big',{sag:.05,s0:.4,twist:.1},{pal:'violet'});
 bloom('ruffle',1.45,[.16,-1.15,-.1],[3.0,4.75,-.75],[.55,.45,.7],-.3,'ruffle bloom','big',{sag:.04,twist:-.06},{pal:'pink'});
 bloom('ruffle',1.25,[.18,-1.0,.08],[3.15,2.2,.2],[.5,.2,.75],.6,'ruffle bloom','big',{sag:.2,s0:.28,s1:.42,twist:.32},{pal:'peri'});
 bloom('starburst',.78,[.05,-1.1,.17],[1.05,5.7,-.95],[.25,.6,.75],.2,'burst','burst',{sag:.04,s0:.4,s1:.4,twist:.32},{col:'#ff9fc2'});
 bloom('starburst',.62,[-.02,-1.05,-.18],[.2,1.45,.95],[.35,.3,.85],0,'burst','burst',{sag:.08,s0:.4,s1:.3,twist:-.06},{col:'#b3b3ff'});
 bloom('starburst',.48,[.1,-.9,.2],[1.85,.95,1.5],[-.35,.45,.8],.3,'burst','burst',{sag:.02,s0:.45,s1:.3,twist:.04},{col:'#E1EC9B'});
 leftBloom('starburst',1.15,[-1.55,3.85,-.1],[.15,.55,.8],COL.olive,'burst',{sag:.06,twist:.08},{col:'#e09af7'});
 leftBloom('starburst',.7,[-2.5,2.6,.35],[-.8,.15,.6],COL.olive,'burst',{sag:.1,twist:-.12},{col:'#8fd39a'});
 wrap(c,'#c244f4',2.5,.12,.2,.7,'wire round the lead stem')};

/* D (7 Dec): stems are grown, not aimed. Each stem starts upright at its root, leans as it rises and bends a little under its flower;
   the flower sits at the tip facing the way the tip points. Veined blooms on the left pipe, ruffle blooms and bursts out of the spring. */
function grow(root,{len,lx,lz,droop=.1,k=1,bow=0,seg=48}){let p=V(...root);const pts=[p.clone()];let d=V(0,1,0);
  for(let i=1;i<=seg;i++){const t=i/seg;d=V(lx*Math.pow(t,1.4)*k+bow*Math.sin(Math.PI*t)*(1-t),1-droop*t*t,lz*Math.pow(t,1.6)*k).normalize();p=p.clone().addScaledVector(d,len/seg);pts.push(p)}return{pts,tip:p,dir:d}}
function grown(type,size,root,g,name,kind,origin,look={},roll=0,col=COL.green){const {pts,tip,dir}=grow(root,g);
  stemFrom(pts,size>1.2?.09:.065,col,{kind:'bloom',name,origin,full:pts.map(p=>p.toArray())});
  put(F[type](size,look),tip.toArray(),dir.toArray(),roll,{name,kind,size,side:tip.x>-.3?'right':'left'});return pts}
function dBase(o={}){reseed(52);guts(S,COL.violet,['#ff7a45',COL.violet,COL.green,COL.pink]);
 const L=grown('ruffle',2.0,[1.42,-1.2,.05],{bow:0.5,len:6,lx:-0.55,lz:0.4,droop:0,k:2.01},'ruffle bloom','big','spring',{pal:'violet'},.2);
 grown('ruffle',1.45,[1.68,-1.15,-.1],{bow:-0.35,len:5.7,lx:0.43,lz:0.38,droop:0.08,k:2.11},'ruffle bloom','big','spring',{pal:'pink'},-.3);
 grown('ruffle',1.25,[1.72,-1.0,.1],{len:2.91,lx:0.09,lz:0.37,droop:0.24,k:2.7},'ruffle bloom','big','spring',{pal:'peri'},.5);
 if(!o.noTall)grown('starburst',.78,[1.55,-1.1,-.18],{len:6.78,lx:0.01,lz:0.64,droop:0,k:1.76},'burst','burst','spring',{col:'#ff9fc2'});
 grown('starburst',.62,[1.38,-1.0,.15],{len:3.47,lx:-0.5,lz:0.79,droop:0.23,k:1},'burst','burst','spring',{col:'#b3b3ff'});
 grown('starburst',.48,[1.6,-.9,.2],{len:2.13,lx:-0.97,lz:0.53,droop:0.02,k:1.06},'burst','burst','spring',{col:'#E1EC9B'});
 grown('veined',1.35,[-2.0,.45,-.15],{len:4.42,lx:-0.23,lz:0.43,droop:0.01,k:2.02},'cup bloom','big','pot',pink,.3);
 grown('veined',1.05,[-2.12,.45,-.05],{len:2.73,lx:-0.33,lz:0.27,droop:0.25,k:2.17},'cup bloom','big','pot',{base:'#3a0410',mid:'#b81f33',tip:'#f0606a',vein:'#5c0612',anther:'#ffd95a'},-.4);
 wrap(L,'#c244f4',2.5,.12,.2,.7,'wire round the lead stem')}
V_.d=()=>dBase();
// 8 Dec: three ways to fill the hole in D's right set, each D plus one flower (params from tune-d.mjs EXTRA)
V_.e=function(){dBase();grown('ruffle',1.15,[1.62,-1.05,-.05],{len:4.51,lx:-0.17,lz:0.49,droop:0.32,k:1.36,bow:0.57},'ruffle bloom','big','spring',{pal:'peri'},.9)};
V_.f=function(){dBase({noTall:true});grown('starburst',.78,[1.55,-1.1,-.18],{len:6.93,lx:0.02,lz:0.61,droop:0.07,k:1.67,bow:-0.15},'burst','burst','spring',{col:'#ff9fc2'});grown('starburst',1.1,[1.62,-1.05,-.05],{len:4.51,lx:-0.16,lz:0.43,droop:0.19,k:1.65,bow:0.59},'burst','burst','spring',{col:'#b3b3ff'})};
V_.g=function(){dBase();grown('veined',1.0,[1.62,-1.05,-.05],{len:4.73,lx:-0.16,lz:0.47,droop:0.24,k:1.67,bow:0.53},'cup bloom','big','spring',pink,-.6)};
// 8 Dec: other flower types in G's spot (not the left pipe's veined type)
const gStem={len:4.73,lx:-0.16,lz:0.47,droop:0.24,k:1.67,bow:0.53},gRoot=[1.62,-1.05,-.05];
V_.h=function(){dBase();grown('orchid',1.0,gRoot,gStem,'orchid','big','spring',{},-.6)};
V_.i=function(){dBase();grown('hibiscus',1.0,gRoot,gStem,'hibiscus','big','spring',{},-.6)};
V_.j=function(){dBase();grown('iris',1.0,gRoot,gStem,'iris','big','spring',{},-.6)};
V_.k=function(){dBase();grown('carnation',1.0,gRoot,gStem,'carnation','big','spring',{},-.6)};
V_.l=function(){dBase();grown('hellebore',1.0,gRoot,gStem,'hellebore','big','spring',{},-.6)};
V_[which]();

/* ink pass, unchanged from 27 Nov: colour, then edges from depth and facing */
const colorRT=new THREE.WebGLRenderTarget(W,H,{samples:4});colorRT.texture.colorSpace=THREE.SRGBColorSpace;
const nRT=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType});nRT.depthTexture=new THREE.DepthTexture(W,H);
R.setRenderTarget(colorRT);R.render(S,cam);
const hidden=[];S.traverse(o=>{if(o.isMesh&&(o.userData.noink||(o.material.type==='ShaderMaterial'))&&o.visible||o.isLine){o.visible=false;hidden.push(o)}});
S.background=null;S.overrideMaterial=new THREE.MeshNormalMaterial({side:THREE.DoubleSide});R.setClearColor(0x000000,1);R.setRenderTarget(nRT);R.clear();R.render(S,cam);
hidden.forEach(o=>o.visible=true);S.overrideMaterial=null;
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{c:{value:colorRT.texture},n:{value:nRT.texture},d:{value:nRT.depthTexture},px:{value:new THREE.Vector2(1/W,1/H)},near:{value:cam.near},far:{value:cam.far}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D c,n,d;uniform vec2 px;uniform float near,far;varying vec2 u;
 float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
 void main(){float z=lin(u);vec3 nn=texture2D(n,u).xyz;float e=0.,en=0.,mz=z;
  for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 p=u+vec2(cos(a),sin(a))*px*2.1;float q=lin(p);mz=min(mz,q);e=max(e,smoothstep(.14,.24,abs(q-z)));en=max(en,smoothstep(.85,1.15,length(texture2D(n,p).xyz-nn)));}
  float k=max(e,en*.7)*step(mz,far*.9);vec4 col=texture2D(c,u);vec3 ink=mix(col.rgb,vec3(.035,.015,.075),k);gl_FragColor=vec4(${colorOn?'ink':'vec3(dot(ink,vec3(.299,.587,.114)))'},1.);
  #include <colorspace_fragment>
 }`,depthTest:false}));
const qs=new THREE.Scene();qs.add(quad);R.setRenderTarget(null);R.render(qs,new THREE.OrthographicCamera(-1,1,1,-1,0,1));

const kinds=new Set();let textured=0;S.traverse(o=>{if(o.material){kinds.add(o.material.type);const m=o.material.map;if(m&&!(m.image instanceof HTMLCanvasElement))textured++}});
stats.grey=!colorOn;stats.materials=[...kinds];stats.photoTextures=textured;stats.items=parts;
stats.pipeRects=[[-2.05-.56,-2.55,-2.05+.56,1.0],[1.55-.56,-4.95,1.55+.56,-.05]].map(([x0,y0,x1,y1])=>{const a=scr([x0,y1,0]),b=scr([x1,y0,0]);return[a[0],a[1],b[0],b[1]]});
stats.camDir=cam.getWorldDirection(V(0,0,0)).toArray();
const pre=document.createElement('pre');pre.id='stats';pre.style.display='none';pre.textContent=JSON.stringify(stats);document.body.appendChild(pre);
