import * as THREE from 'three';
import {RoundedBoxGeometry} from './lib/jsm/geometries/RoundedBoxGeometry.js';
export {THREE};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const COL={green:'#489E54',dgreen:'#215129',peri:'#9090F0',navy:'#2D1782',pink:'#E58598',red:'#C12F33',butter:'#E1EC9B',olive:'#88982F',violet:'#C244F4',plum:'#54176D',white:'#F6F0F4'};
let seed=7; export const reseed=s=>seed=s;
export const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)};
const C=c=>new THREE.Color(c);

const ramp=(()=>{const d=new Uint8Array([105,105,105,255,185,185,185,255,255,255,255,255]);const t=new THREE.DataTexture(d,3,1);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
export function toon(o){return new THREE.MeshToonMaterial({gradientMap:ramp,...o})}
export function mat(color,o={}){const e=o.extra||{};return toon({color,emissive:color,emissiveIntensity:.1+(o.glow??.05)*.2,side:e.side??THREE.FrontSide,transparent:!!e.transparent,opacity:e.opacity??1})}
function mesh(g,m){const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;return x}

/* ---------- petal skin: gradient, veins, spots, edge ---------- */
export function skin({base,mid,tip,vein,veins=11,spots=null,edge=null,edgeW=30,streak=null,veinW=1,midAt=.5}){
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,512,0,0);gr.addColorStop(0,base);gr.addColorStop(midAt,mid||tip);gr.addColorStop(1,tip);g.fillStyle=gr;g.fillRect(0,0,512,512);
  if(streak){const s=g.createRadialGradient(256,470,10,256,430,330);s.addColorStop(0,streak);s.addColorStop(.55,streak+'cc');s.addColorStop(1,streak+'00');g.fillStyle=s;g.save();g.translate(256,0);g.scale(.55,1);g.translate(-256,0);g.fillRect(-300,0,1112,512);g.restore()}
  if(vein){g.strokeStyle=vein;g.lineCap='round';
    for(let i=0;i<veins;i++){const t=i/(veins-1)*2-1;let x=256+t*26,y=512;const ex=256+t*250,ey=40+Math.abs(t)*120;
      g.lineWidth=4.5*veinW;g.globalAlpha=.8;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(256+t*50,360,256+t*190,250,ex,ey);g.stroke();
      for(let k=1;k<7;k++){const u=k/7.4;const bx=(1-u)**3*x+3*(1-u)**2*u*(256+t*50)+3*(1-u)*u*u*(256+t*190)+u**3*ex;const by=(1-u)**3*y+3*(1-u)**2*u*360+3*(1-u)*u*u*250+u**3*ey;
        g.lineWidth=1.8*veinW;g.globalAlpha=.6;for(const s of[-1,1]){g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+s*22,by-22,bx+s*34+rnd(-8,8),by-52+rnd(-8,8));g.stroke()}}}
    g.globalAlpha=1}
  if(spots){g.fillStyle=spots;for(let i=0;i<150;i++){const a=rnd(-1,1),r=rnd(40,300)**1;g.beginPath();g.ellipse(256+a*r*.7,500-r,rnd(2,7),rnd(3,11),a*.5,0,7);g.fill()}}
  if(edge){g.strokeStyle=edge;g.lineWidth=edgeW;g.beginPath();g.moveTo(0,512);g.lineTo(0,0);g.lineTo(512,0);g.lineTo(512,512);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function petalMat(tex,o={}){const e=o.extra||{};return toon({map:tex,side:THREE.DoubleSide,color:'#ffffff',emissive:new THREE.Color('#ffffff'),emissiveMap:tex,emissiveIntensity:.2,transparent:!!e.transparent,opacity:e.opacity??1})}

/* petal lies along +y, face toward +z */
export function petalGeo({len=1,wid=.5,cup=.25,across=.35,ruffle=0,waves=4,tipBack=0,shape='round',phase=0}){
  const U=48,Vn=36,pos=[],uv=[],idx=[];
  for(let i=0;i<=U;i++){const u=i/U;
    let p= shape==='point'? Math.sin(Math.PI*Math.pow(u,.75))**.95*(1-.15*u)
         : shape==='fan'? Math.pow(u,.7)*Math.sqrt(Math.max(0,1-Math.pow(u,7)))*1.05
         : Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(u,.82)*.985)),.55);
    p=Math.max(p,.07*(1-u));
    for(let j=0;j<=Vn;j++){const v=j/Vn*2-1;
      const cut= shape==='cut'? 1+ (u>.35? .09*Math.sin(u*31+phase)+.05*Math.sin(u*57+v):0):1;
      const x=v*wid*p*cut;
      let y=u*len; if(shape==='cut'||shape==='fan') y+= len*.05*Math.sin(v*9+phase)*u**3;
      let z=len*cup*u*u + across*x*x/Math.max(wid,.001) + ruffle*len*Math.sin(v*waves*Math.PI+u*4+phase)*Math.pow(Math.abs(v)*.7+u*.5,2)*u - tipBack*len*Math.pow(Math.max(0,u-.6)/.4,2)*.5;
      pos.push(x,y,z);uv.push(j/Vn,u)}}
  for(let i=0;i<U;i++)for(let j=0;j<Vn;j++){const a=i*(Vn+1)+j,b=a+Vn+1;idx.push(a,a+1,b,b,a+1,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
function ringPetals(G,n,geoOpt,m,{start=0,tilt=0,z=0,jit=.08,r=.02,angles=null,scale=1}={}){
  const list=angles||Array.from({length:n},(_,i)=>start+i*360/n);
  list.forEach((a,i)=>{const h=new THREE.Group();h.rotation.z=THREE.MathUtils.degToRad(a-90)+rnd(-jit,jit);
    const p=mesh(petalGeo({...geoOpt,phase:i*1.7+rnd(0,3)}),m);p.rotation.x=tilt+rnd(-jit,jit);p.position.set(0,r,z+i*.006);p.scale.setScalar(scale*rnd(.93,1.07));h.add(p);G.add(h)})}
function dome(rad,color,bumps=60,bsize=.18,flat=.6,glow=.25){const G=new THREE.Group();const m=mat(color,{glow});
  const s=mesh(new THREE.SphereGeometry(rad,32,18),m);s.scale.z=flat;G.add(s);
  const bm=mat(C(color).offsetHSL(0,0,.12),{glow});const bg=new THREE.SphereGeometry(rad*bsize,10,8);
  for(let i=0;i<bumps;i++){const a=i*2.39996,t=Math.sqrt(i/bumps)*.95;const b=mesh(bg,bm);b.position.set(Math.cos(a)*t*rad,Math.sin(a)*t*rad,Math.sqrt(1-t*t)*rad*flat);G.add(b)}
  return G}
export function tube(pts,r,m,{taper=0,seg=90,rad=14}={}){const cv=new THREE.CatmullRomCurve3(pts.map(p=>Array.isArray(p)?V(...p):p));
  const g=new THREE.TubeGeometry(cv,seg,r,rad,false);
  if(taper){const P=g.attributes.position,per=rad+1;for(let i=0;i<=seg;i++){const c=cv.getPointAt(i/seg),s=1-taper*i/seg;for(let j=0;j<per;j++){const k=i*per+j;const v=V(P.getX(k),P.getY(k),P.getZ(k)).sub(c).multiplyScalar(s).add(c);P.setXYZ(k,v.x,v.y,v.z)}}g.computeVertexNormals()}
  const x=mesh(g,m);x.userData.curve=cv;return x}
function ball(p,r,m){const s=mesh(new THREE.SphereGeometry(r,18,14),m);s.position.copy(p);return s}
function rodBetween(a,b,r,m,seg=7){const d=b.clone().sub(a),L=d.length();const c=mesh(new THREE.CylinderGeometry(r,r,L,seg),m);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return c}
export function aim(obj,dir,roll=0){obj.quaternion.setFromUnitVectors(V(0,0,1),V(...dir).normalize());obj.rotateZ(roll);return obj}

/* ---------- flowers: all face local +z ---------- */
export const F={
 orchid(s,o={}){const G=new THREE.Group();
  const a=petalMat(skin({base:o.base||'#ffd9a0',mid:o.mid||COL.pink,tip:o.tip||COL.peri,vein:o.vein||COL.plum,veins:11,spots:o.spots}));
  const b=petalMat(skin({base:COL.butter,mid:COL.red,tip:o.lip||COL.violet,vein:'#6d0f2a',veins:9}));
  ringPetals(G,3,{len:s,wid:s*.36,cup:.12,across:.25,shape:'point',ruffle:.025,waves:2},a,{angles:[92,218,322],tilt:.02,z:-.08*s});
  ringPetals(G,2,{len:s*.98,wid:s*.66,cup:.2,across:.18,ruffle:.07,waves:3},a,{angles:[22,158],tilt:.1});
  ringPetals(G,1,{len:s*.62,wid:s*.34,cup:.55,across:.9,ruffle:.12,waves:3,tipBack:.5},b,{angles:[270],tilt:.35,z:.05*s});
  ringPetals(G,2,{len:s*.3,wid:s*.14,cup:.8,across:1.2},b,{angles:[245,295],tilt:.8,z:.06*s});
  const n=dome(s*.11,COL.butter,14,.28,1.1,.35);n.position.z=s*.17;G.add(n);return G},
 hibiscus(s,o={}){const G=new THREE.Group();
  const m=petalMat(skin({base:o.base||'#8e1f4f',mid:o.mid||'#f2a3bd',tip:o.tip||'#ffe3ea',vein:o.vein||'#a8265c',veins:15,veinW:1.1}));
  ringPetals(G,5,{len:s,wid:s*.64,cup:.34,across:.22,shape:'cut',ruffle:.075,waves:3},m,{start:90,tilt:.08});
  const n=dome(s*.17,o.center||'#d9688f',34,.2,.42,.18);n.position.z=s*.1;G.add(n);return G},
 frill(s,o={}){const G=new THREE.Group();
  const m=petalMat(skin({base:o.base||COL.plum,mid:o.mid||'#7b2aa8',tip:o.tip||'#e8a6f6',vein:o.vein||'#2a0838',veins:17,edge:o.edge||'#ffd7f2'}));
  [[9,1,.12],[8,.82,.42],[7,.64,.74],[5,.46,1.02],[4,.28,1.25]].forEach(([n,k,t],i)=>ringPetals(G,n,{len:s*k,wid:s*k*.52,cup:.22,across:.25,shape:'fan',ruffle:.14,waves:3.5},m,{start:i*23,tilt:t,z:i*s*.035,jit:.2}));return G},
 carnation(s,o={}){const G=new THREE.Group();
  const m=petalMat(skin({base:'#2a0636',mid:'#8c1c78',tip:'#f06bb4',vein:'#2c0636',veins:21,veinW:1.4,midAt:.6,edge:'#ffd0ea',edgeW:7}),{glow:.1});
  [[8,1.0,.42,0],[9,.96,.6,.03],[8,.9,.78,.07],[8,.82,.94,.11],[7,.72,1.1,.15],[5,.6,1.26,.19],[4,.46,1.4,.22]].forEach(([n,len,t,z],i)=>ringPetals(G,n,{len:s*len,wid:s*len*.52,cup:.1+i*.025,across:.3,ruffle:.075,waves:2.2,shape:'cut'},m,{start:i*41,tilt:t,z:s*z,jit:.22}));
  const gm=mat(COL.dgreen,{glow:.1});const cx=mesh(new THREE.CylinderGeometry(s*.24,s*.1,s*.5,24),gm);cx.rotation.x=Math.PI/2;cx.position.z=-s*.2;G.add(cx);
  const lm=petalMat(skin({base:COL.dgreen,mid:COL.dgreen,tip:COL.green}));ringPetals(G,6,{len:s*.5,wid:s*.12,cup:.55,across:1,shape:'point'},lm,{tilt:.75,z:-s*.05});return G},
 hellebore(s,o={}){const G=new THREE.Group();
  const m=petalMat(skin({base:COL.olive,mid:COL.butter,tip:'#f4f8cf',vein:'#7a1d3c',veins:13,spots:'#8c1f45'}));
  ringPetals(G,5,{len:s,wid:s*.62,cup:.42,across:.3,ruffle:.035,waves:2},m,{start:90,tilt:.12});
  ringPetals(G,5,{len:s*.66,wid:s*.36,cup:.55,across:.5},m,{start:126,tilt:.5,z:s*.08});
  const gm=petalMat(skin({base:COL.dgreen,mid:COL.olive,tip:COL.butter}));
  ringPetals(G,10,{len:s*.3,wid:s*.1,cup:.9,across:1},gm,{tilt:.65,z:s*.16,jit:.2});
  const n=dome(s*.12,COL.butter,30,.2,.8,.2);n.position.z=s*.2;G.add(n);return G},
 iris(s,o={}){const G=new THREE.Group();
  const up=petalMat(skin({base:COL.butter,mid:COL.violet,tip:'#e59af2',vein:COL.navy,veins:11,veinW:1.5,edge:'#ffe9fb',edgeW:11}));
  const low=petalMat(skin({base:'#f6d94a',mid:'#6b2fc0',tip:'#46209e',vein:'#f0c2ff',veins:11,veinW:1.5,edge:'#f3c9ff',edgeW:11}));
  ringPetals(G,3,{len:s*1.02,wid:s*.6,cup:.12,across:.18,shape:'cut',ruffle:.14,waves:3.2},low,{start:270,tilt:.1,jit:.04});
  ringPetals(G,3,{len:s*.8,wid:s*.48,cup:.3,across:.28,shape:'cut',ruffle:.15,waves:3.2},up,{start:90,tilt:.34,z:s*.09,jit:.04});
  stamens(G,s*.8,'#fff0a8','#f6d94a',9);return G},
 ghost(s){const G=new THREE.Group();
  const tex=skin({base:'#dff8ff',mid:COL.peri,tip:'#7ef2e4',vein:'#ffffff',veins:17});
  const m=petalMat(tex,{glow:.4,extra:{transparent:true,opacity:.5,depthWrite:false,iridescence:1,roughness:.12}});
  ringPetals(G,5,{len:s,wid:s*.58,cup:.3,across:.3,shape:'cut',ruffle:.11,waves:3},m,{start:90,tilt:.1});
  const em=new THREE.LineBasicMaterial({color:'#d9f6ff',transparent:true,opacity:.7});
  G.traverse(o=>{if(o.isMesh){const P=o.geometry.attributes.position,per=37;for(const j of[0,per-1]){const pts=[];for(let i=0;i<=48;i++)pts.push(V(P.getX(i*per+j),P.getY(i*per+j),P.getZ(i*per+j)));o.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),em))}}});
  const sm=mat('#eafcff',{glow:.6});for(let i=0;i<11;i++){const a=i/11*6.28,e=V(Math.cos(a)*s*rnd(.15,.34),Math.sin(a)*s*rnd(.15,.34),s*rnd(.5,.72));G.add(tube([V(0,0,0),V(e.x*.3,e.y*.3,e.z*.65),e],s*.011,sm,{seg:24,rad:6}));G.add(ball(e,s*.035,sm))}return G},
 sorrel(s){const G=new THREE.Group();const m=petalMat(skin({base:'#fbe9a0',mid:'#fffdfb',tip:'#ffffff',vein:'#f0b9c8',veins:9,veinW:.8}),{glow:.2});
  const n=5;for(let i=0;i<n;i++){const h=new THREE.Group();h.rotation.z=i/n*6.283;const p=mesh(petalGeo({len:s,wid:s*.55,cup:.42,across:.28,shape:'fan'}),m);p.rotation.x=.18;p.rotation.y=.28;h.add(p);G.add(h)}
  const d=dome(s*.14,'#f2d94b',10,.35,.9,.4);d.position.z=s*.14;G.add(d);return G},
 minilily(s){const G=new THREE.Group();const m=petalMat(skin({base:'#14060f',mid:'#fbf6f8',tip:'#ffffff',streak:'#17080f',vein:'#4a2a3a',veins:9,edge:'#1c0a14'}));
  ringPetals(G,3,{len:s,wid:s*.44,cup:.4,across:.4,shape:'point',tipBack:.4},m,{start:90,tilt:.25});
  ringPetals(G,3,{len:s*.92,wid:s*.4,cup:.45,across:.45,shape:'point',tipBack:.4},m,{start:150,tilt:.35,z:s*.03});
  const y=mat(COL.butter,{glow:.4});for(let i=0;i<5;i++){const e=V(rnd(-.18,.18)*s,rnd(-.18,.18)*s,s*rnd(.55,.7));G.add(tube([V(0,0,0),e],s*.015,y,{seg:8,rad:5}));G.add(ball(e,s*.045,y))}return G},
 starburst(s,o={}){const G=new THREE.Group();
  const cup=mesh(new THREE.SphereGeometry(s*.34,28,16,0,6.283,0,1.9),mat(COL.red,{glow:.25}));cup.rotation.x=-Math.PI/2;cup.position.z=s*.05;G.add(cup);
  const d=dome(s*.24,'#e4572e',40,.14,.35,.3);d.position.z=s*.14;G.add(d);
  const a=mat(o.col||'#ff9fc2',{glow:.45}),b=mat('#fff3d6',{glow:.55}),w=mat('#ffe4f0',{glow:.5});const bg=new THREE.SphereGeometry(s*.028,8,6);
  for(let i=0;i<64;i++){const an=i*2.39996,t=rnd(.35,1);const from=V(Math.cos(an)*s*.3,Math.sin(an)*s*.3,s*.1);const to=V(Math.cos(an)*s*(.45+t*.55),Math.sin(an)*s*(.45+t*.55),s*(.08+(1-t)*.62+rnd(-.1,.12)));
    const rod=rodBetween(from,to,s*.018,i%3?a:w,5);rod.userData.noink=true;G.add(rod);const t2=mesh(bg,b);t2.scale.setScalar(1.7);t2.position.copy(to);G.add(t2)}
  return G},
 curl(s){const G=new THREE.Group();const stemM=mat('#6d8f8a',{glow:.12}),bell=petalMat(skin({base:'#e9d8ff',mid:COL.peri,tip:'#c9b8ff',vein:'#5a3fd0',veins:7}),{glow:.35}),th=mat('#7d8cff',{glow:.7}),tip=mat(COL.violet,{glow:.7}),fz=mat('#d9707e',{glow:.3});
  const pts=[];for(let i=0;i<=40;i++){const t=i/40,a=-1.2+t*5.4,r=s*(.85-.6*t);pts.push(V(Math.cos(a)*r,Math.sin(a)*r*.82,Math.sin(t*3)*s*.16))}
  const sp=tube(pts,s*.09,stemM,{taper:.65});G.add(sp);const cv=sp.userData.curve;
  for(let i=0;i<260;i++){const t=rnd(0,1),p=cv.getPointAt(t);const d=V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize();G.add(rodBetween(p,p.clone().addScaledVector(d,s*.2),s*.006,fz,4))}
  for(let i=0;i<20;i++){const t=i/20*.8,p=cv.getPointAt(t),out=p.clone().setZ(0).normalize();const f=new THREE.Group();
    ringPetals(f,5,{len:s*.25,wid:s*.14,cup:.55,across:.7},bell,{start:i*30,tilt:.45});const dir=out.clone().add(V(0,0,rnd(.2,1))).normalize();
    f.position.copy(p).addScaledVector(dir,s*.14);f.quaternion.setFromUnitVectors(V(0,0,1),dir);G.add(f);
    for(let k=0;k<3;k++){const e=p.clone().addScaledVector(dir.clone().add(V(rnd(-.5,.5),rnd(-.5,.5),rnd(-.4,.4))).normalize(),s*rnd(.55,.85));G.add(tube([p,p.clone().lerp(e,.55).add(V(0,s*.05,0)),e],s*.007,th,{seg:10,rad:4}));G.add(ball(e,s*.02,tip))}}
  return G},
 pom(s,o={}){const G=new THREE.Group();const m=mat(o.col||'#f3b52c',{glow:.22}),m2=mat(o.col2||'#ffd95a',{glow:.28});G.add(ball(V(0,0,0),s*.5,mat(o.core||'#c9760f')));
  for(let i=0;i<330;i++){const y=1-2*(i+.5)/330,r=Math.sqrt(1-y*y),a=i*2.39996;const d=V(Math.cos(a)*r,y,Math.sin(a)*r);const e=d.clone().multiplyScalar(s*rnd(.86,1.06));const mm=i%3?m:m2;G.add(rodBetween(d.clone().multiplyScalar(s*.4),e,s*.04,mm,6));G.add(ball(e,s*.042,mm))}return G},
 noodle(s,o={}){const G=new THREE.Group();const col=o.col||'#f0673c';const m=mat(col,{glow:.2}),m2=mat(C(col).offsetHSL(.03,0,.14),{glow:.28});G.add(ball(V(0,0,0),s*.72,mat(C(col).offsetHSL(0,0,-.18))));
  for(let i=0;i<62;i++){let d=V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize();const pts=[];for(let k=0;k<5;k++){d=d.clone().add(V(rnd(-.55,.55),rnd(-.55,.55),rnd(-.55,.55))).normalize();pts.push(d.clone().multiplyScalar(s*rnd(.8,1)))}G.add(tube(pts,s*.065,i%3?m:m2,{seg:18,rad:6}))}return G},
};

