// The proving bench: an Anatomy figure (github.com/wheresryan22/anatomy, MIT) driven by one clock inside a HyperFrames page.
// ANATOMY=/path/to/anatomy node build.mjs   writes index.html beside this file. The kit itself is not kept in this repo.
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const A = process.env.ANATOMY;
const k = await import(pathToFileURL(join(A, "kit/iso-kit.mjs")));
const { kitScript } = await import(pathToFileURL(join(A, "scripts/inline-kit.mjs")));
const HERE = dirname(fileURLToPath(import.meta.url));

const W = 1440, H = 1080, DUR = 15.6;
const BASE = { x: -264, y: -84, w: 512, d: 158, r: 10 }, BH = 14, FH = 6;
const P = k.fitProjection([...k.boxCorners(BASE, -BH - FH, 0), [-238, 0, 84]], W, 850, { pad: 70, azimuth: 60, elevation: 38 });

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts.map(at), { size: 1.5, ...style });
const box = (x, y, w, d, z, h, r = 1, bevel = 0) => k.slabOf({ x, y, w, d, r }, z, h, P, 5, bevel);

const TOP = 5, SKIN = 1.2, PROUD = 8;                    // tile top, height of a flush part, height of a planted one
const PITCH = 38, TW = 34, X0 = -212, REST = TOP + SKIN + 0.6;
// Planted mistakes: one part on each small screen stands proud. [x, y, w, d, r] inside the tile.
const FAULT = [[4, 24, 26, 9, 3], [22, -34, 9, 9, 4.4], [4, -22, 26, 17, 3], [4, 12, 11, 8, 3], [19, 12, 11, 8, 3], [12, 24, 21, 9, 3]];
const faults = FAULT.map(([x, y, w, d, r], i) => ({ x: X0 + i * PITCH + x, y, w, d, r }));
const flagX = FAULT.map((_, i) => X0 + i * PITCH + 6);
const SCREEN = { x: 44, y: -36, w: 112, d: 72, r: 6 };
const PIN = { x: 38, y: 43, w: 7, d: 8 };

function base() {
  const o = [`<path class="iso-halo" d="${k.haloOf(BASE, -BH - FH, BH, P)}"/>`];
  const feet = [...k.corners(BASE, 26), [-14, BASE.y + 26], [-14, BASE.y + BASE.d - 26]].sort((a, b) => k.depthOf([...a, 0], P) - k.depthOf([...b, 0], P));
  for (const [x, y] of feet) o.push(S(k.cylinder(x, y, 9, -BH - FH, 2, P), { tone: "lo" }), S(k.cylinder(x, y, 7, -BH - FH + 2, FH - 2, P), { tone: "mid" }));
  o.push(S(k.slabOf(BASE, -BH, BH, P, 8, 2), { tone: "mid", inner: L(k.sideSeam(BASE, -5, P), { tone: "faint" }) }));
  o.push(L(k.planOutline(k.insetPlan(BASE, 5), 0, P), { tone: "faint" }));
  const sc = k.corners(BASE, 13);
  o.push(L(sc.map(([x, y]) => k.ring(x, y, 3, 0, P, 20)).join(""), { tone: "lo" }), D(sc.map(([x, y]) => [x, y, 0])));
  o.push(S(box(-240, 60, 422, 7, 0, 0.8, 1), { tone: "lo", crease: "none" }));
  const t = k.topTicks(-236, 178, 6, 5, 60.6, 0.8, [2.2, 4.4], P);
  o.push(L(t.minor, { tone: "lo" }), L(t.major, { tone: "mid" }));
  return o.join("");
}
const rail = (y) => S(box(-250, y - 3, 434, 6, 0, 4, 1, 0.5), { tone: "mid" }) +
  [-256, 184].map((x) => S(box(x, y - 5, 6, 10, 0, 9, 1.5, 0.6), { tone: "mid" }) + D([[x + 3, y, 9]])).join("") +
  D([-200, -124, -48, 28, 104, 160].map((x) => [x, y, 4]), { tone: "lo" });
const sockets = () => flagX.map((x) => S(box(x - 4, -71, 8, 9, 0, 5, 1.5, 0.5), { tone: "mid" }) + S(k.cylinder(x, -66.5, 2.4, 5, 1, P, 18), { tone: "mid" })).join("");

