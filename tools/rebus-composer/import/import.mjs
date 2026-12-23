// Reads the boards on the Rebus section canvas (docs/rebus/canvas/project) and writes boards.js: the same boards as data.
// It renders each board in Chromium, measures every word, picture and shape, and files them into lines.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url)), tool = join(here, '..'), src = join(tool, '../../docs/rebus/canvas/project');
const canvas = JSON.parse(readFileSync(join(src, 'canvas.json'), 'utf8'));
const b64 = (w) => `url(data:font/woff2;base64,${readFileSync(join(tool, `fonts/satoshi-${w}.woff2`)).toString('base64')})`;
export const page = (name) => readFileSync(existsSync(join(src, name)) ? join(src, name) : join(here, name), 'utf8')
  .replace('url("/_blob/a7a05ede7089ef4927f19af1bd87070c")', b64(500)).replace('url("/_blob/173a78441da44ff5b5d28d24afe2ff98")', b64(700))
  .replace(/<script src="[^"]*"><\/script>/, '');
export const engine = readFileSync(join(tool, 'engine.js'), 'utf8');

export function extract(TAGS) {
  const rootEl = document.querySelector('x-dc > div'), R = rootEl.getBoundingClientRect();
  const hex = (s) => s.replace(/rgba?\(([^)]+)\)/g, (m, a) => {
    const p = a.split(/[ ,/]+/).filter(Boolean).map(Number), h = (v) => Math.round(v).toString(16).padStart(2, '0');
    return '#' + h(p[0]) + h(p[1]) + h(p[2]) + (p[3] != null && p[3] < 1 ? h(p[3] * 255) : '');
  });
  const lin = (el) => { let m = new DOMMatrix(); for (let e = el; e && e !== rootEl; e = e.parentElement) { const t = getComputedStyle(e).transform; if (t !== 'none') { const d = new DOMMatrix(t); d.e = d.f = 0; m = d.multiply(m); } } return m; };
  const dec = (m) => { const sx = Math.hypot(m.a, m.b), det = m.a * m.d - m.b * m.c; return { rot: Math.atan2(m.b, m.a) * 180 / Math.PI, sx, sy: det / sx }; };
  let z = 0, id = 0; const items = [];
  const nid = () => 'e' + ++id;
  const walk = (el) => {
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (el !== rootEl) {
      const bb = el.getBoundingClientRect(), m = lin(el), d = dec(m), flat = Math.abs(d.rot) < 0.01;
      const cx = bb.x + bb.width / 2 - R.x, cy = bb.y + bb.height / 2 - R.y;
      if (el.tagName.toLowerCase() === 'svg') {
        const c = el.cloneNode(true); c.setAttribute('width', '100%'); c.setAttribute('height', '100%');
        if (!c.getAttribute('viewBox')) c.setAttribute('viewBox', `0 0 ${bb.width / d.sx} ${bb.height / d.sy}`);
        c.setAttribute('preserveAspectRatio', 'none');
        c.setAttribute('style', `display:block;overflow:visible;color:${hex(cs.color)};fill:${hex(cs.fill)};stroke:${hex(cs.stroke)}`);
        items.push({ k: 's', id: nid(), z: ++z, cx, cy, w: bb.width, h: bb.height, rot: 0, svg: c.outerHTML.replace(/\s+/g, ' '), dec: 1 }); return;
      }
      const bgc = hex(cs.backgroundColor), hasBg = !/00$/.test(bgc.length === 9 ? bgc : 'x') || cs.backgroundImage !== 'none';
      const sides = ['Top', 'Right', 'Bottom', 'Left'].map((s) => [s.toLowerCase(), parseFloat(cs[`border${s}Width`]), cs[`border${s}Style`], hex(cs[`border${s}Color`])]).filter((s) => s[1] && s[2] !== 'none' && !/^#.{6}00$/.test(s[3]));
      const slot = el.hasAttribute('data-picture-slot');
      if (hasBg || sides.length || slot) {
        const full = (a, p1, p2, b1, b2) => cs.boxSizing === 'border-box' ? parseFloat(cs[a]) : parseFloat(cs[a]) + parseFloat(cs[p1]) + parseFloat(cs[p2]) + parseFloat(cs[b1]) + parseFloat(cs[b2]);
        const w = flat ? bb.width : full('width', 'paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth') * d.sx;
        const h = flat ? bb.height : full('height', 'paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth') * d.sy;
        const o = { k: slot ? 'p' : 'b', id: nid(), z: ++z, cx, cy, w, h, rot: d.rot };
        const solid = /^#.{6}00$/.test(bgc) ? '' : bgc, layers = hex(cs.backgroundImage).replace(/, none/g, '');
        const plain = cs.backgroundSize.split(', ').every((v) => v === 'auto') && cs.backgroundPosition.split(', ').every((v) => v === '0% 0%');
        const bg = cs.backgroundImage === 'none' ? bgc : plain ? layers + (solid ? ', ' + solid : '') : `${layers} ${cs.backgroundPosition} / ${cs.backgroundSize}${solid ? ' ' + solid : ''}`;
        o.bg = bg;
        const br = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
        if (br.some((v) => parseFloat(v))) {
          // a stretched line stretches its corners too
          const px = br.map((v) => v.split(' ')), one = (i) => px.map((v) => { const t = v[i] || v[0]; return /px/.test(t) ? +(parseFloat(t) * (i ? d.sy : d.sx)).toFixed(2) + 'px' : t; }).join(' ');
          o.br = one(0) + (d.sx !== d.sy || px.some((v) => v[1]) ? ' / ' + one(1) : '');
        }
        if (cs.clipPath !== 'none') o.cp = cs.clipPath;
        if (sides.length) o.bd = sides.map((s) => `border-${s[0]}:${s[1]}px ${s[2]} ${s[3]}`).join(';');
        if (cs.opacity !== '1') o.op = +cs.opacity;
        if (el.dataset.letter) o.let = el.dataset.letter.toUpperCase();
        if (!slot) o.dec = 1;
        items.push(o);
      }
    }
    for (const c of el.childNodes) {
      if (c.nodeType === 1) walk(c);
      else if (c.nodeType === 3 && c.data.trim()) text(c, el, cs);
    }
  };
  const text = (node, el, cs) => {
    const vert = cs.writingMode.startsWith('vertical');
    let m = lin(el); if (vert) m = m.multiply(new DOMMatrix().rotate(90));
    const d = dec(m), up = cs.textTransform === 'uppercase', low = cs.textTransform === 'lowercase';
    const f = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), wt = f === 'Satoshi' && +cs.fontWeight < 500 ? 500 : +cs.fontWeight, fs = parseFloat(cs.fontSize), tr = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) / fs;
    const ch = []; const r = document.createRange();
    for (let i = 0; i < node.length; i++) { r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getBoundingClientRect(); if (b.width || b.height) ch.push({ c: node.data[i], b }); }
    // split into lines by the position across the reading direction
    const cs1 = Math.cos(d.rot * Math.PI / 180), sn1 = Math.sin(d.rot * Math.PI / 180);
    const uv = (b) => { const x = b.x + b.width / 2 - R.x, y = b.y + b.height / 2 - R.y; return [x * cs1 + y * sn1, -x * sn1 + y * cs1]; };
    const lines = []; let last = null;
    for (const o of ch) { const [u, v] = uv(o.b); if (last === null || Math.abs(v - last) > fs * 0.3) { lines.push([]); } last = v; lines[lines.length - 1].push(o); }
    for (let line of lines) {
      let s = line.map((o) => (/\s/.test(o.c) ? ' ' : o.c)).join('');
      // cut where one tag ends and the next starts, and at each word when the line is justified
      const cuts = new Set([0, s.length]), lowS = s.toLowerCase();
      for (const t of TAGS) { let at = lowS.indexOf(t); while (at >= 0) { cuts.add(at); cuts.add(at + t.length); at = lowS.indexOf(t, at + 1); } }
      if (cs.textAlign === 'justify' || cs.wordSpacing !== '0px') { [...s].forEach((c, i) => { if (c === ' ') { cuts.add(i); cuts.add(i + 1); } }); }
      const cc = [...cuts].sort((a, b) => a - b);
      for (let i = 0; i < cc.length - 1; i++) {
        let a = cc[i], b = cc[i + 1]; while (a < b && s[a] === ' ') a++; while (b > a && s[b - 1] === ' ') b--; if (a >= b) continue;
        const A = line[a].b, B = line[b - 1].b;
        let str = s.slice(a, b); if (up) str = str.toUpperCase(); if (low) str = str.toLowerCase();
        const it = { k: 't', id: nid(), z: ++z, s: str, f, wt, fs: fs * d.sy, tr, sx: d.sx / d.sy, sy: 1, sl: 0, c: hex(cs.color) };
        const c = RE.face(f, wt), adv = (RE.run(str, f, wt).w + [...str].length * tr) * it.fs * it.sx;
        // middle of the run, then back to its start along the baseline
        const x1 = Math.min(A.x, B.x), x2 = Math.max(A.right, B.right), y1 = Math.min(A.y, B.y), y2 = Math.max(A.bottom, B.bottom);
        const mx = (x1 + x2) / 2 - R.x, my = (y1 + y2) / 2 - R.y, dn = (Math.round(c.asc * fs) - Math.round(c.desc * fs)) / 2 * d.sy;
        const sz = RE.size(it), lx = -adv / 2 + sz.w / 2, ly = dn - sz.h / 2;
        it.cx = mx + lx * cs1 - ly * sn1; it.cy = my + lx * sn1 + ly * cs1; it.rot = d.rot; it.w = sz.w; it.h = sz.h;
        if (el.closest('[data-label]')) it.lab = 1; if (cs.opacity !== '1') it.op = +cs.opacity;
        items.push(it);
      }
    }
  };
  walk(rootEl);

  // ---- file the pieces into lines
  const cs0 = getComputedStyle(rootEl), W = R.width, H = R.height;
  const big = items.filter((i) => i.k === 't'), byArea = {}; for (const i of big) byArea[Math.round(i.fs)] = (byArea[Math.round(i.fs)] || 0) + i.s.length;
  const main = +(Object.entries(byArea).filter((e) => +e[0] >= 16).sort((a, b) => b[1] - a[1])[0] || [40])[0];
  const uv = (i) => { const a = (i.rot || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return { u: i.cx * c + i.cy * s, v: -i.cx * s + i.cy * c }; };
  const isTag = (s) => TAGS.some((t) => t.includes(s.toLowerCase().trim()) || s.toLowerCase().includes(t));
  for (const i of big) if (!i.lab && (i.fs < 12.5 || !isTag(i.s)) && i.fs < main * 0.5) i.lab = 1;
  const lines = [];
  for (const i of big.filter((t) => !t.lab)) {
    const p = uv(i), base = p.v + i.h / 2;
    let best = null;
    for (const l of lines) if (Math.abs(l.rot - i.rot) < 0.3 && Math.abs(l.base - base) < 0.12 * Math.max(l.fs, i.fs) && Math.max(l.fs, i.fs) / Math.min(l.fs, i.fs) < 3) best = l;
    if (!best) { best = { rot: i.rot, base, fs: i.fs, cap: i.h, m: [] }; lines.push(best); }
    best.m.push({ i, u: p.u }); best.fs = Math.max(best.fs, i.fs); best.cap = Math.max(best.cap, i.h);
  }
  const used = new Set();
  const span = (e) => [e.u - e.i.w / 2, e.u + e.i.w / 2];
  // a picture belongs to a line when it sits beside its words at about their height
  let again = true;
  while (again) {
    again = false;
    for (const p of items) {
      if (p.k !== 'p' || used.has(p.id)) continue;
      for (const l of lines) {
        const a = l.rot * Math.PI / 180, u = p.cx * Math.cos(a) + p.cy * Math.sin(a), v = -p.cx * Math.sin(a) + p.cy * Math.cos(a), mid = l.base - l.cap / 2;
        if (Math.abs(v - mid) > l.cap * 0.75 || p.h > l.cap * 1.75) continue;
        const near = l.m.some((e) => { const [x1, x2] = span(e); return Math.min(Math.abs(u - p.w / 2 - x2), Math.abs(u + p.w / 2 - x1)) < l.fs * 0.95; });
        const over = l.m.some((e) => { const [x1, x2] = span(e); return Math.min(x2, u + p.w / 2) - Math.max(x1, u - p.w / 2) > Math.min(p.w, x2 - x1) * 0.35; });
        if (near && !over) { l.m.push({ i: p, u, v }); used.add(p.id); again = true; break; }
      }
    }
  }
  const rows = []; let rid = 0, uid = 0;
  for (const l of lines) {
    l.m.sort((a, b) => a.u - b.u);
    // far apart words are separate lines, so a scattered board stays scattered
    const parts = [[]]; l.m.forEach((e, n) => { if (n) { const g = span(e)[0] - span(l.m[n - 1])[1]; if (g > l.fs * 2.2) parts.push([]); } parts[parts.length - 1].push(e); });
    for (const m of parts) {
      const a = l.rot * Math.PI / 180, x0 = span(m[0])[0], x1 = span(m[m.length - 1])[1];
      const cap = Math.max(0, ...m.filter((e) => e.i.k === 't').map((e) => e.i.h));
      const its = m.map((e, n) => {
        const i = e.i, o = { ...i }; const v = uv({ ...i, rot: l.rot }).v;
        o.gap = n ? span(e)[0] - span(m[n - 1])[1] : 0;
        o.oy = i.k === 't' ? l.base - (v + i.h / 2) : l.base - cap / 2 - v;
        o.rot = i.rot - l.rot; delete o.cx; delete o.cy; if (i.k === 't') { delete o.w; delete o.h; } return o;
      });
      // pieces that touch are one word: C + picture + LLABORATIVE
      its.forEach((o, n) => { const p = its[n - 1]; const glue = p && ((o.let && p.k === 't') || (p.let && o.k === 't') ) && o.gap < l.fs * 0.14; o.u = glue ? p.u : 'u' + ++uid; if (o.k === 'p' && !o.let) o.u = 'u' + uid + 'p' + n; });
      its.forEach((o, n) => { if (o.let && !(n && its[n - 1].u === o.u) && its[n + 1]) { o.u = its[n + 1].u; } });
      rows.push({ id: 'r' + ++rid, rot: l.rot, u0: x0, u1: x1, base: l.base, items: its });
    }
  }
  // how the lines hang: centred, right or left
  // name the tag each piece spells, even when it runs over two lines or a picture stands in for a letter
  const bare = (t) => t.toLowerCase().replace(/[^a-z]/g, '');
  const readRows = [...rows].sort((a, b) => a.base - b.base || a.u0 - b.u0), seq = readRows.flatMap((r) => r.items.map((i, n) => ({ i, n, r })));
  TAGS.forEach((tag, ti) => {
    const want = bare(tag);
    for (let a = 0; a < seq.length; a++) {
      if (seq[a].i.k !== 't' || seq[a].i.tag != null || !bare(seq[a].i.s)) continue;
      let at = 0; const hit = []; let ok = true;
      for (let b = a; b < seq.length && at < want.length && ok; b++) {
        const { i, n, r } = seq[b];
        if (i.k === 't') { const s = bare(i.s); if (want.startsWith(s, at)) { at += s.length; hit.push(i); } else ok = false; }
        else { const nx = r.items[n + 1], tight = n && nx && nx.k === 't' && r.items[n - 1].k === 't' && i.gap < i.w * 0.2 && nx.gap < i.w * 0.2; if (i.let || tight) { i.let = i.let || want[at].toUpperCase(); at++; hit.push(i); } }
      }
      if (ok && at === want.length) { hit.forEach((i) => { i.u = 'w' + ti; i.tag = ti; }); break; }
    }
  });
  const flat = rows.filter((r) => Math.abs(r.rot) < 0.3);
  const cen = flat.filter((r) => Math.abs((r.u0 + r.u1) / 2 - W / 2) < 24).length, share = flat.length ? cen / flat.length : 0;
  for (const r of rows) {
    r.al = share > 0.4 && Math.abs(r.rot) < 0.3 ? 'c' : 'l';
    const u = r.al === 'c' ? (r.u0 + r.u1) / 2 : r.u0, a = r.rot * Math.PI / 180;
    r.x = u * Math.cos(a) - r.base * Math.sin(a); r.y = u * Math.sin(a) + r.base * Math.cos(a);
    delete r.u0; delete r.u1; delete r.base;
  }
  rows.sort((a, b) => a.y - b.y || a.x - b.x);
  const inRow = new Set(rows.flatMap((r) => r.items.map((i) => i.id)));
  const free = items.filter((i) => !inRow.has(i.id)).map((i) => { const o = { ...i }; if (i.k === 't') { delete o.w; delete o.h; } o.u = 'f' + o.id; return o; });
  const round = (o) => { for (const k in o) if (typeof o[k] === 'number') o[k] = +o[k].toFixed(k === 'tr' || k === 'sx' ? 4 : 2); return o; };
  rows.forEach((r) => { round(r); r.items.forEach(round); }); free.forEach(round);
  return { W, H, bg: hex(cs0.backgroundImage === 'none' ? cs0.backgroundColor : cs0.backgroundImage), rows, free };
}

