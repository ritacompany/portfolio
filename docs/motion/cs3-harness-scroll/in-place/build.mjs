// node build.mjs SCROLL/index.html CANVAS_DIR OUTDIR
// The harness scroll in its place on the CS3 page. SCROLL is the built page from ../line-art/scroll; CANVAS_DIR holds Main.dc.html and
// Master-2.dc.html as saved from his canvas. Both are read, never changed. The sections above are his canvas markup itself, so their words cannot drift.
// How the harness moves is in story.js, which takes the place of version D of the scroll.
import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs"; import { join, dirname } from "node:path";
const [src, canvas, out] = process.argv.slice(2); let s = readFileSync(src, "utf8");
const swap = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}, found ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const between = (t, a, z) => { const i = t.indexOf(a), j = t.indexOf(z, i); if (i < 0 || j < 0) throw new Error("not on the canvas: " + a.slice(0, 60)); return t.slice(i, j); };

// ---- everything above the harness: his whole Master, from its title to "Setting it up"
const main = readFileSync(join(canvas, "Main.dc.html"), "utf8"), ROOT = main.match(/<x-dc>[\s\S]*?<\/helmet>\s*<div style="width: 1440px;[^>]*>\n/);
if (!ROOT || main.lastIndexOf("<h2") !== main.indexOf(main.match(/<h2[^>]*>Setting it up<\/h2>/)?.[0])) throw new Error("the Master does not end on Setting it up");
let before = main.slice(ROOT.index + ROOT[0].length, main.indexOf("\n</div>\n</x-dc>"));
// ---- the header is laid out as in his Framework CS Master (Figma 6766:32812, 30 Dec), with this case study's words. Every rule for it is in page.css under .hero
const asset = (f) => "data:image/svg+xml;base64," + readFileSync(new URL("./assets/" + f, import.meta.url)).toString("base64"), here = (f) => readFileSync(new URL("./" + f, import.meta.url), "utf8");
const nav = `<header class="cs-nav"><img src="${asset("logo.svg")}" alt="Chadwick Fenner" width="47" height="14"><span class="who">Chadwick Fenner</span><nav aria-label="Main"><span>wrk</span><span>abt</span><span>cntct<img src="${asset("arrow.svg")}" alt="" width="12" height="12"></span></nav></header>`;
{ const h = before.indexOf('<div style="height: 72px"></div>'), parts = before.slice(0, h), one = parts.indexOf('</div><div style="padding: 64px 40px 0; display: flex; gap: 145px">'); if (h < 0 || one < 0 || !parts.startsWith('<div style="padding: 130px 40px 0;')) throw new Error("the hero on the canvas has changed");
  const bare = (t) => t.replace(/<(h1|p|div)( style="[^"]*")/g, "<$1").replace(/<svg /, '<svg class="mark" ');
  before = nav + '<div class="hero"><div class="hd">' + bare(parts.slice(0, one)).replace(/^<div>/, "") + '</div><div class="ld">' + bare(parts.slice(one + 6)).replace(/^<div>/, "") + "</div>" + before.slice(h + '<div style="height: 72px"></div>'.length); }
// ---- the section after has no words on the canvas yet, so its place is held the way his canvas holds a missing picture
const after = `<div class="slot"><p>The next section goes here: how it holds my standard. It has no words on your canvas yet.</p></div>`;

swap('<body><div class="shell">', `<body><main id="page"><section class="cs" id="before">${before}</section><section id="track" aria-label="The harness"><div class="shell">`);
// the notes sit beside the whole page, not inside the drawing
const panel = between(s, '  <aside class="panel"', "</aside>") + "</aside>"; swap(panel, "");
const bar = between(s, '  <div class="bar">', "\n"); swap(bar, ""); const open = between(s, '  <div class="open"', "</div></div>") + "</div>"; swap(open, "");
swap('<div id="track" aria-hidden="true"></div>', `</section><section class="cs" id="after">${after}</section></main>
<div class="bar"><button class="solid" type="button" id="play">Play it all</button><button class="ghost" type="button" id="skip">Go to the harness</button><button class="ghost" type="button" id="hop" hidden>Go to a short stop</button><button class="ghost" type="button" data-open="panel" data-rail="panel">Notes and pace</button></div>
${panel}`);

// ---- the harness itself: no moment where all ten go at once, and each part brings its own piece in
// The introduction is his round 10, version A (words.json): the headline over the flat board, then three passages beside the whole board, each with its own parts lit (story.js)
const { parts: SAID, loop: ENDS, ...OPEN } = JSON.parse(here("words.json"));
// the three close visits and the ending, as approved 2 Jan: they take the place of the older words the scroll page was built with
{ const a = s.indexOf("WORDS = {") + 8, old = s.slice(a).match(/^\{[\s\S]*?\n\}/)[0], W = JSON.parse(old); for (const p of W.parts) Object.assign(p, SAID[p.key]); W.loop = ENDS; s = s.slice(0, a) + JSON.stringify(W) + s.slice(a + old.length); }
swap('move(2.2, "Work goes round all ten", (e) => std(mix(tip[1], full, e))); hold(INTRO[1], () => std(full));', "");
swap('px Satoshi;letter-spacing:', 'px Satoshi;opacity:var(--in,1);letter-spacing:');
swap("INTRO = [{ tag: WORDS.intro.eyebrow, nick: \"\", h: WORDS.intro.headline, b: WORDS.intro.body[0] }", `OPEN = ${JSON.stringify(OPEN)}, STEPS = OPEN.steps.map((p) => ({ tag: p.small, nick: "", h: p.lead, b: p.body.join("\\n\\n"), small: 1 })), INTRO = [{ tag: OPEN.eyebrow, nick: "", h: OPEN.headline, b: "" }`);
// over the flat board: the headline breaks where it does on the canvas, and the column to the right of the board has gone with its words
{ const a = s.indexOf('OPENING = ['), z = s.indexOf(', letters = (dy, o)', a), O = JSON.parse(s.slice(a + 10, z)); if (a < 0 || O.length !== 3 || O[1].lines.length !== 3) throw new Error("the opening"); O.pop(); ["A harness is everything around the AI that", "controls how it works and what it gets to", "decide."].forEach((t, i) => { O[1].lines[i][1] = t; }); O[0].lines[0][1] = OPEN.eyebrow; O[0].s[3] = "#90909d"; if (O[1].lines.map((l) => l[1]).join(" ") !== OPEN.headline) throw new Error("the headline"); s = s.slice(0, a + 10) + JSON.stringify(O) + s.slice(z); }
swap('add(.45, "Pause on the board", () => opening(1, 0)); move(1.4, "The board tips up", (e) => opening(1, e)); }', 'add(1, "Pause on the board", () => opening(1, 0)); cue(STEPS[0], y + .5 * 1.4 * M); move(1.4, "The board tips up", (e) => opening(1, e)); }');
swap('hold(INTRO[0], () => std(1e-5)); move(1.4, "The board tips up"', 'hold(INTRO[0], () => std(1e-5)); cue(STEPS[0], y + .5 * 1.4 * M); move(1.4, "The board tips up"');
swap('let y = 0, stop = "The opening"; const add =', 'let y = 0, stop = "The opening"; const cues = [], cue = (w, a = y) => { if (cues.length) cues.at(-1).z = Math.min(cues.at(-1).z, a); cues.push({ w, a, z: 1e9 }); }, add =');
{ const a = s.indexOf("    // A's camera and filling screen, led by C's path."), z = s.indexOf("  return { plan: out, total: y }; }", a); if (a < 0 || z < 0) throw new Error("version D"); s = s.slice(0, a) + readFileSync(new URL("./story.js", import.meta.url), "utf8") + s.slice(z); }
swap("return { plan: out, total: y }; }", "return { plan: out, total: y, cues }; }");

// a lit card's edge used to thin out in one step before it turned green
swap("edge.style.strokeWidth = 1.2 + p;", "edge.style.strokeWidth = mix(parseFloat(getComputedStyle(edge).strokeWidth) || 1.2, 2.2, p);");

// ---- words: only what is on his canvas. A part goes by its canvas name; the two parts with no sentence there show the name alone, for as long as before
swap("const say = (p, h, b, small) => ({ tag: p.name, nick: p.eyebrow, h, b, small })", "const say = (p, h, b, small) => p.headline ? { tag: p.eyebrow, nick: \"\", h, b, small } : { tag: \"\", nick: \"\", h: p.eyebrow, b: \"\", n: count(h) }");
swap("hold = (w, draw, x) => add((.35 + (count(w.h) + count(w.b)) * .011) * R, \"Words hold\", draw, { w, ...x })", "hold = (w, draw, x) => { if (cues.at(-1)?.w !== w) cue(w); add((.35 + (w.n ?? count(w.h) + count(w.b)) * .011) * R, \"Words hold\", draw, { w, ...x }); }");
// ---- how the words look and arrive. Each line fades in place over 1.4 s, 0.15 s after the one before, as text does on his case study pages (site/js/mondai-motion.js); leaving takes 0.3 s. Never tied to the wheel, so words are either there or not
{ const a = s.indexOf("const inside = (w) =>"), z = s.indexOf("\n", a); s = s.slice(0, a) + `const inside = (w) => { let n = 0; const L = (tag, t, cls = "") => (t ? "<" + tag + ' class="l ' + cls + '" style="--i:' + Math.min(4, n++) + '">' + t + "</" + tag + ">" : ""); return L("small", esc(w.tag || "")) + L("b", esc(w.h || ""), w.small ? "sm" : "") + (w.b || "").split("\\n\\n").map((t) => L("p", esc(t))).join("") + (w.items || []).map(([t, p]) => L("b", esc(t), "sm") + L("p", esc(p))).join("") + (w.lists || []).map(([t, q]) => L("b", esc(t), "sm") + L("ul", q.map((x) => "<li>" + esc(x) + "</li>").join(""))).join("") + (w.list ? L("ol", w.list.map((x) => "<li>" + esc(x) + "</li>").join("")) : ""); };
const talk = (w, at) => { if (w !== shown) { const old = box.querySelector(".now"); shown = w; if (old) { old.className = "out"; setTimeout(() => old.remove(), still ? 0 : 300); } if (w) { const d = document.createElement("div"); d.className = w.stand ? "now stand" : "now"; d.style.setProperty("--wait", old ? ".25s" : "0s"); d.innerHTML = inside(w); box.append(d); } }
  if (at) box.querySelectorAll(".now li").forEach((l, i) => { l.className = i === at[1] ? "at" : i < at[0] ? "done" : ""; }); };` + s.slice(z); }
{ const a = s.indexOf("  if (w !== shown) { shown = w; box.innerHTML"), z = s.indexOf('$("#where").textContent', a); if (a < 0 || z < 0) throw new Error("words in paint"); s = s.slice(0, a) + `const here = still ? (s.a + s.z) / 2 : S.y, near = still || $(".shell").getBoundingClientRect().top < innerHeight - 100, c = near && cues.find((q) => here >= q.a && here < q.z); talk(c ? c.w : null, s.at && s.at(e)); $("#stage").classList.toggle("said", !!c); ` + s.slice(z); }
{ const a = s.indexOf("function top0() {"), z = s.indexOf("\n", a); s = s.slice(0, a) + `function top0() { const m = document.createElement("div"); m.style.visibility = "hidden"; box.append(m); const h = Math.max(...cues.map((c) => { m.innerHTML = inside(c.w); return m.offsetHeight; })); m.remove(); box.style.top = Math.round((FM.L.H - h) / 2) + "px"; }` + s.slice(z); }
swap("let plan = [], total = 0,", "let plan = [], cues = [], total = 0,"); swap("({ plan, total } = planOf(", "({ plan, total, cues } = planOf(");
swap("stop = W[i].name;", "stop = W[i].eyebrow;");

// ---- the scroll starts when the board reaches the top of the window. The still start is gone: the page above it does that job
swap('add(.35, "Your board, at the top of the page", () => opening(0, 0)); ', "");
const calc = '$("#track").style.height = `calc(${total * 100}vh + 100vh)`;'; swap(calc, "const keepPage = where(); $(\"#track\").style.height = (total + 1) * innerHeight + \"px\"; $(\".shell\").style.height = innerHeight + \"px\";");
swap("let trig; const go = (y) => { const px = y * innerHeight; if (lenis)", `const track = $("#track"), topOf = () => track.getBoundingClientRect().top + scrollY;
// where he is on the page: above the board, on it or below it, so a rebuild puts him back there
const where = () => { const t = topOf(), end = t + track.offsetHeight - innerHeight; return !plan.length || scrollY < t ? { px: scrollY } : scrollY > end ? { under: scrollY - end } : {}; };
let trig; const go = (y) => jump(topOf() + y * innerHeight); const jump = (px) => { if (lenis)`);
swap("ScrollTrigger.update(); S.y = Math.min(total, Math.max(0, y)); paint(); };", "ScrollTrigger.update(); S.y = Math.min(total, Math.max(0, (px - topOf()) / innerHeight)); paint(); };");
swap("go(y); $(\"#long\")", "if (keepPage.px !== undefined) jump(keepPage.px); else if (keepPage.under !== undefined) jump(topOf() + total * innerHeight + keepPage.under); else go(y); $(\"#long\")");
swap("${total.toFixed(1)} screens of scrolling", "The harness is ${total.toFixed(1)} screens of scrolling");
swap("cs3-harness-line-v1", "cs3-harness-in-place-v1"); swap('$("#again").onclick = () => go(0);', '$("#again").onclick = () => go(0);');
swap(">Back to the top<", ">Start of the harness<");
swap('"The scroll you picked, with the line art in it. Saves as you type."', '"The harness scroll in its place on the page. Saves as you type."'); swap('Tool.send("Ways to connect the harness", [...o, ...c]', 'Tool.send("The harness on the page", [...o.filter((t) => !/^(No pick|My pick)/.test(t)).map((t) => t.replace(/^D\\. [^:]*: /, "")), ...c]');

// the version tabs went with the old bar
{ const a = s.indexOf('$("#tabs").innerHTML = '), z = s.indexOf("\n", a); if (a < 0) throw new Error("tabs"); s = s.slice(0, a) + s.slice(z); } swap('$("#how").textContent = how; ', "");
// reduced motion: the current scroll stops with an error there, because its first stretches have no words to rest on. The board arriving is only the page scrolling, so it stays
swap("if (still && !s.w) {", "const rest = (q) => q.w || /page scrolls|Pause/.test(q.name); if (still && !rest(s)) {"); swap("while (!plan[j].w) j += d;", "while (!rest(plan[j])) j += d;");
// a phone on its side has the drawing and the words side by side, as on a desktop
if (s.split("innerWidth <= 900").length !== 4) throw new Error("narrow"); s = s.split("innerWidth <= 900").join("(innerWidth <= 900 && innerHeight > innerWidth * .7)");
// a reload comes back to the same moment. The browser's own way of doing that loses count, since the page is short until the script has run
swap('build(); new ResizeObserver', 'build(); const KEEP = "cs3-harness-in-place-at"; let back = null; try { back = JSON.parse(sessionStorage.getItem(KEEP)); } catch (e) {} const again = () => { if (!back) return; if (back.y !== undefined) go(back.y); else jump(back.px !== undefined ? back.px : topOf() + total * innerHeight + back.under); }; again(); addEventListener("pagehide", () => { const w = where(); try { sessionStorage.setItem(KEEP, JSON.stringify(w.px === undefined && w.under === undefined ? { y: S.y } : w)); } catch (e) {} }); new ResizeObserver');
swap('document.fonts.ready.then(() => build(true));', 'document.fonts.ready.then(() => { build(true); again(); });');
// the drawing is measured before the plan is made, or the first plan is a little longer than the next one. A narrow window has fewer stretches at the start, so the place is counted from the end
swap("V = G().ver; ({ plan, total, cues } = planOf(", "V = G().ver, had = plan.length; fit(); ({ plan, total, cues } = planOf(");
swap("else if (s && plan[i]) y = plan[i].a + e * (plan[i].z - plan[i].a);", "else if (s) { const q = plan[Math.max(0, plan.length - had + i)]; y = q.a + e * (q.z - q.a); }");
// a typed pace outside the range shows the value it was brought back to
swap('$("#ctrl").addEventListener("change", sync);', '$("#ctrl").addEventListener("change", (e) => { sync(); const k = e.target.closest("[data-k]")?.dataset.k; if (k) e.target.value = v(k); });');
// ---- play runs the whole page: the section before, the harness, the section after
const p0 = s.indexOf('{ const btn = $("#play")'), p1 = s.indexOf("window.film = {", p0); if (p0 < 0 || p1 < 0) throw new Error("play");
s = s.slice(0, p0) + `{ const btn = $("#play"); let on = 0, t0 = 0, at = 0; const end = () => document.documentElement.scrollHeight - innerHeight, RATE = () => { const t = topOf(); return scrollY < t || scrollY > t + total * innerHeight ? .42 : find(S.y).w ? .34 : .62; };
  const stop = () => { if (!on) return; cancelAnimationFrame(on); on = 0; btn.textContent = "Play it all"; }, tick = (t) => { const dt = Math.min(60, t - t0) / 1000; t0 = t; at = Math.min(end(), at + RATE() * dt * innerHeight); jump(at); if (at >= end() - 1) return stop(); on = requestAnimationFrame(tick); };
  btn.onclick = () => { if (on) return stop(); at = scrollY > end() - 4 ? 0 : scrollY; btn.textContent = "Pause"; t0 = performance.now(); on = requestAnimationFrame(tick); };
  for (const k of ["wheel", "touchstart"]) addEventListener(k, (e) => { if (!e.target.closest || !e.target.closest(k === "wheel" ? ".panel" : ".panel,.bar")) stop(); }, { passive: true });
  addEventListener("keydown", (e) => { if (/TEXTAREA|INPUT/.test(e.target.tagName) || e.key === "Tab" || (e.target.tagName === "BUTTON" && (e.key === " " || e.key === "Enter"))) return; stop(); });
  $("#note").addEventListener("focus", stop); // a note is about the moment on screen, so the page waits for it
  // on a phone the buttons step out of the way going down, and come back going up
  let was = scrollY, hand = 0; for (const k of ["wheel", "touchmove"]) addEventListener(k, () => { hand = performance.now(); }, { passive: true }); addEventListener("scroll", () => { const d = scrollY - was; if (Math.abs(d) < 6) return; was = scrollY; document.body.classList.toggle("down", d > 0 && !on && performance.now() - hand < 1500); }, { passive: true });
  ` + s.slice(p1);

// a quick way down to the board, since the page above it is long. It steps aside once he is there
swap("window.three = {", '{ const k = $("#skip"), see = () => { k.hidden = scrollY > topOf() - 4; $("#hop").hidden = !k.hidden; }; { const h = $("#hop"), SPOTS = [["The briefing", "Go to a short stop"], ["The checkpoint", "Go to a full section"]]; let n = 0; h.onclick = () => { film.stop(); go(plan.find((s) => s.stop === SPOTS[n][0]).a + .02); n = 1 - n; h.textContent = SPOTS[n][1]; see(); }; } k.onclick = () => { film.stop(); jump(topOf()); see(); }; addEventListener("scroll", see, { passive: true }); addEventListener("scroll", () => { if (S.y === 0 && !shown) paint(); }, { passive: true }); addEventListener("resize", see); setTimeout(see); } window.three = {');

const css = `<style>
html,body{background:#000;height:auto}body{overflow:visible;overflow-x:clip}#page{background:#000}
#track{position:relative}.shell{position:sticky;inset:auto;top:0;height:100vh;z-index:1}
.cs{font-family:Satoshi,system-ui,sans-serif;font-size:16px;max-width:1440px;margin:0 auto}.cs p,.cs h1,.cs h2,.cs h3{text-wrap:wrap}.cs :not([style*="box-sizing"]){box-sizing:content-box}[hidden]{display:none!important}
#after{padding:120px 40px}.slot{min-height:56vh;border:1px dashed #4a4a52;border-radius:12px;background:#0c0c0f;display:grid;place-items:center;padding:24px;text-align:center;font-size:16px;line-height:22px;color:#90909d}
.bar{position:fixed;left:auto;right:16px;bottom:16px;translate:none;z-index:6}.panel{position:fixed;right:0;top:0;bottom:0;z-index:7}
@media(min-width:901px){body.notes{padding-right:300px}body.notes .bar{right:316px}}
@media(max-width:900px){.bar .ghost{display:inline-flex}.panel{top:auto;left:0;width:auto!important;max-height:46dvh;padding-bottom:24px}body.notes .bar{display:none}
#after{padding:72px 20px}.bar{transition:opacity .2s}body.down .bar{opacity:0;pointer-events:none}}
/* by the room the section has, since the notes take some of it */
.cs{container-type:inline-size}
@container (max-width:940px){.cs>div:not(.hero){padding-left:20px!important;padding-right:20px!important}.cs>div[style*="gap: 64px"]{padding-top:88px!important;padding-bottom:72px!important;gap:40px!important;height:auto!important}
.cs [style*="gap: 80px; align-items"]{flex-direction:column!important;align-items:stretch!important;gap:24px!important}.cs [style*="width: 473px"]{width:auto!important;max-width:560px}
.cs [style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}.cs [style*="repeat(5"]{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important}.cs [style*="align-items: end"]{grid-template-columns:repeat(2,minmax(0,1fr))!important;row-gap:40px!important;align-items:start!important}.cs [style*="align-items: end"]>:first-child{grid-column:1/-1}}
@container (max-width:600px){.cs [style*="font-size: 240px"]{font-size:52cqi!important;line-height:.87!important}}
@media(max-height:480px) and (max-width:950px){#say{--w:1.4!important}}
@media(max-width:600px){.cs [style*="font-size: 40px"]{font-size:30px!important;line-height:35px!important}}
@media(prefers-reduced-motion:reduce){#play{display:none}}
${here("page.css").replace("__SATOSHI700__", readFileSync(new URL("../../../../site/assets/fonts/satoshi-700.woff2", import.meta.url)).toString("base64"))}</style>`;
swap("</head><body>", css + "</head><body>");
swap("</style></head><body><main", "</style></head><body><main");
// the page makes room for the notes while they are open
swap("Tool.shell(st); sync();", 'Tool.shell(st); const room = () => document.body.classList.toggle("notes", !G().panelHidden); room(); document.addEventListener("click", (e) => { if (e.target.closest("[data-collapse],[data-open]")) { room(); build(true); } }); sync();');
s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8"><script>history.scrollRestoration = "manual"</script>');
swap("</script></body></html>", "</script><script>" + here("enter.js") + "</script></body></html>");
s = s.replace(/<title>[^<]*<\/title>/, "<title>CS3 harness in place</title>").replace(/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="A page of a design system case study to scroll through. The title, the start, what was built and the setting up of tokens come first, then the harness: a flat board of ten line drawings that tips over, where each part sends its own piece to the screen in the middle, then the place kept for the next section. White outlines and text on black. It can play itself, with notes and pace to the side.">');
mkdirSync(out, { recursive: true }); writeFileSync(join(out, "index.html"), s); cpSync(join(dirname(src), "vendor"), join(out, "vendor"), { recursive: true }); console.log("page", Math.round(s.length / 1024), "KB");
