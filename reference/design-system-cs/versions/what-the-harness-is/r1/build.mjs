// The review page for round 1: three versions of the section, each under the end of "Setting it up".
// Usage: node build.mjs OUT.html STARTER_DIR   (STARTER_DIR is skills/tool-defaults/starter in ritacompany/claude-harness)
// Words come from copy.json. The section above comes from the canvas mirror, word for word. The drawings are read from the lead's branch, never copied here.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process';
const here = path.dirname(new URL(import.meta.url).pathname), repo = path.join(here, '../../../../..'), [out, starter] = process.argv.slice(2);
const copy = JSON.parse(fs.readFileSync(path.join(here, 'copy.json'), 'utf8'));
const lead = (f) => execFileSync('git', ['show', `origin/claude/lucid-cray-wtaoux:docs/motion/cs3-harness-scroll/line-art/out/${f}`], { cwd: repo, encoding: 'utf8', maxBuffer: 1e8 }).replace(/<\?xml[^>]*>/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---- the page above: "Setting it up" as it stands in the Master
const main = fs.readFileSync(path.join(repo, 'reference/design-system-cs/design-canvas/project/Main.dc.html'), 'utf8');
const h = main.indexOf('>Setting it up</h2>'), above = main.slice(main.lastIndexOf('\n<div style="padding: 160px', h), main.indexOf('\n</div>\n</x-dc>'));

// ---- drawing helpers
const put = (name, x, y, w, view = 'tipped', cls = '') => { const s = lead(`pictures/${view}/${name}.svg`), [, vb] = s.match(/viewBox="([^"]+)"/), [, , vw, vh] = vb.split(' ').map(Number); return `<svg class="${cls}" x="${x}" y="${y}" width="${w}" height="${(w * vh) / vw}" viewBox="${vb}">${s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`; };
const svg = (vb, inner, label, cls = '') => `<svg class="pic ${cls}" viewBox="${vb}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
// a drawn screen, laid on the tipped slab: u runs along it, v across it, both 0 to 1
const P = (u, v) => `${(-66.5 + 368 * u - 71 * v).toFixed(1)} ${(544.3 + 151 * u + 73 * v).toFixed(1)}`, q = (u, v, w, hh, a) => `<path d="M${P(u, v)}L${P(u + w, v)}L${P(u + w, v + hh)}L${P(u, v + hh)}Z" ${a}/>`;
const g = 'fill="none" stroke="#8b8b95" stroke-width="1.1"', ui = q(.03, .1, .13, .8, g) + q(.2, .1, .34, .13, 'fill="#8b8b95"') + [0, 1, 2].map((i) => q(.2 + i * .255, .34, .225, .36, g)).join('') + q(.2, .79, .16, .13, 'fill="#39f145"');
const slab = (x, y, w, full) => put('ai-draws-the-screen-here', x, y, w).replace('</svg>', (full ? ui : '') + '</svg>');
const line = (d, cls = '') => `<path class="ln ${cls}" d="${d}"/>`, text = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`, head = (x, y, r) => `<path d="M-7 -5L0 0L-7 5" transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke="#8b8b95" stroke-width="1.6"/>`;
// the ring: AI in the middle, nine drawings round it and his own at the bottom edge
const RING = ['the-briefing', 'the-notebook', 'the-toolbox', 'the-conductor', 'the-checkpoint', 'the-test-drive', 'the-dashboard', 'the-safety-net', 'the-cycle'];
const spot = (i) => { const t = (-198 + i * 27) * Math.PI / 180; return [Math.cos(t), Math.sin(t)]; };
function ring(lit, { ai = true, me = true, words = true, rest = true } = {}) {
  let s = `<circle cx="450" cy="400" r="300" fill="none" stroke="#5c5c66" stroke-width="1.4"/>`;
  if (rest) RING.forEach((n, i) => { const [x, y] = spot(i), on = !lit || lit.includes(n); s += put(n, 450 + 300 * x - 75, 400 + 300 * y - 54, 150, 'above', on ? '' : 'dim'); });
  s += put('ai-draws-the-screen-here', 285, 343, 330, 'above', ai ? '' : 'dim') + put('the-final-say', 340, 636, 220, 'above', me ? '' : 'dim');
  return s + (words ? text(450, 406, 'AI') + text(450, 178, 'The harness') + text(450, 806, 'Me') : '');
}
const board = lead('board-tipped.svg').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect data-name="Page"[^>]*>/, '');
const PIC = {
  a1: svg('20 250 1400 880', `<g class="empty">${board}</g>` + text(730, 678, 'AI') + text(1010, 400, 'The harness', 'start'), 'AI in the middle with the harness around it'),
  a3: svg('0 0 620 420', put('the-final-say', 20, 30, 580), 'Three options side by side, with Chadwick choosing one'),
  b1: svg('0 0 640 460', slab(20, 60, 600, false), 'An empty screen with nothing around it'),
  b3: svg('0 0 1360 430', slab(40, 60, 560, true) + put('the-final-say', 850, 75, 420) + line('M620 190 H850') + head(850, 190, 0) + line('M1060 345 C1040 420 380 440 330 372', 'dash') + head(330, 372, -122), 'A finished screen goes to Chadwick, and a line carries it back for another version'),
  c1: svg('60 20 780 810', ring(), 'AI in the middle, the harness as a ring around it and Chadwick at the edge'),
  c2: svg('190 230 520 340', put('ai-draws-the-screen-here', 235, 318, 430, 'above'), 'The middle of the ring, where AI draws'),
  c3: svg('60 20 780 810', ring(['the-briefing', 'the-notebook', 'the-toolbox', 'the-conductor', 'the-checkpoint'], { me: false, words: false }), 'The parts of the ring a screen passes on its way round'),
  c4: svg('150 370 560 450', ring([], { ai: false, words: false, rest: false }) + line('M340 715 C200 690 170 520 280 420') + head(280, 420, -48), 'Chadwick at the edge of the ring, with a line back to the middle')
};
const STOPS = [put('the-briefing', 60, 20, 200), slab(10, 28, 300, true), put('the-checkpoint', 50, 14, 220), put('the-final-say', 40, 24, 240)];