export const TAGS = ['systems thinker', 'collaborative', 'occasional idiot', 'future-minded', 'cat dad', 'impact-driven', 'people-focused', 'nuance-led', 'intentional design', 'verbal processor', 'pattern finder', 'homosexual', "an eye for what's quietly moving the needle", 'a proclivity for pattern recognition', 'the kind of energy that pulls people in'];
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const b = await chromium.launch(), out = [];
  const names = Object.keys(canvas.boards);
  await Promise.all(Array.from({ length: 6 }, async () => {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, ignoreHTTPSErrors: true });
    while (names.length) {
      const n = names.shift(), c = canvas.boards[n];
      await p.setContent(page(n), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
      await p.addScriptTag({ content: engine });
      const d = await p.evaluate(extract, TAGS);
      const m = c.title.match(/^(\d+(?:\.\d+)?b?)\s+(.*)$/);
      out.push({ id: n.replace('.dc.html', ''), no: m[1], name: m[2], at: [c.x, c.y], ...d });
    }
  }));
  out.sort((a, b) => parseFloat(a.no) - parseFloat(b.no) || a.no.length - b.no.length);
  writeFileSync(join(tool, 'boards.js'), '// Made by import/import.mjs from the Rebus section canvas. Do not edit by hand.\nwindow.REBUS_BOARDS = [\n' + out.map((o) => JSON.stringify(o)).join(',\n') + '\n];\n');
  console.log(`imported ${out.length} boards, ${out.reduce((s, o) => s + o.rows.length, 0)} lines, ${out.reduce((s, o) => s + o.free.length, 0)} free pieces`);
  await b.close();
}
