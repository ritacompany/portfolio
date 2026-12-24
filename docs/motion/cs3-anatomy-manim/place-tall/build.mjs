// PLACE=<claude/cs3-anatomy-manim-examples checkout>/docs/motion/cs3-anatomy-manim/place ANATOMY=<kit clone> FONTS=<satoshi folder> node build.mjs OUT.html
// The filled page, with taller cards under the ten objects and the desk. H is their height (it was 5), GAP the extra floor between them.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
const OUT = resolve(process.argv[2]), H = +(process.env.H || 24), GAP = +(process.env.GAP || 10);
execFileSync("node", [join(process.env.PLACE, "build.mjs"), OUT], { env: process.env });
let h = readFileSync(OUT, "utf8");
const swap = (a, b) => { if (h.split(a).length !== 2) throw new Error("expected once: " + a.slice(0, 70)); h = h.replace(a, () => b); };
swap("o.box(-w / 2, -d / 2, w, d, -5, 5, 5, 'ground'", `o.box(-w / 2, -d / 2, w, d, -${H}, ${H}, 5, 'ground'`);
swap("o.box(-w / 2, -D0 / 2, w, D0, -5, 5, 5, 'ground')", `o.box(-w / 2, -D0 / 2, w, D0, -${H}, ${H}, 5, 'ground')`);
swap("GX = 116, GY = 98", `GX = ${116 + GAP}, GY = ${110 + GAP}`);
// pull the camera back and aim it lower, so the taller cards stay inside the frame
swap("iso: { px: n ? Math.min(W / 545, H / 372) : Math.min(W / 560, H / 372), az: 58, el: 41, c: [0, 0, 8]", "iso: { px: n ? Math.min(W / 600, H / 405) : Math.min(W / 590, H / 405), az: 58, el: 41, c: [0, 0, -2]");
swap("58, 41, [0, 0, 8], [W / 2, H / 2])", "58, 41, [0, 0, -2], [W / 2, H / 2])");
swap("plan: { px: n ? Math.min(W / 480, H / 330) : Math.min(W / 640, H / 330)", "plan: { px: n ? Math.min(W / 510, H / 385) : Math.min(W / 680, H / 385)");
swap("W / 262, az: 56, el: 34, c: [0, 0, 11]", "W / 318, az: 56, el: 34, c: [0, 0, -1]");
// the room being read sits over its faded neighbours, so they don't show through its taller sides
swap("top = focus >= 0 && grow > 0;", "top = focus >= 0 && (grow > 0 || dim > .85);");
swap("[1000,640,false,8.3]:[1360,720,false,6.4]", "[1000,640,false,8.9]:[1360,720,false,6.8]");
swap("<title>CS3: the harness as a place</title>", `<title>CS3: the harness as a place</title><meta name="claude:search" content="Animated isometric drawings of the ten parts of an AI design harness. Each part is a room with an object on a tall card, and each room turns into a flat diagram. Black page, dark grey shapes and green accents.">`);
// Original names on the cards and in the menu; the nickname sits beside the name in each part's own section.
const NAMES = JSON.parse(readFileSync(new URL("names.json", import.meta.url), "utf8"));
swap("const ROOMS = TEN.map(([, name, key]) => [name, key]);", `const FULL = ${JSON.stringify(NAMES.map(([k, n]) => [k, n]))}, ROOMS = TEN.map(([, , key]) => [FULL.find((f) => f[0] === key)[1].toUpperCase(), key]);
// Memory architecture sits at the back of its card, because the music stands in front would cover it.
const LINES = { CONTEXT: 0, OBSERVABILITY: 0, ORCHESTRATION: 0, MEMORY: 0 }, title = (o, i, s, W, D) => { const [name] = ROOMS[i], ws = name.split(' '), two = ws[0] in LINES || (s > 7.5 && name.length > 14), cut = two ? (ws.length > 3 ? 2 : 1) : ws.length, L = [ws.slice(0, cut).join(' '), ws.slice(cut).join(' ')].filter(Boolean); return L.map((t, j) => o.text(t, -W / 2 + 7, (i === 4 ? -D / 2 + 12 + j * s * 1.22 : D / 2 - 6 - (L.length - 1 - j) * s * 1.22), 0, s, 'lm')).join(''); };`);
swap("i === 4 || i === 9 ? o.text(name, W0 / 2 - 7, i === 4 ? -D0 / 2 + 10 : D0 / 2 - 6, 0, size, 'lm', 'end') : o.text(name, -W0 / 2 + 7, D0 / 2 - 6, 0, size, 'lm')", "title(o, i, size, W0, D0)");
swap("W0 = 110, D0 = 92", "W0 = 110, D0 = 104");
swap("translateAlong(P, [0, -5, 0])", "translateAlong(P, [0, i === 4 ? 13 : -13, 0])");
swap("[[-55, -46], [55, -46], [55, 46], [-55, 46]]", "[[-55, -52], [55, -52], [55, 52], [-55, 52]]");
for (const [key, name, nick] of NAMES) { swap(`<section id="${key}" data-name="${nick}">`, `<section id="${key}" data-name="${name}">`); swap(`<h2>${nick}</h2>`, `<h2>${name}<span class="nick">${nick}</span></h2>`); swap(`<a href="#${key}">${nick}</a>`, `<a href="#${key}">${name}</a>`); }
swap("</style></head>", ".l h2{color:#f2f1f8}#whole .l h2{color:#90909d}.l h2{display:flex;flex-wrap:wrap;gap:0 12px}.nick{color:#90909d}</style></head>");
writeFileSync(OUT, h); console.log("built", Math.round(h.length / 1024), "KB");
