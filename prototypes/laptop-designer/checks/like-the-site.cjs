// Lays the starting laptop over pictures of the real card (src/img, taken from the site's own page at twice size).
const { open } = require('./lib.cjs'), fs = require('fs'), path = require('path');
(async () => { const { b, p } = await open(); let ok = true;
  for (const [h, f] of [[0, 'rest'], [1, 'hover']]) {
    const src = 'data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, `../src/img/site-${f}.webp`)).toString('base64');
    const r = await p.evaluate(async ([src, h]) => { const i = new Image(); i.src = src; await i.decode(); const g = (d) => { const c = document.createElement('canvas'); c.width = 960; c.height = 1014; const x = c.getContext('2d'); x.drawImage(d, 0, 0); return x.getImageData(0, 0, 960, 1014).data; }; const D = __designer; D.A.update(D.S); const A = g(i), B = g(D.A.render(D.S, 960, 1014, { hover: h })); let both = 0, any = 0, gap = 0; for (let q = 0; q < A.length; q += 4) { const a = A[q + 3] > 128, c = B[q + 3] > 128; if (a || c) any++; if (a && c) { both++; gap += (Math.abs(A[q] - B[q]) + Math.abs(A[q + 1] - B[q + 1]) + Math.abs(A[q + 2] - B[q + 2])) / 3; } } return { outline: both / any, colour: gap / both }; }, [src, h]);
    console.log(f, 'outline shared ' + (r.outline * 100).toFixed(1) + '%, colour apart ' + r.colour.toFixed(1) + ' of 255'); ok = ok && r.outline > .985 && r.colour < 8; }
  await b.close(); console.log(ok ? 'like the site passed' : 'like the site FAILED'); process.exit(ok ? 0 : 1); })();