export function leaf(len,wid,o={}){const m=petalMat(skin({base:COL.dgreen,mid:o.mid||COL.green,tip:o.tip||'#8fcf6a',vein:'#cdeb8a',veins:9,veinW:.9}),{glow:.07});return mesh(petalGeo({len,wid,cup:o.cup??.28,across:.55,shape:'point',ruffle:.05,waves:2,tipBack:o.tipBack??.3}),m)}

/* ---------- corals: three different ideas ---------- */
function grad(a,b,t){return C(a).lerp(C(b),t)}
/* 1. candy fingers: the body itself is made of glossy fingers */
export function candyCluster(center,R,cols,n=130,fl=.26){const G=new THREE.Group();G.add(ball(center,R*.66,mat(cols[0],{glow:.1})));n=Math.round(n*.78);
  const ms=[0,.25,.5,.75,1].map(t=>mat(grad(cols[0],cols[1],t),{glow:.08+t*.14}));
  for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996;const d=V(Math.cos(a)*r,y,Math.sin(a)*r).add(V(rnd(-.12,.12),rnd(-.12,.12),rnd(-.12,.12))).normalize();
    const rr=R*.145*rnd(.82,1.15),L=R*rnd(.18,.42);const from=center.clone().addScaledVector(d,R*.52),to=center.clone().addScaledVector(d,R*.7+L);
    const c=mesh(new THREE.CapsuleGeometry(rr,from.distanceTo(to),8,14),ms[Math.min(4,Math.floor((d.z+1)/2*3+rnd(0,2)))]);c.position.copy(from).add(to).multiplyScalar(.5);c.quaternion.setFromUnitVectors(V(0,1,0),d);G.add(c);
    if(i%4===0)G.add(ball(to.clone().addScaledVector(d,rr*.55),rr*.62,ms[4]))}
  return G}
