#!/usr/bin/env node
// Holds docs/tactics/PROCESS.md: every entry of both tactic banks screened for every unit, picks weighed and recorded.
// Node, ES module, no dependencies. Each mode prints one OK line, or FAIL lines, and exits 1 on failure.
//
//   node docs/tactics/tactics.mjs bank                                list both banks as read live from the HTML
//   node docs/tactics/tactics.mjs scaffold <walk.md> <unit>...        start a walk; units: concept | section:<n> | line:<key>:<within>
//   node docs/tactics/tactics.mjs check <walk.md> [--outline <file>]  the walk is complete; with --outline, the outline names the picks
//   node docs/tactics/tactics.mjs fixture <outline> <out>             a synthetic walk for selftests; writes only under the temp folder
//   node docs/tactics/tactics.mjs selftest                            planted faults are caught and a clean walk passes
//
// What a pass proves: the walk is complete and recorded. Not that the picks are good; the blind reader, the reviewer
// and his marks decide that.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SELF = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SELF), '../..');
const BANKS = [['cs', 'docs/about-source/case_study_tactics.html'], ['re', 'docs/about-source/tactics_bank.html']];
const VERDICTS = ['FIT', 'NO', 'RULE', 'LEVEL', 'CHECK', 'CARRY'];
const LEVELS = ['concept', 'section', 'line'];
const DASH = /[–—]|(?:^|[^-])--(?:[^-]|$)/m;
const FIXTURE = /\bfixture reason\b/i;

const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"')
  .replace(/&amp;/g, '&').replace(/&mdash;|&ndash;/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, '').trim();
const norm = (s) => decode(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function loadStanding(root = ROOT) {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'docs/tactics/standing.json'), 'utf8')).rulings || []; } catch { return []; }
}

