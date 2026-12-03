import {THREE,V,COL,F,pipe,guts,tube,mat,aim,boot,spray,plate,lumpArm,tiny,stamens,reseed,rnd} from './kit.js';
const which=new URLSearchParams(location.search).get('v')||'a';
const W=1200,H=1600;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);document.body.appendChild(R.domElement);
const S=new THREE.Scene();const BG=new THREE.Color('#050508');S.background=BG;
const cam=new THREE.PerspectiveCamera(28,W/H,5,60);cam.position.set(-3.6,1.5,26);cam.lookAt(.1,-.05,0);
const key=new THREE.DirectionalLight('#ffffff',1.9);key.position.set(-5,8,11);key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9});key.shadow.bias=-.001;S.add(key);
S.add(new THREE.AmbientLight('#ffffff',.85));

const stats={v:which,heads:[],puffStems:[],flowerStems:[],tips:[],tiny:[],items:[],metal:0};
const parts=[];
function put(obj,pos,facing,roll,info){obj.position.set(...pos);if(facing)aim(obj,facing,roll||0);S.add(obj);parts.push(info.name);if(info.kind)stats.heads.push({...info,pos,facing:facing||[0,0,1]});return obj}
const stem=(pts,r=.095,col=COL.green)=>{const t=tube(pts,r,mat(col,{glow:.05}),{taper:.2});S.add(t);return t};
/* a puff on a plain stem with one gentle bend */
function puff(from,to,type,size,col,stemCol){const a=V(...from),b=V(...to),m=a.clone().lerp(b,.5).add(V((b.x-a.x)*-.04,(b.y-a.y)*.02,0));const t=tube([a,m,b],.045,mat(stemCol,{glow:.15}),{seg:50,rad:8});S.add(t);
  const pts=t.userData.curve.getPoints(40).map(p=>p.toArray());stats.puffStems.push(pts);put(F[type](size,type==='noodle'?{col}:{col,col2:'#ffe08a'}),to,null,0,{name:type+' puff'})}
function ends(cols){const dirs=[[-.55,.75,.38],[.04,.96,-.26],[.74,.62,.22]];return dirs.map((d,i)=>{const base=[[1.3,.16,-.12],[1.56,.2,.16],[1.8,.14,-.02]][i],c=[[1.33,-.1,-.18],[1.55,-.1,.2],[1.78,-.1,-.05]][i];
  S.add(tube([c,[(c[0]+base[0])/2,.07,(c[2]+base[2])/2],base],.068,mat(cols[i+1])));const b=boot(base,d,'#f4f1ea',cols[i+1]);S.add(b);return b.userData.end.toArray()})}
const metal=(p,s)=>{put(spray([0,0,0],s,11),p,null,0,{name:'metal'});stats.metal++};
/* soft rounded coral arms. Nothing sits on the ends. Tiny flowers are sprinkled along the sides. */
function coral(arms,colA,colB,flowers){arms.forEach(([pts,r])=>{S.add(lumpArm(pts,r,colA,colB));stats.tips.push(pts[pts.length-1]);parts.push('coral arm')});
  const hues=[['#ffd95a','#d9482f'],['#c9a6ff','#ffe08a'],['#ff9fc9','#fff0a8'],['#8ff0dc','#7a2a8a']];
  flowers.forEach(([p,s],i)=>{const f=tiny(s,...hues[i%4]);f.position.set(...p);aim(f,[rnd(-.4,.4),rnd(-.1,.5),1],rnd(0,3));S.add(f);stats.tiny.push(p)});parts.push('tiny flowers')}
