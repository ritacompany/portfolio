// Checks the built library data. Usage: node check-data.mjs <notes|elements|capture|breakdowns|copy>
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('../../', import.meta.url).pathname;
const src = readFileSync(`${root}inspiration/data.js`, 'utf8');
const D = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
const notes = JSON.parse(readFileSync(`${root}scripts/inspiration/notes.json`, 'utf8'));
const types = new Set(D.types.map(([k]) => k));
const fail = (msg) => { console.log(msg); process.exit(1); };
const by = Object.fromEntries(D.items.map((i) => [i.id, i]));
const sites = D.items.filter((i) => i.cls === 'site');
const what = process.argv[2];
if (what === 'notes') {
  const keys = Object.keys(notes).filter((k) => k.startsWith('b'));
  const bad = keys.filter((k) => !by[k] || by[k].note !== notes[k]);
  if (!keys.length || bad.length) fail(`notes missing or changed: ${bad.join(', ')}`);
  console.log(`${keys.length} notes kept verbatim\nNOTES OK`);
} else if (what === 'elements') {
  const els = D.items.filter((i) => i.cls === 'element');
  const bad = els.filter((i) => !i.tags || !i.tags.length || i.tags.some((t) => !types.has(t)));
  if (!els.length || bad.length) fail(`untagged elements: ${bad.map((i) => i.id).join(', ')}`);
  console.log(`${els.length} elements tagged\nELEMENTS OK`);
} else if (what === 'capture') {
  const bad = sites.filter((s) => !(s.shots.includes('top') || s.unreachable));
  const noHover = sites.filter((s) => s.shots.includes('top') && s.hovers === undefined);
  if (bad.length || noHover.length) fail(`not captured: ${bad.map((s) => s.id).join(', ')} ${noHover.map((s) => s.id).join(', ')}`);
  console.log(`${sites.filter((s) => s.shots.includes('top')).length} captured, ${sites.filter((s) => s.unreachable).length} unreachable\nCAPTURE OK`);
} else if (what === 'breakdowns') {
  const errs = [];
  for (const s of sites.filter((x) => x.shots.includes('top'))) {
    if (s.blocked) { if (!s.summary) errs.push(`${s.id} blocked with no reason`); continue; }
    const e = s.elements || [];
    if (e.length < 4) errs.push(`${s.id} has ${e.length} elements`);
    e.forEach((x, n) => { if (!types.has(x.type) || !x.name || !x.what || !x.how || !x.seen) errs.push(`${s.id}:${n} incomplete`); if (x.shot && !(x.shot.startsWith('hov-') ? (s.hovers || []).some((h) => x.shot === 'hov-' + h.kind) : s.shots.includes(x.shot))) errs.push(`${s.id}:${n} points at missing screen ${x.shot}`); });
    if (!s.summary) errs.push(`${s.id} has no summary`);
  }
  if (errs.length) fail(errs.slice(0, 30).join('\n'));
  console.log(`${sites.filter((x) => x.blocked).length} blocked by the page itself; breakdowns complete for ${sites.filter((x) => x.shots.includes('top')).length} sites\nBREAKDOWNS OK`);
} else if (what === 'copy') {
  // his verbatim notes are quotes and stay as he wrote them; everything written for the page is checked
  const texts = [];
  for (const i of D.items) { texts.push([i.id, i.name], [i.id, i.summary], [i.id, i.description], [i.id, i.pageTitle]); for (const e of i.elements || []) texts.push([i.id, e.name], [i.id, e.what], [i.id, e.how], [i.id, e.seen]); }
  const html = readFileSync(`${root}inspiration/index.html`, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
  const js = [...readFileSync(`${root}inspiration/index.html`, 'utf8').matchAll(/[`'](?:[^`'\\]|\\.)*[`']/g)].map((m) => m[0]).filter((s) => /[a-z]{3} [a-z]{3}/i.test(s));
  texts.push(['page', html], ...js.map((s) => ['page script', s]));
  const W = "(?!(?:and|or)\\b)[\\w'-]+";
  const dash = /[–—]| -- | - /, oxford = new RegExp('\\b' + W + '(?: ' + W + ')?, ' + W + '(?: ' + W + ')?, (?:and|or) [\\w\'-]', 'i');
  const bad = texts.filter(([, t]) => t && (dash.test(t) || oxford.test(t)));
  // positive control: the same patterns must catch a planted dash and Oxford comma
  if (!dash.test('a — b') || !oxford.test('nav, type, and layout')) fail('copy check cannot fail');
  if (bad.length) fail(bad.slice(0, 20).map(([id, t]) => `${id}: ${String(t).slice(0, 120)}`).join('\n'));
  console.log(`${texts.length} strings clean\nCOPY OK`);
} else fail('usage: check-data.mjs <notes|elements|capture|breakdowns|copy>');
