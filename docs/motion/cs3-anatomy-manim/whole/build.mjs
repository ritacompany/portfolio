// ANATOMY=/path/to/anatomy GSAP=/path/to/gsap.min.js node build.mjs OUTDIR   one HyperFrames project per film.
// The Anatomy kit (MIT) is read from a clone outside this repo and is not kept here.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), OUT = process.argv[2], A = process.env.ANATOMY, GSAP = process.env.GSAP, D = join(HERE, "../directions");
const { ISO_CSS } = await import(pathToFileURL(join(A, "kit/iso-kit.mjs"))), { kitScript } = await import(pathToFileURL(join(A, "scripts/inline-kit.mjs")));
const safe = (s) => s.replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--"), rd = (f) => existsSync(f) ? readFileSync(f, "utf8") : "";
const code = [safe(kitScript()), rd(join(D, "kin.js")), rd(join(HERE, "objects.js")), rd(join(HERE, "wholes.js"))].join("\n");
const css = [...code.matchAll(/const \w+_CSS = `([\s\S]*?)`;/g)].map((m) => m[1]).filter((c) => /\.(lb|net|wl)\b/.test(c)).join("\n");
const page = (W, H, dur, fn) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>CS3 harness</title><script src="assets/gsap.min.js"></script>
<style>@font-face{font-family:"Satoshi";src:url("assets/fonts/satoshi-500.woff2") format("woff2");font-weight:500}${ISO_CSS}body{margin:0;background:#000}#root{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000}#fig{position:absolute;inset:0}
${css}</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="${dur}" data-width="${W}" data-height="${H}"><div id="fig" class="clip iso" data-start="0" data-duration="${dur}" data-track-index="0" data-track-kind="graphics"><svg class="iso-svg" id="s" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Figure"></svg></div></div>
<script>(()=>{${code}
const svg=document.getElementById("s"),W=${W},H=${H};
window.still=(fn,w,h)=>{const r=document.getElementById("root");svg.setAttribute("viewBox","0 0 "+w+" "+h);svg.setAttribute("width",w);svg.setAttribute("height",h);r.style.width=w+"px";r.style.height=h+"px";svg.innerHTML=eval(fn);};
const seek=(t)=>{svg.innerHTML=${fn};};
const tl=gsap.timeline({paused:true}),c={t:0};tl.to(c,{t:${dur},duration:${dur},ease:"none",onUpdate:()=>seek(c.t)},0);seek(0);
window.__timelines=window.__timelines||{};window.__timelines["main"]=tl;})();</script></body></html>`;
const FILMS = { ten: [1920, 1000, 8, "sheetTen(t,W,H)"], ...(existsSync(join(HERE, "wholes.js")) ? { place: [1600, 900, 25, "Place.play(t,W,H)"], line: [1600, 900, 19, "Line.play(t,W,H)"], stack: [1600, 900, 17, "Stack.play(t,W,H)"] } : {}) };
for (const [id, a] of Object.entries(FILMS)) { const d = join(OUT, id); mkdirSync(join(d, "assets/fonts"), { recursive: true });
  copyFileSync(GSAP, join(d, "assets/gsap.min.js")); copyFileSync(join(HERE, "../greys/assets/fonts/satoshi-500.woff2"), join(d, "assets/fonts/satoshi-500.woff2"));
  writeFileSync(join(d, "index.html"), page(...a)); writeFileSync(join(d, "meta.json"), JSON.stringify({ id: "cs3-harness-" + id, name: "CS3 harness: " + id })); copyFileSync(join(HERE, "../bench/hyperframes.json"), join(d, "hyperframes.json")); }
console.log("built", Object.keys(FILMS).join(", "));
