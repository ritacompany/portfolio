// Checks for GATES.md. Usage: node check.cjs <causes|shots|seams|report|untouched|page>
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), { start, root } = require('./serve.cjs');
const mode = process.argv[2], out = path.join(__dirname, '../shots'), fails = [], ok = (c, m) => { if (!c) fails.push(m); };
const end = () => { if (fails.length) { console.log('FAILED\n- ' + fails.join('\n- ')); process.exit(1); } console.log(mode + ' check passed'); process.exit(0); };
const V = ['hybrid', 'carved', 'drawn', 'melted'];

// Looks straight at the screen, at the same 24 css px a block for every version, and asks of every border between two
// neighbouring units: does the colour along the border, or across it, change enough to see? Seen = CIE76 above 5.
// The mark and the broken corner are left out, since a shape's own edge should be seen.
async function seams(p, id, params = {}, unit) {
  return p.evaluate(async ([id, params, unit]) => {
    await show(id, 1, false, params); const { THREE } = await import('./lib.js'), { inMark } = await import('./lib.js'), d = window.d, W = 3.3, H = 2.2, m = d.model;
    const U = unit.u, PX = 24, cols = unit.n, rows = unit.m, w = cols * PX, h = rows * PX, c = new THREE.Vector3(...unit.c), cam = new THREE.OrthographicCamera(-cols * U / 2, cols * U / 2, rows * U / 2, -rows * U / 2, 0.01, 20);
    d.pivot.updateMatrixWorld(true); const M = m.lid.matrixWorld, q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(); M.decompose(P, q, S);
    cam.quaternion.copy(q); cam.position.copy(new THREE.Vector3(c.x, c.y, 4).applyMatrix4(M)); cam.zoom = 1 / S.x; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    d.renderer.setPixelRatio(1); d.renderer.setSize(w, h, false); 
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d', { willReadFrequently: true }); if (m.render) m.render(d.renderer, d.scene, cam, { ...d, w: 1200, pivot: d.pivot }); else d.renderer.render(d.scene, cam); g.drawImage(d.renderer.domElement, 0, 0);
    const D = g.getImageData(0, 0, w, h).data, f = (t) => { t /= 255; return t > 0.04045 ? ((t + 0.055) / 1.055) ** 2.4 : t / 12.92; }, l = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
    const lab = (x, y) => { const i = (y * w + x) * 4, r = f(D[i]), gg = f(D[i + 1]), b = f(D[i + 2]), X = l((r * 0.4124 + gg * 0.3576 + b * 0.1805) / 0.95047), Y = l(r * 0.2126 + gg * 0.7152 + b * 0.0722), Z = l((r * 0.0193 + gg * 0.1192 + b * 0.9505) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
    const avg = (x0, y0, ww, hh) => { const s = [0, 0, 0]; for (let y = y0; y < y0 + hh; y++) for (let x = x0; x < x0 + ww; x++) lab(x, y).forEach((v, i) => { s[i] += v; }); return s.map((v) => v / ww / hh); }, dE = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const N = unit.art ? unit.art : 1, step = PX / N, C = cols * N, R = rows * N, skip = (i, j) => { const x = (i + 0.5) / C - 0.5, y = 0.5 - (j + 0.5) / R; return inMark(x * cols * U / unit.sw, y * rows * U / unit.sw, 1.9) || Math.hypot((x - 0.5) * 1.25 * cols * U / W, (y - 0.5) * rows * U / H) < 0.42 || i < 1 || j < 1 || i >= C - 1 || j >= R - 1; };
    let seen = 0, all = 0; const force = []; const a = Math.max(1, Math.round(step * 0.25)), k = Math.max(1, Math.round(step * 0.5));
    for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) for (const [dx, dy] of [[1, 0], [0, 1]]) { if (skip(i, j) || skip(i + dx, j + dy)) continue; const x = i * step, y = j * step;
      const A = avg(x + a, y + a, k, k), B = avg(x + dx * step + a, y + dy * step + a, k, k); let line = 0; if (step > 3) for (let q = -2; q < 2; q++) { const E = dx ? avg(x + step + q, y + a, 1, k) : avg(x + a, y + step + q, k, 1); line = Math.max(line, Math.min(dE(E, A), dE(E, B))); }
      all++; const t = Math.max(dE(A, B), line); force.push(t); if (t > 5) seen++; }
    force.sort((a, b) => a - b); return { share: seen / all, all, force: force[force.length >> 1], png: cv.toDataURL() };
  }, [id, params, unit]);
}
const n = Math.round((3.3 - 0.36) / (0.13 * 0.72)), u = 2.94 / n, UF = { u, n, m: Math.round((2.2 - 0.34) / u), c: [0, 1.13], sw: 2.94 };
const s = 3.3 / 25, UB = { u: s, n: 23, m: 15, c: [0, 8.5 * s], sw: 23 * s };
const UNIT = { hybrid: UF, carved: { u: 0.055, n: 54, m: 34, c: [0, 1.1], sw: 54 * 0.055 }, melted: { u: 0.165, n: 17, m: 10, c: [0, 1.1025], sw: 2.94 }, drawn: { u: 0.0935, n: 31, m: 19, c: [0, 1.13], sw: 2.96, art: 4 } };
const save = (r, name) => fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(r.png.split(',')[1], 'base64'));
const pc = (v) => (v * 100).toFixed(0) + ' percent';

