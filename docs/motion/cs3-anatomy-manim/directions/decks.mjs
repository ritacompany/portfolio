// node decks.mjs   writes decks/<a|b|c>/project from the words below and the uploaded file addresses in decks/urls.json.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), U = JSON.parse(readFileSync(join(HERE, "decks/urls.json"), "utf8"));
const CSS = `:root { --ink: #f2f1f8; --soft: #d2d2db; --dim: #90909d; --green: #39f145; --panel: #121214; }
section { background: #000000; color: var(--ink); font-family: 'Satoshi', Arial, sans-serif; padding: 96px 96px; }
h1 { font-size: 136px; line-height: 1; font-weight: 500; letter-spacing: -5px; margin: 0; }
h2 { font-size: 64px; line-height: 1.08; font-weight: 500; letter-spacing: -2px; margin: 0; }
h3 { font-size: 36px; line-height: 1.2; font-weight: 500; margin: 0; }
p { font-size: 30px; line-height: 1.4; margin: 0; color: var(--soft); }
.sub { font-size: 40px; line-height: 1.3; color: var(--soft); }
.dim { color: var(--dim); }
.small { font-size: 26px; line-height: 1.35; }
.full { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: contain; }
.title { position: absolute; left: 96px; top: 740px; width: 1000px; display: flex; flex-direction: column; gap: 24px; }
.head { width: 1500px; }
.two { position: absolute; left: 96px; top: 300px; width: 1728px; display: flex; gap: 48px; }
.col { flex: 1; display: flex; flex-direction: column; gap: 24px; }
.col img { width: 840px; height: 472px; object-fit: contain; border-radius: 16px; }
.three { position: absolute; left: 96px; top: 330px; width: 1728px; display: flex; gap: 36px; }
.three .col img { width: 552px; height: 311px; }
.four { position: absolute; left: 96px; top: 270px; width: 1728px; display: flex; gap: 32px; }
.four .col img { width: 408px; height: 408px; object-fit: contain; }
.grid { position: absolute; left: 96px; top: 232px; width: 1728px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 48px; row-gap: 40px; }
.grid .col { flex-direction: row; align-items: center; gap: 28px; }
.grid .col img { width: 540px; height: 304px; object-fit: contain; flex: none; }
.grid .col h3 { width: 270px; font-size: 32px; }
.film { position: absolute; left: 280px; top: 214px; width: 1360px; height: 765px; object-fit: contain; }
.wide { position: absolute; left: 96px; top: 330px; width: 1728px; height: 558px; object-fit: contain; }
.match { position: absolute; left: 96px; top: 216px; width: 1728px; height: 644px; object-fit: contain; }
.names { position: absolute; left: 96px; top: 880px; width: 1728px; display: flex; }
.names p { flex: 1; text-align: center; }
.side { position: absolute; left: 96px; top: 96px; width: 480px; display: flex; flex-direction: column; gap: 32px; }
.page { position: absolute; left: 640px; top: 96px; width: 1184px; height: 822px; object-fit: contain; border: 1px solid #28282b; border-radius: 16px; }
.half { position: absolute; top: 330px; width: 852px; height: 592px; object-fit: contain; border: 1px solid #28282b; border-radius: 16px; }
.rows { position: absolute; left: 96px; top: 250px; width: 1728px; display: flex; flex-direction: column; gap: 10px; }
.row { display: flex; align-items: center; background: #0b0b0d; border-radius: 12px; padding: 17px 28px; }
.row h3 { width: 600px; font-size: 30px; }
.row p { flex: 1; font-size: 28px; }
.row.on { background: #39f145; }
.row.on h3, .row.on p { color: #080908; }
.why { position: absolute; left: 96px; top: 280px; width: 1728px; display: flex; gap: 48px; }
.why .box { flex: 1; background: var(--panel); border-radius: 16px; padding: 44px; display: flex; flex-direction: column; gap: 26px; }
.pick { position: absolute; left: 96px; top: 824px; width: 1728px; color: var(--ink); font-size: 36px; }
`;
const img = (d, k, alt, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${U[d][k]}" alt="${alt}">`;
const cover = (d, k, alt, t, s) => `${img(d, k, alt, "full")}\n<div class="title"><h1>${t}</h1><p class="sub">${s}</p></div>`;
const film = (d, t, v, still, alt) => `<h2 class="head">${t}</h2>\n<img class="film" src="${U[d][still]}" data-video="${U[d][v]}" alt="${alt}">`;
const cols = (cls, a) => `<div class="${cls}">\n${a.map(([i, h, p]) => `<div class="col">${i}<h3>${h}</h3>${p ? `<p class="small">${p}</p>` : ""}</div>`).join("\n")}\n</div>`;
const match = (d, t) => `<h2 class="head">${t}</h2>\n${img(d, "match", "Five parts drawn twice. Above, flat, as on the page now. Below, the same parts as solid objects.", "match")}\n<div class="names"><p>A card</p><p>The line that reads</p><p>What gets flagged</p><p>My call</p><p>Work moving</p></div>`;
const where = (t, rows) => `<h2 class="head">${t}</h2>\n<div class="rows">\n${rows.map(([a, b, on]) => `<div class="row${on ? " on" : ""}"><h3>${a}</h3><p>${b}</p></div>`).join("\n")}\n</div>`;
const why = (t, good, bad, end) => `<h2 class="head">${t}</h2>\n<div class="why">\n<div class="box"><h3>Why it works</h3>${good.map((x) => `<p>${x}</p>`).join("")}</div>\n<div class="box"><h3>What could go wrong</h3>${bad.map((x) => `<p>${x}</p>`).join("")}</div>\n</div>\n<p class="pick">${end}</p>`;
const REAL = [["The system I designed", "Your real Mondai material"], ["Already built", "Your real Mondai material"], ["Setting it up", "Your real Mondai material"]];
const END = [["The system at work", "The real Studio screens"], ["What’s still open", "Words only"]];

const DECKS = {
  a: { title: "CS3 idea A: tip it up", slides: [
    ["cover", cover("a", "work", "The check picture tipped over: a gauge runs along six small screens and raises orange flags.", "Tip it up", "Idea A. A flat picture tips over and shows the machine underneath.")],
    ["idea", `<h2 class="head">Your flat picture is the machine seen from above</h2>\n${cols("two", [[img("a", "flat", "The flat picture: six small screens, a real screen and a card for my call, joined by thin lines."), "Most of the page", "Flat cards, thin lines and one green card. This is the animation style you have now."], [img("a", "work", "The same picture tipped over, with a gauge, raised mistakes and flags."), "A key moment", "The camera drops and the same cards have height. It’s one drawing the whole way through."]])}`],
    ["film", film("a", "How it holds my standard, as one moving picture", "tip", "real", "The flat picture tips over, a gauge finds six planted mistakes, passes a real screen and the picture lies flat again with my call in green.")],
    ["moments", `<h2 class="head">What the reader sees, in order</h2>\n${cols("grid", [[img("a", "flat", "Flat picture at the start."), "1. Flat. The screens look fine."], [img("a", "mid", "The picture part way through tipping."), "2. It tips and the planted mistakes stand up."], [img("a", "work", "The gauge with flags raised behind it."), "3. The green line is a blade. It finds each mistake."], [img("a", "end", "Flat again, with my call in green."), "4. Flat again, and the design call comes to me."]])}`],
    ["match", match("a", "Each part has a flat version and a solid one")],
    ["page", `<div class="side"><h2>On the harness section</h2><p>Your headline and text from the canvas, with the harness picture tipped.</p><p>It would load flat, the way it looks now, then tip once when you scroll to it.</p></div>\n${img("a", "page", "The harness section with its picture tipped into solid cards around a green block.", "page")}`],
    ["where", where("Two pictures on the page tip", [...REAL, ["The harness", "Tips once: ten parts around one block", 1], ["Its ten parts", "Flat, in the style you have now"], ["How it holds my standard", "Tips to show the gauge, then lies flat", 1], ...END])],
    ["why", why("Why I’d pick this one", ["The two styles match because they’re the same drawing.", "The page stays simple. Anatomy shows up twice, where an idea is hard to see flat.", "Tipping says something: from above the screens look fine, and from the side you see the mistakes."], ["If more than two or three pictures tip, it turns into a trick.", "The flat version has to work as a real object too, so each one takes longer to design.", "On a phone the tipped view gets small. It would need its own closer crop."], "My pick of the three.")],
  ] },
  b: { title: "CS3 idea B: one machine", slides: [
    ["cover", cover("b", "full", "One machine: a long green block marked The harness with ten parts docked around it.", "One machine", "Idea B. The harness is a single object the page keeps coming back to.").replace('class="full"', 'class="full" style="left:420px;top:16px;width:1500px;height:844px"').replace('class="title"', 'class="title" style="top:772px;width:820px"')],
    ["idea", `<h2 class="head">Build the harness once, then use it as the map</h2>\n${cols("two", [[img("b", "half", "The machine half built, with some parts docked and some slots empty."), "It defines the idea", "Ten parts drop into place. The block turns green when the last one is in."], [img("b", "up6", "The machine with the checkpoint lifted out of its slot."), "Then it shows where you are", "Each part’s section starts with the same machine and that part lifted out."]])}`],
    ["film", film("b", "The harness coming together", "machine", "full", "Ten parts drop into a base one at a time, the middle block turns green and the checkpoint lifts out.")],
    ["map", `<h2 class="head">The same machine opens each part’s section</h2>\n${cols("three", [[img("b", "up1", "The machine with the cycle lifted out."), "02. The cycle", "Its flat loop picture sits below."], [img("b", "up6", "The machine with the checkpoint lifted out."), "07. The checkpoint", "The check flow you like sits below."], [img("b", "up8", "The machine with the final say lifted out."), "09. The final say", "Its flat question picture sits below."]])}`],
    ["match", match("b", "The solid parts are your flat cards with height")],
    ["page", `<h2 class="head">On the page: large once, then small</h2>\n<img class="half" style="left:96px" src="${U.b.page}" alt="The harness section with the machine at full size under the headline.">\n<img class="half" style="left:972px" src="${U.b.page2}" alt="The checkpoint section with a small machine above the text and the flat check picture below.">`],
    ["where", where("One object, across the harness sections", [...REAL, ["The harness", "The machine at full size, coming together", 1], ["Its ten parts", "A small machine with one part lifted, then your flat picture", 1], ["How it holds my standard", "The proving bench you picked, or a flat picture"], ...END])],
    ["why", why("When this one is the right choice", ["The reader learns one object and always knows which of the ten parts they’re in.", "It’s the least new drawing. The small version is the same machine with a different part lifted.", "Your flat pictures stay as they are."], ["The green block is strong, and seeing it eleven times could get heavy.", "It explains the harness and little else. The proving bench would be a second machine.", "The names are too small to read on the small version."], "I’d choose it over A if you want readers to remember the ten parts most.")],
  ] },
  c: { title: "CS3 idea C: small objects", slides: [
    ["cover", `${img("c", "row", "Four small objects in a row: a turntable, a plate with holes, a board with three tracks and a gauge.", "wide")}\n<div class="title" style="top:96px;width:1600px"><h1>Small objects</h1><p class="sub">Idea C. Each main idea gets one small thing that explains it.</p></div>`],
    ["idea", `<h2 class="head">A small object defines the idea and your flat picture explains it</h2>\n${cols("two", [[img("c", "plate", "A plate with two button shaped holes. A green button sits flush and a square orange one stands up."), "A small object", "It sits by the headline and makes one point in about two seconds."], [img("c", "flat07", "The flat check picture from the canvas."), "Your flat picture", "It stays below at full width and walks through the steps, as it does now."]])}`],
    ["film", `<h2 class="head">Each one makes a single move</h2>\n<img class="wide" src="${U.c.row}" data-video="${U.c.objects}" alt="Four small objects move one after another: the turntable turns, two buttons drop, three discs slide and the gauge finds a mistake.">`],
    ["objects", `<h2 class="head">What each object says</h2>\n${cols("four", [[img("c", "cycle", "A turntable with four cards and the green one at the front."), "The cycle", "A turntable with four stops. My review comes round to the front."], [img("c", "plate", "A plate with holes and two buttons."), "The checkpoint", "Our button fits the hole. The one we never made stays up."], [img("c", "say", "A board with three tracks and a green lever."), "The final say", "Two questions roll through. The third stops at me."], [img("c", "gauge", "A gauge over a small screen."), "How it holds my standard", "A gauge that has to find a mistake put there on purpose."]])}`],
    ["match", match("c", "The objects are made of the same parts as your cards")],
    ["page", `<div class="side"><h2>On the checkpoint section</h2><p>The object sits above the text, next to the headline about the buttons we’d never made.</p><p>The flat check picture stays where it is.</p></div>\n${img("c", "page", "The checkpoint section with the small plate object above the text and the flat check picture below.", "page")}`],
    ["where", where("One object for each part and one for the standard", [...REAL, ["The harness", "Your flat picture, as it is now"], ["Its ten parts", "A small object by each headline, then your flat picture", 1], ["How it holds my standard", "The gauge, larger", 1], ...END])],
    ["why", why("When this one is the right choice", ["Each idea gets a picture people can remember on its own.", "The objects are small, so the page stays light.", "They could travel: a cover image, a social post or a slide in a talk."], ["It’s the most work. Four are drawn, and seven more parts each need a good idea.", "Some parts, like the notebook, may only get an obvious object.", "An object and a flat picture in every section could feel like two pictures doing one job."], "I’d choose it over A if you want Anatomy all through the harness.")],
  ] },
};
for (const [d, { title, slides }] of Object.entries(DECKS)) {
  const root = join(HERE, "decks", d, "project"); mkdirSync(join(root, "slides"), { recursive: true });
  const ids = slides.map(([id]) => `${d}-${id}`);
  writeFileSync(join(root, "deck.json"), JSON.stringify({ v: 5, createdOnFiles: { v: 1, at: "2026-12-23T02:44:05Z" }, lists: "css", format: { v: 1, shared: ["project/deck.css"] }, title, order: ids, cover: ids[0], sections: { s1: { description: "What the idea is and how it moves", start: ids[0] }, s2: { description: "How it matches the flat style and sits on the page", start: `${d}-match` }, s3: { description: "Where it goes and why", start: `${d}-where` } }, faces: { satoshi: { family: "Satoshi", src: U[d].font400, files: [{ src: U[d].font400, weight: 400 }, { src: U[d].font500, weight: 500 }] } }, designSystems: [] }, null, 1));
  writeFileSync(join(root, "deck.css"), CSS);
  slides.forEach(([id, body]) => writeFileSync(join(root, "slides", `${d}-${id}.html`), `<section id="${d}-${id}" data-transition="fade">\n${body}\n</section>\n`));
  console.log(d, slides.length, "slides");
}
