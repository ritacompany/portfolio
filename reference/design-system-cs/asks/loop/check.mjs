// CS3 loop checks, RUN-LOOP stage 2 (../wave1/RUN-LOOP.md). Node, ES module, no dependencies. Same pattern as
// ../wave1/check.mjs: each mode prints one OK line, or FAIL lines naming the file and the reason, and exits 1.
//
//   node loop/check.mjs structures <structure-a.md> [more files]     the shared structure format (wave 2)
//   node loop/check.mjs page <PAGE.md> [--approved <APPROVED.md>]     the whole page in reading order
//   node loop/check.mjs frozen [--root <design-system-cs folder>]      every frozen item in APPROVED.md is where it lives
//   node loop/check.mjs marks <old PAGE.md> <new PAGE.md> <marks.json> only marked items changed; no third round
//   node loop/check.mjs outline <OUTLINE.md>                          an outline before any copy (wave3/LOOP.md)
//   node loop/check.mjs judge <JUDGE file> [--asks <asks folder>]      every ledger row and element is judged; verdict ready
//   node loop/check.mjs --selftest                                     planted mistakes and a clean copy for every mode
//
// The structure format (one file per structure, wave2/structure-<a|b|c>.md):
//   # Structure <A|B|C>: <plain label>
//   ## The idea of this structure   (two to four sentences)
//   ## Built from
//   ## The page
//   ### Hero        Title: / Meta row: / Statement: / Body: / Image:
//   ### <label>     Eyebrow: / Headline: / Body: / Pressure: / Image:   (one block per section, page order)
//   ## Asks covered
// A field may wrap onto the lines below it; a blank line ends it. No other lines sit inside a section.
//
// PAGE.md uses the same section blocks ("### Hero", then "### <label>"), under "## The page" or from the first
// "### " heading, ending at the next "## " heading. A section may add "Level: idea" (the default) or "Level: words".
// A section at the words level passes only when APPROVED.md has a heading for its approved idea that names the
// level and the section label, written by the lead at the checkpoint, for example:
//   ## A5 Idea: Names (checkpoint 3, 9 Dec)
//
// marks.json (one per round, copied from the review page before any change):
//   { "round": 2, "items": { "Hero": { "mark": "accept", "rounds": 1 },
//                            "Names > Body": { "mark": "change", "rounds": 2 } } }
// A key is a section label (the whole section) or "<label> > <field>" (that field only); "Order" covers a change of
// section order. mark is accept, change, note or reopen; change, note and reopen let the item change. rounds is how
// many rounds the item has been marked in, this one included. Three rounds fails: the item goes to a CAP diagnosis
// (RUN-LOOP, What stops the rewrite loop, 5).
//
// What a pass does not prove: that the page is good. These checks prove form and the rules his asks set; the judge
// and his marks decide the rest.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SELF = fileURLToPath(import.meta.url);
const ASKS_DIR = path.resolve(path.dirname(SELF), '..');
const CS_DIR = path.resolve(ASKS_DIR, '..');
const TITLE = 'Design System CS';
const TACTICS_JS = path.resolve(CS_DIR, '../../docs/tactics/tactics.mjs');

const read = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return null; } };
const linesOf = (t) => t.replace(/\r/g, '').split('\n');
const takeOpt = (args, k) => { const i = args.indexOf(k); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };

// ---------------------------------------------------------------- patterns
const FIELD_RE = /^(Title|Meta row|Statement|Body|Image|Eyebrow|Headline|Pressure|Level):\s*(.*)$/;
const HERO_FIELDS = ['Title', 'Meta row', 'Statement', 'Body', 'Image'];
const SECTION_FIELDS = ['Eyebrow', 'Headline', 'Body', 'Pressure', 'Image'];
const VERDICT = [
  /\bcall \d+ of\b/i, /\bthe option I left out\b/i, /\bI left (?:that|this|the) option out\b/i, /\bI considered\b/i,
  /\bafter weighing\b/i, /\bdecided\b/i, /\brejected\b/i, /\bhow (?:my|his) thinking\b/i, /\btimeline\b/i,
  /\boptions? (?:I )?weighed\b/i, /\bthe option not taken\b/i,
];
const CITE = /HIS-NOTES|session_|source\/2026|realign\/CONTEXT\.md:\d|QUOTES|mondaihistory/;
const DASH = /[–—]|(?:^|[^-])--(?:[^-]|$)/m;
const QUOTE = /[“"][^"”\n]{12,}[”"]|‘[^’\n]{12,}’/;
const AI_PRODUCT = /\bAI products?\b/i;
const LAYOUT = /^\s*(?:\*\*)?Layout(?:\*\*)?\s*:/im;
const RULE = /\b(?:every|each) (?:section|part)\b([^.\n]{0,40}?)\b(?:carries|has|opens on|opens with|needs|must carry|gets|answers)\b[^.\n]{0,25}?\b(?:problem|pressure)/gi;
const PER = /\bone (?:problem|pressure) (?:per|for each|in each|to each) (?:section|part)\b/i;
const PROBLEM_LABEL = /^(?:the )?problems?\.?$/i;

const sentencesOf = (t) => (t || '').split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => /[A-Za-z]/.test(s));
const isNone = (v) => /^(?:none|no pressure|n\/a)\.?$/i.test((v || '').trim());

function statesRule(text) {
  for (const m of text.matchAll(RULE)) {
    const before = text.slice(Math.max(0, m.index - 8), m.index);
    if (/\b(?:not|never|no)\s+$/i.test(before)) continue; // "not every section carries one" is the opposite
    if (/\b(?:that|which|where|whose)\b/i.test(m[1])) continue; // "each section that has a pressure opens on it"
    return m[0];
  }
  const p = text.match(PER);
  return p ? p[0] : null;
}