(async () => {
  fs.mkdirSync(out, { recursive: true });
  if (mode === 'causes') { const x = await start(), p = await x.open(1), R = {}, G = {};
    const F = { 'F now': {}, 'F without gaps': { _gap: 0 }, 'F without random tint': { _tint: 0 }, 'F without random depth': { _depth: 0 }, 'F without rounded edges': { _bevel: 0 }, 'F with only gaps': { _tint: 0, _depth: 0, _bevel: 0 }, 'F with only random tint': { _gap: 0, _depth: 0, _bevel: 0 }, 'F with only random depth': { _gap: 0, _tint: 0, _bevel: 0 }, 'F with only rounded edges': { _gap: 0, _tint: 0, _depth: 0 }, 'F with all four off': { _gap: 0, _tint: 0, _depth: 0, _bevel: 0 } };
    for (const [k, v] of Object.entries(F)) { const r = await seams(p, 'hybrid', v, UF); R[k] = r.share; G[k] = r.force; save(r, 'cause-' + k.toLowerCase().replace(/[^a-z]+/g, '-')); }
    for (const [k, v] of Object.entries({ 'B now': {}, 'B without random tint': { _tint: 0 }, 'B nearly square': { round: 0.02 }, 'B nearly square, no tint': { round: 0.02, _tint: 0 } })) { const r = await seams(p, 'soft-voxel', v, UB); R[k] = r.share; G[k] = r.force; save(r, 'cause-' + k.toLowerCase().replace(/[^a-z]+/g, '-')); }
    for (const [k, v] of Object.entries(R)) console.log(k.padEnd(32), pc(v), 'seen, typical strength', G[k].toFixed(1)); fs.writeFileSync(path.join(__dirname, 'causes.json'), JSON.stringify({ seen: R, strength: G }, null, 1)); await x.stop(); x.errors.forEach((e) => ok(false, e));
    ok(R['F now'] > 0.8, 'F now should show nearly every border: the control for this measure'); ok(R['F with all four off'] < 0.1, 'all four off should show almost none'); end(); }
  if (mode === 'seams') { const x = await start(), p = await x.open(1), R = {}; for (const id of V) { const r = await seams(p, id, {}, UNIT[id]); R[id] = r.share; save(r, 'front-' + id); console.log(id.padEnd(10), pc(r.share), 'of', r.all, 'borders'); }
    fs.writeFileSync(path.join(__dirname, 'seams.json'), JSON.stringify(R, null, 1)); await x.stop(); x.errors.forEach((e) => ok(false, e)); ok(R.hybrid > 0.8, 'control'); for (const id of V.slice(1)) ok(R[id] < R.hybrid / 4, `${id} still shows ${pc(R[id])}`); end(); }
  if (mode === 'shots') { const x = await start(); await Promise.all([['card', 2], ['big', 4]].map(async ([kind, scale]) => { const p = await x.open(scale), el = p.locator('.wg-card').first(), b = await el.boundingBox();
      for (const id of V) for (const h of [0, 1]) for (const light of [0, 1]) { await p.evaluate((a) => show(...a), [id, h, light]); const f = path.join(out, `${id}-${h ? 'hover' : 'rest'}-${light ? 'light' : 'dark'}-${kind}.png`);
        if (kind === 'card') await el.screenshot({ path: f }); else await p.screenshot({ path: f, clip: { x: b.x + b.width * 0.36, y: b.y + b.height * 0.2, width: b.width * 0.5, height: b.height * 0.4 } });
        ok(fs.statSync(f).size > 20000, f + ' looks empty'); } }));
    await x.stop(); x.errors.forEach((e) => ok(false, e)); ok(fs.readdirSync(out).filter((f) => /-(card|big)\.png$/.test(f)).length === 32, 'expected 32 pictures'); end(); }
  if (mode === 'untouched') { const d = execFileSync('git', ['status', '--porcelain', '--', 'site', 'prototypes/laptop-styles'], { cwd: root }).toString() + execFileSync('git', ['diff', '--stat', 'origin/main...HEAD', '--', 'site'], { cwd: root }).toString() + execFileSync('git', ['diff', '--stat', 'f38149b', '--', 'prototypes/laptop-styles'], { cwd: root }).toString(); ok(!d.trim(), d); end(); }
  if (mode === 'report') { const t = fs.readFileSync(path.join(__dirname, '../README.md'), 'utf8'), c = JSON.parse(fs.readFileSync(path.join(__dirname, '../claims.json'), 'utf8')); for (const h of ['Why it happens', 'Checklist', 'Recommendation', 'Sources']) ok(t.includes(h), 'no section: ' + h);
    ok(!/[\u2013\u2014]|\w --? \w/.test(t), 'a dash'); ok(!/\w, \w+(?: \w+)?, (and|or) /.test(t.replace(/\]\([^)]*\)/g, ']')), 'an Oxford comma: ' + (t.match(/.{20}, \w+(?: \w+)?, (and|or) .{10}/) || [''])[0]);
    const urls = new Set(c.map((q) => q.url)); for (const m of t.matchAll(/\]\((https?:[^)]+)\)/g)) ok(urls.has(m[1]) || /claude\.ai/.test(m[1]), 'link not in claims.json: ' + m[1]); ok(c.every((q) => q.found === true), 'a quote was not found on its page: ' + c.filter((q) => q.found !== true).map((q) => q.url)); end(); }
  if (mode === 'page') { const kit = [path.join(root, '../ritacompany/claude-harness'), path.join(root, '../claude-harness')].map((q) => path.join(q, 'skills/tool-defaults/scripts/tool-check.mjs')).find(fs.existsSync); let a = ''; try { a = execFileSync('node', [kit, path.join(__dirname, '../page/index.html')], { encoding: 'utf8' }); } catch (e) { a = (e.stdout || '') + e.message; fails.push('tool-check failed'); } console.log(a); ok(!/\bFAIL\b/.test(a), 'a failure is listed'); end(); }
  if (!['causes', 'seams', 'shots', 'report', 'untouched', 'page'].includes(mode)) { ok(false, 'no check called ' + mode); end(); }
})().catch((e) => { fails.push(e.stack); end(); });
