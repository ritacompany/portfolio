#!/usr/bin/env node
// PreToolUse guard for case study canvases (his ask, 1 Dec: "do it properly with the proper harness and checks so we
// have this problem not happening again"). A publish to a Claude Design canvas whose title names a case study is
// refused (exit 2, reasons on stderr) unless:
//   1. the case-study-canvas skill was loaded (or its SKILL.md read in full) in this session since it started or last compacted;
//   2. the canvas holds only the Master artboard and the versions of one block ("<Block> · A" to "· C");
//   3. every artboard sent keeps his block anatomy: no capitals except numbered sub point labels ("01. Progress"),
//      headlines (40px) at exactly three lines at their width;
//   7. three cold readers passed the exact words of the version being sent (his 23 Dec: "why would you skip the reader check?");
//   8. the block has a brief: what he wants, what a stranger should get from it, what he turned down (his 1 Jan 2027 yes);
//   4. its copy passes reference/cs2/check-copy.mjs (dashes, Oxford commas, quotes, AI vocabulary, colleague names).
// Headline lines are estimated at 0.42em a character, calibrated on his built framework headlines (121 characters at 719px
// and 135 at 842px are three lines each). The method itself lives in .claude/skills/case-study-canvas/SKILL.md. Tests: .claude/hooks/tests/case-study-canvas-guard-cases.mjs
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readerCheck } from './lib-reader-check.mjs';
import { briefCheck } from './lib-brief-check.mjs';

