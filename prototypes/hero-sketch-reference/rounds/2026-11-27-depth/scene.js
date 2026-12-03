import {candyStar,THREE,V,COL,F,leaf,pipe,guts,tube,mat,aim,boot,beaded,spray,candyCluster,lumpArm,cup,plate,reseed,rnd} from './kit.js';
import {RoomEnvironment} from './lib/jsm/environments/RoomEnvironment.js';

const which=new URLSearchParams(location.search).get('v')||'a';
const W=1200,H=1600;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.92;
document.body.appendChild(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color('#050508');
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;
const cam=new THREE.PerspectiveCamera(30,W/H,.1,100);cam.position.set(-5.2,2.6,24.2);cam.lookAt(.05,-.05,0);
S.fog=new THREE.Fog('#050508',23.8,33);
const key=new THREE.DirectionalLight('#fff4e6',1.9);key.position.set(-6,9,10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9});key.shadow.bias=-.0006;key.shadow.radius=6;S.add(key);
const rimA=new THREE.DirectionalLight('#7d8cff',2.0);rimA.position.set(8,3,-6);S.add(rimA);
const rimB=new THREE.DirectionalLight('#ff6fb5',1.3);rimB.position.set(-9,0,-5);S.add(rimB);
S.add(new THREE.HemisphereLight('#c9ccff','#150a22',.3));

const stats={v:which,heads:[],stems:[],grips:[],coral:''};
const parts=[];
function put(obj,pos,facing,roll,info){obj.position.set(...pos);if(facing)aim(obj,facing,roll||0);S.add(obj);parts.push({obj,info});if(info)stats.heads.push({...info,pos,facing:facing||[0,0,1]});return obj}
const GREEN=mat(COL.green,{glow:.07}),DGREEN=mat(COL.dgreen,{glow:.08});
function stem(pts,r=.085,m=GREEN,taper=.25,track=true){const t=tube(pts,r,m,{taper});S.add(t);parts.push({obj:t,info:{name:'stem'}});if(track)stats.stems.push(pts);return t}
function lf(pos,dirUp,face,len,wid,o){const l=leaf(len,wid,o);const g=new THREE.Group();g.add(l);const y=V(...dirUp).normalize();let z=V(...face);z.sub(y.clone().multiplyScalar(z.dot(y))).normalize();const x=y.clone().cross(z);g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));g.position.set(...pos);S.add(g);parts.push({obj:g,info:{name:'leaf'}})}
/* three cable ends at the right opening, each leaning a different way in space */
function ends(list,cols){return list.map((d,i)=>{const base=[[1.3,.16,-.16],[1.56,.2,.2],[1.8,.14,-.04]][i];const curve=[[1.33,-.1,-.18],[1.55,-.1,.2],[1.78,-.1,-.05]][i];
  S.add(tube([curve,[(curve[0]+base[0])/2,.07,(curve[2]+base[2])/2],base],.068,mat(cols[i+1],{glow:.14})));
  const b=boot(base,d,'#f4f1ea',cols[i+1]);S.add(b);parts.push({obj:b,info:{name:'grip'}});stats.grips.push(d);return b.userData.end.toArray()})}

