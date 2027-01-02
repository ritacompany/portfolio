// Round 9 in place, drawn with the portfolio's own tokens, grid and section rhythm (read from the site's tokens.css, measured against the framework and Haven pages).
// Usage: node page.mjs OUT.html STARTER_DIR
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process';
const here = path.dirname(new URL(import.meta.url).pathname), repo = path.join(here, '../../../..'), [out, starter] = process.argv.slice(2), rd = (f) => fs.readFileSync(path.join(repo, f), 'utf8');
const d = JSON.parse(fs.readFileSync(path.join(here, 'page.json'), 'utf8')), esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const names = rd('reference/design-system-cs/versions/harness-r8/lines.txt').split('\n').map((x) => x.trim()), ten = names.slice(names.indexOf(d.ten) + 1, names.indexOf(d.ten) + 11);
const main = rd('reference/design-system-cs/design-canvas/project/Main.dc.html'), h = main.indexOf('>Setting it up</h2>'), above = main.slice(main.lastIndexOf('\n<div style="padding: 160px', h), main.indexOf('\n</div>\n</x-dc>'));
const lead = (f) => execFileSync('git', ['show', `origin/claude/lucid-cray-wtaoux:docs/motion/cs3-harness-scroll/line-art/out/${f}`], { cwd: repo, encoding: 'utf8', maxBuffer: 1e8 });
// a drawing sits on its panel: the black that hides lines behind a shape takes the panel's own colour
const inner = (s) => s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect data-name="Page"[^>]*>/, '').replace(/"#000(?:000)?"/g, '"var(--panel)"');
const put = (n, x, y, w, extra = '') => { const s = lead(`pictures/tipped/${n}.svg`), vb = s.match(/viewBox="([^"]+)"/)[1], [, , a, b] = vb.split(' ').map(Number); return `<svg x="${x}" y="${y}" width="${w}" height="${(w * b) / a}" viewBox="${vb}">${inner(s)}${extra}</svg>`; };
const svg = (vb, i, label) => `<svg class="pic" viewBox="${vb}" role="img" aria-label="${esc(label)}">${i}</svg>`;
const P = (u, v) => `${(-66.5 + 368 * u - 71 * v).toFixed(1)} ${(544.3 + 151 * u + 73 * v).toFixed(1)}`, q = (u, v, w, hh, a) => `<path d="M${P(u, v)}L${P(u + w, v)}L${P(u + w, v + hh)}L${P(u, v + hh)}Z" ${a}/>`, g = 'fill="none" stroke="#7b7b86" stroke-width="1.1"';
const ui = q(.03, .1, .13, .8, g) + q(.2, .1, .34, .13, 'fill="#7b7b86"') + [0, 1, 2].map((i) => q(.2 + i * .255, .34, .225, .36, g)).join('') + q(.2, .79, .16, .13, 'fill="#39f145"');
const board = inner(lead('board-tipped.svg')), t = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const STEP = [put('the-briefing', 55, 55, 190), put('ai-draws-the-screen-here', 15, 62, 270, ui), put('the-checkpoint', 48, 48, 204), put('the-final-say', 40, 60, 220)];
const p = (c, s) => `<p class="${c}">${esc(s)}</p>`, head = (x, at) => `<div class="head" style="--at:${at}"><h2 class="h20">${esc(x.eyebrow)}</h2>${p('h40', x.headline)}</div>`;
const font = (w) => `@font-face{font-family:Satoshi;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(repo, 'site', 'assets', 'fonts', `satoshi-${w}.woff2`)).toString('base64')}) format("woff2")}`;
const icon = '<svg class="i" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="14" height="12" rx="2.5"/><path d="M12 4v12"/></svg>';
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The harness, round 9</title>
<meta name="claude:search" content="One section of a design system case study, shown in place on the page: what the harness around AI is, one screen going through it in four steps, and where the designer comes in. The section before it sits above and the ten parts follow. Black page, white line drawings on dark panels, with a side panel for notes.">
<link rel="stylesheet" href="tool.css"><style>${rd(path.join('site', 'css', 'tokens.css'))}
${font(400)}${font(500)}
.stage{padding:0;background:#000}.stage>.wrap{max-width:1440px}
.cs{container-type:inline-size;background:#000;color:var(--neutral-050);font-family:var(--font);--panel:var(--neutral-850)}
.cs p,.cs h2,.cs h3,.cs li{margin:0;text-wrap:wrap}.above :not([style*="box-sizing"]){box-sizing:content-box}
.h20{font:var(--heading-20);letter-spacing:var(--heading-20-track);color:var(--neutral-525)}.h20.lit{color:var(--neutral-050)}
.h24{font:var(--heading-24);letter-spacing:var(--heading-24-track)}.h40{font:var(--heading-40);letter-spacing:var(--heading-40-track);max-width:760px}
.b16{font:var(--body-16);letter-spacing:var(--body-16-track);color:var(--neutral-300)}.l14c{font:var(--label-14-c);letter-spacing:var(--label-14-c-track);text-transform:uppercase;color:var(--neutral-525)}
.above{border-bottom:1px solid var(--neutral-800)}.above>div{padding:64px 40px 164px!important}
.sec{padding:64px 0 164px;border-bottom:1px solid var(--neutral-800)}
.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;padding:0 40px}
.head{display:flex;flex-direction:column;gap:24px;grid-column:var(--at)/-1}.sec>.grid+.grid{margin-top:152px}
.panel-pic{background:var(--panel);display:grid}.pic{display:block;width:100%;height:auto;font:400 16px/1 var(--font)}.pic>text{fill:var(--neutral-050);letter-spacing:.32px;font-size:22px}#new .h40{max-width:720px}
.side-l{grid-column:1/4;display:flex;flex-direction:column;gap:64px;padding-top:40px}.stack{display:flex;flex-direction:column;gap:14px}
.bleed-r{grid-column:4/-1;margin-right:-40px}.blank [data-name="Board"]>g:not([data-name^="AI"])>g,.blank [data-name="Name"]{display:none}
.steps{list-style:none;padding:0;grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px}.steps li{display:flex;flex-direction:column}.steps .panel-pic{border-radius:16px}.steps .l14c{margin-top:32px}.steps .b16{margin-top:16px;max-width:290px}
.beside{align-items:center}.beside .head{grid-column:1/8}.beside .bleed-r{grid-column:8/-1}
.names{list-style:none;padding:0;grid-column:1/4;display:flex;flex-direction:column;gap:18px;padding-top:40px}
@container (max-width:1199px){.beside .head,.head{grid-column:1/-1}.side-l,.names{grid-column:1/-1;padding-top:0}.side-l{flex-direction:row;gap:40px}.side-l>*{flex:1}.bleed-r,.beside .bleed-r{grid-column:1/-1;margin:56px -40px 0}.steps{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:64px}.sec>.grid+.grid{margin-top:88px}.names{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.above [style*="gap: 80px; align-items"]{flex-direction:column!important;align-items:stretch!important;gap:24px!important}.above [style*="width: 473px"]{width:auto!important;max-width:473px}}
@container (max-width:700px){.grid{padding:0 24px;column-gap:24px}.above>div{padding:64px 24px 88px!important}.sec{padding-bottom:104px}.side-l{flex-direction:column;gap:48px}.steps{grid-template-columns:minmax(0,1fr)}.bleed-r,.beside .bleed-r{margin:48px -24px 0}.above [style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}.cs .h40,.above p[style*="font-size: 40px"]{font-size:32px!important;line-height:37px!important}.pic>text{font-size:52px}}
.pl{padding:12px 4px 20px}.pl b{display:block;font-weight:500;margin-bottom:4px}.pl span,.pl i{display:block;font-style:normal;color:var(--muted)}.pl i{margin-top:8px}.pl i::before{content:"What moves: ";color:var(--text)}.top .what{font-size:var(--fs-m);color:var(--muted);white-space:normal}
@media(max-width:900px){html,body{overflow:visible}body{overflow-x:clip}}
</style></head><body><div class="app"><main class="centre">
<div class="top"><span class="what">The harness, round 9. Only the opening is new.</span><button class="ghost" type="button" id="jump">Go to the section</button><span class="saved" data-saved>All changes saved</span><button class="solid" type="button" id="sendBtn">Send notes back</button></div>
<div class="stage" id="stage" data-scroll-ok><div class="wrap"><div class="cs"><div class="above">${above}</div>
<section class="sec" id="new"><div class="grid">${head(d, 3)}</div><div class="grid"><div class="side-l"><div class="stack">${d.body.map((x) => p('b16', x)).join('')}</div><div class="stack"><h3 class="h20 lit">${esc(d.idea[0])}</h3>${p('b16', d.idea[1])}</div></div><div class="bleed-r panel-pic">${svg('-30 190 1500 1000', `<g class="blank">${board}</g>` + t(730, 678, 'AI') + t(1010, 400, 'The harness', 'start'), 'AI in the middle with the harness around it')}</div></div></section>
<section class="sec"><div class="grid">${head(d.screen, 2)}</div><div class="grid"><ol class="steps">${d.screen.steps.map(([n, b], i) => `<li><div class="panel-pic">${svg('0 0 300 260', STEP[i], n)}</div><h3 class="l14c">0${i + 1}. ${esc(n)}</h3>${p('b16', b)}</li>`).join('')}</ol></div></section>
<section class="sec"><div class="grid beside">${head(d.me, 1)}<div class="bleed-r panel-pic">${svg('0 0 640 520', put('the-final-say', 60, 100, 520), 'Three options side by side, with Chadwick choosing one')}</div></div></section>
<section class="sec" id="ten" style="border:0"><div class="grid"><div style="grid-column:1/-1">${p('h24', d.ten)}</div></div><div class="grid" style="margin-top:40px"><ul class="names">${ten.map((n) => `<li class="l14c">${n}</li>`).join('')}</ul><div class="bleed-r panel-pic">${svg('-30 190 1500 1000', board, 'The ten part board')}</div></div></section>
</div></div></div></main>
<div class="grip" data-grip role="separator" aria-orientation="vertical" aria-label="Drag to resize the right panel" tabindex="0"></div>
<aside class="panel" data-part="panel" aria-label="Pictures and notes"><div class="tabs" role="tablist" id="pane" aria-label="Panel"><button role="tab" id="tP" aria-controls="pP" aria-selected="true">Pictures</button><button role="tab" id="tN" aria-controls="pN" aria-selected="false">Your notes</button><button class="ib" type="button" data-collapse="panel" aria-label="Hide the right panel" title="Hide the right panel">${icon}</button></div>
<div class="pane" id="pP" role="tabpanel" aria-labelledby="tP"><div class="pl"><b>The harness</b><span>AI in the middle, ten blank boxes around it.</span><i>The boxes draw in around the middle screen, then hold still.</i></div><div class="pl"><b>What happens to a screen</b><span>One stop for each step.</span><i>The same screen travels across. It is blank at the brief, drawn at the second stop, held at the barrier until it lifts, then lands in front of me. It goes back once and comes round again.</i></div><div class="pl"><b>Where I come in</b><span>Three options, with me as the purple figure.</span><i>The options slide in, one is picked and the other two dim.</i></div></div>
<div class="pane" id="pN" role="tabpanel" aria-labelledby="tN" hidden><label class="label" for="notes" style="padding:0;margin-bottom:8px">Notes on round 9</label><textarea id="notes" rows="12" data-key="notes" placeholder="What should change, in your words"></textarea></div></aside>
<div class="rail r" data-rail="panel" hidden><button class="ib" type="button" data-open="panel" aria-label="Show pictures and notes" title="Show pictures and notes">${icon}</button></div></div>
<script src="tool.js"></script><script>{
// notes typed on round 1's versions at this link are kept and go back with these
let old = ''; try { const o = JSON.parse(localStorage.getItem('cs3-what-the-harness-is-r1') || '{}').notes || {}; old = Object.entries(o).filter(([, t]) => t.trim()).map(([k, t]) => 'Round 1, version ' + k + ': ' + t.trim()).join('\\n\\n'); } catch (e) {}
const st = Tool.store('cs3-harness-r9', { notes: '', panelHidden: innerWidth < 1800 && innerWidth > 900 }), $ = (s) => document.querySelector(s), reach = (el) => { if (innerWidth <= 900) scrollTo(0, el.getBoundingClientRect().top + scrollY - $('.top').offsetHeight); else $('#stage').scrollTop += el.getBoundingClientRect().top - $('#stage').getBoundingClientRect().top; };
$('#jump').onclick = () => reach($('#new')); $('#sendBtn').onclick = () => Tool.send('Send notes back', [st.get().notes.trim() && 'The harness, round 9: ' + st.get().notes.trim(), old].filter(Boolean).join('\\n\\n') || 'No notes yet.');
Tool.shell(st); Tool.tabs(st); Tool.bind(st); requestAnimationFrame(() => reach($('#new')));
}</script></body></html>`;
const tmp = path.join(os.tmpdir(), 'r9-tool.html'); fs.writeFileSync(tmp, html); execFileSync('node', [path.join(starter, 'inline.mjs'), tmp, out], { stdio: 'inherit' }); fs.rmSync(tmp);
