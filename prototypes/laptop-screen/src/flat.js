// The screen by itself, for looking at moments. Used by the checks.
import * as story from './story.js'; import { load, make } from './load.js';
window.__flat = { story, async at(set, times, w = 1000, aspect = 1.55) { await load(); const S = story.tidy(set), k = await make(S, aspect); return times.map((t) => { const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w / aspect); story.draw(c.getContext('2d'), c.width, c.height, t, S, k.big); return c.toDataURL('image/png'); }); } };
