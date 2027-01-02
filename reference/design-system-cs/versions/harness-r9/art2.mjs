// The still line drawings for the canvas artboard, each on its dark panel. Prints JSON for canvas.py. Drawings are read from the lead's branch.
import path from 'node:path'; import { execFileSync } from 'node:child_process';
const repo = path.join(path.dirname(new URL(import.meta.url).pathname), '../../../..'), PANEL = '#0b0b0d';
const lead = (f) => execFileSync('git', ['show', `origin/claude/lucid-cray-wtaoux:docs/motion/cs3-harness-scroll/line-art/out/${f}`], { cwd: repo, encoding: 'utf8', maxBuffer: 1e8 });
const inner = (s) => s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect data-name="Page"[^>]*>/, '').replace(/"#000(?:000)?"/g, `"${PANEL}"`);
const put = (n, x, y, w, extra = '') => { const s = lead(`pictures/tipped/${n}.svg`), vb = s.match(/viewBox="([^"]+)"/)[1], [, , a, b] = vb.split(' ').map(Number); return `<svg x="${x}" y="${y}" width="${w}" height="${(w * b) / a}" viewBox="${vb}">${inner(s)}${extra}</svg>`; };
const svg = (vb, i, label, r = 0) => `<svg style="display: block; width: 100%; height: auto; background: ${PANEL}; border-radius: ${r}px" viewBox="${vb}" role="img" aria-label="${label}">${i}</svg>`;
const P = (u, v) => `${(-66.5 + 368 * u - 71 * v).toFixed(1)} ${(544.3 + 151 * u + 73 * v).toFixed(1)}`, q = (u, v, w, h, a) => `<path d="M${P(u, v)}L${P(u + w, v)}L${P(u + w, v + h)}L${P(u, v + h)}Z" ${a}/>`, g = 'fill="none" stroke="#7b7b86" stroke-width="1.1"';
const ui = q(.03, .1, .13, .8, g) + q(.2, .1, .34, .13, 'fill="#7b7b86"') + [0, 1, 2].map((i) => q(.2 + i * .255, .34, .225, .36, g)).join('') + q(.2, .79, .16, .13, 'fill="#39f145"');
const t = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" fill="#f2f1f8" font-family="Satoshi, sans-serif" font-size="22">${s}</text>`, board = inner(lead('board-tipped.svg')).replace(/<title>[\s\S]*?<\/title>/g, '');
const css = '<style>.r9b [data-name="Board"]>g:not([data-name^="AI"])>g,.r9b [data-name="Name"]{display:none}</style>';
console.log(JSON.stringify({
  blank: svg('-30 190 1500 1000', css + `<g class="r9b">${board}</g>` + t(730, 678, 'AI') + t(1010, 400, 'The harness', 'start'), 'AI in the middle with the harness around it'),
  board: svg('-30 190 1500 1000', board, 'The ten parts: the safety net, the cycle, the briefing, the toolbox, the notebook, the conductor, the checkpoint, the test drive, the final say and the dashboard'),
  steps: [put('the-briefing', 55, 55, 190), put('ai-draws-the-screen-here', 15, 62, 270, ui), put('the-checkpoint', 48, 48, 204), put('the-final-say', 40, 60, 220)].map((x) => svg('0 0 300 260', x, 'A drawing of this step', 16)),
  me: svg('0 0 640 520', put('the-final-say', 60, 100, 520), 'Three options side by side, with me choosing one') }));