/* a little candy star bloom that opens straight out of the fingers */
export function candyStar(s,a,b){const G=new THREE.Group();const m=mat(a,{glow:.2}),t=mat(b,{glow:.45});for(let i=0;i<11;i++){const an=i/11*6.283,e=V(Math.cos(an)*s,Math.sin(an)*s,s*.34);const c=mesh(new THREE.CapsuleGeometry(s*.13,e.length()*.8,6,10),m);c.position.copy(e).multiplyScalar(.56);c.quaternion.setFromUnitVectors(V(0,1,0),e.clone().normalize());G.add(c);G.add(ball(e,s*.15,t))}G.add(ball(V(0,0,s*.1),s*.3,t));return G}
/* 2. morphing lumps: soft fat arms that open into ruffled cups with warm insides */
export function lumpArm(pts,r,colA,colB){const G=new THREE.Group();const cv=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));const ms=Array.from({length:8},(_,i)=>mat(grad(colA,colB,i/7),{glow:.12}));
  for(let i=0;i<=44;i++){const t=i/44,p=cv.getPointAt(t),rr=r*(1-.38*t)*(1+.16*Math.sin(t*21)+rnd(-.05,.05));G.add(ball(p,rr,ms[Math.floor(t*7)]));
    if(i%4===0)for(let k=0;k<3;k++){const d=V(rnd(-1,1),rnd(-1,1),rnd(-.4,1)).normalize();G.add(ball(p.clone().addScaledVector(d,rr*.95),rr*rnd(.32,.56),ms[Math.min(7,Math.floor(t*7)+1)]))}}
  return G}
