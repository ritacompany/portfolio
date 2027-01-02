// node deck.mjs   writes deck/project from the words below and the uploaded file addresses in urls.json.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), U = JSON.parse(readFileSync(join(HERE, "urls.json"), "utf8"));
const CSS = `:root { --ink: #f2f1f8; --soft: #d2d2db; --dim: #a0a0ac; --green: #39f145; --panel: #121214; }
section { background: #000000; color: var(--ink); font-family: 'Satoshi', Arial, sans-serif; padding: 96px 96px; }
h1 { font-size: 104px; line-height: 1; font-weight: 500; letter-spacing: -4px; margin: 0; }
h2 { font-size: 64px; line-height: 1.08; font-weight: 500; letter-spacing: -2px; margin: 0; }
h3 { font-size: 36px; line-height: 1.2; font-weight: 500; margin: 0; }
p { font-size: 30px; line-height: 1.4; margin: 0; color: var(--soft); }
.sub { font-size: 38px; line-height: 1.3; }
.hero { position: absolute; left: 420px; top: 60px; width: 1500px; height: 844px; object-fit: contain; }
.title { position: absolute; left: 96px; top: 810px; width: 1240px; display: flex; flex-direction: column; gap: 24px; }
.head { width: 1700px; }
.film { position: absolute; left: 96px; top: 230px; width: 1296px; height: 729px; object-fit: contain; }
.wide { position: absolute; left: 240px; top: 200px; width: 1440px; height: 750px; object-fit: contain; }
.under { position: absolute; left: 96px; top: 956px; width: 1728px; text-align: center; }
.side { position: absolute; left: 1440px; top: 300px; width: 384px; display: flex; flex-direction: column; gap: 30px; }
.pages { position: absolute; left: 96px; top: 220px; width: 1728px; display: flex; gap: 40px; }
.pg { flex: 1; display: flex; flex-direction: column; gap: 14px; }
.pg img { width: 844px; height: 586px; object-fit: contain; border: 1px solid #28282b; border-radius: 16px; margin-bottom: 14px; box-sizing: border-box; }
.pairs { position: absolute; left: 96px; top: 230px; width: 1728px; display: flex; gap: 36px; }
.pair { flex: 1; display: flex; flex-direction: column; gap: 20px; }
.pair img { width: 552px; height: 228px; object-fit: contain; border-radius: 12px; }
.three { position: absolute; left: 96px; top: 240px; width: 1728px; display: flex; gap: 32px; }
.box { flex: 1; background: var(--panel); border: 2px solid #121214; border-radius: 16px; padding: 40px; display: flex; flex-direction: column; gap: 24px; box-sizing: border-box; }
.box.on { border-color: #39f145; }
.box p { font-size: 28px; }
.end { position: absolute; left: 96px; top: 868px; width: 1600px; color: var(--ink); font-size: 34px; }
`;
const img = (k, alt, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${U[k]}" alt="${alt}">`, clip = (s, v, alt, cls = "film") => `<img class="${cls}" src="${U[s]}" data-video="${U[v]}" alt="${alt}">`;
const h = (t) => `<h2 class="head">${t}</h2>`, side = (...p) => `<div class="side">${p.map((x) => `<p>${x}</p>`).join("")}</div>`;
const pages = (a) => `<div class="pages">\n${a.map(([k, alt, t, p]) => `<div class="pg">${img(k, alt)}<h3>${t}</h3><p>${p}</p></div>`).join("\n")}\n</div>`;
const S = [
  ["cover", `${img("whole", "Ten small rooms around a desk with a green screen on it. Each room holds an object, like a net, a toolbox or a car.", "hero")}\n<div class="title"><h1>One harness, ten parts</h1><p class="sub">Three ways to show the whole thing and still get into each part.</p></div>`],
  ["objects", `${h("Each part is the thing it’s named after")}\n${clip("ten", "film-ten", "The ten objects, each making one move: a net catches a screen, a barrier lifts, a car drives past flags and a stamp comes down on one option.", "wide")}\n<p class="under">Each one makes a single move that shows what the part does.</p>`],
  ["place", `${h("1. A place AI works inside")}\n${clip("whole", "film-place", "A flat floor plan tips up into ten rooms. Each room adds to the screen in the middle until it turns green. The camera goes into the checkpoint, which lies flat into the check picture, then pulls back out.")}\n${side("Ten rooms sit around the desk where AI draws. Each one does its job and the screen fills in.", "Then we go into the checkpoint. The room lies flat and turns into your check picture.")}`],
  ["place-page", `${h("On the page, each section is one of the rooms")}\n${pages([["page-1a", "The harness section with all ten rooms under the headline.", "The harness", "All ten rooms at once, around the screen they’re making."], ["page-1b", "The checkpoint section with the camera inside the checkpoint room.", "07. The checkpoint", "The same room up close, before it lies flat into the check picture."]])}`],
  ["line", `${h("2. A line that one screen travels along")}\n${clip("line", "film-line", "A blank screen rides a belt past the ten objects, fills in, turns green at the final say and the camera pulls back to show the whole line.")}\n${side("The same ten objects, in the order the work happens.", "The screen starts blank, fills in as it goes and turns green at your final say.")}`],
  ["line-page", `${h("On the page, the line carries you between sections")}\n${pages([["page-2a", "The harness section with the whole line across the page.", "The harness", "The whole line, edge to edge."], ["page-2b", "The checkpoint section with the line above its headline and the flat picture below.", "07. The checkpoint", "The line moves on to this object. Your flat picture stays below."]])}`],
  ["stack", `${h("3. A stack that opens into ten layers")}\n${clip("stack-out", "film-stack", "A solid block opens into ten named layers. The cycle, the checkpoint and the final say slide out one at a time and their objects rise from them.")}\n${side("One solid block opens up and each layer is a part.", "The layer you’re reading about slides out and its object stands up on it.")}`],
  ["stack-page", `${h("On the page, the stack is a list you can see into")}\n${pages([["page-3a", "The harness section with the open stack and its ten names.", "The harness", "All ten names in order, one to a layer."], ["page-3b", "The checkpoint section with the checkpoint layer slid out of the stack.", "07. The checkpoint", "Its layer is out. Your flat picture would come after it."]])}`],
  ["pairs", `${h("The objects lead into the flat pictures you have")}\n<div class="pairs">\n${[["02", "02. The cycle", "A turntable. Your review comes round to the front.", "Four cards in a loop: brief, build, critique and my review."], ["07", "07. The checkpoint", "A barrier that stays down until the checks pass.", "A screen and a button go through three checks and move on."], ["09", "09. The final say", "Options side by side, and you stamp one.", "A question that needs my taste comes to me, and then work carries on."]].map(([n, t, p, alt]) => `<div class="pair">${img("room" + n, t + " as an object.")}${img("flat" + n, alt)}<h3>${t}</h3><p>${p}</p></div>`).join("\n")}\n</div>`],
  ["pick", `${h("I’d build the place")}\n<div class="three">\n<div class="box on"><h3>1. The place</h3><p>Your page says AI works inside the rules, memory and checks. This one shows it.</p><p>From above it’s already flat, so your pictures belong to it.</p><p>On a phone, ten rooms get small. It would need its own closer view.</p></div>\n<div class="box"><h3>2. The line</h3><p>It’s the best at showing the work move.</p><p>The parts have to go in working order, so your 01 to 10 would change.</p><p>The safety net runs the whole time, and here it looks like one stop.</p></div>\n<div class="box"><h3>3. The stack</h3><p>It’s the clearest list and the least to build.</p><p>You learn that there are ten parts. You don’t see them work together, so it only fixes half of your note.</p></div>\n</div>\n<p class="end">I’d switch to the line if the order of the work matters most to you.</p>`],
];
const root = join(HERE, "deck/project"), ids = S.map(([id]) => id); mkdirSync(join(root, "slides"), { recursive: true });
writeFileSync(join(root, "deck.json"), JSON.stringify({ v: 5, createdOnFiles: { v: 1, at: "2026-12-23T19:38:14Z" }, lists: "css", format: { v: 1, shared: ["project/deck.css"] }, title: "CS3: one harness, ten parts", order: ids, cover: "cover", sections: { s1: { description: "Ten objects, one for each part", start: "cover" }, s2: { description: "Three ways they make one harness", start: "place" }, s3: { description: "How they meet the flat pictures and which I’d build", start: "pairs" } }, faces: { satoshi: { family: "Satoshi", src: U.font400, files: [{ src: U.font400, weight: 400 }, { src: U.font500, weight: 500 }] } }, designSystems: [] }, null, 1));
writeFileSync(join(root, "deck.css"), CSS); S.forEach(([id, b]) => writeFileSync(join(root, "slides", id + ".html"), `<section id="${id}" data-transition="fade">\n${b}\n</section>\n`)); console.log(S.length, "slides");
