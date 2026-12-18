// Shared by the checks: loads our primitives and concept specs in Node, with stand in elements.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REBUILD = path.join(HERE, '..', 'rebuild');

export function load() {
  const ctx = { console, Math, Map, Set, Object, Array, JSON, Number, String, Infinity };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['primitives.js', 'concepts.js']) vm.runInContext(fs.readFileSync(path.join(REBUILD, f), 'utf8'), ctx, { filename: f });
  return { CM: ctx.CM, CONCEPTS: ctx.CONCEPTS };
}

export function stubs() {
  const els = {};
  const q = name => (els[name] ||= { name, style: {}, setAttribute() {}, getTotalLength: () => 200 });
  return { els, q };
}

// Her element ids (measured) to our element names. Ids are structure, not content.
export const MAP = {
  'ds-check': ['check', { hand: 'before', sys: 'after', flag: 'flag', chk0: 'tick1', chk1: 'tick2', chk2: 'tick3', row0: 'rule1', row1: 'rule2', row2: 'rule3', pass: 'result', scan: 'scan' }],
  'ds-where': ['flow', { wsys: 'source', wpr: 'stageB', wtri: 'list', wa1: 'arrowDown', wship: 'passed', wa2: 'arrowLeft', wbd: 'badge', wown: 'ownerLine', wa3: 'arrowUp', wd1: 'dotDown', wd2: 'dotLeft', wd3: 'dotUp' }],
  'ds-triage': ['branch', { lane: 'lane', c1: 'card1', e1: 'link1', c2: 'card2', bd: 'badge', sp: 'split', d1: 'drop1', o1: 'out1', d2: 'drop2', o2: 'out2', d3: 'drop3', o3: 'out3', d4: 'drop4', o4: 'out4', ag: 'back', j: 'join', s1: 'final1', e3: 'link3', s2: 'final2', dot: 'dot' }],
};

// Error between a measured row [o, tx, ty, s] and a model state {opacity, x, y, scale}. Properties the model does
// not drive are skipped: they keep whatever the drawing sets.
export function err(meas, st) {
  const [o, tx, ty, s] = meas;
  const e = { o: 0, px: 0 };
  if (st.opacity != null) e.o = Math.abs(st.opacity - o);
  if (st.x != null || st.y != null || st.scale != null) {
    e.px = Math.max(Math.abs((st.x || 0) - tx), Math.abs((st.y || 0) - ty));
    if (st.scale != null) e.px = Math.max(e.px, Math.abs(st.scale - s) * 22); // a 22 px badge: scale error in px
  }
  return e;
}

// Model state at t, and the best within one frame either side (sampling and setTimeout jitter).
export function compare(tl, t, row, ids, MAPPED, els, slack = 17) {
  const at = tt => tl.state(tt);
  const score = st => {
    let o = 0, px = 0, worst = null;
    ids.forEach((id, k) => {
      const el = els[MAPPED[id]]; if (!el) return;
      const e = err(row[k], st.get(el) || {});
      if (e.o > o) { o = e.o; worst = id; } if (e.px > px) px = e.px;
    });
    return { o, px, worst };
  };
  const exact = score(at(t));
  let best = exact;
  for (const d of [-slack, slack]) { const s = score(at(t + d)); if (s.o + s.px / 20 < best.o + best.px / 20) best = s; }
  return { exact, best };
}