const part = (x, y, w, d, r, cls = "ui") => S(k.slabOf({ x, y, w, d, r: Math.min(r, w / 2, d / 2) }, TOP, SKIN, P, 6), { tone: "lo", crease: "none", className: cls });
function tile(i) {
  const x = X0 + i * PITCH, o = [];
  o.push(S(box(x - 1.5, -38, TW + 3, 76, 0, 1.6, 6), { tone: "lo" }), S(box(x, -36, TW, 72, 1.6, TOP - 1.6, 5, 0.6), { tone: "mid" }));
  const row = [[4, -33, 13, 3.4, 1.2, "ui text"], [22, -34, 9, 9, 4.4, "ui"], [4, -22, 26, 17, 3, "ui"], [4, -1, 22, 2.8, 1, "ui text"], [4, 4.5, 17, 2.8, 1, "ui text"], [4, 12, 11, 8, 3, "ui"], [19, 12, 11, 8, 3, "ui"], [4, 24, 26, 9, 3, "ui button"]];
  for (const [a, b, w, d, r, c] of row) {
    const f = FAULT[i];
    if (a < f[0] + f[2] && f[0] < a + w && b < f[1] + f[3] && f[1] < b + d) continue;   // the planted part takes this place
    o.push(part(x + a, b, w, d, r, c));
  }
  return o.join("");
}
function screen() {
  const { x, w } = SCREEN, o = [];
  o.push(S(box(x - 1.5, -38, w + 3, 76, 0, 1.6, 7), { tone: "lo" }), S(k.slabOf(SCREEN, 1.6, TOP - 1.6, P, 6, 0.6), { tone: "hi" }));
  o.push(part(x + 5, -32, 20, 64, 3));
  for (let i = 0; i < 5; i++) o.push(S(k.slabOf({ x: x + 8, y: -28 + i * 8, w: i ? 12 : 14, d: 3, r: 1 }, TOP + SKIN, 0.4, P, 4), { tone: "lo", crease: "none", className: "ui text" }));
  o.push(part(x + 30, -32, 30, 4, 1.4, "ui text"), S(k.cylinder(x + 102, -29, 4, TOP, SKIN, P), { tone: "lo", crease: "none", className: "ui" }));
  for (let i = 0; i < 3; i++) o.push(part(x + 30 + i * 26, -22, 23, 20, 3), S(k.slabOf({ x: x + 33 + i * 26, y: -8, w: 13, d: 2.6, r: 1 }, TOP + SKIN, 0.4, P, 4), { tone: "lo", crease: "none", className: "ui text" }));
  for (let i = 0; i < 3; i++) o.push(part(x + 30, 4 + i * 7, 48 - i * 7, 3, 1, "ui text"));
  o.push(part(x + 79, 23, 28, 9, 3, "ui button"));
  return o.join("");
}
const planted = (f) => S(k.slabOf({ ...f, r: Math.min(f.r, f.w / 2, f.d / 2) }, TOP, PROUD, P, 8, 0.6), { tone: "lit", crease: "none", className: "planted" });

// The gauge is built at x = 0 and moved along the rails.
const foot = (y) => S(box(-13, y - 7, 26, 14, 2, 9, 2.5, 0.8), { tone: "mid" }) + D([[-9, y - 4, 11], [9, y - 4, 11], [-9, y + 4, 11], [9, y + 4, 11]]);
const leg = (y) => foot(y) + S(k.cylinder(0, y, 5.6, 11, 3, P), { tone: "mid" }) + S(k.cylinder(0, y, 4, 14, 46, P), { tone: "mid", crease: "none" }) +
  L([24, 48].map((z) => k.sideArc(0, y, 4, z, P)).join(""), { tone: "lo" }) + S(k.cylinder(0, y, 5.6, 58, 4, P), { tone: "mid" });
const blade = () => S(box(-3, -41, 6, 82, REST, 9, 1.2, 0.6), { tone: "hi", lit: true, inner: L(k.sideSeam({ x: -3, y: -41, w: 6, d: 82, r: 1.2 }, REST + 3, P, 5), { tone: "lo" }) }) +
  [-30, 30].map((y) => S(k.cylinder(0, y, 4, REST + 9, 3, P, 24), { tone: "mid" }) + S(k.cylinder(0, y, 2.2, REST + 12, 62 - REST - 12, P, 20), { tone: "hi", crease: "none" })).join("");