let p; try { p = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { process.exit(0); }
const input = p.tool_input || {};
// The canvas is also sent with the claude-artifacts server's own tools, which the Artifact matcher never saw.
const served = /^mcp__.*__(publish_files|edit_version)$/.exec(p.tool_name || '');
if (served && served[1] === 'edit_version') {
  if (input.slug === 'b1fadeff-cc5d-411c-8ade-93b7bacb5342' && /\.dc\.html$/.test(input.path || '')) { console.error('Case study canvas copy is sent as a file with publish_files, so the checks can read it. An inline edit cannot be checked.'); process.exit(2); }
  process.exit(0);
}
if ((p.tool_name !== 'Artifact' && !served) || input.asset || (input.action && input.action !== 'publish') || input.type_url) process.exit(0);
const root = input.root;
const sent = [];
if (input.file_path) sent.push(input.file_path);
if (input.files && typeof input.files === 'object' && !Array.isArray(input.files)) {
  for (const [k, v] of Object.entries(input.files)) {
    if (v === null) continue;
    const src = typeof v === 'string' ? v : v && v.from;
    if (src) sent.push(path.isAbsolute(src) ? src : path.join(root || '', src));
    else if (root) sent.push(path.join(root, k));
  }
}
if (served) for (const x of Array.isArray(input.files) ? input.files : []) if (x && x.path) sent.push(x.path);
const indexPath = [root && path.join(root, 'project', 'canvas.json'), ...sent.filter(f => /canvas\.json$/.test(f)), ...sent.filter(f => /\.dc\.html$/.test(f)).map(f => path.join(path.dirname(f), 'canvas.json'))].find(f => f && fs.existsSync(f));
if (!indexPath) process.exit(0);
let index; try { index = JSON.parse(fs.readFileSync(indexPath, 'utf8')); } catch { process.exit(0); }
if (!/\bcs\s?\d|case stud/i.test(index.title || '')) process.exit(0);

const problems = [];

// 1. The skill was loaded this session
const tp = p.transcript_path;
if (tp && fs.existsSync(tp)) {
  const rows = fs.readFileSync(tp, 'utf8').trim().split('\n').map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  let since = 0;
  for (let i = rows.length - 1; i >= 0; i--) { const e = rows[i]; if ((e.type === 'system' && e.subtype === 'compact_boundary') || e.isCompactSummary) { since = i; break; } }
  const loaded = rows.slice(since).some(e => e.type === 'assistant' && ((e.message && e.message.content) || []).some(x => x.type === 'tool_use' && ((x.name === 'Skill' && /(^|:)case-study-canvas$/.test((x.input && x.input.skill) || '')) || (x.name === 'Read' && /case-study-canvas\/SKILL\.md$/.test((x.input && x.input.file_path) || '')))));
  if (!loaded) problems.push('The case-study-canvas skill is not loaded in this session. Load it (Skill case-study-canvas) and follow it before publishing to a case study canvas.');
  // Humanizer runs as the skill in the same turn as any publish that sends copy (his 18 Dec: "humanizer should always be
  // used"). A turn starts at the last user entry that is not a tool result; an earlier pass or a sub agent's review does not count.
  if (sent.some(f => /\.dc\.html$/.test(f))) {
    let turnStart = 0;
    for (let i = rows.length - 1; i >= 0; i--) {
      const e = rows[i];
      if (e.type !== 'user' || e.isMeta) continue;
      const c = e.message && e.message.content;
      const isToolResult = Array.isArray(c) && c.some(x => x && x.type === 'tool_result');
      if (!isToolResult) { turnStart = i; break; }
    }
    const humanized = rows.slice(Math.max(turnStart, since)).some(e => e.type === 'assistant' && ((e.message && e.message.content) || []).some(x => x.type === 'tool_use' && x.name === 'Skill' && /(^|:)humanizer$/.test((x.input && x.input.skill) || '')));
    if (!humanized) problems.push('Humanizer has not run as the skill in this turn. Load it (Skill humanizer), run its draft, audit and final pass on every line you are sending, then publish.');
  }
}

// 2. Master plus the versions of one block
const boards = Object.entries(index.boards || {});
const blocks = new Set(), stray = [];
let master = false;
for (const [file, b] of boards) {
  const t = ((b && b.title) || '').trim();
  if (/^master$/i.test(t)) { master = true; continue; }
  const m = t.match(/^(.+?)\s+·\s+[ABC]$/);
  if (m) blocks.add(m[1].toLowerCase()); else stray.push(t || file);
}
if (!master) problems.push('No artboard titled Master. The master is the case study page that fills in as blocks are approved.');
if (stray.length) problems.push(`Artboards that are neither the Master nor a version: ${stray.join(', ')}. Approved blocks go into the Master; only the block in work has versions, titled "<Block> · A" to "· C".`);
if (blocks.size > 1) problems.push(`Versions of ${blocks.size} blocks are on the canvas (${[...blocks].join(', ')}). Work one block at a time.`);

// 8. The block being sent had its brief before its versions
{
  const sending = new Set(sent.filter(f => /\.dc\.html$/.test(f)).map(f => ((((index.boards || {})[path.basename(f)] || {}).title || '').trim().match(/^(.+?)\s+·\s+[ABC]$/) || [])[1]).filter(Boolean));
  // What he typed in this chat counts as his words too, since the log may not have it yet.
  const typed = sending.size && p.transcript_path && fs.existsSync(p.transcript_path) ? fs.readFileSync(p.transcript_path, 'utf8').split('\n').map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(e => e && e.type === 'user' && !e.isMeta && e.message && typeof e.message.content === 'string').map(e => e.message.content).join(' ') : '';
  for (const b of sending) { const r = briefCheck(process.env.CLAUDE_PROJECT_DIR || p.cwd || process.cwd(), b, typed); if (r) problems.push(`${b}: ${r}`); }
}

// 3 and 4. Anatomy and copy on every artboard sent
const pieces = [];
const unesc = s => s.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
for (const f of sent.filter(f => /\.dc\.html$/.test(f) && fs.existsSync(f))) {
  const name = path.basename(f);
  const html = fs.readFileSync(f, 'utf8').replace(/<(script|helmet)[\s\S]*?<\/\1>/gi, '');
  for (const m of html.matchAll(/<(p|h[1-6]|span|li|div)\b([^>]*)>([^<]*(?:<(?!\/?(?:p|h[1-6]|div)\b)[^<]*)*)<\/\1>/gi)) {
    const style = (m[2].match(/style="([^"]*)"/) || [])[1] || '';
    const text = unesc(m[3]);
    if (!text) continue;
    // Capitals belong to his label styles only (Label/14 C and Label/12 C, site/css/tokens.css: 12 or 14 px, set in
    // capitals; his 19 Dec note: "we're supposed to be using more caps ... for the different parts and the labels for the
    // big numbers"). Eyebrows, headlines and body stay sentence case.
    const size = Number((style.match(/font-size:\s*(\d+)px/) || [])[1]) || 16;
    if (/text-transform:\s*uppercase/i.test(style) && size > 14) problems.push(`${name}: "${text.slice(0, 50)}" is set in capitals at ${size}px. Capitals are for his label styles only (Label/14 C, Label/12 C); eyebrows, headlines and body are sentence case.`);
    const fs40 = /font-size:\s*40px/i.test(style);
    if (fs40) {
      const w = Number((style.match(/(?:^|;)\s*(?:max-)?width:\s*(\d+)px/) || [])[1]) || 800;
      const lines = Math.ceil((text.length * 40 * 0.42) / w);
      if (lines !== 3) problems.push(`${name}: the headline "${text.slice(0, 50)}" runs about ${lines} lines at ${w}px. His headlines run exactly three lines at their width (his 18 Dec note); resize the message to fit.`);
    }
    if (/^(p|h[1-6]|li)$/i.test(m[1])) pieces.push(text);
  }
  // 7. The reader check passed on these exact words, on every version he is about to read
  if (/·\s+[ABC]$/.test(((index.boards || {})[name] || {}).title || '')) {
    const mine = [...html.matchAll(/<(p|h[1-6]|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => unesc(m[2])).filter(Boolean);
    const r = readerCheck(process.env.CLAUDE_PROJECT_DIR || p.cwd || process.cwd(), mine);
    if (r) problems.push(`${name}: ${r}`);
  }
  // 5. A Mondai case study's hero says what the product is: the framework page's own line, under the Mondai mark
  //    (his 15 and 16 Dec notes: "It should be the exact same text from the other Mondai one").
  if (/^hero/i.test(name) && /\bcs\s?[23]\b|framework|design system/i.test(index.title || '')) {
    const projectDir = process.env.CLAUDE_PROJECT_DIR || p.cwd || process.cwd();
    let line = '';
    try { line = unesc((fs.readFileSync(path.join(projectDir, 'site/mondai/framework/index.html'), 'utf8').match(/<p[^>]*s-heading-24[^>]*>(Designed as[^<]*)<\/p>/) || [])[1] || ''); } catch {}
    const body = unesc(html).replace(/[‘’]/g, "'");
    if (line && !body.includes(line.replace(/[‘’]/g, "'"))) problems.push(`${name}: the hero's left line must be the framework page's product line, word for word: "${line}".`);
    if (!/mondai-ring/.test(fs.readFileSync(f, 'utf8'))) problems.push(`${name}: the Mondai mark (site/assets/ui/mondai-mark.svg) goes above the hero's left line.`);
  }
}
// 5b. No hairline dividers on a version (his 19 Dec note: "you default to this weird like stroke thing ... this is not part
//     of the system right now"). Solid 1px borders and rules are out; the dashed image slot frame stays.
for (const f of sent.filter(f => /\.dc\.html$/.test(f) && fs.existsSync(f))) {
  const b = (index.boards || {})[path.basename(f)];
  if (!b || !/·\s+[ABC]$/.test(b.title || '')) continue;
  const src = fs.readFileSync(f, 'utf8').replace(/<(script|helmet)[\s\S]*?<\/\1>/gi, '');
  const hits = (src.match(/border(?:-(?:top|bottom|left|right))?:\s*1px\s+solid|box-shadow:\s*inset 0 0 0 1px/gi) || []).length;
  if (hits) problems.push(`${path.basename(f)}: ${hits} solid hairline stroke(s). Strokes are not part of his system; separate with space, his label styles or his frames instead.`);
}
// 6. Versions of a block differ in what they say, not only in layout (his 18 Dec: "these are all the same ... you didn't
//    write these differently at all"). Two versions whose words overlap by more than 70% are one draft in two layouts.
{
  const words = f => new Set(unesc(fs.readFileSync(f, 'utf8').replace(/<(script|helmet)[\s\S]*?<\/\1>/gi, '')).toLowerCase().match(/[a-z0-9']{4,}/g) || []);
  const versionFiles = sent.filter(f => /\.dc\.html$/.test(f) && fs.existsSync(f)).filter(f => {
    const b = (index.boards || {})[path.relative(path.join(root || '', 'project'), f)] || (index.boards || {})[path.basename(f)];
    return b && /·\s+[ABC]$/.test(b.title || '');
  });
  const sets = versionFiles.map(f => [path.basename(f), words(f)]);
  for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++) {
    const [na, a] = sets[i], [nb, b] = sets[j];
    const inter = [...a].filter(w => b.has(w)).length, uni = new Set([...a, ...b]).size;
    if (uni && inter / uni > 0.7) problems.push(`${na} and ${nb} share ${Math.round(100 * inter / uni)}% of their words. Versions say different things, with different openings and emphasis, not one draft in three layouts.`);
  }
}

if (pieces.length) {
  const projectDir = process.env.CLAUDE_PROJECT_DIR || p.cwd || process.cwd();
  const checker = path.join(projectDir, 'reference/cs2/check-copy.mjs');
  if (fs.existsSync(checker)) {
    const tmp = path.join(os.tmpdir(), `cs-canvas-${process.pid}.txt`);
    fs.writeFileSync(tmp, pieces.filter(t => !/^Sources?:/.test(t)).join('\n') + '\n');
    const r = spawnSync('node', [checker, tmp, '--fragments'], { encoding: 'utf8' });
    fs.rmSync(tmp, { force: true });
    if (r.status !== 0) problems.push('Copy check: ' + ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(0, 8).join('; '));
  }
}

if (!problems.length) process.exit(0);
console.error('Case study canvas publish refused (.claude/skills/case-study-canvas/SKILL.md):\n- ' + problems.join('\n- '));
process.exit(2);