// ---- the words
const p = (t, c = '') => `<p class="${c}">${esc(t)}</p>`, eb = (x) => (x.eyebrow ? `<h2>${esc(x.eyebrow)}</h2>` : ''), hd = (x) => (x.h40 ? p(x.h40, 'h40') : x.h24 ? p(x.h24, 'h24') : ''), body = (x) => (x.body || []).map((t) => p(t)).join('');
const pair = (x) => `<div class="pair ${x.pair.length < 2 ? 'one' : ''}">${x.pair.map((c) => `<div><h3>${esc(c.t)}</h3>${p(c.b)}</div>`).join('')}</div>`;
const VIEW = {
  a1: (x) => `<div class="split"><div class="tx">${eb(x)}${hd(x)}</div><div class="bd">${body(x)}</div></div>${PIC.a1}`,
  a2: (x) => `<div class="tx">${eb(x)}${hd(x)}</div><div class="stops">${x.steps.map((s, i) => `<div>${svg('0 0 320 190', STOPS[i], s.t)}<h3>${esc(s.t)}</h3>${p(s.b)}</div>`).join('')}</div><svg class="back" viewBox="0 0 1360 56" preserveAspectRatio="none" aria-hidden="true"><path class="ln dash" d="M1190 4 V46 H510 V10"/><path d="M504 17L510 10L516 17" fill="none" stroke="#8b8b95" stroke-width="1.6"/></svg>`,
  a3: (x) => `<div class="half">${PIC.a3}<div class="tx">${eb(x)}${hd(x)}${body(x)}</div></div>`,
  b1: (x) => `<div class="half flip"><div class="tx">${eb(x)}${hd(x)}${body(x)}</div>${PIC.b1}</div>`,
  b2: (x) => `<div class="tx">${eb(x)}${hd(x)}</div><div class="cards">${x.cards.map((c) => `<div>${svg('0 0 300 220', put(c.art[0], 30, 12, 240), c.t)}<div><h3>${esc(c.t)}</h3>${p(c.b)}</div></div>`).join('')}</div>`,
  b3: (x) => `${PIC.b3}<div class="split"><div class="tx">${eb(x)}${hd(x)}</div><div class="bd">${body(x)}</div></div>`,
  c1: (x) => `<div class="split"><div class="tx">${eb(x)}${hd(x)}</div><div class="bd">${body(x)}</div></div><div class="mid">${PIC.c1}</div>`,
  c2: (x) => `<div class="half">${PIC.c2}<div class="tx">${eb(x)}${hd(x)}${body(x)}</div></div>`,
  c3: (x) => `<div class="half">${PIC.c3}<div class="tx">${eb(x)}${hd(x)}${x.groups.map((c) => `<div class="grp"><h3>${esc(c.t)}</h3>${p(c.b)}</div>`).join('')}</div></div>`,
  c4: (x) => `<div class="half">${PIC.c4}<div class="tx">${eb(x)}${hd(x)}${body(x)}</div></div>`
};
// the words that already open the board on the page, unchanged
const now = fs.readFileSync(path.join(here, '../../harness-r8/lines.txt'), 'utf8').split('\n').map((x) => x.trim()), ten = now.slice(now.indexOf('There are ten parts to it.'), now.indexOf('There are ten parts to it.') + 11);
const next = `<div class="next"><span>What follows on the page now, not part of this section</span><p class="h24">${ten[0]}</p><div class="names">${ten.slice(1).map((n) => p(n)).join('')}</div>${svg('20 250 1400 880', board, 'The ten part board')}</div>`;
const vers = Object.entries(copy).map(([k, v]) => `<section class="cs" id="v${k}" data-v="${k}" hidden><div class="above">${above}</div><div class="sec">${v.passages.map((x) => `<div class="ps" id="${x.id}">${x.pair ? pair(x) : VIEW[x.id](x)}</div>`).join('')}</div>${next}</section>`).join('');
const PICK = 'A';
const plans = Object.entries(copy).map(([k, v]) => `<div data-plan="${k}" hidden>${v.passages.filter((x) => x.plan).map((x) => `<button type="button" class="pl" data-go="${x.id}"><b>${esc(x.eyebrow)}</b><span>${esc(x.plan)}</span><i>${esc(x.moves)}</i></button>`).join('')}</div>`).join('');
const icon = '<svg class="i" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="14" height="12" rx="2.5"/><path d="M12 4v12"/></svg>';
const font = (w) => `@font-face{font-family:Satoshi;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(repo, `site/assets/fonts/satoshi-${w}.woff2`)).toString('base64')}) format("woff2")}`;
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>What the harness is, round 1</title>
<meta name="claude:search" content="Three versions of one section of a design system case study, the part that explains what the harness around AI is. Tabs across the top swap the versions; each is shown in place, with the section before it and the ten part board after it. A side panel says what each picture shows and what moves, and holds notes that save as you type. Black page, white line drawings.">
<link rel="stylesheet" href="tool.css">
<style>${font(400)}${font(500)}
.stage{padding:0;background:#000}.stage>.wrap{max-width:1440px}
.cs{container-type:inline-size;background:#000;color:#f2f1f8;font-family:Satoshi,system-ui,sans-serif;font-size:16px;--side:40px}
.cs p,.cs h2,.cs h3{margin:0;text-wrap:wrap}.cs p{font-size:16px;line-height:1.4;font-weight:500;color:#d2d2db}
.cs h2{font-size:20px;line-height:1.32;font-weight:500;letter-spacing:-.02em;color:#7b7b86}.cs h3{font-size:20px;line-height:1.32;font-weight:500;letter-spacing:-.02em;color:#f2f1f8}
.cs .h40{max-width:720px;font-size:40px;line-height:46px;letter-spacing:-.04em;color:#f2f1f8}.cs .h24{max-width:560px;font-size:24px;line-height:1.24;letter-spacing:-.03em;color:#f2f1f8}
#b2 .h40{max-width:840px}.above>div{border-bottom:1px solid #1d1d21;padding:64px var(--side) 120px!important}.above p[style*="font-size: 16px"]{line-height:1.4!important;letter-spacing:0!important}.above h2{color:#7b7b86!important}.above :not([style*="box-sizing"]){box-sizing:content-box}
.sec{padding:64px var(--side) 120px;display:flex;flex-direction:column;gap:176px}.ps{display:flex;flex-direction:column;gap:72px}
.tx{display:flex;flex-direction:column;gap:24px}.tx>p:not(.h40):not(.h24),.bd p{max-width:473px}
.split{display:flex;gap:80px;align-items:flex-end}.split>.tx{flex:1}.bd{width:473px;flex:none;display:flex;flex-direction:column;gap:16px}
.pic{display:block;width:100%;height:auto;font:500 16px Satoshi,sans-serif;fill:#f2f1f8}.pic text{fill:#f2f1f8;stroke:none}.dim{opacity:.2}
.ln{fill:none;stroke:#8b8b95;stroke-width:1.6;vector-effect:non-scaling-stroke}.dash{stroke-dasharray:5 6}
.empty [data-name="Board"]>g:not([data-name^="AI"])>g,.empty [data-name="Name"]{display:none}
.half{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:80px;align-items:center}.half.flip{grid-template-columns:minmax(0,1.13fr) minmax(0,1fr);gap:40px}.half .tx{gap:24px}#a3 .half{grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:40px}.grp{display:flex;flex-direction:column;gap:6px;max-width:473px;margin-top:8px}
.stops{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px}.stops>div{display:flex;flex-direction:column;gap:12px}.stops .pic{margin-bottom:20px}.back{display:block;width:100%;height:56px;margin-top:-40px}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:72px 40px}.cards>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:32px;align-items:center}.cards>div>div{display:flex;flex-direction:column;gap:10px}
.mid{width:min(100%,780px);margin:0 auto}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px}.pair>div{display:flex;flex-direction:column;gap:12px}.pair p{max-width:473px}
.next{border-top:1px solid #1d1d21;padding:64px var(--side) 80px;position:relative}.next .pic{opacity:.4;width:min(100%,900px);margin:0 auto}.next span{display:block;margin-bottom:40px;color:#90909d;font-size:16px}.names{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px 40px;margin:24px 0 48px}
@container (max-width:1140px){.split{flex-direction:column;align-items:stretch;gap:24px}.split>.tx{flex:none}.bd{width:auto}.half{gap:48px}.above [style*="gap: 80px; align-items"]{flex-direction:column!important;align-items:stretch!important;gap:24px!important}.above [style*="width: 473px"]{width:auto!important;max-width:473px}.above [style*="box-sizing"],.above{min-width:0}}
@container (max-width:1240px){#a3 .half,#b1 .half{grid-template-columns:minmax(0,1fr);gap:40px}#a3 .pic,#b1 .pic{order:2;max-width:620px}}
@container (max-width:1000px){.cs #b2 .h40{font-size:36px;line-height:42px}.stops{grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 40px}.back{display:none}.half,.half.flip{grid-template-columns:minmax(0,1fr);gap:40px}.half:not(.flip)>.pic{order:2;max-width:620px}.cards>div{grid-template-columns:minmax(0,1fr);align-content:start;gap:20px}.cards .pic{max-width:240px}}
@container (max-width:600px){.cs>*{--side:20px}.sec{gap:112px;padding-bottom:88px}.ps{gap:48px}.names{grid-template-columns:repeat(2,minmax(0,1fr))}.stops,.cards,.pair{grid-template-columns:minmax(0,1fr)}.stops .pic{max-width:260px;margin-bottom:0}.cs .h40,.above p[style*="font-size: 40px"]{font-size:30px!important;line-height:35px!important}.above [style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}.pic text{font-size:32px}.empty~text{font-size:56px}}
@media(max-width:900px){html,body{overflow:visible}body{overflow-x:clip}}
.pl{display:block;width:100%;text-align:left;padding:12px;border-radius:var(--r-ctl);margin-bottom:4px}.pl:hover{background:var(--fill)}.pl:active{background:var(--fill2)}.pl b{display:block;font-weight:500;margin-bottom:4px}.pl span,.pl i{display:block;font-style:normal;color:var(--muted)}.pl i{margin-top:8px}.pl i::before{content:"What moves: ";color:var(--text)}
.top .what{font-size:var(--fs-m);color:var(--muted);white-space:normal}
</style></head><body>
<div class="app"><main class="centre">
<div class="top"><div class="seg" role="group" aria-label="Version">${Object.keys(copy).map((k) => `<button type="button" data-ver="${k}" aria-pressed="false">Version ${k}${k === PICK ? ' (my pick)' : ''}</button>`).join('')}</div><span class="what" id="what"></span><button class="ghost" type="button" id="jump">Go to the section</button><span class="saved" data-saved>All changes saved</span><button class="solid" type="button" id="sendBtn">Send notes back</button></div>
<div class="stage" id="stage" data-scroll-ok><div class="wrap">${vers}</div></div></main>
<div class="grip" data-grip role="separator" aria-orientation="vertical" aria-label="Drag to resize the right panel" tabindex="0"></div>
<aside class="panel" data-part="panel" aria-label="Pictures and notes"><div class="tabs" role="tablist" id="pane" aria-label="Panel"><button role="tab" id="tP" aria-controls="pP" aria-selected="true">Pictures</button><button role="tab" id="tN" aria-controls="pN" aria-selected="false">Your notes</button><button class="ib" type="button" data-collapse="panel" aria-label="Hide the right panel" title="Hide the right panel">${icon}</button></div>
<div class="pane" id="pP" role="tabpanel" aria-labelledby="tP">${plans}</div>
<div class="pane" id="pN" role="tabpanel" aria-labelledby="tN" hidden><label class="label" for="notes" id="nl" style="padding:0;margin-bottom:8px"></label><textarea id="notes" rows="12" placeholder="What should change, in your words"></textarea></div></aside>
<div class="rail r" data-rail="panel" hidden><button class="ib" type="button" data-open="panel" aria-label="Show pictures and notes" title="Show pictures and notes">${icon}</button></div></div>
<script src="tool.js"></script><script>
const INFO = ${JSON.stringify(Object.fromEntries(Object.entries(copy).map(([k, v]) => [k, v.name + '. ' + v.different])))};
const st = Tool.store('cs3-what-the-harness-is-r1', { v: '${PICK}', notes: {}, panelHidden: innerWidth < 1700 && innerWidth > 900 }), $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const flat = () => innerWidth <= 900, reach = (el) => { const off = flat() ? $('.top').offsetHeight : 0; if (flat()) scrollTo(0, el.getBoundingClientRect().top + scrollY - off); else $('#stage').scrollTop += el.getBoundingClientRect().top - $('#stage').getBoundingClientRect().top; };
const draw = () => { const v = st.get().v; $$('[data-v]').forEach((e) => (e.hidden = e.dataset.v !== v)); $$('[data-plan]').forEach((e) => (e.hidden = e.dataset.plan !== v)); $$('[data-ver]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === v))); $('#what').textContent = INFO[v]; $('#nl').textContent = 'Notes on version ' + v; $('#notes').value = st.get().notes[v] || ''; };
$$('[data-ver]').forEach((b) => (b.onclick = () => { st.set({ v: b.dataset.ver }); draw(); reach($('#v' + b.dataset.ver + ' .sec')); }));
$('#notes').addEventListener('input', (e) => st.set({ notes: { ...st.get().notes, [st.get().v]: e.target.value } }));
$('#jump').onclick = () => reach($('#v' + st.get().v + ' .sec'));
$$('[data-go]').forEach((b) => (b.onclick = () => reach($('#' + b.dataset.go))));
$('#sendBtn').onclick = () => { const n = Object.entries(st.get().notes).filter(([, t]) => t.trim()); Tool.send('Send notes back', n.length ? n.map(([k, t]) => 'Version ' + k + ': ' + t.trim()).join('\\n\\n') : 'No notes yet.'); };
Tool.shell(st); Tool.tabs(st); draw();
</script></body></html>`;
const tmp = path.join(os.tmpdir(), 'wthi-tool.html'); fs.writeFileSync(tmp, html); execFileSync('node', [path.join(starter, 'inline.mjs'), tmp, out], { stdio: 'inherit' }); fs.rmSync(tmp);