const DZ = 82, R = 27;
function head() {
  const o = [S(box(-9, -58, 18, 116, 62, 10, 3, 1), { tone: "mid", inner: L(k.sideSeam({ x: -9, y: -58, w: 18, d: 116, r: 3 }, 65, P, 5), { tone: "faint" }) })];
  o.push(D([[-5, -53, 72], [5, -53, 72], [-5, 53, 72], [5, 53, 72]]));
  o.push(S(k.cylinder(0, -40, 4.4, 72, 3, P, 24), { tone: "mid" }));
  o.push(S(k.cylinder(0, 0, 15, 72, 2, P), { tone: "mid" }));
  o.push(S(k.cylinder(0, 0, R, 74, DZ - 74, P, 72, 1), { tone: "hi", crease: "lo", className: "dial" }));
  o.push(L(k.knurl(0, 0, R, 74.6, 78, 96, P, 0.2), { tone: "lo" }), L(k.sideArc(0, 0, R, 78.4, P, 60), { tone: "lo" }), L(k.ring(0, 0, R - 2.4, DZ, P, 72), { tone: "mid" }));
  const t = k.radialTicks(0, 0, R - 3.4, 40, 5, DZ, [2, 4.4], P);
  o.push(L(t.minor, { tone: "lo" }), L(t.major, { tone: "hi" }));
  o.push(S(k.cylinder(0, 44, 4.4, 72, 3, P, 24), { tone: "mid" }), S(k.cylinder(0, 44, 3, 75, 5, P, 20), { tone: "mid" }), L(k.knurl(0, 44, 3, 75, 80, 18, P), { tone: "lo" }));
  return o.join("");
}
const stand = () => S(box(206, -24, 32, 48, 0, 3, 4, 0.6), { tone: "mid" }) + D([[210, -20, 3], [234, -20, 3], [210, 20, 3], [234, 20, 3]]) +
  S(box(210, -17, 24, 34, 3, 17, 3, 1), { tone: "mid", inner: L(k.sideSeam({ x: 210, y: -17, w: 24, d: 34, r: 3 }, 8, P, 5), { tone: "faint" }) }) +
  S(k.cylinder(222, 0, 8, 20, 2.4, P), { tone: "mid" }) + L(k.ring(222, 0, 5.4, 22.4, P), { tone: "lo" }) +
  S(k.cylinder(222, 0, 3, 22.4, 26, P, 24), { tone: "hi", crease: "none" }) + L(k.sideArc(222, 0, 3, 30, P), { tone: "lo" });
const knob = (cls) => S(k.cylinder(222, 0, 11, 48, 13, P, 56, 2), { tone: "hi", crease: "none", className: cls });
const pinBlock = () => S(box(35, 52, 13, 8, 0, 11, 2, 0.6), { tone: "mid" }) + D([[41.5, 56, 11]]);

const svg = k.figureSvg({
  width: W, height: H,
  label: "A gauge on rails. It passes over six small screens, each with one part standing proud on purpose. Every time, its blade rides up, the needle moves and a flag goes up. With all six flags up, a pin drops and the gauge moves on to a real screen, where the needle stays still. It stops at a green lever.",
  body: [`<g id="cam">`, base(), rail(-47), sockets(), `<g id="flags"></g>`, `<g class="gx">${leg(-47)}</g>`,
    FAULT.map((_, i) => tile(i)).join(""), screen(), rail(47), stand(),
    faults.map((f, i) => `<g id="fa${i}">${planted(f)}</g>`).join(""),
    `<g id="blade">${blade()}</g>`,
    faults.map((f, i) => `<g id="fb${i}">${planted(f)}</g>`).join(""),
    `<g id="pin"></g>`, `<g class="gx">${leg(47)}${head()}</g>`, pinBlock(),
    `<path id="needle" class="iso-line" data-tone="lit" data-free="start"/>`, `<g class="gx">${S(k.cylinder(0, 0, 2.6, DZ, 1.6, P, 20), { tone: "hi", lit: true })}</g>`,
    `<g>${knob("knob")}</g><g id="green">${knob("knob mine")}</g>`, `</g>`],
});