const along=(pts,t,front)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));const p=c.getPointAt(t);return[p.x+rnd(-.12,.12),p.y,p.z+front]};
function plates(list,trunkCol){const tm=mat(trunkCol);list.forEach(([p,r,tip,roll,turn,c])=>{const l=plate(r,...c,6,.2);l.position.set(...p);l.rotation.set(tip+.82,turn,roll);S.add(l);const g=new THREE.Group();stamens(g,r*.95,'#fff0c8','#ffd95a',9);g.position.set(p[0],p[1]+.12,p[2]+.18);aim(g,[roll*-.5,.55,1]);S.add(g);S.add(tube([[-2.1,.55,-.2],[(p[0]-2.1)/2,(p[1]+.9)/2,p[2]-.35],p],.11,tm,{taper:.4}));parts.push('wavy veined plate');stats.heads.push({name:'wavy veined plate',kind:'plate',pos:p,facing:[0,1,.6]})})}
function bursts(list){const sm=mat('#7a2240');list.forEach(([p,s,f],i)=>{stem([[-2.05+(i-1)*.1,.35,0],[(-2.05+p[0])/2,(.6+p[1])/2,p[2]*.6],[p[0]-f[0]*.2,p[1]-f[1]*.2,p[2]-.25]],.06,'#7a2240');put(F.starburst(s),p,f,i,{name:'starburst',kind:'burst'})})}
/* the stem runs right into the back of the flower, with a small green cup where they join */
const bloom=(type,size,pos,face,roll,from,mid,name,o)=>{const s=size*1.1,f=V(...face).normalize(),end=V(...pos).addScaledVector(f,-.06),A=V(...from),dist=A.distanceTo(end);
  /* one gentle bend only: lean from the cable end toward the back of the flower */
  const ctrl=A.clone().lerp(end,.5).lerp(end.clone().addScaledVector(f,-dist*.5),.45),q=new THREE.QuadraticBezierCurve3(A,ctrl,end),pts=q.getPoints(10);stem(pts,.12);stats.flowerStems.push(q.getPoints(40).map(p=>p.toArray()));
  const cupM=mat(COL.dgreen);const c=new THREE.Mesh(new THREE.CylinderGeometry(s*.17,.11,.34,20),cupM);c.position.copy(V(...pos).addScaledVector(f,-.17));c.quaternion.setFromUnitVectors(V(0,1,0),f);S.add(c);put(F[type](s,o||{}),pos,face,roll,{name,kind:'big',side:'right',veined:true,size:s})};

