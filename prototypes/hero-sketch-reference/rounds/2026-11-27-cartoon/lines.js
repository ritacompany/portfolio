import {THREE,V,COL,pipe,guts,tube,mat,boot,reseed} from './kit.js';
const clear=new URLSearchParams(location.search).has('clear');
const W=2400,H=3200;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:false});R.setSize(W,H);R.setPixelRatio(1);document.body.appendChild(R.domElement);
const S=new THREE.Scene();
/* same camera as the colour sketches, pulled in a little around the base */
const cam=new THREE.PerspectiveCamera(28,W/H,5,60);cam.position.set(-3.6,1.5,26);cam.lookAt(.1,-.05,0);
function ends(cols){const dirs=[[-.55,.75,.38],[.04,.96,-.26],[.74,.62,.22]];return dirs.map((d,i)=>{const base=[[1.3,.16,-.12],[1.56,.2,.16],[1.8,.14,-.02]][i],c=[[1.33,-.1,-.18],[1.55,-.1,.2],[1.78,-.1,-.05]][i];
  S.add(tube([c,[(c[0]+base[0])/2,.07,(c[2]+base[2])/2],base],.068,mat(cols[i+1])));const b=boot(base,d,'#f4f1ea',cols[i+1]);S.add(b);return b.userData.end.toArray()})}
reseed(5);
const pipeG=pipe(S);const cb=[COL.violet,COL.pink,'#ff7a45',COL.peri];const gutsG=guts(S,COL.butter,cb);ends(cb);
/* the control box sits in front, so it hides whatever is behind it in both passes */
const box=gutsG.children.find(o=>o.isGroup&&o.position.y<-5&&o.position.z>.5);
const others=S.children.filter(o=>o!==pipeG);
function normals(rt,showPipe){
  const keep=[];S.traverse(o=>{if(o.isMesh)keep.push([o,o.visible,o.material])});
  pipeG.visible=showPipe;
  gutsG.children.forEach(o=>{o.visible=showPipe?o===box:true});
  others.forEach(o=>{if(o!==gutsG)o.visible=!showPipe});
  S.overrideMaterial=new THREE.MeshNormalMaterial({side:THREE.DoubleSide});R.setClearColor(0x000000,1);R.setRenderTarget(rt);R.clear();R.render(S,cam);S.overrideMaterial=null;
  pipeG.visible=true;gutsG.children.forEach(o=>o.visible=true);others.forEach(o=>o.visible=true)}
const mk=()=>{const t=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType});t.depthTexture=new THREE.DepthTexture(W,H);return t};
const A=mk(),B=mk();normals(A,false);normals(B,true);
const C3=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
{const swapped=[];let id=0;S.traverse(o=>{if(o.isMesh){id++;swapped.push([o,o.material]);o.material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});o.material.color.setRGB((id%7)/7+.07,(Math.floor(id/7)%7)/7+.07,(Math.floor(id/49)%7)/7+.07,THREE.LinearSRGBColorSpace)}});
 pipeG.visible=false;R.setClearColor(0x000000,1);R.setRenderTarget(C3);R.clear();R.render(S,cam);pipeG.visible=true;swapped.forEach(([o,m])=>o.material=m)}
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,blending:THREE.NoBlending,uniforms:{ids:{value:C3.texture},n1:{value:A.texture},d1:{value:A.depthTexture},n2:{value:B.texture},d2:{value:B.depthTexture},px:{value:new THREE.Vector2(1/W,1/H)},near:{value:cam.near},far:{value:cam.far},clr:{value:clear?1:0}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D ids,n1,d1,n2,d2;uniform vec2 px;uniform float near,far,clr;varying vec2 u;
 float lin(sampler2D d,vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
 float edge(sampler2D n,sampler2D d,float w){float k=0.;for(int r=1;r<=2;r++){for(int i=0;i<16;i++){float a=float(i)*.3927;vec2 p=u+vec2(cos(a),sin(a))*px*w*float(r)*.5;float z=lin(d,u),q=lin(d,p);
   float e=smoothstep(.14,.24,abs(q-z));float f=smoothstep(.8,1.1,length(texture2D(n,p).xyz-texture2D(n,u).xyz));k=max(k,max(e,f)*step(min(z,q),far*.9));}}return k;}
 void main(){float inner=edge(n1,d1,3.0);
  float det=0.;for(int i=0;i<16;i++){float a=float(i)*.3927;det=max(det,step(.05,length(texture2D(ids,u+vec2(cos(a),sin(a))*px*2.6).rgb-texture2D(ids,u).rgb)));}
  float k=max(max(inner,det),edge(n2,d2,4.4));k=smoothstep(.25,.75,k);
  gl_FragColor=clr>.5?vec4(0.,0.,0.,k):vec4(vec3(1.-k),1.);}`,depthTest:false}));
const qs=new THREE.Scene();qs.add(quad);R.setRenderTarget(null);R.setClearColor(0x000000,0);R.clear();R.render(qs,new THREE.OrthographicCamera(-1,1,1,-1,0,1));
