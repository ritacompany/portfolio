/* Flower type sheet (6 Dec). Three bloom shapes from round 8, each at three angles, in grey so he picks on shape alone.
   Rows: veined bloom (the pink and the red share this shape), purple iris, starburst. Columns: facing you, tilted, side on. */
import {THREE,V,F,tube,mat,aim,reseed} from '../2026-12-03-round8/kit.js';
const W=1500,H=1500;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);document.body.appendChild(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color('#050508');
const cam=new THREE.PerspectiveCamera(13,W/H,40,80);cam.position.set(0,0,60);cam.lookAt(0,0,0);cam.updateMatrixWorld();
const key=new THREE.DirectionalLight('#ffffff',1.9);key.position.set(-5,8,11);S.add(key);S.add(new THREE.AmbientLight('#ffffff',.85));
const pink={base:'#7c0f3a',mid:'#f58bb0',tip:'#ffd2de',vein:'#b81f5c'};
const rows=[['veined',1.5,pink],['iris',1.45,{}],['starburst',1.2,{}]];
const cols=[[[0,0,1],0],[[.55,.55,.63],.3],[[1,.12,.1],0]];
const stemM=mat('#489E54',{glow:.1});
rows.forEach(([type,s,look],r)=>cols.forEach(([dir,roll],c)=>{reseed(40+r*3+c);
  const x=(c-1)*4.3,y=(1-r)*4.3+.55,head=F[type](s,look);head.position.set(x,y,0);aim(head,dir,roll);S.add(head);
  const d=V(...dir).normalize(),a=V(x,y,0),b=a.clone().addScaledVector(d,-.45),m=a.clone().addScaledVector(d,-.75).add(V(0,-.75,0)),e=V(x-d.x*.55+.05,y-2.1,-.3);
  S.add(tube([a,b,m,e],.06,stemM,{seg:80,rad:10}))}));
/* ink pass as in round 8, then grey */
const colorRT=new THREE.WebGLRenderTarget(W,H,{samples:4});colorRT.texture.colorSpace=THREE.SRGBColorSpace;
const nRT=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType});nRT.depthTexture=new THREE.DepthTexture(W,H);
R.setRenderTarget(colorRT);R.render(S,cam);
S.background=null;S.overrideMaterial=new THREE.MeshNormalMaterial({side:THREE.DoubleSide});R.setClearColor(0x000000,1);R.setRenderTarget(nRT);R.clear();R.render(S,cam);S.overrideMaterial=null;
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{c:{value:colorRT.texture},n:{value:nRT.texture},d:{value:nRT.depthTexture},px:{value:new THREE.Vector2(1/W,1/H)},near:{value:cam.near},far:{value:cam.far}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D c,n,d;uniform vec2 px;uniform float near,far;varying vec2 u;
 float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
 void main(){float z=lin(u);vec3 nn=texture2D(n,u).xyz;float e=0.,en=0.,mz=z;
  for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 p=u+vec2(cos(a),sin(a))*px*2.1;float q=lin(p);mz=min(mz,q);e=max(e,smoothstep(.14,.24,abs(q-z)));en=max(en,smoothstep(.85,1.15,length(texture2D(n,p).xyz-nn)));}
  float k=max(e,en*.7)*step(mz,far*.9);vec3 col=mix(texture2D(c,u).rgb,vec3(.035,.015,.075),k);float l=dot(col,vec3(.299,.587,.114));gl_FragColor=vec4(vec3(l),1.);
  #include <colorspace_fragment>
 }`,depthTest:false}));
const qs=new THREE.Scene();qs.add(quad);R.setRenderTarget(null);R.render(qs,new THREE.OrthographicCamera(-1,1,1,-1,0,1));
document.title='done';