const live = `
const P=${JSON.stringify(P)}, FA=${JSON.stringify(faults)}, FLAG=${JSON.stringify(flagX)}, PIN=${JSON.stringify(PIN)};
const RISE=${TOP + PROUD - REST}, DZ=${DZ}, R=${R}, $=(q)=>document.querySelector(q), all=(q)=>[...document.querySelectorAll(q)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), smooth=(t)=>t*t*(3-2*t), sine=(t)=>(1-Math.cos(Math.PI*t))/2;
// Where the gauge is. Two slow passes, then quicker, then a stop at the pin.
const mid=FA.map((f)=>f.x+f.w/2), KEYS=[[1.5,-240],[3.0,mid[0]],[4.3,mid[1]],[5.2,mid[2]],[5.85,mid[3]],[6.45,mid[4]],[7.05,mid[5]],[7.8,24]];
const slope=KEYS.map((p,i)=>{ if(!i||i===KEYS.length-1) return 0; const a=(p[1]-KEYS[i-1][1])/(p[0]-KEYS[i-1][0]), b=(KEYS[i+1][1]-p[1])/(KEYS[i+1][0]-p[0]); return 2*a*b/(a+b); });
function place(t){
  if(t<=KEYS[0][0]) return KEYS[0][1];
  for(let i=1;i<KEYS.length;i++) if(t<=KEYS[i][0]){ const [t0,a]=KEYS[i-1],[t1,b]=KEYS[i],h=t1-t0,u=(t-t0)/h,u2=u*u,u3=u2*u;
    return (2*u3-3*u2+1)*a+(u3-2*u2+u)*h*slope[i-1]+(-2*u3+3*u2)*b+(u3-u2)*h*slope[i]; }
  return 24+(166-24)*sine(clamp((t-8.9)/2.7));
}
// The blade rides over whatever stands proud; needle and flags follow from the same number.
function lift(x){ let top=0; const r=9; for(const f of FA){ const d=Math.max(0,f.x-(x+3),(x-3)-(f.x+f.w)); if(d<r) top=Math.max(top,RISE-(r-Math.sqrt(r*r-d*d))); } return top; }
const caught=FA.map((f)=>{ for(let t=0;t<9;t+=1/240) if(place(t)+3>=f.x) return t; return 99; });
const spring=(t)=>t<=0?0:1-Math.exp(-9*t)*(Math.cos(13*t)+9/13*Math.sin(13*t));
const pt=(p)=>iso(p,P);
function flag(x,a){ const c=Math.cos(a),s=Math.sin(a),y=-66.5,n=clamp(a/(Math.PI/2)),q=(u,v)=>pt([x+u*c-v*s,y,5+u*s+v*c]);
  const cloth=n>0.03?'<path class="cloth" d="'+pathOf([q(31,0),q(16,0),q(16,-19*n),q(31,-19*n)],true)+'"/>':'';
  return cloth+'<path class="pole" d="'+pathOf([q(0,0),q(32*(0.75+0.25*n),0)])+'"/>'; }
const CAM=[[0,-165,1.7],[3.0,-150,1.7],[4.3,-128,1.65],[7.2,-30,1.6],[8.7,10,1.6],[11.3,112,1.55],[13.3,-8,1.02]];
function cam(t){ let i=1; while(i<CAM.length-1&&t>CAM[i][0]) i++; const a=CAM[i-1],b=CAM[i],u=sine(clamp((t-a[0])/(b[0]-a[0]))); return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]; }
function seek(t){
  const x=place(t), up=lift(x), slide=translateAlong(P,[x,0,0]);
  all(".gx").forEach((g)=>g.setAttribute("transform",slide));
  $("#blade").setAttribute("transform",translateAlong(P,[x,0,up]));
  FA.forEach((f,i)=>{ const ahead=f.x>x+3; $("#fa"+i).style.opacity=ahead?0:1; $("#fb"+i).style.opacity=ahead?1:0; });
  const a=(-0.13+up/RISE*0.36)*Math.PI*2, tip=R-5;
  $("#needle").setAttribute("d",pathOf([pt([x-Math.sin(a)*6,Math.cos(a)*6,DZ+.4]),pt([x+Math.sin(a)*tip,-Math.cos(a)*tip,DZ+.4])]));
  $("#flags").innerHTML=FLAG.map((fx,i)=>flag(fx,Math.PI/2*spring(t-caught[i]))).join("");
  const pin=18*(1-smooth(clamp((t-8.2)/0.5)));
  $("#pin").innerHTML=pin>0.2?solidSvg(slabOf({...PIN,r:2},4,pin,P,5,0.6),{tone:"hi",lit:true}):'';
  $("#green").style.opacity=smooth(clamp((t-12.1)/0.7));
  const [cx,s]=cam(t), C=pt([cx,-4,8]), drop=430+42*clamp((s-1)/.55);
  $("#cam").setAttribute("transform","translate("+(720-C[0]*s).toFixed(2)+" "+(drop-C[1]*s).toFixed(2)+") scale("+s.toFixed(4)+")");
}
const tl=gsap.timeline({paused:true}), clock={t:0};
tl.to(clock,{t:${DUR},duration:${DUR},ease:"none",onUpdate:()=>seek(clock.t)},0);
const swap=(a,b,at)=>{ tl.to(a,{opacity:0,duration:.3,ease:"power1.in"},at); tl.to(b,{opacity:1,duration:.45,ease:"power2.out"},at+.32); };
swap("#line-1","#line-2",2.6); swap("#line-2","#line-3",8.1); swap("#line-3","#line-4",11.9);
seek(0);
window.__timelines=window.__timelines||{}; window.__timelines["main"]=tl;
`;