pipe(S);
const V_={
/* A. The flowers you liked on B move to the right. The coral gets calm. */
a(){reseed(5);const cb=[COL.violet,COL.pink,'#ff7a45',COL.peri];guts(S,COL.butter,cb);const[g0,g1,g2]=ends(cb);
 const arms=[[[[-2.05,.4,-.15],[-2.15,1.4,-.15],[-2.6,2.1,0],[-2.55,3.2,0]],.34],[[[-2.4,1.8,-.05],[-3.25,2.1,.25],[-3.5,2.85,.25]],.25],[[[-2.1,1.35,-.15],[-1.45,2.05,.2],[-1.55,2.8,.25]],.26],[[[-2.55,2.65,0],[-1.95,3.15,-.35],[-1.95,3.6,-.4]],.2],[[[-2.55,2.55,0],[-3.15,3.15,-.3],[-3.05,3.65,-.35]],.2],[[[-2.1,.8,-.15],[-2.95,1.15,.35],[-3.25,1.5,.5]],.21]];
 coral(arms,'#8e2468','#ff86a8',[[along(arms[0][0],.36,.42),.15],[along(arms[0][0],.62,.38),.13],[along(arms[0][0],.8,.34),.11],[along(arms[1][0],.4,.32),.13],[along(arms[1][0],.68,.3),.1],[along(arms[2][0],.42,.34),.14],[along(arms[2][0],.68,.3),.11],[along(arms[3][0],.55,.28),.09],[along(arms[4][0],.5,.28),.1],[along(arms[5][0],.5,.3),.11]]);
 metal([-2.75,2.0,.65],.68);metal([-1.6,2.3,.68],.56);
 bloom('wave',1.5,[.45,3.3,-.55],[-.62,.62,.62],.3,g0,[.3,1.7,-.3],'wavy veined bloom',{base:'#2a0f6a',mid:'#7a55e0',tip:'#dccdff'});
 bloom('iris',1.28,[2.7,2.0,.85],[.55,.42,.7],.1,g2,[2.8,.95,.55],'big purple iris');
 puff(g1,[2.05,4.95,-.6],'noodle',.36,'#f0673c',COL.green);puff(g2,[3.45,3.9,-.5],'noodle',.3,'#f0673c',COL.green);puff(g0,[-.15,1.35,.5],'noodle',.25,COL.violet,COL.green);},
/* B. Closest to your Cable flower: big pink veined blooms. B's old left side stays, thinned out. */
b(){reseed(19);const cb=['#ff7a45',COL.violet,COL.green,COL.pink];guts(S,COL.violet,cb);const[g0,g1,g2]=ends(cb);
 plates([[[-2.25,3.35,-.8],1.15,.32,-.1,-.2,['#0b4a58','#14998c','#9dffe6']],[[-2.95,2.35,-.45],1.12,.2,.3,.36,['#23126a','#5a50d8','#d3d0ff']],[[-1.55,2.3,-.5],1.0,.24,-.34,-.36,['#6a0c48','#cf347f','#ffc2df']]],'#3b2a86');
 bursts([[[-2.15,3.0,.55],.66,[-.05,.35,1]],[[-3.0,1.35,.95],.58,[-.35,.12,1]],[[-1.45,1.15,1.15],.52,[.2,.1,1]]]);
 metal([-1.3,3.35,.35],.6);metal([-3.05,1.8,.8],.55);
 bloom('veined',1.52,[1.0,2.35,1.0],[-.66,.64,.58],.15,g0,[.7,1.05,.8],'main veined bloom');
 bloom('veined',1.18,[2.95,3.55,-.8],[.62,.5,.55],-.5,g2,[2.95,1.7,-.55],'deep red veined bloom',{base:'#3a0410',mid:'#b81f33',tip:'#f0606a',vein:'#5c0612',anther:'#ffd95a'});
 puff(g1,[1.45,4.85,-1.2],'pom',.38,'#f3b52c',COL.olive);puff(g2,[3.6,1.65,.2],'noodle',.28,'#f0673c',COL.olive);},
/* C. Two things in one pot: a low coral and a tall starburst bunch. */
c(){reseed(31);const cb=[COL.peri,COL.green,COL.pink,COL.violet];guts(S,COL.pink,cb);const[g0,g1,g2]=ends(cb);
 const arms=[[[[-2.05,.4,-.2],[-2.35,1.2,-.15],[-2.95,1.75,.1],[-2.95,2.75,.1]],.33],[[[-2.75,1.55,0],[-3.45,1.65,.35],[-3.65,2.3,.35]],.23],[[[-2.9,2.2,.1],[-2.35,2.65,-.45],[-2.45,3.25,-.55]],.2],[[[-2.05,.7,-.2],[-2.75,.9,.45],[-3.25,.75,.7]],.2],[[[-2.95,2.5,.1],[-3.45,2.9,-.3],[-3.35,3.35,-.35]],.17]];
 coral(arms,'#4a1a7a','#c98aff',[[along(arms[0][0],.34,.42),.14],[along(arms[0][0],.62,.38),.12],[along(arms[0][0],.8,.34),.1],[along(arms[1][0],.45,.3),.12],[along(arms[1][0],.7,.28),.1],[along(arms[2][0],.5,.28),.09],[along(arms[3][0],.55,.28),.11],[along(arms[4][0],.45,.24),.09]]);
 bursts([[[-1.7,3.35,.35],.76,[.1,.3,1]],[[-1.15,2.15,.9],.6,[.28,.12,1]],[[-2.2,2.15,1.0],.5,[-.12,.12,1]]]);
 metal([-3.1,2.0,.68],.62);metal([-2.55,1.3,.6],.52);
 bloom('iris',1.42,[1.0,3.55,-.35],[-.5,.52,.7],.2,g0,[.65,1.85,-.1],'big purple iris');
 bloom('veined',1.3,[2.6,1.85,1.05],[.5,.72,.5],.5,g2,[2.75,.85,.75],'main veined bloom');
 puff(g1,[2.2,5.1,-.9],'noodle',.34,'#f0673c',COL.green);puff(g2,[3.5,3.65,-.7],'pom',.32,'#f3b52c',COL.green);puff(g0,[-.2,1.55,.4],'noodle',.25,COL.violet,COL.green);}};
V_[which]();

/* ink pass: draw colour, then find edges from depth and facing and ink them. This is what separates front from back. */
const size={x:W,y:H};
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
const pre=document.createElement('pre');pre.id='stats';pre.style.display='none';pre.textContent=JSON.stringify(stats);document.body.appendChild(pre);
