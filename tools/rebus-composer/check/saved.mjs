// His saved boards must open exactly as they were. Compares every saved board, in every version, between the last committed build and this one.
//   node check/saved.mjs <dump of the boards/ rows> <the older build>
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), [dump, old] = process.argv.slice(2).map((f) => resolve(f)), now = resolve(import.meta.dirname, '../dist/rebus-composer.html');
const rec = readFileSync(dump, 'utf8').split('\n').flatMap((l) => { try { const r = JSON.parse(l); return r?.data?.json ? [{ id: r.id, json: r.data.json }] : []; } catch { return []; } });
const b = await chromium.launch(), look = async (f) => { const c = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await c.newPage(); await p.addInitScript((r) => r.forEach((d) => localStorage.setItem('rebus:doc:' + d.id, d.json)), rec); await p.goto('file://' + f); await p.waitForSelector('body[data-ready]'); return p.evaluate((ids) => Object.fromEntries(ids.flatMap((id) => ['D', 'TA', 'TB', 'TC', 'PA', 'PB', 'PC'].map((v) => { const b = RC.board(id, v); return [id + ' ' + v, b.W + 'x' + b.H + b.bg + RE.html(b, () => '').replace(/ data-i="[^"]*"/g, '')]; }))), rec.map((r) => r.id)); };
const [A, B] = await Promise.all([look(old), look(now)]); await b.close(); const K = Object.keys(A), bad = K.filter((k) => A[k] !== B[k]); bad.forEach((k) => { let i = 0; while (A[k][i] === B[k][i]) i++; console.log('differs', k, '\n ', A[k].slice(i - 60, i + 100), '\n ', B[k].slice(i - 60, i + 100)); });
console.log(bad.length || !rec.length ? `${bad.length} of ${K.length} differ` : `saved ok: ${rec.length} boards, ${K.length} versions unchanged`); process.exit(bad.length || !rec.length ? 1 : 0);