export function cup(r,outer,inner){const G=new THREE.Group();
  const prof=[];for(let i=0;i<=20;i++){const t=i/20;prof.push(new THREE.Vector2(r*(.22+.85*Math.pow(t,.8)),r*1.05*t*t+r*.1*t))}
  const g=new THREE.LatheGeometry(prof,64);const P=g.attributes.position;for(let k=0;k<P.count;k++){const x=P.getX(k),y=P.getY(k),z=P.getZ(k),a=Math.atan2(z,x),t=Math.min(1,Math.max(0,y/(r*1.15)));const w=1+.14*Math.sin(a*7)*t*t;P.setXYZ(k,x*w,y+r*.09*Math.sin(a*7+1.6)*t*t,z*w)}g.computeVertexNormals();
  const o=mesh(g,mat(outer,{glow:.12,extra:{side:THREE.FrontSide}}));const i=mesh(g,mat(inner,{glow:.55,extra:{side:THREE.BackSide}}));
  const w=new THREE.Group();w.add(o,i);w.rotation.x=Math.PI/2;G.add(w);
  const lip=[];for(let k=0;k<=64;k++){const a=k/64*6.283,wv=1+.14*Math.sin(a*7);lip.push(V(Math.cos(a)*r*1.07*wv,Math.sin(a)*r*1.07*wv,r*1.15+r*.09*Math.sin(a*7+1.6)))}
  G.add(tube(lip,r*.085,mat(C(outer).offsetHSL(0,0,.16),{glow:.25}),{seg:96,rad:8}));
  const bm=mat('#ffe08a',{glow:.7});for(let k=0;k<9;k++){const a=k*2.4,t=Math.sqrt(k/9)*r*.34;G.add(ball(V(Math.cos(a)*t,Math.sin(a)*t,r*.32+rnd(0,r*.16)),r*.085,bm))}
  return G}