const css = `
  @font-face{font-family:"Satoshi";src:url("assets/fonts/satoshi-500.woff2") format("woff2");font-weight:500}
  body{margin:0;background:#000}
  #root{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000}
  #figure,#captions{position:absolute;inset:0}
  #band{position:absolute;left:0;right:0;bottom:0;height:260px;background:linear-gradient(to bottom,transparent,#000 70px)}
  .line{position:absolute;left:62px;bottom:62px;width:1220px;margin:0;font:500 60px/68px "Satoshi";letter-spacing:-.03em;color:#f2f1f8;text-wrap:balance;opacity:0}
  #line-1{opacity:1}
  .iso{--anatomy-paper:#141416;--anatomy-face:#2c2c2f;--anatomy-top:#26262a;--anatomy-shade-0:#0c0c0e;--anatomy-shade-1:#121214;--anatomy-shade-2:#18181b;--anatomy-shade-3:#1f1f22;
    --anatomy-lit-top:#5a5a60;--anatomy-lit-shade:#37373b;--anatomy-hi:#c9c9d4;--anatomy-mid:#7b7b86;--anatomy-lo:#4b4b52;--anatomy-faint:#38383d;--anatomy-lit:#fff;--anatomy-halo:#000;--anatomy-weight:1.7px}
  .ui>.iso-top{fill:#3d3d43}.ui.text>.iso-top{fill:#7b7b86}.ui.button>.iso-top{fill:#90909d}.ui>.iso-edge{stroke:none}
  .planted>.iso-top{fill:#f2f1f8}.planted>.iso-shade{fill:#90909d}.planted>.iso-shade[data-shade="0"],.planted>.iso-shade[data-shade="1"]{fill:#65656e}.planted>.iso-edge{stroke:#000}
  .dial>.iso-top{fill:#0b0b0d}
  #needle{stroke-width:6px}
  .cloth{fill:#d2d2db;stroke:none}.pole{fill:none;stroke:#d2d2db;stroke-width:3px;stroke-linecap:round}
  .knob>.iso-top{fill:#65656e}
  .mine>.iso-top{fill:#39f145}.mine>.iso-shade{fill:#09c916}.mine>.iso-shade[data-shade="0"],.mine>.iso-shade[data-shade="1"]{fill:#099a15}.mine>.iso-edge{stroke:#39f145}
`;
const lines = ["Each of these screens has a mistake planted on purpose.", "The check has to catch every one of them.", "After that, it can read a real screen.", "The design call still comes to me."];
writeFileSync(join(HERE, "index.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>CS3: the proving bench</title>
<script src="assets/gsap.min.js"></script><style>${k.ISO_CSS}${css}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="${W}" data-height="${H}">
<div id="figure" class="clip iso" data-start="0" data-duration="${DUR}" data-track-index="0" data-track-kind="graphics">${svg}</div>
<div id="captions" class="clip" data-start="0" data-duration="${DUR}" data-track-index="1" data-track-kind="captions"><div id="band"></div>
${lines.map((l, i) => `<p class="line" id="line-${i + 1}" data-layout-allow-overlap>${l}</p>`).join("\n")}</div></div>
<script>(()=>{${(kitScript() + "\n" + live).replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--")}})();</script></body></html>`);
console.log("solids", (svg.match(/iso-solid/g) || []).length, "paths", (svg.match(/<path/g) || []).length);