// ---------------------------------------------------------------- parsing
function pageRegion(text) {
  const L = linesOf(text);
  let start = L.findIndex((l) => /^## The page\s*$/.test(l));
  if (start >= 0) start += 1; else start = L.findIndex((l) => /^### /.test(l));
  if (start < 0) return { L: [], offset: 0 };
  let end = L.length;
  for (let i = start; i < L.length; i++) if (/^## /.test(L[i]) || /^# /.test(L[i])) { end = i; break; }
  return { L: L.slice(start, end), offset: start };
}

function parseBlocks(region) {
  const blocks = [], faults = [];
  let cur = null, field = null;
  region.L.forEach((raw, i) => {
    const n = region.offset + i + 1;
    const l = raw.trimEnd();
    const h = l.match(/^### (.+)$/);
    if (h) { cur = { label: h[1].trim(), line: n, fields: {}, raw: [] }; blocks.push(cur); field = null; return; }
    if (!cur) { if (l.trim()) faults.push(`line ${n}: text before the first section`); return; }
    cur.raw.push(l);
    if (!l.trim()) { field = null; return; }
    if (/^\s*(?:[-*+•]|\d+[.)])\s/.test(l)) { faults.push(`${cur.label}: a bullet at line ${n}; body copy is a paragraph, never bullets`); field = null; return; }
    const m = l.match(FIELD_RE);
    if (m) {
      if (m[1] in cur.fields) faults.push(`${cur.label}: ${m[1]} is given twice`);
      cur.fields[m[1]] = m[2].trim(); field = m[1]; return;
    }
    if (field) { cur.fields[field] += ' ' + l.trim(); return; }
    faults.push(`${cur.label}: line ${n} is not one of the format's fields`);
  });
  for (const b of blocks) { while (b.raw.length && !b.raw[b.raw.length - 1].trim()) b.raw.pop(); }
  return { blocks, faults };
}

function sectionText(text, heading) {
  const L = linesOf(text);
  const i = L.findIndex((l) => l.trim() === heading);
  if (i < 0) return null;
  const out = [];
  for (let j = i + 1; j < L.length && !/^#{1,2} /.test(L[j]); j++) out.push(L[j]);
  return out.join('\n').trim();
}

// ---------------------------------------------------------------- shared content rules
// whole: the whole file; above: the file above "## Asks covered"; blocks: parsed page; extra: other prose held to the
// verdict rule (the idea of the structure).
function contentFaults({ whole, above, blocks, extra = '', mode }) {
  const f = [];
  if (DASH.test(whole)) f.push('has an em or en dash, or a double hyphen used as a dash');
  const c = whole.match(CITE); if (c) f.push(`cites his chats or notes (${c[0]}); his messages are brief, never a source`);
  if (AI_PRODUCT.test(above)) f.push('calls Mondai an AI product ("AI product" above Asks covered)');
  if (LAYOUT.test(whole)) f.push('has a Layout: field; layout belongs to a later level');
  const r = statesRule(above); if (r) f.push(`states a rule that every section carries a problem ("${r}")`);
  const verdictText = [
    ...linesOf(whole).filter((l) => /^#{1,6} /.test(l)),
    extra,
    ...blocks.flatMap((b) => Object.entries(b.fields).filter(([k]) => k !== 'Level').map(([, v]) => v)),
  ].join('\n');
  for (const re of VERDICT) { const m = verdictText.match(re); if (m) f.push(`reads as a verdict spine or decision ledger ("${m[0]}")`); }
  for (const b of blocks) for (const k of ['Statement', 'Body', 'Headline']) {
    const m = (b.fields[k] || '').match(QUOTE); if (m) f.push(`${b.label}: ${k} quotes someone (${m[0].slice(0, 40)})`);
  }
  if (!blocks.length) { f.push('has no page sections'); return f; }
  const hero = blocks[0];
  if (hero.label !== 'Hero') f.push(`the first section is "${hero.label}", not Hero`);
  for (const k of HERO_FIELDS) if (!hero.fields[k]) f.push(`Hero: no ${k} line`);
  if (hero.fields.Title !== undefined && hero.fields.Title !== TITLE) f.push(`Hero: Title is "${hero.fields.Title}", not "${TITLE}"`);
  if (hero.fields.Body && sentencesOf(hero.fields.Body).length < 2) f.push('Hero: Body is one line; it is one or two short paragraphs');
  const allowedHero = new Set([...HERO_FIELDS, ...(mode === 'page' ? ['Level'] : [])]);
  for (const k of Object.keys(hero.fields)) if (!allowedHero.has(k)) f.push(`Hero: ${k} does not belong in the hero`);
  const sections = blocks.slice(1);
  if (sections.length < 5) f.push(`has ${sections.length} sections after the hero; a whole page needs at least five`);
  const allowed = new Set([...SECTION_FIELDS, ...(mode === 'page' ? ['Level'] : [])]);
  for (const s of sections) {
    for (const k of SECTION_FIELDS) if (!s.fields[k]) f.push(`${s.label}: no ${k} line`);
    for (const k of Object.keys(s.fields)) if (!allowed.has(k)) f.push(`${s.label}: ${k} does not belong in a section`);
    if ((s.fields.Headline || '').length > 130) f.push(`${s.label}: headline is ${s.fields.Headline.length} characters, over 130`);
    if (s.fields.Body && sentencesOf(s.fields.Body).length < 2) f.push(`${s.label}: Body has fewer than two sentences; a section is a short paragraph at the idea level, never a one line outline`);
    if (PROBLEM_LABEL.test(s.label) || PROBLEM_LABEL.test(s.fields.Eyebrow || '')) f.push(`${s.label}: a section called problem; problems run through the page`);
  }
  for (const s of sections) if (/^none\b/i.test(s.fields.Pressure || '') && !isNone(s.fields.Pressure)) f.push(`${s.label}: Pressure is none plus more words; give a condition or none`);
  const withP = sections.map((s, i) => ({ i, p: s.fields.Pressure })).filter((x) => x.p && !isNone(x.p));
  if (withP.length < 3) f.push(`only ${withP.length} sections carry a pressure; at least three must`);
  else if (!withP.some((x) => x.i >= sections.length / 3)) f.push('every pressure sits in the first third of the sections; problems run through the page');
  if (sections.length >= 5 && withP.length === sections.length) f.push('every section carries a pressure; problems are counted for presence and spread, never one per section');
  return f;
}

// ---------------------------------------------------------------- modes
function structuresMode(files) {
  if (!files.length) return ['structures: name at least one file'];
  const out = [];
  for (const file of files) {
    const t = read(file);
    const name = path.basename(file);
    if (t === null) { out.push(`${name}: cannot be read`); continue; }
    const f = [];
    const first = linesOf(t).find((l) => l.trim());
    if (!/^# Structure [ABC]: \S/.test(first || '')) f.push('first line is not "# Structure <A|B|C>: <label>"');
    const heads = ['## The idea of this structure', '## Built from', '## The page', '## Asks covered'];
    const L = linesOf(t).map((l) => l.trim());
    let last = -1;
    for (const h of heads) {
      const i = L.indexOf(h);
      if (i < 0) f.push(`no "${h}" section`);
      else if (i < last) f.push(`"${h}" is out of order`);
      else last = i;
    }
    const idea = sectionText(t, '## The idea of this structure');
    if (idea !== null) { const n = sentencesOf(idea).length; if (n < 2 || n > 4) f.push(`the idea of this structure is ${n} sentences, not two to four`); }
    const built = sectionText(t, '## Built from'); if (built !== null && !built) f.push('Built from is empty');
    const asks = sectionText(t, '## Asks covered'); if (asks !== null && !/\bA\d+\b/.test(asks)) f.push('Asks covered names no ask id');
    const cut = t.indexOf('\n## Asks covered');
    const above = cut >= 0 ? t.slice(0, cut) : t;
    const { blocks, faults } = parseBlocks(pageRegion(t));
    f.push(...faults, ...contentFaults({ whole: t, above, blocks, extra: idea || '', mode: 'structures' }));
    out.push(...f.map((x) => `${name}: ${x}`));
  }
  return out;
}

function pageMode(file, approvedPath) {
  const t = read(file);
  const name = path.basename(file || 'PAGE.md');
  if (t === null) return [`${name}: cannot be read`];
  const { blocks, faults } = parseBlocks(pageRegion(t));
  const f = [...faults, ...contentFaults({ whole: t, above: t, blocks, mode: 'page' })];
  const approved = read(approvedPath) || '';
  const heads = linesOf(approved).filter((l) => /^## A\d+\b/.test(l)).map((l) => l.toLowerCase());
  for (const b of blocks) {
    const lv = (b.fields.Level || 'idea').toLowerCase();
    if (!['idea', 'words'].includes(lv)) { f.push(`${b.label}: Level "${b.fields.Level}" is not idea or words`); continue; }
    if (lv === 'words') {
      const label = b.label.toLowerCase();
      if (!heads.some((h) => /\bidea\b/.test(h) && h.includes(label))) f.push(`${b.label}: written at the words level but its idea is not in APPROVED.md`);
    }
  }
  return f.map((x) => `${name}: ${x}`);
}

function frozenMode(root) {
  const f = [];
  const approved = read(path.join(root, 'asks/APPROVED.md'));
  if (approved === null) return ['APPROVED.md cannot be read'];
  const tm = approved.match(/^## A\d+ Title\b[^\n]*\n+([^\n]+?)\. /m);
  const title = tm ? tm[1] : null;
  if (!title) f.push('APPROVED.md: no title entry could be read');
  const ci = approved.indexOf('## The core idea\n\n');
  const core = ci >= 0 ? approved.slice(ci + 18).split('\n\n')[0] : null;
  if (!core || core.length < 200) f.push('APPROVED.md: the frozen core idea paragraph could not be read');
  const core2 = read(path.join(root, 'asks/wave1/CORE-2.md'));
  if (core2 === null) f.push('CORE-2.md cannot be read');
  else if (core) {
    const i = core2.indexOf('## The core idea\n\n');
    if (i < 0) f.push('CORE-2.md: no "## The core idea" heading');
    else if (core2.slice(i + 18).split('\n\n')[0] !== core) f.push('CORE-2.md: the core idea paragraph is not byte for byte the frozen text');
  }
  if (title) {
    const main = read(path.join(root, 'design-canvas/project/Main.dc.html'));
    if (main === null) f.push('Main.dc.html cannot be read');
    else {
      const h = main.match(/<h1[^>]*>([^<]*)<\/h1>/);
      if (!h) f.push('Main.dc.html: no h1 holding the title');
      else if (h[1] !== title) f.push(`Main.dc.html: the title reads "${h[1]}", not "${title}"`);
    }
    const w2 = path.join(root, 'asks/wave2');
    const files = fs.existsSync(w2) ? fs.readdirSync(w2).filter((x) => /^structure-.*\.md$/.test(x)).sort() : [];
    const page = path.join(root, 'asks/PAGE.md');
    const targets = files.map((x) => path.join(w2, x)).concat(fs.existsSync(page) ? [page] : []);
    for (const p of targets) {
      const t = read(p);
      const hero = t.match(/^### Hero[ \t]*\n([\s\S]*?)(?=^#{1,3} |(?![\s\S]))/m);
      const line = hero && hero[1].match(/^Title:.*$/m);
      if (!line) f.push(`${path.basename(p)}: no hero Title line`);
      else if (line[0] !== `Title: ${title}`) f.push(`${path.basename(p)}: hero ${line[0]} is not "Title: ${title}"`);
    }
  }
  return f;
}

function marksMode(oldFile, newFile, marksFile) {
  const f = [];
  const o = read(oldFile), n = read(newFile), mj = read(marksFile);
  if (o === null || n === null || mj === null) return ['marks: needs <old PAGE.md> <new PAGE.md> <marks.json>, all readable'];
  let marks;
  try { marks = JSON.parse(mj); } catch (e) { return [`${path.basename(marksFile)}: not valid JSON (${e.message})`]; }
  const items = marks && marks.items;
  if (!items || typeof items !== 'object') return [`${path.basename(marksFile)}: no "items" object`];
  for (const [k, v] of Object.entries(items)) {
    if (!v || !['accept', 'change', 'note', 'reopen'].includes(v.mark)) f.push(`${k}: mark "${v && v.mark}" is not accept, change, note or reopen`);
    if (!v || !Number.isInteger(v.rounds) || v.rounds < 1) f.push(`${k}: no rounds count`);
    else if (v.rounds >= 3) f.push(`${k}: marked in ${v.rounds} rounds; no third draft, it goes to a CAP diagnosis`);
  }
  const lets = (k) => items[k] && ['change', 'note', 'reopen'].includes(items[k].mark);
  const po = parseBlocks(pageRegion(o)).blocks, pn = parseBlocks(pageRegion(n)).blocks;
  for (const [which, bs] of [['old', po], ['new', pn]]) {
    const seen = new Set();
    for (const b of bs) { if (seen.has(b.label)) f.push(`${which} page has two sections called "${b.label}"`); seen.add(b.label); }
  }
  const om = new Map(po.map((b) => [b.label, b])), nm = new Map(pn.map((b) => [b.label, b]));
  for (const [label, ob] of om) {
    const nb = nm.get(label);
    if (!nb) { if (!lets(label)) f.push(`${label}: removed with no mark`); continue; }
    if (ob.raw.join('\n') === nb.raw.join('\n') || lets(label)) continue;
    const keys = new Set([...Object.keys(ob.fields), ...Object.keys(nb.fields)]);
    const changed = [...keys].filter((k) => ob.fields[k] !== nb.fields[k]);
    if (!changed.length) { f.push(`${label}: changed with no mark`); continue; }
    for (const k of changed) if (!lets(`${label} > ${k}`)) f.push(`${label}: ${k} changed with no mark`);
  }
  for (const label of nm.keys()) if (!om.has(label) && !lets(label)) f.push(`${label}: added with no mark`);
  const oo = po.map((b) => b.label).filter((l) => nm.has(l)), no = pn.map((b) => b.label).filter((l) => om.has(l));
  if (oo.join('\u0001') !== no.join('\u0001') && !lets('Order')) f.push('the section order changed with no mark');
  return f;
}

function judgeMode(file, asksDir) {
  const t = read(file);
  const name = path.basename(file || 'JUDGE');
  if (t === null) return [`${name}: cannot be read`];
  const f = [];
  const ledgers = ['ASKS.md', ...(fs.existsSync(asksDir) ? fs.readdirSync(asksDir).filter((x) => /^STANDING-.*\.md$/.test(x)).sort() : [])];
  if (ledgers.length < 2) f.push('no STANDING-*.md ledger found beside ASKS.md');
  for (const l of ledgers) {
    const lt = read(path.join(asksDir, l));
    if (lt === null) { f.push(`${l} cannot be read`); continue; }
    const ids = [...lt.matchAll(/^\|\s*([A-Z]+\d+)\s*\|/gm)].map((m) => m[1]);
    if (!ids.length) f.push(`${l}: no row ids`);
    for (const id of ids) if (!new RegExp(`\\b${id}\\b`).test(t)) f.push(`${name}: skips ${l} row ${id}`);
  }
  const el = read(path.join(asksDir, 'ELEMENTS.md'));
  if (el === null) f.push('ELEMENTS.md cannot be read');
  else {
    const ids = [...el.matchAll(/^\|\s*(E\d+)\s*\|/gm)].map((m) => m[1]);
    if (!ids.length) f.push('ELEMENTS.md: no element ids');
    for (const id of ids) if (!new RegExp(`\\b${id}\\b`).test(t)) f.push(`${name}: skips element ${id}`);
  }
  const v = sectionText(t, '## Verdict');
  if (v === null) f.push(`${name}: no "## Verdict" section`);
  else if (/\bnot ready\b/i.test(v)) f.push(`${name}: the verdict is not ready`);
  else if (!/\bready\b/i.test(v)) f.push(`${name}: the verdict does not say ready`);
  if (DASH.test(t)) f.push(`${name}: has an em or en dash, or a double hyphen used as a dash`);
  return f;
}

// ---------------------------------------------------------------- self test (vaccinate)
const D2 = '-'.repeat(2);
const CLEAN_PAGE_BLOCKS = `### Hero
Title: Design System CS
Meta row: Mondai, design lead, 2026
Statement: A design system that AI can read, interpret and build screens from.
Body: Mondai is a startup that has not launched. Its product is expected to have a design system of its own, so it built one with what it has.
Image: One Mondai screen built by an agent from the library, beside the parts it used.

### Context
Eyebrow: Where Mondai stands
Headline: A startup building the system its product is expected to have, with the resources it has.
Body: Mondai designs one feature after another. The system is how that work stays one product while it grows.
Pressure: a system of its own, built with what it had
Image: The library pages at the start beside the library now.

### Names
Eyebrow: Colour
Headline: Colours are named for the job they do, so whoever builds a screen reaches for a role and not a shade.
Body: The pickers offer only the jobs. A designer and an agent land on the same selected state.
Pressure: a reader that did not exist before
Image: The colour picker showing roles only.

### Components
Eyebrow: Components
Headline: Each component says what it is for.
Body: The description sits on the component itself. It travels with the part into every file.
Pressure: none
Image: A component with its description open.

### Checks
Eyebrow: The standard
Headline: What has to hold on every screen is held by a check, and the rest still comes to me.
Body: A script tests what a script can test. Judgment stays with the person who sets the standard.
Pressure: one person's eye
Image: A check report on a real sprint file.

### At work
Eyebrow: In the sprints
Headline: Screens of real sprints are built from the system and arrive at handoff already following it.
Body: Agents build from the same parts the team uses. Review stays where it counts.
Pressure: none
Image: One screen drawn by a person and one built by an agent.

### Still being built
Eyebrow: What is still open
Headline: The tools keep moving, so the system is kept in one place that can be handed to whatever comes next.
Body: Reach past the design file is still being built. The agent test came back flat, and that is on the page.
Pressure: a field that keeps moving
Image: The parts already described for other tools, and the parts still to come.
`;
const CLEAN_STRUCTURE = `# Structure A: the system walked part by part, each part entering on the condition it answers

## The idea of this structure

The page walks the system the way a reader meets it. Each part enters on a condition of Mondai's situation, and that condition is still true when the part ends. It suits the core because the system is the subject and its quality shows in how the parts relate.

## Built from

Marques, the path drawn once with a chapter per step (REFERENCES.md). His framework page, conditions inside nearly every part (HIS-PATTERN.md). CleverX, captions that state a rule (FRAMING Examples).

## The page

${CLEAN_PAGE_BLOCKS}
## Asks covered

A14: pressures sit in Context, Names, Checks and Still being built. A15: two sections carry none.
`;
const CLEAN_PAGE = `# CS3 page, round 1

${CLEAN_PAGE_BLOCKS.replace('### Context\n', '### Context\nLevel: idea\n').replace('### Names\n', '### Names\nLevel: words\n')}`;
const TEST_APPROVED = `# CS3: what Chadwick has approved (frozen)

## A1 Title (1 Dec)
Design System CS. His keep.

## A5 Idea: Names (checkpoint 3)
The idea of the Names section as approved.
`;

function plant(text, from, to, all = false) {
  if (!text.includes(from)) throw new Error(`selftest plant does not apply: "${from.slice(0, 50)}"`);
  return all ? text.split(from).join(to) : text.replace(from, to);
}
const nineSections = (base) => {
  // nine sections with the only three pressures in the first three
  let t = base.replace(/Pressure: (?!none).*/g, 'Pressure: none');
  t = plant(t, 'Pressure: none\nImage: The library pages', 'Pressure: a system of its own\nImage: The library pages');
  t = plant(t, 'Pressure: none\nImage: The colour picker', 'Pressure: a reader that did not exist before\nImage: The colour picker');
  t = plant(t, 'Pressure: none\nImage: A component with', 'Pressure: one person\'s eye\nImage: A component with');
  const extra = ['Tokens', 'Spacing', 'Handoff'].map((l) => `### ${l}\nEyebrow: ${l}\nHeadline: ${l} follow the same ladder as the rest of the system.\nBody: The step is chosen by the job. The ladder is the same for people and agents.\nPressure: none\nImage: The ${l.toLowerCase()} guide.\n`).join('\n');
  return plant(t, '### Checks\n', extra + '\n### Checks\n');
};

const dropTwo = (c) => plant(plant(c, /### Components[\s\S]*?(?=### Checks)/.exec(c)[0], ''), /### At work[\s\S]*?(?=### Still)/.exec(c)[0], '');

function structurePlants(c) {
  const s = (from, to, all) => plant(c, from, to, all);
  return {
    'hero title changed': [s('Title: Design System CS', 'Title: Design System Case Study'), 'Title'],
    'four sections after the hero': [dropTwo(c), 'at least five'],
    'a section with no Pressure line': [s('Pressure: none\nImage: A component', 'Image: A component'), 'no Pressure'],
    'a section with no Image line': [s('\nImage: The colour picker showing roles only.', ''), 'no Image'],
    'a section with no Eyebrow line': [s('Eyebrow: Components\n', ''), 'no Eyebrow'],
    'headline over 130 characters': [s('Headline: Each component says what it is for.', 'Headline: Each component says what it is for, and the description travels with it into every file, every sprint, every agent run and every review he does.'), 'over 130'],
    'only two pressures': [s('Pressure: one person\'s eye', 'Pressure: none').replace('Pressure: a field that keeps moving', 'Pressure: none'), 'at least three'],
    'every pressure in the first third': [nineSections(c), 'first third'],
    'every section carries a pressure': [s('Pressure: none', 'Pressure: a reader that did not exist before', true), 'one per section'],
    'a stated rule that every section carries one': [s('It suits the core', 'Every section carries a pressure. It suits the core'), 'every section carries'],
    'a Layout field': [s('Image: A component with', 'Layout: two columns\nImage: A component with'), 'Layout'],
    'Call 1 of heading': [s('### Names', '### Call 1 of 5: Names'), 'verdict'],
    'the option I left out': [s('It travels with the part', 'The option I left out was free text. It travels with the part'), 'verdict'],
    'I left that option out': [s('It travels with the part', 'I left that option out. It travels with the part'), 'verdict'],
    'I considered': [s('It travels with the part', 'I considered three ways. It travels with the part'), 'verdict'],
    'after weighing': [s('It travels with the part', 'After weighing it up it stayed. It travels with the part'), 'verdict'],
    'decided': [s('It travels with the part', 'I decided on this. It travels with the part'), 'verdict'],
    'rejected': [s('It travels with the part', 'Free text was rejected. It travels with the part'), 'verdict'],
    'how my thinking moved': [s('It travels with the part', 'This is how my thinking moved. It travels with the part'), 'verdict'],
    'timeline in a headline': [s('Headline: Each component says what it is for.', 'Headline: Each component says what it is for, on a tight timeline.'), 'verdict'],
    'a straight quote in a Body': [s('It travels with the part', 'He said "this is how we name things" once. It travels with the part'), 'quotes'],
    'a curly quote in a Statement': [s('Statement: A design system', 'Statement: “A design system for everyone” is the line. A design system'), 'quotes'],
    'a quote in a Headline': [s('Headline: Each component says what it is for.', 'Headline: “Each component says what it is for.”'), 'quotes'],
    'cites HIS-NOTES': [s('(HIS-PATTERN.md)', '(HIS-NOTES-1DEC.md:4)'), 'cites'],
    'cites a session': [s('(HIS-PATTERN.md)', '(session_01NtNpro)'), 'cites'],
    'cites a source file of his': [s('(HIS-PATTERN.md)', '(source/2026-12-02-message.md)'), 'cites'],
    'cites realign context by line': [s('(HIS-PATTERN.md)', '(realign/CONTEXT.md:12)'), 'cites'],
    'cites QUOTES': [s('(HIS-PATTERN.md)', '(QUOTES.md)'), 'cites'],
    'an em dash': [s('the system is the subject', 'the system — the subject'), 'dash'],
    'an en dash': [s('the system is the subject', 'the system – the subject'), 'dash'],
    'a double hyphen as a dash': [s('the system is the subject', `the system ${D2} the subject`), 'dash'],
    'AI product in a body': [s('Mondai is a startup that has not launched.', 'Mondai is an AI product that has not launched.'), 'AI product'],
    'no Asks covered': [c.slice(0, c.indexOf('## Asks covered')), 'Asks covered'],
    'no The page heading': [s('## The page\n', ''), 'The page'],
    'no Built from heading': [s('## Built from\n', ''), 'Built from'],
    'Asks covered out of order': [s('## Built from\n', '## Asks covered\n\nA14.\n\n## Built from\n').replace(/\n## Asks covered\n\nA14: [^\n]*\n$/, '\n'), 'order'],
    'a bullet in a section': [s('Image: A component with', '- the description\nImage: A component with'), 'bullet'],
    'a section called problem': [s('### Context\nEyebrow: Where Mondai stands', '### The problem\nEyebrow: The problem'), 'called problem'],
    'a one line body': [s('Body: The description sits on the component itself. It travels with the part into every file.', 'Body: Descriptions on components.'), 'one line outline'],
    'wrong first line': [s('# Structure A: the system', '# Structure 1: the system'), 'first line'],
    'idea of six sentences': [s('It suits the core', 'One. Two. Three. Four. It suits the core'), 'two to four'],
    'stray text in a section': [s('Image: A component with its description open.\n', 'Image: A component with its description open.\n\nSome loose words after a blank line.\n'), 'not one of the format'],
    'a pressure of none plus more words': [s('Pressure: none\nImage: A component', 'Pressure: none\nbut also a reader\nImage: A component'), 'none plus'],
  };
}

function pagePlants(c) {
  const s = (from, to, all) => plant(c, from, to, all);
  return {
    'words level with no approved idea': [s('### Context\nLevel: idea', '### Context\nLevel: words'), 'not in APPROVED'],
    'a level that is neither idea nor words': [s('Level: idea', 'Level: final'), 'not idea or words'],
    'hero title changed': [s('Title: Design System CS', 'Title: Design system CS'), 'Title'],
    'four sections': [dropTwo(c), 'at least five'],
    'only two pressures': [s('Pressure: one person\'s eye', 'Pressure: none').replace('Pressure: a field that keeps moving', 'Pressure: none'), 'at least three'],
    'every section carries a pressure': [s('Pressure: none', 'Pressure: one person\'s eye', true), 'one per section'],
    'a quote': [s('It travels with the part', 'He said "this is how we name things" once. It travels with the part'), 'quotes'],
    'a dash': [s('the same selected state', 'the same — selected state'), 'dash'],
    'decided and rejected': [s('It travels with the part', 'I decided this and rejected that. It travels with the part'), 'verdict'],
    'AI product': [s('Mondai is a startup', 'Mondai is an AI product and a startup'), 'AI product'],
    'cites his notes': [s('# CS3 page, round 1', '# CS3 page, round 1 (from HIS-NOTES-1DEC.md)'), 'cites'],
    'a Layout field': [s('Image: A component with', 'Layout: full bleed\nImage: A component with'), 'Layout'],
    'headline over 130': [s('Headline: Each component says what it is for.', 'Headline: ' + 'Each component says what it is for. '.repeat(4).trim()), 'over 130'],
  };
}

function runSelf(args) {
  const r = spawnSync(process.execPath, [SELF, ...args], { encoding: 'utf8' });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}

function selftest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cs3-loop-selftest-'));
  const w = (rel, t) => { const p = path.join(tmp, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); return p; };
  const report = []; let bad = 0;
  const expectFail = (mode, label, args, why) => {
    const r = runSelf(args);
    const ok = r.code !== 0 && !/\b[A-Z]+ OK\b/.test(r.out) && r.out.includes(why);
    if (!ok) { bad++; report.push(`${mode}: planted "${label}" slipped (exit ${r.code}; wanted a FAIL naming "${why}"): ${r.out.trim().split('\n')[0]}`); }
    return ok;
  };
  const expectPass = (mode, label, args, token) => {
    const r = runSelf(args);
    const ok = r.code === 0 && r.out.includes(token);
    if (!ok) { bad++; report.push(`${mode}: clean copy "${label}" did not pass: ${r.out.trim()}`); }
    return ok;
  };
  const tally = {};
  const count = (mode, ok) => { tally[mode] = tally[mode] || [0, 0]; tally[mode][1]++; if (ok) tally[mode][0]++; };

  // structures
  const cleanS = w('s/clean.md', CLEAN_STRUCTURE);
  expectPass('structures', 'clean structure', ['structures', cleanS], 'STRUCTURES OK');
  for (const [label, [t, why]] of Object.entries(structurePlants(CLEAN_STRUCTURE))) {
    const p = w(`s/${label.replace(/\W+/g, '-')}.md`, t);
    count('structures', expectFail('structures', label, ['structures', p], why));
  }
  count('structures', expectFail('structures', 'a clean file beside a planted one', ['structures', cleanS, w('s/two.md', plant(CLEAN_STRUCTURE, 'Title: Design System CS', 'Title: DS CS'))], 'two.md'));

  // page
  const appr = w('p/APPROVED.md', TEST_APPROVED);
  const cleanP = w('p/PAGE.md', CLEAN_PAGE);
  expectPass('page', 'clean page', ['page', cleanP, '--approved', appr], 'PAGE OK');
  for (const [label, [t, why]] of Object.entries(pagePlants(CLEAN_PAGE))) {
    const p = w(`p/${label.replace(/\W+/g, '-')}.md`, t);
    count('page', expectFail('page', label, ['page', p, '--approved', appr], why));
  }
  count('page', expectFail('page', 'words level with APPROVED missing the idea', ['page', cleanP, '--approved', w('p/APPROVED-noidea.md', TEST_APPROVED.replace(/## A5[\s\S]*$/, ''))], 'not in APPROVED'));

  // frozen: the real APPROVED.md, CORE-2.md and Main.dc.html as the clean copy
  const realA = read(path.join(CS_DIR, 'asks/APPROVED.md')), realC = read(path.join(CS_DIR, 'asks/wave1/CORE-2.md')), realM = read(path.join(CS_DIR, 'design-canvas/project/Main.dc.html'));
  if (realA === null || realC === null || realM === null) { bad++; report.push('frozen: the real APPROVED.md, CORE-2.md or Main.dc.html cannot be read for the clean copy'); }
  else {
    const tree = (name, o = {}) => {
      const r = path.join(tmp, 'f', name);
      w(`f/${name}/asks/APPROVED.md`, o.a ?? realA);
      w(`f/${name}/asks/wave1/CORE-2.md`, o.c ?? realC);
      w(`f/${name}/design-canvas/project/Main.dc.html`, o.m ?? realM);
      w(`f/${name}/asks/wave2/structure-a.md`, o.s ?? CLEAN_STRUCTURE);
      if (o.p) w(`f/${name}/asks/PAGE.md`, o.p);
      return r;
    };
    expectPass('frozen', 'real files', ['frozen', '--root', tree('clean', { p: CLEAN_PAGE })], 'FROZEN OK');
    const word = 'AI scalable means that';
    const plants = {
      'one word of the core idea changed in CORE-2': [{ c: plant(realC, word, 'AI scalable means only that') }, 'byte for byte'],
      'a double space in the core idea': [{ c: plant(realC, 'So the system is designed', 'So the system  is designed') }, 'byte for byte'],
      'CORE-2 heading renamed': [{ c: plant(realC, '## The core idea\n', '## Core idea\n') }, 'heading'],
      'canvas title in another case': [{ m: plant(realM, '>Design System CS</h1>', '>Design system CS</h1>') }, 'Main.dc.html'],
      'canvas title removed': [{ m: plant(realM, /<h1[^>]*>Design System CS<\/h1>/.exec(realM)[0], '') }, 'Main.dc.html'],
      'structure hero title changed': [{ s: plant(CLEAN_STRUCTURE, 'Title: Design System CS', 'Title: Design System Case Study') }, 'structure-a.md'],
      'structure hero title with a trailing space': [{ s: plant(CLEAN_STRUCTURE, 'Title: Design System CS', 'Title: Design System CS ') }, 'structure-a.md'],
      'structure with no hero title': [{ s: plant(CLEAN_STRUCTURE, 'Title: Design System CS\n', '') }, 'no hero Title'],
      'PAGE.md hero title changed': [{ p: plant(CLEAN_PAGE, 'Title: Design System CS', 'Title: The design system') }, 'PAGE.md'],
      'APPROVED.md core idea unreadable': [{ a: plant(realA, '## The core idea\n', '## Core\n') }, 'could not be read'],
    };
    for (const [label, [o, why]] of Object.entries(plants)) count('frozen', expectFail('frozen', label, ['frozen', '--root', tree(label.replace(/\W+/g, '-'), o)], why));
  }

  // marks
  const oldP = w('m/old.md', CLEAN_PAGE);
  const newClean = plant(plant(CLEAN_PAGE, 'Body: The pickers offer only the jobs.', 'Body: The pickers offer only those jobs.'), 'Headline: A startup building', 'Headline: A young company building');
  const marksClean = { round: 2, items: { Hero: { mark: 'accept', rounds: 1 }, 'Names > Body': { mark: 'change', rounds: 2 }, Context: { mark: 'note', rounds: 1 } } };
  expectPass('marks', 'only marked items changed', ['marks', oldP, w('m/new-clean.md', newClean), w('m/marks-clean.json', JSON.stringify(marksClean))], 'MARKS OK');
  const mp = {
    'an unmarked section changed': [plant(newClean, 'Review stays where it counts.', 'Review stays where it matters.'), marksClean, 'At work'],
    'a field changed beside the marked one': [plant(newClean, 'Headline: Colours are named', 'Headline: Colours are all named'), marksClean, 'Headline changed'],
    'an accepted section changed': [plant(newClean, 'Meta row: Mondai, design lead, 2026', 'Meta row: Mondai, 2026'), marksClean, 'Hero'],
    'a section removed with no mark': [plant(newClean, /### Components[\s\S]*?(?=### Checks)/.exec(newClean)[0], ''), marksClean, 'removed'],
    'a section added with no mark': [plant(newClean, '### Checks\n', '### Extra\nEyebrow: Extra\nHeadline: An extra part.\nBody: One. Two.\nPressure: none\nImage: x.\n\n### Checks\n'), marksClean, 'added'],
    'sections reordered with no mark': [(() => { const a = /### Components[\s\S]*?(?=### Checks)/.exec(newClean)[0]; return plant(plant(newClean, a, ''), '### At work\n', a + '### At work\n'); })(), marksClean, 'order'],
    'an item in its third round': [newClean, { ...marksClean, items: { ...marksClean.items, 'Names > Body': { mark: 'change', rounds: 3 } } }, 'third draft'],
    'a mark that is not one of the four': [newClean, { ...marksClean, items: { ...marksClean.items, Context: { mark: 'maybe', rounds: 1 } } }, 'not accept'],
    'a marks file that is not JSON': [newClean, '{ round: 2,', 'not valid JSON'],
  };
  for (const [label, [t, m, why]] of Object.entries(mp)) {
    const k = label.replace(/\W+/g, '-');
    count('marks', expectFail('marks', label, ['marks', oldP, w(`m/${k}.md`, t), w(`m/${k}.json`, typeof m === 'string' ? m : JSON.stringify(m))], why));
  }

  // judge
  const ledger = (ids) => '| ID | His ask, short | What it means | From | Owner | Status | Answered in | Sufficient because |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n' + ids.map((id) => `| ${id} | ask | means | S1 | lead | open | | |`).join('\n') + '\n';
  const jdir = path.join(tmp, 'j');
  w('j/ASKS.md', ledger(['A1', 'A2', 'A10']));
  w('j/STANDING-T.md', ledger(['D1', 'D2']));
  w('j/ELEMENTS.md', '| ID | Element | From |\n| --- | --- | --- |\n| E1 | the point | x |\n| E2 | the limits | y |\n');
  const cleanJ = '# Judge\n\nA1 kept. A2 kept. A10 kept. D1 moved forward. D2 kept. E1 present. E2 present.\n\n## Verdict\n\nReady for checkpoint 2.\n';
  expectPass('judge', 'every row and element judged, ready', ['judge', w('j/JUDGE-clean.md', cleanJ), '--asks', jdir], 'JUDGE OK');
  const jp = {
    'skips an ASKS row': [plant(cleanJ, 'A2 kept. ', ''), 'row A2'],
    'names A10 but skips A1': [plant(cleanJ, 'A1 kept. ', ''), 'row A1'],
    'skips a standing ledger row': [plant(cleanJ, 'D1 moved forward. ', ''), 'row D1'],
    'skips an element': [plant(cleanJ, ' E2 present.', ''), 'element E2'],
    'no verdict section': [plant(cleanJ, '## Verdict\n\nReady for checkpoint 2.\n', ''), 'Verdict'],
    'verdict not ready': [plant(cleanJ, 'Ready for checkpoint 2.', 'Not ready: E2 is weakened.'), 'not ready'],
    'verdict without the word ready': [plant(cleanJ, 'Ready for checkpoint 2.', 'It can go to him.'), 'does not say ready'],
    'a dash': [plant(cleanJ, 'D2 kept.', 'D2 kept — fully.'), 'dash'],
  };
  for (const [label, [t, why]] of Object.entries(jp)) count('judge', expectFail('judge', label, ['judge', w(`j/${label.replace(/\W+/g, '-')}.md`, t), '--asks', jdir], why));


  // outline
  const cleanO = w('o/clean.md', CLEAN_OUTLINE);
  const fx = spawnSync('node', [TACTICS_JS, 'fixture', cleanO, path.join(tmp, 'o/TACTICS-clean.md')], { encoding: 'utf8' });
  if (!/FIXTURE WRITTEN/.test(fx.stdout || '')) { bad++; report.push(`outline: could not write the fixture walk: ${(fx.stdout || fx.stderr || '').trim()}`); }
  const cleanT = fs.readFileSync(path.join(tmp, 'o/TACTICS-clean.md'), 'utf8');
  count('outline', expectFail('outline', 'no tactics walk', ['outline', w('o2/clean.md', CLEAN_OUTLINE)], 'no tactics walk'));
  w('o3/TACTICS-clean.md', cleanT);
  count('outline', expectFail('outline', 'a section naming a tactic its walk did not pick', ['outline', w('o3/clean.md', plant(CLEAN_OUTLINE, 'cs-t38 The curse of knowledge', 'cs-t36 Headings that argue'))], 'its walk picked'));
  expectPass('outline', 'clean outline', ['outline', cleanO], 'OUTLINE OK');
  const op = {
    'no argument': [plant(CLEAN_OUTLINE, /^Argument: .*\n/m.exec(CLEAN_OUTLINE)[0], ''), 'no "Argument:"'],
    'argument without the frozen point': [plant(CLEAN_OUTLINE, 'is AI scalable, so its design grows as AI\'s ability grows', 'says what it means'), 'frozen point'],
    'no story line': [plant(CLEAN_OUTLINE, /^Story: .*\n/m.exec(CLEAN_OUTLINE)[0], ''), 'no "Story:"'],
    'no opening line': [plant(CLEAN_OUTLINE, /^Opening: .*\n/m.exec(CLEAN_OUTLINE)[0], ''), 'no "Opening:"'],
    'a fault in the repeatable thing': [plant(CLEAN_OUTLINE, 'the system carries its own meaning, so anyone can build from it without asking', 'Text/Placeholder sat on 213 layers, 2 real'), 'built on a fault'],
    'a fault title': [plant(CLEAN_OUTLINE, '4. Meaning carried in the system', '4. Agents shrank 80 of 145 buttons'), 'built on a fault'],
    'only two problems': [plant(CLEAN_OUTLINE, '; 03 one person\'s eye', ''), 'three or more'],
    'a section with no sources': [plant(CLEAN_OUTLINE, ' Draws on: CORE-2 problem 3; Vercel.', ''), 'no "Draws on:"'],
    'a section drawing only on the core': [plant(CLEAN_OUTLINE, 'Draws on: CORE-2 problem 3; Vercel.', 'Draws on: CORE-2 problem 3; FRAMING.'), 'only on the core'],
    'a section with no tactic': [plant(CLEAN_OUTLINE, ' Tactic: cs-t11 Precision with its derivation.', ''), 'no tactic'],
    'a section with no ask ids': [plant(CLEAN_OUTLINE, ' Asks: E8.', ''), 'no ask ids'],
    'a condition in one slot only': [plant(plant(CLEAN_OUTLINE, '5. Checks and review (condition 03)', '5. Checks and review (condition 02)'), '(conditions 03 and 01)', '(condition 01)'), 'condition 03 appears in'],
    'hero without his authorship': [plant(CLEAN_OUTLINE, 'He designed and built the system (conditions', 'The system exists (conditions'), 'designed and built'],
    'AI credited with the system': [plant(CLEAN_OUTLINE, 'Repeatable thing:', 'Note: Claude built the system.\nRepeatable thing:'), 'credits AI'],
  };
  for (const [label, [t, why]] of Object.entries(op)) count('outline', expectFail('outline', label, ['outline', w(`o/${label.replace(/\W+/g, '-')}.md`, t)], why));

  fs.rmSync(tmp, { recursive: true, force: true });
  for (const [mode, [c, n]] of Object.entries(tally)) console.log(`${mode}: caught ${c} of ${n} planted`);
  for (const r of report) console.log(r);
  if (bad === 0) console.log('SELFTEST OK'); else { console.log(`SELFTEST FAIL: ${bad} slipped or false alarms`); process.exitCode = 1; }
}


// ---------------------------------------------------------------- outline (wave 3, 4 Dec, revised after the first judge)
// The outline is the stage before any copy (wave3/LOOP.md). Front matter: Argument (must carry the frozen point,
// AI scalable), Repeatable thing, Opening, Problems (three or more numbered conditions) and Story. Each section
// says which conditions it carries (they recur, so every condition appears in two or more sections, A15), names its
// tactic (cs-t or re-t id, F2 D11), the ask ids it carries (F12) and what it draws on from the research beyond the
// core. No title or front line is built on a fault (AUDIENCE "what he rejected", F7, F13). The hero credits him
// with designing and building the system and nothing credits AI with creating it (ANSWERS item 17, F9). What it
// cannot test is whether the outline honours his asks; the separate judge file does that (the stage gate needs both).
const RESEARCH = ['REFERENCES', 'NEW-REFERENCES', 'HIS-PATTERN', 'framework', 'Haven', 'Marques', 'CleverX', 'Wise', 'BILL', 'Usborne', 'Vercel', 'Salesforce', 'Atlassian', 'Coinbase', 'CASSI', 'Musterhall', 'Xinran', '1Password', 'IndiGo', 'Gale', 'Kukkasela'];
const FAULT = /\b(shrunk|shrank|broke|broken|faults?|bugs?|mislabel+ed|misnamed|wrong|fix(ed|es)?|failed|only \d+ (of|were)|\d+ real\b|Text\/Placeholder)/i;
function outlineMode(file) {
  const f = [], name = path.basename(file);
  let t; try { t = fs.readFileSync(file, 'utf8'); } catch { return [`${name}: could not be read`]; }
  const front = (k) => { const m = new RegExp(`^${k}: (.+)$`, 'm').exec(t); return m ? m[1] : null; };
  for (const [k, why] of [['Argument', 'what the page argues'], ['Repeatable thing', 'the one thing a reader retells'], ['Opening', 'how the page opens and its stake'], ['Problems', 'the conditions, numbered'], ['Story', 'how the page moves']]) {
    const v = front(k);
    if (!v) f.push(`${name}: no "${k}:" line (${why})`);
    else if (k !== 'Problems' && FAULT.test(v)) f.push(`${name}: the ${k} line is built on a fault ("${v.match(FAULT)[0]}")`);
  }
  const arg = front('Argument');
  if (arg && !/AI scalable/i.test(arg)) f.push(`${name}: the Argument does not carry the frozen point (an AI scalable design system, APPROVED A2)`);
  const probs = [...(front('Problems') || '').matchAll(/\b0(\d)\b/g)].map((m) => '0' + m[1]);
  if (new Set(probs).size < 3) f.push(`${name}: the Problems line numbers ${new Set(probs).size} conditions; set up three or more (01, 02, 03)`);
  const secs = t.split(/^(?=\d+\. )/m).slice(1).map((b) => b.replace(/\n\n[\s\S]*$/, ''));
  if (secs.length < 5) f.push(`${name}: ${secs.length} numbered sections; an outline needs the whole page (5 or more)`);
  const title = (b) => b.replace(/^\d+\.\s*/, '').split(/\.\s/)[0];
  const seen = {};
  secs.forEach((b, i) => {
    const label = `section ${i + 1} (${title(b).slice(0, 40)})`;
    if (FAULT.test(title(b))) f.push(`${name}: ${label} title is built on a fault ("${title(b)}"); a part enters on the condition it answers, never on what broke`);
    if (/next case study/i.test(title(b))) return;
    const d = /Draws on: ([^\n]+)/.exec(b);
    if (!d) f.push(`${name}: ${label} has no "Draws on:" line`);
    else {
      if (d[1].split(/;\s*/).filter((x) => x.trim()).length < 2) f.push(`${name}: ${label} draws on one source; name at least two`);
      if (!RESEARCH.some((r) => d[1].includes(r))) f.push(`${name}: ${label} draws only on the core; name the reference study or shipped page it takes from`);
    }
    if (!/Tactic: [^\n]*\b(cs|re)-t\d+/.test(b)) f.push(`${name}: ${label} names no tactic from the banks (cs-t or re-t id)`);
    if (!/Asks: [^\n]*\b[A-Z]\d+\b/.test(b)) f.push(`${name}: ${label} names no ask ids it carries ("Asks: E1, D8 ...")`);
    for (const m of b.matchAll(/conditions? ((?:0\d(?:,| and| or)? ?)+)/g)) for (const c of m[1].match(/0\d/g)) seen[c] = (seen[c] || 0) + 1;
  });
  const carried = Object.keys(seen).length;
  if (secs.length >= 5 && carried < 3) f.push(`${name}: sections name ${carried} condition(s); each section says which conditions it carries ("condition 02")`);
  for (const c of new Set(probs)) if ((seen[c] || 0) < 2) f.push(`${name}: condition ${c} appears in ${seen[c] || 0} section(s); conditions recur through the page (two or more), never one slot each`);
  if (secs[0] && !/designed and built/i.test(secs[0])) f.push(`${name}: the hero does not say he designed and built the system (ANSWERS.md item 17)`);
  if (/\b(Claude|AI|agents?) (designed|built|created) (the|Mondai's) (design )?system\b/i.test(t)) f.push(`${name}: credits AI with creating the system (ANSWERS.md item 17)`);
  // Tactics (docs/tactics/PROCESS.md, 11 Dec): every unit screens both banks in full, and each section's Tactic: line
  // names exactly what its walk picked. The walk sits beside the outline as TACTICS-<outline file>.
  const walk = path.join(path.dirname(file), `TACTICS-${name}`);
  if (!fs.existsSync(walk)) f.push(`${name}: no tactics walk beside it (TACTICS-${name}); every unit screens both banks first (docs/tactics/PROCESS.md)`);
  else {
    const r = spawnSync('node', [TACTICS_JS, 'check', walk, '--outline', file], { encoding: 'utf8' });
    if (r.status !== 0) for (const l of (r.stdout || r.stderr || 'tactics check failed').trim().split('\n')) f.push(`TACTICS-${name}: ${l.replace(/^FAIL /, '')}`);
  }
  return f;
}
const CLEAN_OUTLINE = `# Outline

Argument: Mondai's design system is AI scalable, so its design grows as AI's ability grows.
Repeatable thing: the system carries its own meaning, so anyone can build from it without asking.
Opening: a startup whose product needs its own design system; he designed and built it.
Problems: 01 a system of its own; 02 a reader that cannot ask; 03 one person's eye.
Story: from Mondai's situation to the system to it at work to what is open.
Tactic: cs-t15 Order by cause.

1. Hero. He designed and built the system (conditions 01 and 02). Tactic: cs-t17 The nut graf. Asks: E1, E3. Draws on: HIS-PATTERN hero; CORE-2.
2. What changed in the field (conditions 02 and 03). Tactic: cs-t15 Order by cause. Asks: E13, D6. Draws on: NEW-REFERENCES problem shapes; HIS-PATTERN context.
3. The system he designed, shown once (condition 01). Tactic: cs-t38 The curse of knowledge. Asks: E7. Draws on: framework foundation; CleverX brand before buttons.
4. Meaning carried in the system (condition 02). Tactic: cs-t11 Precision with its derivation. Asks: E7, F7. Draws on: CORE-2 problem 2; Musterhall.
5. Checks and review (condition 03). Tactic: cs-t27 Put the agent in the sentence. Asks: E8. Draws on: CORE-2 problem 3; Vercel.
6. What's still open (conditions 03 and 01). Tactic: cs-t28 The limitations paragraph. Asks: E14. Draws on: framework ending; CleverX.
7. Next case study card.
`;

// ---------------------------------------------------------------- command
const args = process.argv.slice(2);
const mode = args.shift();
const finish = (faults, ok) => { for (const f of faults) console.log('FAIL ' + f); if (faults.length) process.exitCode = 1; else console.log(ok); };
try {
  if (mode === '--selftest') selftest();
  else if (mode === 'structures') finish(structuresMode(args), 'STRUCTURES OK');
  else if (mode === 'page') { const a = takeOpt(args, '--approved') || path.join(ASKS_DIR, 'APPROVED.md'); finish(args[0] ? pageMode(args[0], a) : ['page: name the PAGE.md file'], 'PAGE OK'); }
  else if (mode === 'frozen') finish(frozenMode(takeOpt(args, '--root') || CS_DIR), 'FROZEN OK');
  else if (mode === 'marks') finish(args.length === 3 ? marksMode(...args) : ['marks: needs <old PAGE.md> <new PAGE.md> <marks.json>'], 'MARKS OK');
  else if (mode === 'outline') finish(args[0] ? outlineMode(args[0]) : ['outline: name the outline file'], 'OUTLINE OK');
  else if (mode === 'judge') { const a = takeOpt(args, '--asks') || ASKS_DIR; finish(args[0] ? judgeMode(args[0], a) : ['judge: name the JUDGE file'], 'JUDGE OK'); }
  else finish(['usage: node loop/check.mjs structures <files...> | page <PAGE.md> | frozen | marks <old> <new> <marks.json> | judge <JUDGE file> | --selftest'], '');
} catch (e) { console.log('FAIL ' + (e && e.message ? e.message : e)); process.exitCode = 1; }
