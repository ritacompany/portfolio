// Rebuilds the laptop's body out of small steps, measured off the real model: each cell takes the height and the
// material of the part it sits on. Faces inside the shape are never made, so no seam shows. The real screen stays.
export const GRID = { cx: .47333, cy: .4625, ox: -9.2317, oy: -8.126 }; // four cells to a key, lined up with the gaps between keys
export function build(d, THREE, { lid, base, LID }) {
  const r = d.renderer, made = [], hidden = [], I = new THREE.Matrix4();
  for (const [g, frame, flip, zc, layers] of [[base, new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, -1)), -1, .42, 3], [lid, LID, 1, .3, 2]]) {
    const oy = flip < 0 ? -GRID.oy : 0, x0 = Math.floor((-19 - GRID.ox) / GRID.cx / 2) * 2, y0 = flip < 0 ? Math.floor((-14 - oy) / GRID.cy / 2) * 2 : -4, nx = 82, ny = flip < 0 ? 62 : 58, L = GRID.ox + x0 * GRID.cx, B = oy + y0 * GRID.cy;
    const cam = new THREE.OrthographicCamera(L, L + nx * GRID.cx, B + ny * GRID.cy, B, 0, 40), rt = new THREE.WebGLRenderTarget(nx, ny, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    g.updateMatrixWorld(true); cam.matrixAutoUpdate = false; cam.matrix.copy(g.matrixWorld).multiply(frame).multiply(new THREE.Matrix4().makeTranslation(0, 0, 20)); cam.matrixWorldAutoUpdate = false; cam.matrixWorld.copy(cam.matrix); cam.matrixWorldInverse.copy(cam.matrix).invert();
    const ms = []; g.traverse((o) => { if (o.isMesh && o.visible && o.material.opacity !== 0) ms.push([o, o.material]); }); const seen = []; d.scene.traverse((o) => { if (o.isMesh && o.visible && !ms.some((m) => m[0] === o)) { seen.push(o); o.visible = false; } });
    ms.forEach((m, i) => { m[0].material = new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, blending: THREE.NoBlending, vertexShader: 'varying float z; void main(){ vec4 v = modelViewMatrix*vec4(position,1.); z = v.z + 20.; gl_Position = projectionMatrix*v; }', fragmentShader: `varying float z; void main(){ gl_FragColor = vec4(${i + 1}.0, z, 0., 1.); }` }); });
    const A = new Float32Array(nx * ny * 4); r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(d.scene, cam); r.readRenderTargetPixels(rt, 0, 0, nx, ny, A); r.setRenderTarget(null); ms.forEach((m) => { m[0].material = m[1]; }); seen.forEach((o) => { o.visible = true; }); rt.dispose();
    const hit = (i, j) => (i < 0 || j < 0 || i >= nx || j >= ny ? 0 : A[(j * nx + i) * 4]), z = (i, j) => A[(j * nx + i) * 4 + 1];
    const LETTER = 'fkwfGoiyRwUtiJt', KEY = 'yJUdLgxNDNyUdxl', CASE = 'RMKjvllDyhhTZCT', BEZEL = 'naaiKhdhpsagCKi', id = (n) => ms.findIndex((m) => m[1].name === n) + 1, sc = ms.findIndex((m) => m[1].name === 'screen') + 1, zs = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (hit(i, j) && hit(i, j) !== sc) zs.push(z(i, j)); zs.sort((a, b) => a - b); const top = zs[Math.floor(zs.length * .6)];
    // the outline: the laptop's own size, its round corners cut in clear steps
    let a0 = nx, a1 = 0, b0 = ny, b1 = 0; for (let j = flip < 0 ? 0 : 5; j < ny; j++) for (let i = 0; i < nx; i++) if (hit(i, j)) { a0 = Math.min(a0, i); a1 = Math.max(a1, i); b0 = Math.min(b0, j); b1 = Math.max(b1, j); }
    const CUT = [5, 3, 2, 1, 1], inn = (i, j) => { if (flip > 0 && j < b0) return hit(i, j) > 0; if (i < a0 || i > a1 || j < b0 || j > b1) return false; const x = Math.min(i - a0, a1 - i); return x >= (CUT[b1 - j] || 0) && (flip > 0 || x >= (CUT[j - b0] || 0)); };
    const edge = (i, j) => [-1, 0, 1].some((a) => [-1, 0, 1].some((b) => !inn(i + a, j + b)));
    const cell = new Map(), key = (i, j) => i * 1000 + j;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (inn(i, j)) { let m = hit(i, j); if (flip > 0 && m === sc && edge(i, j)) m = id(BEZEL); let h = m ? z(i, j) : top; const X = L + (i + .5) * GRID.cx, Y = -(B + (j + .5) * GRID.cy);
      if (flip < 0) { if (Y > -9.75 && Y < 1.35 && Math.abs(X) < 13.75) { if (ms[m - 1]?.[1].name === LETTER) { m = id(KEY); h = top; } if (h < top - .06) h = top - zc; } /* keys stand one step above the gaps, letters left out */
        else if (Math.abs(X) > 13.9 && Y > -11.2) { m = id(CASE); h = top; } } /* the speaker and side holes are smaller than a step */ if (!m) { for (let q = 1; q < 4 && !m; q++) for (const [a, b] of [[q, 0], [-q, 0], [0, q], [0, -q]]) if (!m && hit(i + a, j + b) && hit(i + a, j + b) !== sc) m = hit(i + a, j + b); } cell.set(key(i, j), [m, m === sc ? 0 : Math.max(1 - layers, Math.min(0, Math.round((h - top) / zc))), m === sc]); }
    const geo = {}, quad = (m, a, b, c, e, n, uv) => { const G = geo[m] ??= { p: [], n: [], u: [] }; for (const v of [a, b, c, a, c, e]) { G.p.push(...v); G.n.push(...n); G.u.push(...(uv ? uv(v[0], v[1]) : [.5, .5])); } }, bot = top - layers * zc;
    // the picture lies on the screen just as it does on the real one
    let uv = null; if (sc) { const S = ms[sc - 1][0], P = S.geometry.attributes.position, W = S.geometry.attributes.uv, M = LID.clone().invert(), Q = []; for (let i = 0; i < P.count; i++) { const p = new THREE.Vector3().fromBufferAttribute(P, i).applyMatrix4(M); Q.push([p.x, p.y, W.getX(i), W.getY(i)]); }
      const ext = (n) => { const o = [...Q].sort((a, b) => a[n] - b[n]), p = o[0], q = o.at(-1); return [p[n], p[n + 2], (q[n + 2] - p[n + 2]) / (q[n] - p[n])]; }, ux = ext(0), uy = ext(1); uv = (x, y) => [ux[1] + (x - ux[0]) * ux[2], uy[1] + (y - uy[0]) * uy[2]]; }
    const at = (i, j) => { const c = cell.get(key(i, j)); return c ? top + c[1] * zc : bot; };
    for (const [k, [m, l, s]] of cell) { const i = Math.floor(k / 1000), j = k % 1000, X = L + i * GRID.cx, Y = B + j * GRID.cy, X1 = X + GRID.cx, Y1 = Y + GRID.cy, h = top + l * zc; if (!m) continue; quad(m, [X, Y, h], [X1, Y, h], [X1, Y1, h], [X, Y1, h], [0, 0, 1], s && uv); quad(m === sc ? 1 : m, [X, Y1, bot], [X1, Y1, bot], [X1, Y, bot], [X, Y, bot], [0, 0, -1]);
      const w = m === sc ? id(BEZEL) : m; let t = at(i + 1, j); if (t < h) quad(w, [X1, Y, t], [X1, Y1, t], [X1, Y1, h], [X1, Y, h], [1, 0, 0]); t = at(i - 1, j); if (t < h) quad(w, [X, Y1, t], [X, Y, t], [X, Y, h], [X, Y1, h], [-1, 0, 0]); t = at(i, j + 1); if (t < h) quad(w, [X1, Y1, t], [X, Y1, t], [X, Y1, h], [X1, Y1, h], [0, 1, 0]); t = at(i, j - 1); if (t < h) quad(w, [X, Y, t], [X1, Y, t], [X1, Y, h], [X, Y, h], [0, -1, 0]); }
    const box = new THREE.Group(); box.matrixAutoUpdate = false; box.matrix.copy(frame); g.add(box);
    for (const m in geo) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(geo[m].p, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(geo[m].n, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(geo[m].u, 2)); box.add(new THREE.Mesh(q, ms[m - 1][1])); }
    ms.forEach((m) => { hidden.push(m[0]); }); made.push(box); box.updateMatrixWorld(true);
    window.__vox = (window.__vox || []).concat({ cells: cell.size, top, parts: Object.keys(geo).length });
  }
  const show = (on) => { made.forEach((m) => { m.visible = on; }); hidden.forEach((o) => { o.visible = !on; }); };
  d.voxShow = show; show(true); return I;
}