/* 3. ruffled ledges: layered wavy plates standing behind one another */
export function plate(r,base,mid,rim,waves=7,amp=.2){const U=26,A=150,pos=[],col=[],idx=[],top=[];const ca=C(base),cm=C(mid),cr=C(rim),ph=rnd(0,6);
  for(let i=0;i<=U;i++){const u=i/U;for(let j=0;j<=A;j++){const t=j/A,an=(t-.5)*4.9;const rr=r*u*(1+.09*Math.sin(an*5+ph)*u);
    const x=Math.sin(an)*rr,z=Math.cos(an)*rr*.82,y=r*(.42*u*u+amp*u*u*u*Math.sin(an*waves+ph)+.035*u*Math.sin(an*23)*Math.sin(u*17));
    pos.push(x,y,z);const c=u<.6?ca.clone().lerp(cm,u/.6):cm.clone().lerp(cr,Math.pow((u-.6)/.4,1.6));c.multiplyScalar(1.12-.38*Math.max(0,Math.sin(an*30))*u);col.push(c.r,c.g,c.b);if(i===U)top.push(V(x,y,z))}}
  for(let i=0;i<U;i++)for(let j=0;j<A;j++){const a0=i*(A+1)+j,b0=a0+A+1;idx.push(a0,b0,a0+1,b0,b0+1,a0+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
  const G=new THREE.Group();G.add(mesh(g,toon({vertexColors:true,side:THREE.DoubleSide,emissive:C(mid),emissiveIntensity:.22})));G.add(tube(top,r*.026,mat(rim,{glow:.35}),{seg:300,rad:8}));
  const vm=new THREE.MeshBasicMaterial({color:C(rim).lerp(C('#ffffff'),.5)});for(let q=1;q<12;q++){const j=Math.round(q/12*A);for(const[off,from,to]of[[0,4,U-1],[5,15,U-1],[-5,15,U-1]]){const pts=[];for(let i=from;i<=to;i+=3){const jj=Math.max(0,Math.min(A,j+Math.round(off*(i-from)/(to-from))));const k3=(i*(A+1)+jj)*3;pts.push(V(pos[k3],pos[k3+1]+.022,pos[k3+2]))}const t=tube(pts,r*(off?.008:.013),vm,{seg:20,rad:5});t.userData.noink=true;G.add(t)}}
  return G}

/* ---------- hardware ---------- */
export function spray(p,s,n=13){const G=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:'#8e9cc0'}),hi=new THREE.MeshBasicMaterial({color:'#dfe6fa'});
  for(let i=0;i<n;i++){const a=i/n*6.283+rnd(-.2,.2),e=V(Math.cos(a),Math.sin(a),rnd(-.2,.45)).multiplyScalar(s*rnd(.55,1.05));const t=tube([V(0,0,0),e.clone().multiplyScalar(.5).add(V(rnd(-.1,.1)*s,.14*s,0)),e],.034,i%3?m:hi,{taper:.92,seg:16,rad:6});t.userData.noink=true;G.add(t)}
  G.position.set(...p);return G}
