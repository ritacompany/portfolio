// PLACE=<checkout of claude/cs3-anatomy-manim-examples>/docs/motion/cs3-anatomy-manim/place ANATOMY=<kit clone> FONTS=<satoshi folder> node build.mjs OUT.html
// Builds the filled page with its own build, then adds the line look and a switch between the two. Rooms, motion and words are not copied here.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), OUT = resolve(process.argv[2]);
execFileSync("node", [join(process.env.PLACE, "build.mjs"), OUT], { env: process.env });
let h = readFileSync(OUT, "utf8");
const swap = (a, b) => { if (h.split(a).length !== 2) throw new Error("expected once: " + a.slice(0, 70)); h = h.replace(a, () => b); };
swap("const rest = (g, s) => g >= 1 ? s : `<g style=", "const rest = (g, s) => g >= 1 ? `<g class=\"obj\">${s}</g>` : `<g class=\"obj rest\" style=");
swap("return o.g(1 - dim, a.join('')); };\n    const pulse", "return o.g(1 - dim, `<g class=\"desk\">${a.join('')}</g>`); };\n    const pulse");
swap("<title>CS3: the harness as a place</title>", "<title>CS3: the harness as a place, in lines</title><meta name=\"claude:search\" content=\"Animated isometric line drawings of the ten parts of an AI design harness, each a small room with an object that turns into a flat diagram. A switch flips between the line version and the filled version. Black page with green accents.\">");
swap("</style></head><body>", `${readFileSync(join(HERE, "look.css"), "utf8")}</style></head><body class="lines"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[["hatch", "#7d857b"], ["hatchg", "#39f145"]].map(([id, c]) => `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#000"/><path d="M2.5 0V5" stroke="${c}" stroke-width=".7"/></pattern>`).join("")}</defs></svg><div class="look" role="group" aria-label="How the rooms are drawn"><button type="button" data-look="lines" aria-pressed="true">Lines</button><button type="button" data-look="filled" aria-pressed="false">Filled</button></div>`);
swap("bars: 4, done: 1 }))); if (on)", "bars: 4, done: i === 1 && on ? .4 : 1 }))); if (on)"); // the tick no longer lands on the card's own lines
swap("window.place={figs,paint,Place};", `const looks=[...document.querySelectorAll(".look button")],look=(v)=>{document.body.classList.toggle("lines",v==="lines");looks.forEach((x)=>x.setAttribute("aria-pressed",x.dataset.look===v));try{localStorage.setItem("cs3-look",v);}catch{}};looks.forEach((b)=>b.addEventListener("click",()=>look(b.dataset.look)));try{if(localStorage.getItem("cs3-look")==="filled")look("filled");}catch{}window.place={figs,paint,Place};`);
writeFileSync(OUT, h); console.log("built", Math.round(h.length / 1024), "KB");