pipe(S);
const V_={
/* A. CANDY TIDE: the coral is a candy mass that spills over the rim. Big blooms sweep up and toward the viewer. */
a(){reseed(11);const cables=[COL.violet,COL.pink,'#ff7a45',COL.peri];guts(S,COL.butter,cables);
 const [g0,g1,g2]=ends([[-.78,.62,.1],[.1,.62,.78],[.5,.68,-.55]],cables);
 stats.coral='candy fingers that are the whole coral';
 const heads=[[[-2.25,1.95,.15],.92,['#125a66','#58e0b8']],[[-3.35,2.75,-.75],.74,[COL.navy,'#7f8cff']],[[-1.35,3.0,-1.2],.66,[COL.plum,'#d24cf0']],[[-1.5,1.25,1.0],.5,['#a8265c','#ff8a54']],[[-3.05,1.15,.75],.52,['#46660f','#d8ee3c']],[[-2.45,3.65,-.2],.44,['#8e1245','#ff5d97']]];
 heads.forEach(([p,r,c])=>put(candyCluster(V(0,0,0),r,c,Math.round(90+r*80),.3),p,null,0,{name:'candy coral',kind:'coral'}));
 const arm=mat('#cbe36a',{glow:.1});
 [[[-2.05,.3,-.15],[-2.1,1.1,-.05],[-2.25,1.8,.1]],[[-2.1,1.1,-.1],[-2.9,1.9,-.5],[-3.3,2.6,-.7]],[[-2.0,1.2,-.2],[-1.5,2.1,-.8],[-1.4,2.9,-1.15]],[[-2.05,.9,0],[-1.7,1.15,.6],[-1.5,1.22,.95]],[[-2.1,.8,0],[-2.7,.9,.5],[-3.0,1.1,.7]],[[-2.2,2.0,.1],[-2.5,2.8,0],[-2.45,3.55,-.2]]].forEach(p=>S.add(tube(p,.17,arm,{taper:.2})));
 [[[-2.5,1.45,1.3],.34,'#9a4bd6','#e8ff7a',[-.15,-.1,1]],[[-3.45,2.2,.2],.3,'#e0467f','#ffd36b',[-.7,.1,.7]],[[-1.75,3.2,-.35],.28,'#27a98f','#f4ff9a',[.35,.4,1]]].forEach(([p,sz,c1,c2,f])=>put(candyStar(sz,c1,c2),p,f,0,null));
 put(F.sorrel(.5),[-2.85,2.2,.95],[-.35,.1,1],.4,{name:'sorrel',kind:'small',on:'coral'});
 put(F.minilily(.58),[-1.5,2.35,.5],[.35,.25,1],-.5,{name:'amaryllis',kind:'small',on:'coral'});
 put(F.frill(.46),[-3.55,3.25,-.1],[-.6,.45,.8],0,{name:'carnation',kind:'small',on:'coral'});
 put(F.sorrel(.38),[-1.65,.95,1.55],[.05,-.1,1],1.2,{name:'sorrel',kind:'small',on:'coral'});
 put(F.sorrel(.33),[-1.75,3.65,-.55],[.2,.5,.9],.2,{name:'sorrel',kind:'small',on:'coral'});
 put(spray([0,0,0],.75),[-2.8,1.65,.9],null,0,null);put(spray([0,0,0],.6),[-1.65,2.65,-.2],null,0,null);
 /* star bloom leans out in front of the pipe, second one stands high and back */
 stem([g0,[.1,1.35,.55],[-.15,1.9,1.4],[.05,2.5,1.75]],.12);
 put(F.orchid(1.58),[.12,2.68,1.95],[-.22,.12,1],-.12,{name:'veined orchid',kind:'big',side:'right',veined:true});
 stem([g2,[2.55,1.7,-.9],[2.35,3.1,-1.35],[2.25,4.05,-1.35]],.11);
 put(F.hibiscus(1.35),[2.25,4.15,-1.25],[.28,.18,1],.35,{name:'veined hibiscus',kind:'big',side:'right',veined:true});
 stem([g1,[2.0,1.3,1.15],[2.75,1.55,1.2],[3.15,2.05,.9]],.07,DGREEN);
 put(F.iris(.74),[3.2,2.12,.95],[.45,.2,1],.2,{name:'iris',kind:'side',side:'right',veined:true});
 [[[g1[0],g1[1],g1[2]],[1.25,2.6,-.4],[.7,4.15,-1.6],[.5,5.05,-1.7],'#f0673c',.42],[g2,[2.7,1.5,-.2],[3.5,3.1,.1],[3.55,4.55,.2],'#f0673c',.34],[g0,[.2,.95,-.9],[-.35,1.15,-1.3],[-.55,1.55,-1.5],COL.violet,.3]].forEach(([a,b,c,d,col,sz])=>{S.add(beaded([a,b,c,d],col));put(F.noodle(sz,{col}),d,null,0,{name:'noodle puff',kind:'puff',side:'right'})});
 lf([1.45,.75,-.5],[1,.45,-.35],[0,.3,1],2.1,.55);lf([1.35,.7,-.75],[-.75,.75,-.45],[0,0,1],2.2,.62,{mid:COL.dgreen});lf([1.7,.7,.15],[.85,-.12,.55],[0,1,.4],1.35,.4);lf([-2.5,.75,-.7],[-1,.35,-.3],[0,.2,1],1.5,.45,{mid:COL.dgreen});
},
/* B. TWO IN ONE POT: a ruffled ledge coral rises at the back, starburst bushels burst out in front of it as their own sets. */
b(){reseed(23);const cables=['#ff7a45',COL.violet,COL.green,COL.pink];guts(S,COL.violet,[cables[0],cables[1],cables[2],cables[3]]);
 const [g0,g1,g2]=ends([[-.45,.55,.72],[-.18,.95,-.3],[.9,.42,.12]],cables);
 stats.coral='layered ruffled ledges, a wavy plate coral';
 const trunk=mat('#3b2a86',{glow:.12});S.add(tube([[-2.05,.5,-.2],[-2.15,1.6,-.7],[-2.45,2.6,-.85],[-2.3,3.55,-.8]],.2,trunk,{taper:.55}));
 [[[-2.3,3.65,-.8],.92,.62,.1,-.2,['#0b4a58','#14998c','#9dffe6']],[[-3.15,2.75,-.5],.95,.5,.3,.45,['#23126a','#5a50d8','#d3d0ff']],[[-1.6,2.8,-.65],.85,.48,-.35,-.45,['#6a0c48','#cf347f','#ffc2df']],[[-2.45,2.0,-.2],1.05,.4,.08,.1,['#4a1268','#9a38d0','#ffa8f0']],[[-1.55,1.35,.15],.8,.34,-.3,-.3,['#4f5c0a','#a8bd24','#f6ffa8']],[[-3.2,1.55,.1],.72,.34,.38,.4,['#7a2410','#e05a2a','#ffd0a0']]].forEach(([p,r,tip,roll,turn,c])=>{const l=plate(r,...c);l.position.set(...p);l.rotation.set(tip+.5,turn,roll);S.add(l);S.add(tube([[-2.15,p[1]-.7,-.55],[p[0],p[1]-.3,p[2]-.1],p],.12,trunk,{taper:.3}));parts.push({obj:l,info:{name:'ledge coral'}});stats.heads.push({name:'ledge coral',kind:'coral',pos:p,facing:[0,0,1]})});
 put(F.sorrel(.4),[-3.55,3.1,.25],[-.4,.15,1],.3,{name:'sorrel',kind:'small',on:'coral'});
 put(F.sorrel(.38),[-2.15,3.98,-.35],[0,.3,1],1.0,{name:'sorrel',kind:'small',on:'coral'});
 put(F.minilily(.52),[-1.4,3.22,-.05],[.3,.25,1],.2,{name:'amaryllis',kind:'small',on:'coral'});
 /* starburst sets: their own stems out of the pot, in front of and beside the coral */
 const sm=mat('#7a2240',{glow:.12});
 [[[-3.05,.95,1.35],.62,[-.45,.2,1]],[[-2.2,1.4,1.75],.68,[0,.3,1]],[[-2.75,.0,1.65],.48,[-.5,-.15,1]],[[-1.35,.8,1.8],.52,[.25,.05,1]]].forEach(([p,s,f],i)=>{stem([[-2.05+(i-1.5)*.08,.3,-.05],[(-2.05+p[0])/2,(.9+p[1])/2,.65+i*.1],[p[0]-f[0]*.25,p[1]-f[1]*.25,p[2]-.25]],.055,sm,.2,false);put(F.starburst(s),p,f,i,{name:'starburst set',kind:'set',on:'own stem'})});
 put(F.curl(.7),[-3.75,-.45,.6],[-.25,.15,1],.25,{name:'curl',kind:'set',on:'own stem'});stem([[-2.1,.75,.1],[-3.1,.2,.4],[-3.65,-.6,.5]],.07,mat('#6d8f8a',{glow:.1}),.3,false);
 stem([g0,[.25,1.5,1.35],[.45,2.5,1.9],[.25,3.1,1.65]],.12);
 put(F.iris(1.34),[.27,3.2,1.75],[-.18,.45,1],.15,{name:'ruffled iris',kind:'big',side:'right',veined:true});
 stem([g2,[3.05,.8,-.3],[3.7,1.5,-1.0],[3.45,2.2,-1.75]],.12);
 put(F.hellebore(1.38),[3.15,2.55,-1.25],[.45,.2,1],-.2,{name:'hellebore facing out',kind:'big',side:'right',veined:true});
 [[g1,[1.25,2.3,-1.0],[1.7,3.9,-1.2],[1.55,4.6,-1.1],'#f3b52c',.5,'pom'],[g1,[1.0,1.7,-.5],[.1,3.7,-1.6],[-.45,4.75,-1.7],'#f3b52c',.34,'pom'],[g2,[3.0,.9,-1.2],[4.0,2.6,-1.6],[3.7,4.45,-1.4],'#f0673c',.4,'noodle']].forEach(([a,b,c,d,col,sz,k])=>{S.add(beaded([a,b,c,d],col));put(F[k](sz,k==='noodle'?{col}:{}),d,null,0,{name:k+' puff',kind:'puff',side:'right'})});
 put(spray([0,0,0],.7),[-1.35,1.25,.7],null,0,null);put(spray([0,0,0],.55),[-2.9,2.9,-.1],null,0,null);
 lf([1.4,.75,-.55],[-.35,1,-.5],[0,0,1],2.35,.7,{mid:COL.dgreen});lf([1.75,.75,-1.6],[1,-.05,-.4],[0,.5,1],1.9,.52);lf([1.35,.65,.35],[-.9,.1,.6],[0,1,.35],1.2,.36);
},
/* C. ONE STAR: one huge bloom pushes forward over the pipe. The coral is a soft morphing creature that opens into cups. */
c(){reseed(37);const cables=[COL.peri,COL.green,COL.pink,COL.violet];guts(S,COL.pink,cables);
 const [g0,g1,g2]=ends([[-.9,.35,.45],[.28,.9,.35],[.55,.55,-.65]],cables);
 stats.coral='soft lumpy arms that morph into ruffled cups';
 const arms=[[[[-2.05,.35,-.15],[-2.1,1.2,0],[-2.8,1.8,.35],[-3.35,2.45,.55]],.34],[[[-2.05,1.0,-.15],[-1.9,2.2,-.5],[-2.45,3.1,-.7],[-2.2,3.95,-.65]],.32],[[[-2.05,.9,-.1],[-1.35,1.55,.45],[-1.25,2.35,.85]],.29],[[[-2.2,1.7,-.3],[-3.1,2.5,-.9],[-3.5,3.5,-1.2]],.24],[[[-1.95,2.0,-.55],[-1.05,2.9,-1.1],[-1.0,3.55,-1.25]],.22]];
 arms.forEach(([p,r],i)=>{const a=lumpArm(p,r,[COL.plum,'#7a1740',COL.plum,'#5b2a86','#7a1740'][i],'#ff86b5');S.add(a);parts.push({obj:a,info:{name:'morph coral'}});stats.heads.push({name:'morph coral',kind:'coral',pos:p[p.length-1],facing:[0,0,1]})});
 [[[-3.42,2.62,.65],.46,[-.45,.45,1]],[[-2.18,4.1,-.55],.4,[.1,.9,.55]],[[-1.2,2.55,.98],.38,[.3,.45,1]],[[-3.55,3.65,-1.15],.3,[-.4,.8,.5]],[[-.98,3.65,-1.2],.27,[.4,.8,.6]]].forEach(([p,r,f])=>{const c=cup(r,'#ff6fa8','#ff7a1f');c.position.set(...p);aim(c,f);S.add(c);parts.push({obj:c,info:{name:'coral cup'}})});
 put(F.sorrel(.42),[-2.75,1.75,.95],[-.3,0,1],.5,{name:'sorrel',kind:'small',on:'coral'});
 put(F.orchid(.52,{tip:COL.violet}),[-1.55,1.45,1.05],[.15,.05,1],.3,{name:'tiny orchid',kind:'small',on:'coral'});
 put(F.minilily(.46),[-2.65,3.25,-.2],[-.15,.2,1],0,{name:'amaryllis',kind:'small',on:'coral'});
 put(F.sorrel(.3),[-1.55,2.95,-.65],[.2,.2,1],.9,{name:'sorrel',kind:'small',on:'coral'});
 put(F.curl(.6),[-3.45,1.05,.5],[-.3,.1,1],.2,{name:'curl',kind:'set',on:'own stem'});stem([[-2.1,.4,.05],[-2.85,.85,.3],[-3.35,.8,.45]],.065,mat('#6d8f8a',{glow:.1}),.3,false);
 stem([g1,[1.75,1.35,1.05],[1.3,1.8,1.6],[.95,2.2,1.85]],.15);
 put(F.carnation(1.55),[.72,2.45,2.0],[-.55,.8,.3],0,{name:'ruffled carnation, the star',kind:'big',side:'right',veined:true});
 stem([g2,[2.7,1.6,-1.0],[2.6,3.0,-1.5],[2.3,3.8,-1.5]],.11);
 put(F.ghost(1.5),[2.3,3.95,-1.4],[.15,.15,1],.25,{name:'see-through bloom',kind:'big',side:'right',veined:true});
 stem([g0,[.25,.75,.7],[-.2,.65,1.15],[-.35,.85,1.35]],.065,DGREEN);
 put(F.hibiscus(.62),[-.42,1.0,1.45],[-.4,.35,1],.1,{name:'small hibiscus',kind:'side',side:'right',veined:true});
 [[g2,[2.9,.9,.2],[3.65,1.7,.35],[3.7,2.3,.5],'#f0673c',.4],[g1,[1.9,2.6,-1.9],[3.2,4.6,-2.0],[3.75,5.1,-1.9],'#f3b52c',.36],[g0,[.1,1.9,-1.2],[-.1,4.0,-1.8],[.05,4.95,-1.85],COL.violet,.3]].forEach(([a,b,c,d,col,sz],i)=>{S.add(beaded([a,b,c,d],col));put(i===1?F.pom(sz):F.noodle(sz,{col}),d,null,0,{name:'puff',kind:'puff',side:'right'})});
 put(spray([0,0,0],.75),[-1.75,2.05,.65],null,0,null);put(spray([0,0,0],.6),[-2.95,2.85,.1],null,0,null);
 lf([1.55,.7,-.45],[1,.35,.1],[0,.6,1],2.2,.62);lf([1.35,.8,-.7],[-.45,.9,-.4],[0,0,1],2.3,.66,{mid:COL.dgreen});lf([1.6,.65,.3],[.35,-.35,.9],[0,1,.2],1.25,.38);
}};
V_[which]();
R.render(S,cam);

/* numbers for the checks */
cam.updateMatrixWorld();
stats.items=parts.filter(p=>p.info).map(p=>{const b=new THREE.Box3().setFromObject(p.obj);const xs=[],ys=[];for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z]){const v=V(x,y,z).project(cam);xs.push((v.x+1)/2*W);ys.push((1-v.y)/2*H)}
  const c=b.getCenter(V(0,0,0));return{name:p.info.name,z:+c.z.toFixed(2),box:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)].map(Math.round)}});
const pre=document.createElement('pre');pre.id='stats';pre.style.display='none';pre.textContent=JSON.stringify(stats);document.body.appendChild(pre);
