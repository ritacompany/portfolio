// The still pictures of round 9, from the line drawings on the lead's branch. Prints JSON for build.py.
import path from 'node:path'; import { execFileSync } from 'node:child_process';
const repo = path.join(path.dirname(new URL(import.meta.url).pathname), '../../../..');
const lead = (f) => execFileSync('git', ['show', `origin/claude/lucid-cray-wtaoux:docs/motion/cs3-harness-scroll/line-art/out/${f}`], { cwd: repo, encoding: 'utf8', maxBuffer: 1e8 }).replace(/<\?xml[^>]*>/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// ---- drawing helpers
const put = (name, x, y, w, view = 'tipped', cls = '') => { const s = lead(`pictures/${view}/${name}.svg`), [, vb] = s.match(/viewBox="([^"]+)"/), [, , vw, vh] = vb.split(' ').map(Number); return `<svg class="${cls}" x="${x}" y="${y}" width="${w}" height="${(w * vh) / vw}" viewBox="${vb}">${s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`; };
const svg = (vb, inner, label, cls = '') => `<svg style="display: block; width: 100%; height: auto; font: 500 16px Satoshi, sans-serif" viewBox="${vb}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
// a drawn screen, laid on the tipped slab: u runs along it, v across it, both 0 to 1
const P = (u, v) => `${(-66.5 + 368 * u - 71 * v).toFixed(1)} ${(544.3 + 151 * u + 73 * v).toFixed(1)}`, q = (u, v, w, hh, a) => `<path d="M${P(u, v)}L${P(u + w, v)}L${P(u + w, v + hh)}L${P(u, v + hh)}Z" ${a}/>`;
const g = 'fill="none" stroke="#8b8b95" stroke-width="1.1"', ui = q(.03, .1, .13, .8, g) + q(.2, .1, .34, .13, 'fill="#8b8b95"') + [0, 1, 2].map((i) => q(.2 + i * .255, .34, .225, .36, g)).join('') + q(.2, .79, .16, .13, 'fill="#39f145"');
const slab = (x, y, w, full) => put('ai-draws-the-screen-here', x, y, w).replace('</svg>', (full ? ui : '') + '</svg>');
const line = (d, cls = '') => `<path class="ln ${cls}" d="${d}"/>`, text = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="#f2f1f8">${t}</text>`, head = (x, y, r) => `<path d="M-7 -5L0 0L-7 5" transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke="#8b8b95" stroke-width="1.6"/>`;
// only the boxes and the middle screen: the parts and their names stay out until the ten are named
let board = lead('board-tipped.svg').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect data-name="Page"[^>]*>/, '');
const css = '<style>.r9b [data-name="Board"]>g:not([data-name^="AI"])>g,.r9b [data-name="Name"]{display:none}</style>';
const stops = [put('the-briefing', 60, 20, 200), slab(10, 28, 300, true), put('the-checkpoint', 50, 14, 220), put('the-final-say', 40, 24, 240)], names = ['The brief', 'The drawing', 'The checks', 'The review'];
console.log(JSON.stringify({ board: svg('20 250 1400 880', css + `<g class="r9b">${board}</g>` + text(730, 678, 'AI') + text(1010, 400, 'The harness', 'start'), 'AI in the middle with the harness around it'), steps: stops.map((x, i) => svg('0 0 320 190', x, names[i])),
  back: '<svg style="display: block; width: 100%; height: 56px; margin-top: 24px" viewBox="0 0 1360 56" preserveAspectRatio="none" aria-hidden="true"><path d="M1190 4 V46 H510 V10" fill="none" stroke="#8b8b95" stroke-width="1.6" stroke-dasharray="5 6"/><path d="M504 17L510 10L516 17" fill="none" stroke="#8b8b95" stroke-width="1.6"/></svg>' }));
