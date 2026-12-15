// Builds index.html from data/*.json. Rerun after any data change.
import fs from 'node:fs';
const d = p => JSON.parse(fs.readFileSync(new URL('./data/' + p, import.meta.url)));
const figma = d('figma.json'), haven = d('haven.json'), jon = d('jonhowell.json'), meta = d('metalab.json');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const key = r => [r.font, r.size, r.weight, r.case, r.trackingPct].join('|');
const uniq = rows => { const m = new Map(); for (const r of rows) { const k = key(r); if (!m.has(k)) m.set(k, { ...r, count: 0 }); m.get(k).count += r.count; } return [...m.values()].sort((a, b) => b.size - a.size || b.weight - a.weight); };
const h1440 = uniq(haven.filter(r => r.viewport === 1440)), h390 = uniq(haven.filter(r => r.viewport === 390));
const J = uniq(jon).filter(r => !/^(🍹|VSCO)/.test(r.sample) && r.font !== 'sans-serif');
const M = uniq(meta);
const sizes = rows => [...new Set(rows.map(r => r.size))].sort((a, b) => b - a);
const weights = rows => [...new Set(rows.map(r => +r.weight))].sort((a, b) => a - b);
const caps = rows => rows.filter(r => r.case === 'caps');
const fwt = { Regular: 400, Medium: 500 };
const F = figma.map(s => ({ font: s.font, size: s.size, weight: fwt[s.weight], case: s.case, trackingPct: parseFloat(s.tracking), lh: s.lh, sample: s.name }));
const stand = { 'KH Teka Medium': 'Heebo', 'KH Teka Regular': 'Heebo', 'Cartograph CF': 'Plex', 'PP Eiko': 'Newsreader', 'Basis Grotesque Pro': 'Heebo', Satoshi: 'Satoshi' };
const row = (r, showCount = true) => `<tr><td class=n>${r.size}</td><td class=n>${r.weight}</td><td>${r.case === 'caps' ? '<b class=cap>caps</b>' : 'sentence'}</td><td class=n>${r.trackingPct}%</td><td>${esc(r.font)}</td>${showCount ? `<td class=n>${r.count ?? ''}</td>` : ''}<td class=s>${esc(r.sample)}</td></tr>`;
const table = (rows, showCount = true, label = 'Example') => `<div class=scroll><table class=stack><thead><tr><th>Size</th><th>Weight</th><th>Case</th><th>Tracking</th><th>Font</th>${showCount ? '<th>Uses</th>' : ''}<th>${label}</th></tr></thead><tbody>${rows.map(r => row(r, showCount)).join('')}</tbody></table></div>`;
const stat = (n, l) => `<div class=stat><b>${n}</b><span>${l}</span></div>`;
const sys = [
  { name: 'Figma styles', sub: 'Saved text styles in your Portfolio Design file', rows: F, n: F.length, nl: 'saved styles', pages: 'whole file', c: caps(F) },
  { name: 'Haven', sub: 'Live page at 1440, localhost build', rows: h1440, n: h1440.length, nl: 'styles in use on one page', pages: '1 page', c: caps(h1440) },
  { name: 'Jon Howell', sub: 'jonhowell.com at 1440: home, profile, 2 case studies', rows: J, n: J.length, nl: 'styles across 4 pages', pages: '4 pages', c: caps(J) },
  { name: 'Metalab', sub: 'metalab.com at 1440: home, about, 2 case studies', rows: M, n: M.length, nl: 'styles across 4 pages', pages: '4 pages', c: caps(M) },
];
const drift = [
  ['Weights', `Figma saves 2 weights (400, 500). Haven renders ${weights(h1440).length}: ${weights(h1440).join(', ')}.`],
  ['700 with no saved style', '96px data numbers, 64px heading, 40px caps Contact button, 16px end captions, 14px caps source links.'],
  ['Caps sizes', `Figma has caps at 14 and 12 only. Haven renders caps at ${sizes(caps(h1440)).join(', ')}px.`],
  ['Caps tracking', 'The interview pills are 12px caps at 8%. The saved Label/12 C is 10%.'],
  ['Body tracking', 'Body text renders at 16px with -1% tracking. The saved Body/16 is 0%.'],
  ['Eyebrows', 'Section eyebrows ("The data", "Where things stand") use 20px medium sentence case in grey, the Heading/20 style.'],
  ['Phone sizes', `At 390 the page uses ${sizes(h390).length} sizes: ${sizes(h390).join(', ')}. 18.6 and 15 sit on no saved step.`],
];
const html = `<!DOCTYPE html><html lang=en><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Type audit, 6 Dec</title>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300&display=swap">
<style>
/* VOICE: a specimen sheet, quiet and exact
   IDEA: a foundry's comparison proof, four systems on one sheet
   PICTURE: real caps beside real sentence case at true pixel size
   COLOUR and TYPE: his tool dark, Heebo and Plex Mono chrome, Satoshi for his specimens
   LAYOUT: finding, caps proof, four ramps, drift list, method */
@font-face{font-family:Satoshi;src:url(fonts/satoshi-400.woff2) format("woff2");font-weight:400}
@font-face{font-family:Satoshi;src:url(fonts/satoshi-500.woff2) format("woff2");font-weight:500}
@font-face{font-family:Satoshi;src:url(fonts/satoshi-700.woff2) format("woff2");font-weight:700}
@font-face{font-family:Heebo;src:url(fonts/heebo-var-latin.woff2) format("woff2");font-weight:100 900}
@font-face{font-family:Plex;src:url(fonts/plex-mono-400.woff2) format("woff2");font-weight:400}
:root{color-scheme:dark;--bg:#0b0b0c;--panel:#141416;--line:#2a2a2e;--ink:#e8e7ee;--dim:#9b9ba6;--hi:#f2f1f8}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Heebo,system-ui,sans-serif;overflow-x:clip}
main{max-width:1240px;margin:0 auto;padding:clamp(24px,4vw,56px) max(4vw,16px)}
h1{font-size:clamp(28px,3.6vw,44px);line-height:1.08;font-weight:500;margin:0 0 12px;text-wrap:balance;max-width:24ch}
h2{font-size:24px;font-weight:500;margin:56px 0 6px}
p.lead{color:var(--dim);max-width:68ch;margin:0}
.note{color:var(--dim);font-size:14px;max-width:70ch}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);margin-top:28px}
.stat{background:var(--bg);padding:16px}.stat b{display:block;font:500 32px/1 Heebo}.stat span{color:var(--dim);font-size:14px}
.stat i{display:block;font:13px Plex,monospace;color:var(--ink);font-style:normal;margin-bottom:8px}
.proof{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);margin-top:20px}
.card{background:var(--panel);padding:20px;display:flex;flex-direction:column;gap:14px}
.card h3{margin:0;font:13px Plex,monospace;color:var(--dim);font-weight:400}
.spec{display:flex;flex-direction:column;gap:6px;padding:16px;border:1px solid var(--line);background:var(--bg)}
.meta{font:12px/1.4 Plex,monospace;color:var(--dim)}
.fact{font-size:14px;color:var(--ink);border-top:1px solid var(--line);padding-top:12px;margin:auto 0 0}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--dim);font-weight:400;font-family:Plex,monospace;font-size:12px}td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}td.s{color:var(--dim)}
.cap{font-weight:500;color:var(--hi);border:1px solid var(--line);padding:0 6px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,540px),1fr));gap:24px;margin-top:16px}
.sys{border:1px solid var(--line);background:var(--panel)}.sys header{padding:14px 16px;border-bottom:1px solid var(--line)}.sys header b{font-weight:500}.sys header span{display:block;color:var(--dim);font-size:14px}
ul.drift{list-style:none;padding:0;margin:16px 0 0;border-top:1px solid var(--line)}ul.drift li{display:grid;grid-template-columns:200px 1fr;gap:16px;padding:12px 0;border-bottom:1px solid var(--line)}ul.drift b{font-weight:500}
nav.scroll{display:flex;gap:20px;font:13px Plex,monospace;margin-top:24px}nav a{color:var(--dim);text-decoration:none;white-space:nowrap}nav a:hover{color:var(--hi)}
pre,.scroll{overflow-x:auto}
@media(max-width:600px){ul.drift li{grid-template-columns:1fr;gap:4px}table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:8px;border-bottom:1px solid var(--line)}.stack td{display:flow-root;border:0;padding:2px 0;padding-inline-start:7em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:6.5em;margin-inline-start:-7em;color:var(--dim)}}
</style><script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script></head><body><main>
<h1>Your caps sit at the same size as your sentence case. Jon's sit at half his body size. Metalab has no caps labels.</h1>
<p class=lead>Measured 6 Dec from the rendered pages and your saved Figma styles. This pass only compares; nothing here is a recommendation yet.</p>
<div class=stats>${sys.map(s => `<div class=stat><i>${s.name}</i><b>${s.n}</b><span>${s.nl}</span></div>`).join('')}</div>
<p class=note>A style here means one combination of font, size, weight, case and tracking. Haven is one page, the other two sites are four pages each, so Haven's count is low against a whole site.</p>
<nav class=scroll><a href="#caps">Caps next to sentence case</a><a href="#ramps">All four systems</a><a href="#drift">Haven against Figma</a><a href="#method">How this was measured</a></nav>

<h2 id=caps>Caps next to sentence case</h2>
<p class=note>Each pairing as it appears on the page, at true pixel size. Your specimens are in Satoshi. Jon's and Metalab's fonts are paid, so theirs use stand ins: Heebo for KH Teka and Basis Grotesque, Plex Mono for Cartograph CF, Newsreader for PP Eiko. Sizes, weights and tracking are exact.</p>
<div class=proof>
<div class=card><h3>Haven, card pill and label</h3>
<div class=spec style="font-family:Satoshi"><span style="font:400 12px/16.8px Satoshi;letter-spacing:.08em;text-transform:uppercase">Interview insight 1</span><span style="font:400 12px/16.8px Satoshi;letter-spacing:.04em;color:#90909d">Scope</span></div>
<p class=meta>12 caps 8% · 12 sentence 4%</p><p class=fact>Caps and sentence case share the 12px step. Same for 14: Label/14 C and Label/14.</p></div>
<div class=card><h3>Haven, section eyebrow and heading</h3>
<div class=spec><span style="font:500 20px/26.4px Satoshi;letter-spacing:-.02em;color:#90909d">The data</span><span style="font:500 40px/46px Satoshi;letter-spacing:-.04em">The Trevor Project studied how affirming spaces</span></div>
<p class=meta>20 medium sentence grey · 40 medium</p><p class=fact>Your eyebrows are sentence case at 20. The caps on this page are on pills, links, nav and the ticker.</p></div>
<div class=card><h3>Jon Howell, work card</h3>
<div class=spec><span style="font:400 10px/24px Plex,monospace;letter-spacing:.12em;text-transform:uppercase">📝 Case study</span><span style="font:400 20px/26px Heebo">Dropbox Web Redesign</span></div>
<p class=meta>10 mono caps 12% · 20 regular</p><p class=fact>One caps style on the whole site: 10px, half the 20px body, in a second font (a monospace).</p></div>
<div class=card><h3>Metalab, case study details</h3>
<div class=spec><span style="font:500 16px/22.4px Heebo;letter-spacing:-.01em">Project Type</span><span style="font:400 16px/22.4px Heebo;letter-spacing:-.01em;color:#9b9ba6">Product design</span><span style="font:350 12px/21px Heebo;letter-spacing:-.01em;color:#9b9ba6">Menu</span></div>
<p class=meta>16 medium · 16 regular · 12 light</p><p class=fact>No styled caps labels. The only caps measured are airport codes (YYZ) typed in caps. Labels use weight and size instead.</p></div>
</div>
<div class=stats>
${sys.map(s => `<div class=stat><i>${s.name}</i><b>${s.c.length}</b><span>caps styles${s.c.length ? ': ' + [...new Set(s.c.map(r => r.size + 'px'))].join(', ') + ', tracking ' + [...new Set(s.c.map(r => r.trackingPct + '%'))].join(' / ') : ''}</span></div>`).join('')}
</div>

<h2 id=ramps>All four systems</h2>
<p class=note>Largest first. Fonts: yours ${[...new Set(h1440.map(r => r.font))].join(', ')}. Jon ${[...new Set(J.map(r => r.font))].join(', ')}. Metalab ${[...new Set(M.map(r => r.font))].join(', ')}.</p>
<div class=cols>${sys.map(s => `<section class=sys><header><b>${s.name}</b><span>${s.sub}. Sizes ${sizes(s.rows).join(', ')}. Weights ${weights(s.rows).join(', ')}.</span></header>${table(s.rows, s.name !== 'Figma styles', s.name === 'Figma styles' ? 'Style' : 'Example')}</section>`).join('')}</div>

<h2 id=drift>Haven against your Figma styles</h2>
<p class=note>Where the live page uses something your saved styles do not have.</p>
<ul class=drift>${drift.map(([a, b]) => `<li><b>${a}</b><span>${esc(b)}</span></li>`).join('')}</ul>
<h2>Haven at 390</h2>
${table(h390)}

<h2 id=method>How this was measured</h2>
<p class=note>Every visible text node on each page, read with the browser's computed style: font, size, weight, line height, letter spacing and case. Caps means the page uppercases it, or the text is typed in capitals. Haven ran from the local build at 1440 and 390. The two reference sites ran at 1440 only. Jon's label font reports a licence string as its name; his site credits Cartograph CF. Text still animating in counts, since layout exists before it shows. Figma styles came from the file's local text styles.</p>
</main></body></html>`;
fs.writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('page written', html.length);
