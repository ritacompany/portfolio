// Renders a wave 2 structure file (asks/wave2/structure-<k>.md, the shared format in loop/check.mjs) into a Claude
// Design board (design-canvas/project/structure-<k>.dc.html) in the house style of the earlier boards, and sets the
// board's label note in canvas.json. node loop/render.mjs a b c
import fs from 'node:fs'; import path from 'node:path';
const D = path.dirname(new URL(import.meta.url).pathname);
const W = path.join(D, '..', 'wave2'), C = path.join(D, '..', '..', 'design-canvas', 'project');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#x27;').replace(/"/g, '&quot;');
const P = (t, c = '#d2d2db') => `<p style="margin: 0; font-size: 16px; line-height: 22px; color: ${c}">${esc(t)}</p>`;
const IMG = (t, h) => `<div style="height: ${h}px; box-sizing: border-box; border: 1px dashed #4b4b52; display: flex; align-items: center; justify-content: center; padding: 40px; text-align: center; font-size: 16px; line-height: 22px; color: #7b7b86">Image: ${esc(t)}</div>`;
const index = JSON.parse(fs.readFileSync(path.join(C, 'canvas.json'), 'utf8'));
for (const k of process.argv.slice(2)) {
  const md = fs.readFileSync(path.join(W, `structure-${k}.md`), 'utf8');
  const label = (md.match(/^# Structure [A-C]: (.+)$/m) || [])[1];
  const idea = (md.split('## The idea of this structure')[1] || '').split('\n## ')[0].trim();
  const page = (md.split('## The page')[1] || '').split('\n## ')[0];
  const blocks = page.split(/\n### /).slice(1).map(b => {
    const [name, ...rest] = b.split('\n'); const f = {}; let last = null;
    for (const l of rest) { const m = l.match(/^(Title|Meta row|Statement|Body|Eyebrow|Headline|Pressure|Image): (.*)$/); if (m) { last = m[1]; f[last] = [m[2].trim()]; } else if (l.trim() && last) f[last].push(l.trim()); }
    return { name: name.trim(), f };
  });
  const [hero, ...secs] = blocks;
  const h = hero.f;
  let html = `<section style="display: flex; flex-direction: column; gap: 40px; padding: 120px 40px 140px"><h1 style="margin: 0; font-size: 160px; line-height: 150px; font-weight: 500; letter-spacing: -0.04em; color: #f2f1f8">${esc(h.Title[0])}</h1><p style="margin: 0; font-size: 14px; line-height: 20px; color: #90909d">${esc(h['Meta row'][0])}</p><div style="height: 1px; background: #2a2a30"></div><div style="display: flex; justify-content: space-between; gap: 80px"><p style="margin: 0; width: 440px; font-size: 24px; line-height: 30px; font-weight: 500; color: #f2f1f8">${esc(h.Statement[0])}</p><div style="width: 473px; display: flex; flex-direction: column; gap: 16px">${h.Body.map((t, i) => P(t, i ? '#90909d' : '#d2d2db')).join('')}</div></div>${IMG(h.Image[0], 400)}</section>\n`;
  for (const s of secs) html += `<section style="display: flex; flex-direction: column; gap: 24px; padding: 0 40px 120px"><p style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: #90909d">${esc(s.f.Eyebrow[0])}</p><h2 style="margin: 0; width: 840px; font-size: 40px; line-height: 46px; font-weight: 500; color: #f2f1f8">${esc(s.f.Headline[0])}</h2><div style="display: flex; flex-direction: column; gap: 16px; width: 720px">${s.f.Body.map(t => P(t)).join('')}</div>${IMG(s.f.Image[0], 360)}</section>\n`;
  const height = 1100 + secs.length * 780;
  const doc = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>structure-${k}.dc.html</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<style>\n@font-face{font-family:"Satoshi";font-weight:400;src:url("/_blob/a792f3c34429e0c8d27a061f30244d57") format("woff2")}\n@font-face{font-family:"Satoshi";font-weight:500;src:url("/_blob/bffed55b3d5255d887e3e35717e3c24c") format("woff2")}\nbody{margin:0}\n</style>\n</helmet>\n<div style="width: 1440px; min-height: ${height}px; box-sizing: border-box; background: #000000; font-family: Satoshi, system-ui, sans-serif; display: flex; flex-direction: column">\n${html}</div>\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":${height}}}'>\nclass Component extends DCLogic {\nrenderVals() { return {}; }\n}\n</script>\n</body>\n</html>`;
  fs.writeFileSync(path.join(C, `structure-${k}.dc.html`), doc);
  index.boards[`structure-${k}.dc.html`].h = height;
  index.notes[`label-${k.toUpperCase()}`].text = `${k.toUpperCase()} · ${label}. ${idea}`;
  console.log(`rendered ${k}: ${secs.length} sections, ${height}px`);
}
fs.writeFileSync(path.join(C, 'canvas.json'), JSON.stringify(index, null, 1));
