// node frames.mjs NOW.json OUT.json FROM TO COUNT   the board at each step between straight above and tipped, one worker's share of the steps
import { readFileSync, writeFileSync } from "node:fs"; import * as K from "./iso.mjs"; import { PICTURES } from "./pictures.mjs";
const [nowFile, out, from, to, count] = process.argv.slice(2), now = JSON.parse(readFileSync(nowFile, "utf8")), mix = (a, b, t) => a + (b - a) * t, n2 = (v) => +v.toFixed(3);
const names = Object.keys(PICTURES), CARD = 26, all = [40, 472.05, 1167, 1186.05], mid = [(all[0] + all[2]) / 2, (all[1] + all[3]) / 2], frames = {};
const bounds = () => { K.at(0, 0); const p = [[all[0], all[1]], [all[2], all[1]], [all[2], all[3]], [all[0], all[3]]].flatMap(([x, y]) => [K.iso([x, y, 34]), K.iso([x, y, -CARD])]), X = p.map((q) => q[0]), Y = p.map((q) => q[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
K.camera(K.TIPPED); const b = bounds(), zoom = Math.min(1392 / (b[2] - b[0]), 1030 / (b[3] - b[1])), end = [720 - (b[0] + b[2]) / 2 * zoom, 678 - (b[1] + b[3]) / 2 * zoom], c1 = K.iso([...mid, 0]).map((v, i) => v * zoom + end[i]);
for (let i = +from; i < +to; i++) { const t = i / (count - 1); K.camera([mix(90, 58, t), mix(90, 41, t)]); K.at(0, 0); const e = bounds(), z = i ? Math.min(mix(1, zoom, t), 1040 / (e[3] - e[1])) : 1, c = K.iso([...mid, 0]), move = [mix(mid[0], c1[0], t) - c[0] * z, mix(mid[1], c1[1], t) - c[1] * z];
  if (i) { const low = 1210 - (e[3] * z + move[1]), high = 146 - (e[1] * z + move[1]); if (low < 0) move[1] += low; else if (high > 0) move[1] += high; }
  frames[i] = { m: [n2(z), 0, 0, n2(z), n2(move[0]), n2(move[1])], rooms: names.map((name) => { const r = now[name]; K.at(r.x, r.y); const p = K.top(0), o = p.at(0, 0), u = p.at(1, 0), v = p.at(0, 1), face = K.path(K.on(p, K.rect(.5, .5, r.w - 1, r.h - 1, 10.5)));
    const slab = i ? K.sweep(K.on(p, K.rect(.5, .5, r.w - 1, r.h - 1, 10.5)), K.vec([0, 0, -CARD])) : "", label = [u[0] - o[0], u[1] - o[1], v[0] - o[0], v[1] - o[1], ...o].map(n2);
    K.at(r.x + r.pic.x + r.pic.w / 2, r.y + r.pic.y + r.pic.h / 2); const g = K.trim(PICTURES[name]()), q = K.bounds(g); return { slab, face, label, art: K.svg(g), box: [q.x, q.y, q.width, q.height].map(n2) }; }) }; }
writeFileSync(out, JSON.stringify(frames));