export function boot(from,dir,body,collar){const G=new THREE.Group();const d=V(...dir).normalize();const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d);
  const c=mesh(new THREE.CylinderGeometry(.14,.17,.52,28),mat(body));c.position.y=.26;G.add(c);
  for(let i=0;i<5;i++){const t=mesh(new THREE.TorusGeometry(.172-i*.007,.032,12,32),mat(body));t.rotation.x=Math.PI/2;t.position.y=.07+i*.092;G.add(t)}
  const col=mesh(new THREE.CylinderGeometry(.19,.19,.13,32),mat(collar,{glow:.14}));col.position.y=.56;G.add(col);
  const lip=mesh(new THREE.CylinderGeometry(.11,.13,.1,24),toon({color:'#dfe3ee'}));lip.position.y=.66;G.add(lip);
  G.position.copy(V(...from));G.quaternion.copy(q);G.userData.end=V(...from).addScaledVector(d,.7);return G}
export function beaded(pts,col){const G=new THREE.Group();const cv=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));const m=mat(col,{glow:.2});G.add(tube(pts,.022,m,{seg:60,rad:6}));const n=Math.floor(cv.getLength()/.15);for(let i=1;i<n;i++)G.add(ball(cv.getPointAt(i/n),.052,m));return G}
function glass(tint,base=.07,edge=.8){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,uniforms:{c:{value:C(tint)},b:{value:base},e:{value:edge}},
  vertexShader:'varying vec3 n,v,w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform vec3 c;uniform float b,e;varying vec3 n,v,w;void main(){vec3 N=normalize(n),I=normalize(v);float d=abs(dot(N,I));float rim=1.-smoothstep(.36,.42,d);float s=step(.965,dot(N,normalize(vec3(-.55,.3,.78))));vec3 col=mix(c,vec3(.93,.93,1.),max(rim*.55,s));gl_FragColor=vec4(col,clamp(b+rim*e*.75+s*.6,0.,1.));}'})}
