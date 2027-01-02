// ANATOMY=/path/to/anatomy node build.mjs OUTDIR   writes one HyperFrames project per clip and still.html for stills.
// The Anatomy kit (MIT) is read from a clone outside this repo and is not kept here.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), OUT = process.argv[2], A = process.env.ANATOMY, GSAP = process.env.GSAP;
const { ISO_CSS } = await import(pathToFileURL(join(A, "kit/iso-kit.mjs")));
const { kitScript } = await import(pathToFileURL(join(A, "scripts/inline-kit.mjs")));
const safe = (s) => s.replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
const code = safe(kitScript()) + "\n" + readFileSync(join(HERE, "kin.js"), "utf8") + "\n" + readFileSync(join(HERE, "scenes.js"), "utf8");
const KIN = code.match(/const KIN_CSS = `([\s\S]*?)`;/)[1];
const EXTRA = `.pl .iso-top,.pl .iso-fill{fill:var(--t)}.pl .iso-shade{fill:var(--s)!important}.pl .iso-shade[data-shade="0"],.pl .iso-shade[data-shade="1"]{fill:var(--d)!important}.pl .iso-edge{stroke:none}
.slot .iso-fill,.slot .iso-top{fill:#040405}.bad .iso-top,.bad .iso-fill{fill:#1c0e08}.bad .iso-shade{fill:#110500!important}.bad .iso-edge{stroke:#e7480d;stroke-width:2.4px}`;
const page = (W, H, dur, seek) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>CS3 direction</title><script src="assets/gsap.min.js"></script>
<style>@font-face{font-family:"Satoshi";src:url("assets/fonts/satoshi-500.woff2") format("woff2");font-weight:500}${ISO_CSS}body{margin:0;background:#000}#root{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000}#fig{position:absolute;inset:0}
${KIN}${EXTRA}</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="${dur}" data-width="${W}" data-height="${H}"><div id="fig" class="clip iso" data-start="0" data-duration="${dur}" data-track-index="0" data-track-kind="graphics"><svg class="iso-svg" id="s" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Figure"></svg></div></div>
<script>(()=>{${code}
const svg=document.getElementById("s"),W=${W},H=${H};
window.still=(fn,w,h)=>{const s=document.getElementById("s"),r=document.getElementById("root");s.setAttribute("viewBox","0 0 "+w+" "+h);s.setAttribute("width",w);s.setAttribute("height",h);r.style.width=w+"px";r.style.height=h+"px";s.innerHTML=eval(fn);};
const seek=(t)=>{svg.innerHTML=${seek};};
const tl=gsap.timeline({paused:true}),c={t:0};tl.to(c,{t:${dur},duration:${dur},ease:"none",onUpdate:()=>seek(c.t)},0);seek(0);
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;})();</script></body></html>`;
const CLIPS = { tip: [1600, 900, 15.6, "A.draw(t,W,H)"], machine: [1600, 900, 11, "B.play(t,W,H)"], objects: [1920, 620, 14, "C.play(t,W,H)"] };
for (const [id, a] of Object.entries(CLIPS)) {
  const d = join(OUT, id); mkdirSync(join(d, "assets/fonts"), { recursive: true });
  copyFileSync(GSAP, join(d, "assets/gsap.min.js")); copyFileSync(join(HERE, "../greys/assets/fonts/satoshi-500.woff2"), join(d, "assets/fonts/satoshi-500.woff2"));
  writeFileSync(join(d, "index.html"), page(...a)); writeFileSync(join(d, "meta.json"), JSON.stringify({ id: "cs3-" + id, name: "CS3 direction: " + id })); copyFileSync(join(HERE, "../bench/hyperframes.json"), join(d, "hyperframes.json"));
}
console.log("built", Object.keys(CLIPS).join(", "));
