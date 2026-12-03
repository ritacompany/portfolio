import {THREE,V,COL,F,pipe,guts,tube,mat,aim,spray,plate,lumpArm,tiny,stamens,reseed,rnd} from './kit.js';
/* Round 8 (3 Dec). Same settled parts as the 27 Nov cartoon round. What changes is how things grow:
   stems are grown curves with weight, cables leave the pipe, twist and become stems, wires wrap, heads tilt and overlap. */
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
const pink={base:'#7c0f3a',mid:'#f58bb0',tip:'#ffd2de',vein:'#b81f5c'},red={base:'#3a0410',mid:'#b81f33',tip:'#f0606a',vein:'#5c0612',anther:'#ffd95a'};
const V_={
/* A. One sweep. Everything leans along a single line from the coral at lower left up to the big bloom at upper right. */
a(){reseed(8);const cb=[COL.violet,COL.pink,'#ff7a45',COL.peri];guts(S,COL.butter,cb);
 const arms=[[[[-2.05,.4,-.15],[-2.0,1.4,-.1],[-1.6,2.2,.05],[-.95,2.75,.05]],.32],[[[-2.05,1.2,-.12],[-2.65,1.85,.2],[-2.55,2.6,.25],[-2.05,3.05,.2]],.24],[[[-1.75,2.0,0],[-1.35,2.75,-.35],[-.95,3.4,-.45]],.18],[[[-2.05,.85,-.12],[-2.75,1.05,.4],[-3.05,1.5,.5]],.19]];
 coral(arms,'#8e2468','#ff86a8',[[along(arms[0][0],.35,.4),.15],[along(arms[0][0],.6,.36),.13],[along(arms[0][0],.8,.33),.1],[along(arms[1][0],.45,.3),.13],[along(arms[1][0],.72,.28),.1],[along(arms[2][0],.5,.26),.1],[along(arms[3][0],.55,.3),.11]]);
 wrap(arms[0][0],'#6fe0c0',4.5,.36,.05,.85,'pot wire up the coral');
 metal([-2.6,2.0,.6],.6);metal([-1.25,2.4,.62],.5);
 const [e0,e1,e2]=braid([cb[1],cb[2],cb[3]],[2.05,1.55,.1],1.4);
 cableBloom(e0,[3.05,4.35,.35],[-.55,.42,.72],'veined',1.55,COL.green,'main veined bloom',{look:pink,roll:.25},{sag:.06,twist:.05});
 cableBloom(e1,[2.85,1.6,1.0],[.72,.2,.62],'iris',1.25,COL.dgreen,'big purple iris',{roll:-.2},{sag:.24,s0:.26});
 cableBloom(e2,[1.75,3.35,-1.1],[-.75,.35,.55],'veined',.85,COL.green,'small red veined bloom',{look:red,roll:.6},{sag:.1});
 puff([-1.95,.5,-.1],[.15,1,0],[-.55,1.55,.65],'noodle',.27,'#f0673c',COL.olive,{sag:.03});
 puff(e2.p.toArray(),[.1,1,0],[2.35,5.4,-1.3],'pom',.34,'#f3b52c',COL.olive,{sag:.02,twist:-.04},'braid')},
/* B. A cable trunk. The three cables braid into one trunk that rises and splits, like a little tree made of wire. */
b(){reseed(21);const cb=['#ff7a45',COL.violet,COL.green,COL.pink];guts(S,COL.violet,cb);
 const p1=wavePlate([-2.85,2.55,-.4],1.1,.2,.6,['#23126a','#5a50d8','#d3d0ff'],'#3b2a86');
 wavePlate([-2.45,3.7,-.9],1.0,.3,-.35,['#0b4a58','#14998c','#9dffe6'],'#3b2a86');
 const s1=leftBloom('starburst',.62,[-3.15,1.35,.85],[-.75,.15,.7],'#7a2240','starburst',{sag:.04});
 wrap(s1.pts,'#ffd95a',3.5,.13,.05,.75,'pot wire up a starburst stem');
 metal([-2.35,1.75,.75],.5);
 const [e0,e1,e2]=braid([cb[1],cb[2],cb[3]],[1.25,2.15,.2],2.2);
 band(e0.p,e0.d,'#f4f1ea',4,.24);parts.push('zip tie at the split');
 cableBloom(e0,[.55,3.75,1.1],[.3,.5,.8],'veined',1.6,COL.green,'main veined bloom',{look:pink,roll:.1,cableShare:.12},{sag:.05,s0:.3});
 cableBloom(e1,[1.85,4.6,-1.0],[-.05,.9,.4],'veined',1.2,COL.dgreen,'deep red veined bloom',{look:red,roll:-.5,cableShare:.12},{sag:.04,twist:.06});
 cableBloom(e2,[2.85,2.35,.6],[.85,.08,.5],'iris',1.3,COL.green,'big purple iris',{roll:.15,cableShare:.15},{sag:.3,s0:.2,twist:-.08});
 wrap(stats.stems.at(-1).pts,'#ff6f91',2.5,.12,.1,.7,'wire round the iris stem');
 puff(e1.p.toArray(),[.2,1,0],[2.85,5.55,-.4],'noodle',.32,'#f0673c',COL.olive,{sag:.02},'braid');
 puff([-2.0,.5,-.15],[.2,1,0],[-.6,1.45,.9],'pom',.3,'#f3b52c',COL.olive,{sag:.03,twist:.05})},
/* C. Lean in. The big bloom reaches across the gap toward the left; the starburst bunch leans back to meet it. */
c(){reseed(33);const cb=[COL.peri,COL.green,COL.pink,COL.violet];guts(S,COL.pink,cb);
 const arms=[[[[-2.05,.4,-.2],[-2.3,1.1,-.15],[-2.85,1.55,.1],[-3.1,2.25,.1]],.3],[[[-2.6,1.4,0],[-3.25,1.45,.35],[-3.55,1.95,.35]],.2],[[[-2.05,.7,-.2],[-2.7,.9,.45],[-3.2,.8,.7]],.19]];
 coral(arms,'#4a1a7a','#c98aff',[[along(arms[0][0],.34,.4),.14],[along(arms[0][0],.6,.36),.12],[along(arms[0][0],.82,.32),.1],[along(arms[1][0],.5,.28),.11],[along(arms[2][0],.55,.28),.11]]);
 wrap(arms[0][0],'#ffd95a',3.5,.33,.05,.8,'pot wire up the coral');
 metal([-3.0,2.3,.55],.55);
 const b1=leftBloom('starburst',.78,[-1.2,3.35,.3],[-.3,.35,1],'#7a2240','starburst',{sag:.05,twist:.04});
 leftBloom('starburst',.6,[-.85,2.1,.95],[0,.6,.8],'#7a2240','starburst',{sag:.06});
 leftBloom('starburst',.48,[-1.75,2.5,-.6],[-.9,.6,.45],'#7a2240','starburst',{sag:.04});
 const [e0,e1,e2]=braid([cb[1],cb[2],cb[3]],[1.6,1.2,.15],1.8);
 cableBloom(e0,[.35,3.65,.75],[-.6,.4,.7],'veined',1.55,COL.green,'main veined bloom',{look:pink,roll:.35},{sag:.05,s0:.55,s1:.36,twist:.34});
 cableBloom(e1,[2.6,4.45,-.95],[.85,.35,.5],'iris',1.2,COL.dgreen,'big purple iris',{roll:-.15},{sag:.03,twist:.03});
 cableBloom(e2,[2.95,1.45,1.0],[.45,.7,.55],'veined',.9,COL.green,'small red veined bloom',{look:red,roll:.4},{sag:.3,s0:.16});
 wrap(stats.stems.at(-3).pts,'#c244f4',2.5,.12,.15,.7,'wire round the big stem');
 puff(e1.p.toArray(),[.15,1,0],[3.3,2.55,-.6],'pom',.3,'#f3b52c',COL.olive,{sag:.03},'braid');
 puff([-2.0,.5,-.1],[.05,1,0],[-2.55,4.2,-.9],'noodle',.3,'#f0673c',COL.olive,{sag:.02,twist:-.05})}};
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
  float k=max(e,en*.7)*step(mz,far*.9);vec4 col=texture2D(c,u);gl_FragColor=vec4(mix(col.rgb,vec3(.035,.015,.075),k),1.);
  #include <colorspace_fragment>
 }`,depthTest:false}));
const qs=new THREE.Scene();qs.add(quad);R.setRenderTarget(null);R.render(qs,new THREE.OrthographicCamera(-1,1,1,-1,0,1));

const kinds=new Set();let textured=0;S.traverse(o=>{if(o.material){kinds.add(o.material.type);const m=o.material.map;if(m&&!(m.image instanceof HTMLCanvasElement))textured++}});
stats.materials=[...kinds];stats.photoTextures=textured;stats.items=parts;
stats.pipeRects=[[-2.05-.56,-2.55,-2.05+.56,1.0],[1.55-.56,-4.95,1.55+.56,-.05]].map(([x0,y0,x1,y1])=>{const a=scr([x0,y1,0]),b=scr([x1,y0,0]);return[a[0],a[1],b[0],b[1]]});
stats.camDir=cam.getWorldDirection(V(0,0,0)).toArray();
const pre=document.createElement('pre');pre.id='stats';pre.style.display='none';pre.textContent=JSON.stringify(stats);document.body.appendChild(pre);