export function loadBanks(root = ROOT) {
  const out = [];
  for (const [p, f] of BANKS) {
    const t = fs.readFileSync(path.join(root, f), 'utf8');
    for (const m of t.matchAll(/\{id:'(t\d+\w?)',\s*cat:'(\w+)',\s*name:'((?:[^'\\]|\\.)*)'/g)) {
      out.push({ id: `${p}-${m[1]}`, bank: p, cat: m[2], name: decode(m[3].replace(/\\'/g, "'")) });
    }
  }
  return out;
}

// ---------------------------------------------------------------- parse
function parseWalk(text) {
  const L = text.replace(/\r/g, '').split('\n');
  const head = {}, units = [], anti = [];
  let unit = null, part = null, inAnti = false;
  for (const raw of L) {
    const l = raw.trimEnd();
    let m;
    if ((m = l.match(/^## Unit: (.+)$/))) { unit = { key: m[1].trim(), fields: {}, screen: [], weigh: [], pick: {}, weighNote: '' }; units.push(unit); part = null; inAnti = false; continue; }
    if (/^## Anti pass\s*$/.test(l)) { inAnti = true; unit = null; continue; }
    if (/^## /.test(l)) { unit = null; inAnti = false; continue; }
    if (inAnti) { if ((m = l.match(/^- ((?:cs|re)-t\d+\w?) ([^:]+): (.*)$/))) anti.push({ id: m[1], name: m[2], body: m[3] }); continue; }
    if (!unit) { if ((m = l.match(/^(Reader|Asks|Case study|Stage): (.*)$/))) head[m[1]] = m[2].trim(); continue; }
    if ((m = l.match(/^### (Screen|Weigh|Pick)\s*$/))) { part = m[1]; continue; }
    if (!part) { if ((m = l.match(/^(Level|Section|Within|Job): (.*)$/))) unit.fields[m[1]] = m[2].trim(); continue; }
    if (part === 'Screen' && (m = l.match(/^- ((?:cs|re)-t\d+\w?) ([^:]+):\s*(.*)$/))) {
      const v = m[3].match(/^([A-Z]+)\b[.:]?\s*(.*)$/);
      unit.screen.push({ id: m[1], name: m[2], verdict: v ? v[1] : '', reason: v ? v[2].trim() : m[3].trim() });
    } else if (part === 'Weigh') {
      if ((m = l.match(/^- ((?:cs|re)-t\d+\w?)[^:]*:\s*(.*)$/))) unit.weigh.push({ id: m[1], body: m[2] });
      else if ((m = l.match(/^Only one fits: (.*)$/))) unit.weighNote = m[1].trim();
      else if (l.trim() && unit.weigh.length) unit.weigh[unit.weigh.length - 1].body += ' ' + l.trim();
    } else if (part === 'Pick' && (m = l.match(/^(Pick|Support|Why it's here|Reader|Asks|Plain|Risk|Runner up|Blind reader|Resolved): (.*)$/))) {
      unit.pick[m[1]] = m[2].trim(); unit._last = m[1];
    } else if (part === 'Pick' && l.trim() && unit._last) unit.pick[unit._last] += ' ' + l.trim();
  }
  return { head, units, anti };
}

const idOf = (s) => ((s || '').match(/\b(?:cs|re)-t\d+\w?\b/) || [])[0] || null;
const words = (s) => (s || '').split(/\s+/).filter(Boolean).length;

// ---------------------------------------------------------------- check
export function checkWalk(file, { outline = null, root = ROOT } = {}) {
  const f = [], name = path.basename(file);
  let text; try { text = fs.readFileSync(file, 'utf8'); } catch { return [`${name}: could not be read`]; }
  const bank = loadBanks(root);
  const byId = new Map(bank.map((b) => [b.id, b]));
  const standing = new Map(loadStanding(root).map((r) => [r.id, r]));
  if (bank.length < 90) f.push(`banks read ${bank.length} entries; expected both banks in full`);
  if (FIXTURE.test(text) && !path.resolve(file).startsWith(fs.realpathSync(os.tmpdir())) && !path.resolve(file).startsWith(os.tmpdir())) f.push(`${name}: holds fixture reasons; a fixture walk is for selftests only`);
  if (DASH.test(text)) f.push(`${name}: has an em or en dash, or a double hyphen used as a dash`);
  const { head, units, anti } = parseWalk(text);
  if (!head.Reader) f.push(`${name}: no "Reader:" line naming the reader file`);
  else if (!fs.existsSync(path.resolve(root, head.Reader.split(/[ ;,]/)[0]))) f.push(`${name}: the reader file ${head.Reader} does not exist`);
  if (!head.Asks) f.push(`${name}: no "Asks:" line naming his asks`);
  const askDirs = [...new Set([...(head.Asks || '').matchAll(/[\w./-]+\/[\w.-]+\.\w+/g)].map((m) => path.resolve(root, path.dirname(m[0]))))];
  if (!units.length) f.push(`${name}: no "## Unit:" sections`);
  const keys = new Map();
  for (const u of units) {
    const U = `unit ${u.key}`;
    if (keys.has(u.key)) f.push(`${U}: given twice`);
    keys.set(u.key, u);
    const lvl = u.fields.Level;
    if (!LEVELS.includes(lvl)) f.push(`${U}: Level is "${lvl || ''}"; one of ${LEVELS.join(', ')}`);
    if (lvl === 'section' && !/^\d+$/.test(u.fields.Section || '')) f.push(`${U}: a section unit needs "Section: <number>" from the outline`);
    let parent = null;
    if (lvl === 'line') {
      parent = keys.get(u.fields.Within || '');
      if (!parent) f.push(`${U}: a line unit needs "Within: <unit key>" naming a unit walked above it`);
    }
    if (words(u.fields.Job) < 6) f.push(`${U}: no "Job:" sentence (what the unit must do for the reader)`);

    // screen
    const seen = new Map();
    for (const s of u.screen) seen.set(s.id, (seen.get(s.id) || 0) + 1);
    for (const b of bank) if (seen.get(b.id) !== 1) f.push(`${U}: ${b.id} ${b.name} is screened ${seen.get(b.id) || 0} times; every entry once`);
    const reasons = new Map();
    for (const s of u.screen) {
      const b = byId.get(s.id);
      if (!b) { f.push(`${U}: ${s.id} is not a bank entry`); continue; }
      if (norm(s.name) !== norm(b.name)) f.push(`${U}: ${s.id} is named "${s.name}", the bank says "${b.name}"`);
      if (!VERDICTS.includes(s.verdict)) { f.push(`${U}: ${s.id} has no verdict (${VERDICTS.join(', ')})`); continue; }
      if (b.cat === 'anti' && !['CHECK', 'CARRY'].includes(s.verdict)) f.push(`${U}: ${s.id} is an anti entry; its verdict is CHECK, never ${s.verdict}`);
      if (s.verdict === 'CHECK' && b.cat !== 'anti') f.push(`${U}: ${s.id} is not an anti entry; CHECK is for anti entries only`);
      if (s.verdict === 'CARRY') {
        if (lvl !== 'line' || !parent) f.push(`${U}: ${s.id} CARRY is for line units only`);
        else { const pv = parent.screen.find((x) => x.id === s.id); if (!pv || !(['NO', 'RULE', 'CHECK', 'CARRY'].includes(pv.verdict) || (pv.verdict === 'LEVEL' && /^(concept|section)\b/i.test(pv.reason)))) f.push(`${U}: ${s.id} CARRY, but ${parent.key} ruled it ${pv ? pv.verdict : 'nothing'}; weigh it fresh here`); }
        continue;
      }
      const need = s.verdict === 'CHECK' ? 2 : 4;
      if (words(s.reason) < need) f.push(`${U}: ${s.id} ${s.verdict} has no reason (${need} words or more)`);
      if (s.verdict === 'RULE') { const rf = (s.reason.match(/[\w./-]+\.(?:md|mjs|html|json)\b/) || [])[0]; if (!rf) f.push(`${U}: ${s.id} RULE names no file the rule lives in`); else if (![root, path.dirname(file), ...askDirs].some((d) => fs.existsSync(path.resolve(d, rf)))) f.push(`${U}: ${s.id} RULE cites ${rf}, which does not exist (give its path from the repo root)`); }
      const st = standing.get(s.id);
      if (st && s.verdict !== 'RULE' && !(/\boverrides standing ruling\b/i.test(s.reason) && words(s.reason.split(/overrides standing ruling/i)[1]) >= 8)) f.push(`${U}: ${s.id} has a standing ruling (${st.file}: ${st.rule}); rule it RULE, or write "overrides standing ruling" and what changed`);
      if (s.verdict === 'LEVEL') { const ln = (s.reason.match(/^(concept|section|line)\b/i) || [])[1]; if (!ln) f.push(`${U}: ${s.id} LEVEL names no level (start the reason with concept, section or line)`); else if (ln.toLowerCase() === lvl) f.push(`${U}: ${s.id} LEVEL names this unit's own level`); }
      if (['NO', 'RULE', 'LEVEL'].includes(s.verdict)) { const k = norm(s.reason); reasons.set(k, (reasons.get(k) || 0) + 1); }
    }
    for (const [r, n] of reasons) if (n > 3) f.push(`${U}: one reason is pasted across ${n} entries ("${r.slice(0, 50)}"); give each entry its own`);

    // weigh
    const fits = u.screen.filter((s) => s.verdict === 'FIT').map((s) => s.id);
    const weighed = new Set(u.weigh.map((w) => w.id));
    for (const id of fits) if (!weighed.has(id)) f.push(`${U}: ${id} is FIT but not weighed`);
    for (const w of u.weigh) {
      if (!fits.includes(w.id)) f.push(`${U}: ${w.id} is weighed but not screened FIT`);
      const fh = w.body.split(/Fails here if:/i);
      if (fh.length < 2 || words(fh[1]) < 4) f.push(`${U}: ${w.id} weigh has no "Fails here if:" applied to this unit`);
      if (words(fh[0]) < 5) f.push(`${U}: ${w.id} weigh does not say what it would do here`);
    }
    if (fits.length < 2 && words(u.weighNote) < 6) f.push(`${U}: ${fits.length} FIT; weigh two or more, or say why only one fits ("Only one fits: ...")`);

    // pick
    const p = u.pick;
    const pick = idOf(p.Pick), none = /^none\b/i.test(p.Pick || '');
    if (!p.Pick) f.push(`${U}: no "Pick:"`);
    else if (!none && !pick) f.push(`${U}: Pick names no bank id`);
    else if (pick && !fits.includes(pick)) f.push(`${U}: the pick ${pick} was not screened FIT`);
    const sup = idOf(p.Support);
    if (p.Support === undefined) f.push(`${U}: no "Support:" (an id, or none)`);
    else if (sup && (!fits.includes(sup) || sup === pick)) f.push(`${U}: the support ${sup} must be a different FIT entry`);
    for (const k of ["Why it's here", 'Reader', 'Plain', 'Runner up']) if (words(p[k]) < 5) f.push(`${U}: no "${k}:" (five words or more)`);
    if (!none) {
      if (!/\b[A-Z]{1,2}\d+\b/.test(p.Asks || '')) f.push(`${U}: "Asks:" names no ask ids`);
      if (!p.Risk || !/Guard:/i.test(p.Risk) || words(p.Risk.split(/Guard:/i)[0]) < 5 || words(p.Risk.split(/Guard:/i)[1]) < 4) f.push(`${U}: "Risk:" must apply the failure line here, then "Guard:" what stops it`);
    }
    const ru = idOf(p['Runner up']);
    if (p['Runner up'] && (!ru || !fits.includes(ru) || ru === pick)) f.push(`${U}: the runner up must be another FIT entry`);
    if (ru && sup && ru === sup) f.push(`${U}: the runner up is also the support; the runner up is the move that lost`);
    if (!none) {
      const br = (p['Blind reader'] || '').match(/A ((?:cs|re)-t\d+\w?),? B ((?:cs|re)-t\d+\w?);? chose ((?:cs|re)-t\d+\w?)\.?\s*(.*)$/);
      if (!br) f.push(`${U}: no "Blind reader: A <id>, B <id>; chose <id>. <reason>"`);
      else {
        const pair = new Set([br[1], br[2]]);
        if (!(pair.has(pick) && pair.has(ru) && pair.size === 2)) f.push(`${U}: the blind reader was not shown the pick and the runner up`);
        if (!pair.has(br[3])) f.push(`${U}: the blind reader chose ${br[3]}, which it was not shown`);
        if (words(br[4]) < 4) f.push(`${U}: the blind reader's reason is missing`);
        if (br[3] !== pick && words(p.Resolved) < 6) f.push(`${U}: the blind reader chose ${br[3]} over the pick; "Resolved:" says why the pick stands or the pick changes`);
      }
    }
  }

  // anti pass
  const antiIds = bank.filter((b) => b.cat === 'anti').map((b) => b.id);
  const aseen = new Map();
  for (const a of anti) aseen.set(a.id, (aseen.get(a.id) || 0) + 1);
  for (const id of antiIds) if (aseen.get(id) !== 1) f.push(`anti pass: ${id} is read ${aseen.get(id) || 0} times; every anti entry once`);
  for (const a of anti) {
    if (!antiIds.includes(a.id)) f.push(`anti pass: ${a.id} is not an anti entry`);
    const m = a.body.match(/^(CLEAR|HIT)\b[.:]?\s*(.*)$/);
    if (!m) f.push(`anti pass: ${a.id} is not CLEAR or HIT`);
    else if (m[1] === 'HIT' && !/Fix:\s*\S+(\s+\S+){3,}/.test(m[2])) f.push(`anti pass: ${a.id} HIT has no "Fix:"`);
    else if (words(m[2]) < 4) f.push(`anti pass: ${a.id} ${m[1]} has no reason`);
  }

  // outline
  if (outline) {
    let o; try { o = fs.readFileSync(outline, 'utf8'); } catch { f.push(`outline ${outline} could not be read`); return f; }
    const parts = o.split(/^(?=\d+\. )/m);
    const front = parts[0], secs = parts.slice(1).map((b) => b.replace(/\n\n[\s\S]*$/, ''));
    const picked = (u) => [idOf(u.pick.Pick), idOf(u.pick.Support)].filter(Boolean).sort().join(' ');
    const concept = units.filter((u) => u.fields.Level === 'concept');
    if (concept.length !== 1) f.push(`${name}: ${concept.length} concept units; the outline needs one`);
    else {
      const t = (front.match(/^Tactic: (.*)$/m) || [])[1] || '';
      const ids = [...t.matchAll(/\b(?:cs|re)-t\d+\w?\b/g)].map((m) => m[0]).sort().join(' ');
      if (ids !== picked(concept[0])) f.push(`outline front matter "Tactic:" names [${ids}], the concept walk picked [${picked(concept[0])}]`);
    }
    secs.forEach((b, i) => {
      const n = String(i + 1);
      if (/next case study/i.test(b.split(/\.\s/)[1] || b)) return;
      const u = units.find((x) => x.fields.Level === 'section' && x.fields.Section === n);
      if (!u) { f.push(`outline section ${n} has no section unit in the walk`); return; }
      const t = (b.match(/Tactic: ([^\n]*?)(?:\. Asks:|$)/m) || [])[1] || '';
      const ids = [...t.matchAll(/\b(?:cs|re)-t\d+\w?\b/g)].map((m) => m[0]).sort().join(' ');
      if (ids !== picked(u)) f.push(`outline section ${n} names [${ids}], its walk picked [${picked(u)}]`);
    });
  }
  return f;
}

// ---------------------------------------------------------------- scaffold
function scaffold(out, specs) {
  if (fs.existsSync(out)) return [`${out} exists; scaffold never overwrites a walk`];
  const bank = loadBanks();
  const L = ['# Tactics walk: <case study>, <stage>', '', 'Reader: <path to the reader file>', 'Asks: <paths to his ask ledgers>', ''];
  for (const s of specs) {
    const [lvl, a, b] = s.split(':');
    if (!LEVELS.includes(lvl)) return [`unit "${s}": concept | section:<n> | line:<key>:<within>`];
    const key = lvl === 'concept' ? 'concept' : lvl === 'section' ? `section ${a}` : a;
    L.push(`## Unit: ${key}`, `Level: ${lvl}`);
    if (lvl === 'section') L.push(`Section: ${a}`);
    if (lvl === 'line') L.push(`Within: ${b && /^\d+$/.test(b) ? 'section ' + b : b}`);
    L.push('Job: ', '', '### Screen', ...bank.map((e) => { const st = loadStanding().find((r) => r.id === e.id); return `- ${e.id} ${e.name}: ${e.cat === 'anti' ? 'CHECK ' : st ? `RULE ${st.file}: ${st.rule}` : ''}`; }), '', '### Weigh', '', '### Pick',
      'Pick: ', 'Support: ', "Why it's here: ", 'Reader: ', 'Asks: ', 'Plain: ', 'Risk: ', 'Runner up: ', 'Blind reader: ', '');
  }
  L.push('## Anti pass', ...bank.filter((e) => e.cat === 'anti').map((e) => `- ${e.id} ${e.name}: `), '');
  fs.writeFileSync(out, L.join('\n'));
  return [];
}

// ---------------------------------------------------------------- fixture (selftests only)
function fixtureWalk(outlineText) {
  const bank = loadBanks();
  const parts = outlineText.split(/^(?=\d+\. )/m);
  const ft = [...((parts[0].match(/^Tactic: (.*)$/m) || [])[1] || '').matchAll(/\b(?:cs|re)-t\d+\w?\b/g)].map((m) => m[0]);
  const units = [['concept', 'concept', null, ft]];
  parts.slice(1).forEach((b, i) => {
    if (/next case study/i.test(b)) return;
    const t = (b.match(/Tactic: ([^\n]*?)(?:\. Asks:|$)/m) || [])[1] || '';
    units.push([`section ${i + 1}`, 'section', String(i + 1), [...t.matchAll(/\b(?:cs|re)-t\d+\w?\b/g)].map((m) => m[0])]);
  });
  const L = ['# Tactics walk: fixture', '', 'Reader: docs/tactics/PROCESS.md', 'Asks: fixture ledger', ''];
  for (const [key, lvl, sec, ids] of units) {
    const pick = ids[0], sup = ids[1] || null;
    const ru = bank.find((e) => e.cat !== 'anti' && !ids.includes(e.id)).id;
    const fit = new Set([pick, sup, ru].filter(Boolean));
    L.push(`## Unit: ${key}`, `Level: ${lvl}`, ...(sec ? [`Section: ${sec}`] : []), `Job: fixture reason, the job of ${key} for the reader.`, '', '### Screen');
    const stand = new Map(loadStanding().map((r) => [r.id, r]));
    for (const e of bank) L.push(`- ${e.id} ${e.name}: ${e.cat === 'anti' ? `CHECK fixture reason ${e.id}` : fit.has(e.id) ? `FIT fixture reason ${e.id} for ${key}` : stand.has(e.id) ? `RULE ${stand.get(e.id).file} fixture reason ${e.id}` : `NO fixture reason ${e.id} for ${key}`}`);
    L.push('', '### Weigh', ...[...fit].map((id) => `- ${id}: fixture reason, what ${id} does in ${key}. Fails here if: fixture reason for ${id} here.`), '', '### Pick',
      `Pick: ${pick}`, `Support: ${sup || 'none'}`, `Why it's here: fixture reason why ${pick} sits here.`, 'Reader: fixture reason, what the reader gets.',
      'Asks: E1', 'Plain: fixture reason it beats plain writing.', 'Risk: fixture reason how it fails here. Guard: fixture reason the guard.',
      `Runner up: ${ru} fixture reason it lost here.`, `Blind reader: A ${ru}, B ${pick}; chose ${pick}. fixture reason for the choice.`, '');
  }
  L.push('## Anti pass', ...bank.filter((e) => e.cat === 'anti').map((e) => `- ${e.id} ${e.name}: CLEAR fixture reason ${e.id} read.`), '');
  return L.join('\n');
}

// ---------------------------------------------------------------- selftest
function selftest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tactics-'));
  const outline = `# Outline\n\nArgument: x.\nTactic: cs-t15 Order by cause\n\n1. Hero. Tactic: cs-t17 The nut graf with cs-t25 Steal the thunder. Asks: E1.\n2. Situation. Tactic: re-t37 Show the artifact. Asks: E2.\n3. Next case study card.\n`;
  const op = path.join(tmp, 'OUTLINE.md'); fs.writeFileSync(op, outline);
  let clean = fixtureWalk(outline);
  // a line unit under section 1, carrying the section's NO verdicts
  const bank = loadBanks();
  const s1 = clean.split('## Unit: section 1')[1].split('## Unit:')[0];
  const lineUnit = ['## Unit: hero statement', 'Level: line', 'Within: section 1', 'Job: fixture reason, the statement a skimmer reads first.', '', '### Screen',
    ...bank.map((e) => { const m = s1.match(new RegExp(`^- ${e.id} [^:]+: (FIT|NO|CHECK|RULE)`, 'm')); return `- ${e.id} ${e.name}: ${m[1] !== 'FIT' ? 'CARRY' : ['cs-t17', 'cs-t25'].includes(e.id) ? `FIT fixture reason ${e.id} line` : `NO fixture reason ${e.id} in the line`}`; }),
    '', '### Weigh', '- cs-t17: fixture reason, what it does in the line. Fails here if: fixture reason line failure.',
    '- cs-t25: fixture reason, what it does in the line. Fails here if: fixture reason line failure.', '', '### Pick',
    'Pick: cs-t17', 'Support: none', "Why it's here: fixture reason why it sits in the line.", 'Reader: fixture reason, what the reader gets.', 'Asks: E1',
    'Plain: fixture reason it beats plain writing.', 'Risk: fixture reason how it fails here. Guard: fixture reason the guard.',
    'Runner up: cs-t25 fixture reason it lost here.', 'Blind reader: A cs-t25, B cs-t17; chose cs-t17. fixture reason for the choice.', ''].join('\n');
  clean = clean.replace('## Anti pass', lineUnit + '\n## Anti pass');
  const w = (n, t) => { const p = path.join(tmp, n); fs.writeFileSync(p, t); return p; };
  const plant = (t, a, b) => { if (a instanceof RegExp && !a.test(t)) throw new Error(`selftest: cannot plant, ${a} not found`); if (!(a instanceof RegExp) && !t.includes(a)) throw new Error(`selftest: cannot plant, "${a}" not found`); return t.replace(a, b); };
  let bad = 0, caught = 0;
  const r0 = checkWalk(w('clean.md', clean), { outline: op });
  if (r0.length) { bad++; console.log('FALSE ALARM on the clean walk:\n  ' + r0.join('\n  ')); } else console.log('ok  clean walk passes');
  const s2 = '## Unit: section 2';
  const cases = {
    'an entry dropped': [plant(clean, /^- re-t09 [^\n]*\n/m, ''), 'screened 0 times'],
    'an entry doubled': [plant(clean, /^(- cs-t21 [^\n]*\n)/m, '$1$1'), 'screened 2 times'],
    'a wrong name for an id': [plant(clean, /^- cs-t02 State the warrant:/m, '- cs-t02 The deep issue:'), 'the bank says'],
    'no verdict': [plant(clean, /^(- cs-t05 [^:]+: )NO /m, '$1MAYBE '), 'no verdict'],
    'an anti entry ruled FIT': [plant(clean, /^(- cs-t44 [^:]+: )CHECK/m, '$1FIT'), 'anti entry'],
    'CHECK on a move': [plant(clean, /^(- cs-t05 [^:]+: )NO/m, '$1CHECK'), 'CHECK is for anti'],
    'a reason missing': [plant(clean, /^(- cs-t06 [^:]+: NO) [^\n]*/m, '$1'), 'no reason'],
    'a reason pasted across entries': [clean.replace(/^(- (?:cs-t0[5-9]) [^:]+: NO) [^\n]*/gm, '$1 does not fit this unit at all'), 'pasted across'],
    'RULE with no file': [plant(clean, /^(- cs-t07 [^:]+: )NO [^\n]*/m, '$1RULE his rules forbid this move here'), 'names no file'],
    'LEVEL with no level': [plant(clean, /^(- cs-t08 [^:]+: )NO [^\n]*/m, '$1LEVEL works better somewhere else entirely'), 'names no level'],
    'LEVEL naming its own level': [plant(clean, /^(- cs-t08 [^:]+: )NO [^\n]*/m, '$1LEVEL concept, the move shapes the whole page'), "own level"],
    'LEVEL not starting with its level': [plant(clean, /^(- cs-t08 [^:]+: )NO [^\n]*/m, '$1LEVEL it belongs at the line level instead'), 'start the reason'],
    'RULE citing a file that does not exist': [plant(clean, /^(- cs-t07 [^:]+: )NO [^\n]*/m, '$1RULE docs/nowhere/RULES.md forbids this move here'), 'does not exist'],
    'a standing ruling ignored': [plant(clean, /^(- cs-t36 [^:]+: )RULE [^\n]*/m, '$1NO it does not suit this section at all'), 'standing ruling'],
    'runner up equal to the support': [plant(clean, /(## Unit: section 1[\s\S]*?^Runner up: )cs-t01 /m, '$1cs-t25 '), 'also the support'],
    'a FIT not weighed': [plant(clean, /^(- cs-t09 [^:]+: )NO/m, '$1FIT'), 'not weighed'],
    'a weigh with no failure applied': [plant(clean, 'Fails here if: fixture reason for cs-t17 here.', 'Nothing.'), 'Fails here if'],
    'a pick not screened FIT': [plant(clean, 'Pick: cs-t15', 'Pick: cs-t02'), 'not screened FIT'],
    'no plain line': [plant(clean, /^Plain: [^\n]*\n/m, ''), '"Plain:"'],
    'risk without a guard': [plant(clean, /^Risk: fixture reason how it fails here\. Guard: fixture reason the guard\./m, 'Risk: fixture reason how it fails here and more.'), 'Guard:'],
    'runner up equal to the pick': [plant(clean, /^Runner up: \S+/m, 'Runner up: cs-t15'), 'runner up must be'],
    'no ask ids': [plant(clean, /^Asks: E1$/m, 'Asks: the ones it carries'), 'names no ask ids'],
    'no blind reader': [plant(clean, /^Blind reader: [^\n]*\n/m, ''), 'Blind reader'],
    'blind reader shown the wrong pair': [plant(clean, /^Blind reader: A (\S+), B cs-t15;/m, 'Blind reader: A cs-t03, B cs-t15;'), 'not shown the pick'],
    'blind reader disagrees, unresolved': [plant(clean, /^(Blind reader: A (\S+), B cs-t15; chose )cs-t15/m, '$1$2'), 'Resolved:'],
    'CARRY where the section weighed it': [plant(clean, /(## Unit: hero statement[\s\S]*?^- cs-t25 [^:]+: )FIT[^\n]*/m, '$1CARRY'), 'weigh it fresh'],
    'CARRY in a section unit': [plant(clean, /^(- cs-t10 [^:]+: )NO [^\n]*/m, '$1CARRY'), 'line units only'],
    'a line unit with no parent': [plant(clean, 'Within: section 1', 'Within: section 9'), 'Within:'],
    'anti pass missing an entry': [plant(clean, /^(## Anti pass[\s\S]*?)- cs-t46 [^\n]*\n/m, '$1'), 'read 0 times'],
    'anti HIT with no fix': [plant(clean, /^- cs-t42 ([^:]+): CLEAR [^\n]*/m, '- cs-t42 $1: HIT section 2, the image beside the number.'), 'no "Fix:"'],
    'a dash': [plant(clean, 'fixture reason, what the reader gets.', 'fixture reason — what the reader gets.'), 'dash'],
    'a fixture walk outside the temp folder': [null, 'fixture reasons'],
    'outline section naming another tactic': [null, 'names [re-t18]'],
    'outline concept line missing': [null, 'front matter'],
    'outline section with no unit': [null, 'no section unit'],
  };
  for (const [label, [t, why]] of Object.entries(cases)) {
    let res;
    if (label === 'a fixture walk outside the temp folder') { const p = path.join(ROOT, 'docs/tactics/.selftest-walk.md'); fs.writeFileSync(p, clean); res = checkWalk(p); fs.rmSync(p); }
    else if (label === 'outline section naming another tactic') res = checkWalk(w('o1.md', clean), { outline: w('O1.md', outline.replace('re-t37 Show the artifact', 're-t18 Zeigarnik')) });
    else if (label === 'outline concept line missing') res = checkWalk(w('o2.md', clean), { outline: w('O2.md', outline.replace(/^Tactic: .*\n/m, '')) });
    else if (label === 'outline section with no unit') res = checkWalk(w('o3.md', clean.replace(s2, '## Unit: section 7').replace('Section: 2', 'Section: 7')), { outline: op });
    else res = checkWalk(w(`${label.replace(/\W+/g, '-')}.md`, t), { outline: op });
    if (res.some((x) => x.includes(why))) { caught++; console.log(`ok  caught: ${label}`); }
    else { bad++; console.log(`SLIPPED: ${label} (wanted "${why}")\n  ${res.slice(0, 3).join('\n  ')}`); }
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`caught ${caught} of ${Object.keys(cases).length} planted`);
  if (bad) { console.log(`SELFTEST FAIL: ${bad}`); process.exitCode = 1; } else console.log('TACTICS SELFTEST OK');
}

// ---------------------------------------------------------------- command
if (process.argv[1] && path.resolve(process.argv[1]) === SELF) {
  const args = process.argv.slice(2);
  const mode = args.shift();
  const opt = (k) => { const i = args.indexOf(k); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const finish = (faults, ok) => { for (const x of faults) console.log('FAIL ' + x); if (faults.length) process.exitCode = 1; else console.log(ok); };
  try {
    if (mode === 'bank') { for (const b of loadBanks()) console.log(`${b.id}\t${b.cat}\t${b.name}`); }
    else if (mode === 'check') { const o = opt('--outline'); finish(args[0] ? checkWalk(args[0], { outline: o }) : ['check: name the walk file'], 'TACTICS OK'); }
    else if (mode === 'scaffold') finish(args.length >= 2 ? scaffold(args[0], args.slice(1)) : ['scaffold: <walk.md> <unit>...'], `SCAFFOLD WRITTEN ${args[0]}`);
    else if (mode === 'fixture') {
      const out = path.resolve(args[1] || '');
      if (!out.startsWith(os.tmpdir()) && !out.startsWith(fs.realpathSync(os.tmpdir()))) finish(['fixture: writes only under the temp folder; a fixture is never a real walk'], '');
      else { fs.writeFileSync(out, fixtureWalk(fs.readFileSync(args[0], 'utf8'))); console.log('FIXTURE WRITTEN'); }
    }
    else if (mode === 'selftest') selftest();
    else finish(['usage: node docs/tactics/tactics.mjs bank | scaffold <walk.md> <unit>... | check <walk.md> [--outline <file>] | selftest'], '');
  } catch (e) { console.log('FAIL ' + (e && e.message ? e.message : e)); process.exitCode = 1; }
}
