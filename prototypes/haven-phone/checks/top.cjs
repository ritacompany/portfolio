// The camera area at the top: one black pill, the lens in the middle of its round end, no notch, nothing of the frame's colour in the speaker slot.
// Each measure is also taken on today's phone, where it has to come out wrong, so it is known to see the fault.
const L = require('./lib.cjs'), path = require('path');
L.run('top', async (ok) => {
  const s = await L.serveDir(L.dir), b = await L.browser(), p = await L.tool(b, s.url), f = p.home(); await p.evaluate(() => __tool.begin('haven')); // the measures tell parts apart by today's colours
  const measure = async (...v) => { // mid is the column just left of the middle
    const { w, h, px } = await L.pixels(f, ...v), at = (x, y) => { const i = (y * w + x) * 4; return [px[i], px[i + 1], px[i + 2], px[i + 3]]; }, dark = (x, y) => { const c = at(x, y); return c[3] > 200 && c[0] < 40 && c[1] < 40 && c[2] < 60; };
    // the outline of the phone in the row through the pill, then the column through the middle of the screen
    const col = (x) => { const runs = []; let last = null; for (let y = 0; y < h * .75; y++) { const c = at(x, y), k = c[3] < 100 ? 'out' : dark(x, y) ? 'black' : 'colour'; if (last?.k === k) last.n++; else runs.push(last = { k, n: 1, y }); } return runs.filter((r) => r.n > 2 && r.k !== 'out'); };
    const mid = Math.round(w / 2 - 25), c = col(mid), pill = c.filter((r) => r.k === 'black')[1]; let box = null, lens = null;
    if (pill) { const y = Math.round(pill.y + pill.n / 2); let a = mid, z = mid; const isLens = (x) => { const q = at(x, y); return q[2] > q[0] + 6 && q[2] < 130; }; const solid = (x) => { const q = at(x, y); return q[0] < 90 && q[1] < 90 && q[2] < 130; }; while (solid(a - 1)) a--; while (solid(z + 1)) z++; box = { a, z, h: pill.n, y }; let l = 1e9, m = -1; for (let x = a + 4; x <= z - 4; x++) if (at(x, y)[0] + at(x, y)[1] + at(x, y)[2] > 24) { l = Math.min(l, x); m = Math.max(m, x); } if (m > 0) lens = (l + m) / 2; }
    const edge = (x) => (col(x)[0]?.k === 'colour' ? col(x)[0].n : 0); let extra = 0; for (let y = 0; y < h * .5; y++) { const q = at(mid, y); if (dark(mid, y)) extra ||= 1; else if (extra === 1 && q[3] > 200 && q[2] > 60 && q[0] < 130 && q[1] < 110) { /* frame colour under the first black */ } }
    return { runs: c.map((r) => r.k[0] + r.n).join(' '), purpleOver: c.findIndex((r) => r === pill) > 0 ? c[c.indexOf(pill) - 1].n : 0, box, lens, rim: edge(mid), rimSide: edge(Math.round(w / 2 - 260)) };
  };
  for (const [name, ...v] of L.CLOSE.slice(0, 3)) {
    await L.wear(p, { top: 'right' }); const n = await measure(...v); await L.wear(p, { top: 'old' }); const o = await measure(...v); console.log(name, JSON.stringify(n), '| today', o.runs, o.rim, o.rimSide);
    ok(name + ': purple shows between the border and the pill', n.purpleOver > 12, n.runs); if (name !== 'tipped') ok(name + ': on today’s phone the notch fills that place (control)', !(o.purpleOver > 12), o.runs); if (!n.box) { ok(name + ': there is a pill', false); continue; }
    const hgt = n.box.h, wide = n.box.z - n.box.a + 1; if (name === 'front') { ok('the pill is as long and low as on a real iPhone', wide / hgt > 2.9 && wide / hgt < 3.4, wide / hgt); ok('the pill sits in the middle', Math.abs((n.box.a + n.box.z) / 2 - 599.5) < 2.5, (n.box.a + n.box.z) / 2); ok('the lens is in the middle of the round end', Math.abs(n.box.z - hgt / 2 - n.lens) < hgt * .06, `${n.lens} against ${n.box.z - hgt / 2}`);
      ok('the frame is as thin over the speaker slot as beside it', Math.abs(n.rim - n.rimSide) <= 2, `${n.rim} against ${n.rimSide}`); ok('today the frame shows through the slot (control)', o.rim - o.rimSide > 3 || /c\d+ b\d+ c\d+ b/.test(o.runs), `${o.rim} ${o.rimSide} ${o.runs}`); }
    else { const flat = name === 'turned' ? hgt * Math.cos(35 * Math.PI / 180) : hgt / Math.cos(30 * Math.PI / 180) * .75; ok(name + ': the lens stays inside the round end', n.lens > n.box.z - Math.max(hgt, flat) && n.lens < n.box.z, JSON.stringify(n)); }
  }
  const dark = (file) => f.evaluate(async (u) => { const i = await createImageBitmap(await (await fetch(u)).blob()), c = new OffscreenCanvas(i.width, 120), g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, i.width, 120).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] + d[k + 1] + d[k + 2] < 300) n++; return n; }, file);
  ok('no black left in the top of the picture', (await dark('assets/work/phone-screen-haven.webp')) === 0); ok('the site’s picture has it (control)', (await dark('assets/work/phone-screen.webp')) > 5000); ok('no errors', !p.bad.length, p.bad.join()); await b.close(); s.close();
});
