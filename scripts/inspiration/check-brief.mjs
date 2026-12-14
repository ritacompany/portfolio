// Checks breakdown files written for the given site ids. Usage: node check-brief.mjs b484 b485 ...
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('../../', import.meta.url).pathname;
const cap = process.env.CAPTURE_DIR || '/tmp/claude-0/s/059017438702/scratchpad/capall';
const TYPES = new Set('nav button hover cursor scroll textmotion type layout frame card transition background image footer colour casestudy'.split(' '));
const SEEN = new Set(['first screen', 'scrolled once', 'further down', 'page end', 'phone', 'hover test', 'page code']);
const dash = /[–—]| -- | - /, oxford = /, [a-z]+ ?[a-z]*, (and|or) /i, hype = /\b(stunning|seamless|elevate|sleek|vibrant|delightful|showcase|leverage|robust|intuitive|immersive|captivating)\b/i;
const errs = [];
for (const id of process.argv.slice(2)) {
  const p = `${root}inspiration/data/breakdowns/${id}.json`;
  if (!existsSync(p)) { errs.push(`${id}: no file`); continue; }
  let b; try { b = JSON.parse(readFileSync(p, 'utf8')); } catch (e) { errs.push(`${id}: not valid JSON`); continue; }
  const f = JSON.parse(readFileSync(`${cap}/facts/${id}.json`, 'utf8'));
  const have = new Set([...(f.shots || []), ...(f.hovers || []).filter((h) => !h.error).map((h) => 'hov-' + h.kind)]);
  const texts = [b.summary];
  if (!b.summary) errs.push(`${id}: no summary`);
  if (b.blocked) { if (!b.blocked.trim()) errs.push(`${id}: blocked with no reason`); }
  else {
    const e = b.elements || [];
    if (e.length < 4 || e.length > 8) errs.push(`${id}: ${e.length} elements, need 4 to 8`);
    e.forEach((x, n) => {
      for (const k of ['type', 'name', 'what', 'how', 'seen']) if (!x[k] || !String(x[k]).trim()) errs.push(`${id}:${n} missing ${k}`);
      if (x.type && !TYPES.has(x.type)) errs.push(`${id}:${n} unknown type ${x.type}`);
      if (x.seen && !SEEN.has(x.seen)) errs.push(`${id}:${n} unknown seen ${x.seen}`);
      if (x.shot && !have.has(x.shot)) errs.push(`${id}:${n} shot ${x.shot} does not exist`);
      texts.push(x.name, x.what, x.how);
    });
  }
  for (const t of texts) if (t && (dash.test(t) || oxford.test(t) || hype.test(t))) errs.push(`${id}: copy rule broken in "${String(t).slice(0, 90)}"`);
}
if (errs.length) { console.log(errs.join('\n')); process.exit(1); }
console.log('BRIEF OK');