export function pipe(scene){const R=.56;const G=new THREE.Group();const gm=glass('#8686f5',.2,.74);const ring=glass('#dcdcff',.5,.5);
  const path=pts=>{const cp=new THREE.CurvePath();pts.forEach(s=>cp.add(s));return cp};
  const L=(a,b)=>new THREE.LineCurve3(V(...a),V(...b)),Q=(a,b,c)=>new THREE.QuadraticBezierCurve3(V(...a),V(...b),V(...c));
  const left=path([L([-2.05,1.0,-.15],[-2.05,-1.7,-.15]),Q([-2.05,-1.7,-.15],[-2.05,-2.55,-.15],[-1.2,-2.55,-.1]),L([-1.2,-2.55,-.1],[1.55,-2.55,0])]);
  const right=path([L([1.55,-.05,0],[1.55,-4.0,0]),Q([1.55,-4.0,0],[1.55,-4.95,0],[.55,-4.95,0]),L([.55,-4.95,0],[-1.5,-4.95,0])]);
  for(const p of[left,right]){const t=new THREE.Mesh(new THREE.TubeGeometry(p,260,R,56,false),gm);t.renderOrder=20;G.add(t)}
  const band=toon({color:'#c9c9f4',emissive:'#6c6cc0',emissiveIntensity:.5,transparent:true,opacity:.62,side:THREE.DoubleSide,depthWrite:false});
  const collar=(p,dir,r=.63,h=.2)=>{const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),V(...dir).normalize());const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,56,1,true),band);c.position.set(...p);c.quaternion.copy(q);c.renderOrder=21;G.add(c)};
  collar([-2.05,1.0,-.15],[0,1,0],.62,.14);collar([-2.05,-1.55,-.15],[0,1,0]);collar([-.95,-2.55,-.09],[1,0,0]);collar([.92,-2.55,-.02],[1,0,0]);
  collar([1.55,-.05,0],[0,1,0],.62,.14);collar([1.55,-1.7,0],[0,1,0]);collar([1.55,-3.4,0],[0,1,0]);collar([-1.5,-4.95,0],[-1,0,0],.62,.14);
  scene.add(G);return G}
/* the settled guts: pot, wires, lever connector, candy cables, cat toy spring, control box */
export function guts(scene,potCol,cableCols){const G=new THREE.Group();
  const pot=mesh(new THREE.LatheGeometry([[0,0],[.19,0],[.24,.12],[.36,1.0],[.43,1.04],[.43,1.2],[.34,1.2],[.31,1.1],[0,1.1]].map(p=>new THREE.Vector2(...p)),48),mat(potCol,{glow:.16}));pot.position.set(-2.05,-.8,-.15);G.add(pot);
  ['#f6d94a','#ff6f91','#6fe0c0'].forEach((c,i)=>G.add(tube([[-2.15+i*.1,-.78,-.15],[-2.2+i*.2,-1.7,-.25+i*.15],[-1.5,-2.4-i*.05,-.3+i*.22],[-.45,-2.5-i*.09,-.2+i*.18]],.028,mat(c,{glow:.3}))));
  const con=mesh(new RoundedBoxGeometry(.7,.42,.5,4,.09),toon({color:'#dfe6ff',transparent:true,opacity:.65,emissive:'#33375a'}));con.position.set(-.15,-2.58,-.02);G.add(con);
  for(let i=0;i<3;i++){const l=mesh(new RoundedBoxGeometry(.15,.3,.26,3,.05),mat(COL.violet,{glow:.25}));l.position.set(-.36+i*.21,-2.28,.03);l.rotation.z=.18;G.add(l)}
  const plugX=[-.42,0,.42,.84];
  const routes=[
    [[.2,-2.6,0],[.95,-2.62,.15],[1.28,-3.2,.2],[1.27,-4.2,.15],[.75,-4.72,.25],[plugX[0],-4.55,.75]],
    [[1.33,.05,-.18],[1.3,-1.5,-.22],[1.34,-3.4,-.12],[1.4,-4.45,0],[.6,-4.82,.1],[plugX[1],-4.55,.75]],
    [[1.55,.08,.2],[1.58,-1.5,.22],[1.55,-3.4,.2],[1.55,-4.55,.2],[.8,-4.98,.35],[plugX[2],-4.62,.82]],
    [[1.78,.05,-.05],[1.8,-1.5,0],[1.78,-3.4,.02],[1.72,-4.65,.1],[1.0,-5.12,.35],[plugX[3],-4.7,.9]]];
  routes.forEach((r,i)=>G.add(tube(r,.068,mat(cableCols[i],{glow:.14}),{seg:150,rad:14})));
  const hel=[];for(let i=0;i<=260;i++){const t=i/260,a=t*Math.PI*2*8;hel.push(V(1.55+Math.cos(a)*.34,-.35-t*1.15,Math.sin(a)*.34))}G.add(tube(hel,.048,mat(COL.pink,{glow:.2}),{seg:600,rad:10}));
  const box=new THREE.Group();const b=mesh(new RoundedBoxGeometry(2.1,1.25,.82,5,.16),mat(COL.green,{glow:.07}));box.add(b);
  const scr=mesh(new RoundedBoxGeometry(1.0,.76,.07,3,.05),mat('#0e1630',{glow:.1}));scr.position.set(-.38,.02,.42);box.add(scr);
  const wave=mat('#7ef2e4',{glow:1});for(let r=0;r<3;r++){const p=[];for(let i=0;i<=40;i++)p.push(V(-.78+i*.02,.22-r*.23+Math.sin(i*(1.1+r*.4))*.07*Math.sin(i/13),.47));box.add(tube(p,.012,wave,{seg:80,rad:5}))}
  for(let i=0;i<3;i++){const w=mesh(new RoundedBoxGeometry(.5,.2,.09,3,.05),mat(['#ffd95a','#ff8a5c','#ffd95a'][i],{glow:.9}));w.position.set(.55,.28-i*.29,.42);box.add(w)}
  box.position.set(.3,-5.2,.82);G.add(box);
  plugX.forEach((x,i)=>{const c=boot([x,-4.6,.74+i*.05],[0,1,-.12],'#f4f1ea',cableCols[i]);c.scale.setScalar(.62);G.add(c)});
  const stub=mesh(new THREE.CylinderGeometry(.43,.43,.4,40),mat(COL.butter,{glow:.1}));stub.position.set(-.82,-5.18,.74);stub.rotation.z=Math.PI/2;G.add(stub);
  scene.add(G);return G}

/* the main inspiration: broad cupped petals with a bold vein net and stamens in the middle (after Cable flower) */
function netSkin(base,mid,tip,vein){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');const gr=g.createLinearGradient(0,512,0,0);gr.addColorStop(0,base);gr.addColorStop(.42,mid);gr.addColorStop(1,tip);g.fillStyle=gr;g.fillRect(0,0,512,512);
  g.strokeStyle=vein;g.lineCap='round';
  const branch=(x,y,a,len,w,depth)=>{const x2=x+Math.sin(a)*len,y2=y-Math.cos(a)*len;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.sin(a*.55)*len*.55,y-Math.cos(a*.55)*len*.55,x2,y2);g.stroke();
    if(depth>0){branch(x2,y2,a-.2-rnd(0,.14),len*.7,w*.66,depth-1);branch(x2,y2,a+.2+rnd(0,.14),len*.7,w*.66,depth-1)}};
  for(let i=0;i<7;i++){const a=(i-3)*.2;branch(256+(i-3)*9,520,a,200,13-Math.abs(i-3),2)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function stamens(G,s,col,tipCol,n=13){const a=mat(col,{glow:.3}),b=mat(tipCol,{glow:.3});for(let i=0;i<n;i++){const an=i*2.39996,t=Math.sqrt((i+.6)/n),e=V(Math.cos(an)*s*.3*t,Math.sin(an)*s*.3*t,s*(.52-.14*t+rnd(-.03,.04)));G.add(tube([V(0,0,0),V(e.x*.35,e.y*.35,e.z*.62),e],s*.014,a,{seg:18,rad:6}));G.add(ball(e,s*.045,b))}}
F.veined=function(s,o={}){const G=new THREE.Group();const m=petalMat(netSkin(o.base||'#7c0f3a',o.mid||'#f58bb0',o.tip||'#ffd2de',o.vein||'#b81f5c'));
  ringPetals(G,5,{len:s,wid:s*.54,cup:.34,across:.26,ruffle:.06,waves:2.4,tipBack:.14},m,{angles:[96,164,236,318,24],tilt:.1,jit:.05});
  const h=dome(s*.17,'#4a0a26',26,.2,.4,.2);h.position.z=s*.1;G.add(h);stamens(G,s,'#ffe6a8',o.anther||'#2a0616',14);return G};
F.wave=function(s,o={}){const G=new THREE.Group();const m=petalMat(netSkin(o.base||'#23126a',o.mid||'#6a5ae8',o.tip||'#d3d0ff',o.vein||'#ffffff'));
  ringPetals(G,5,{len:s,wid:s*.6,cup:.28,across:.22,shape:'fan',ruffle:.17,waves:3.2},m,{angles:[92,168,238,314,22],tilt:.14,jit:.08});
  ringPetals(G,3,{len:s*.52,wid:s*.36,cup:.45,across:.4,shape:'fan',ruffle:.16,waves:3},m,{start:30,tilt:.6,z:s*.07});
  stamens(G,s,'#e9e4ff','#ffd95a',11);return G};
export function tiny(s,petal,heart){const G=new THREE.Group();const m=mat(petal,{glow:.35,extra:{side:THREE.DoubleSide}});for(let i=0;i<5;i++){const a=i/5*6.283;const p=mesh(new THREE.SphereGeometry(s*.5,14,10),m);p.scale.set(1,.72,.24);p.position.set(Math.cos(a)*s*.52,Math.sin(a)*s*.52,0);p.rotation.z=a;G.add(p)}G.add(ball(V(0,0,s*.16),s*.28,mat(heart,{glow:.4})));return G}
