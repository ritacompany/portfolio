#!/usr/bin/env node
// PreToolUse gate for CS3, the design system case study (fix record fixes/2026-12-04-cs3-copy-before-outline.md).
// Page copy for CS3 cannot be written or put on the canvas until Chadwick has approved an outline. Approved means
// reference/design-system-cs/asks/APPROVED.md has a heading "## A<n> Outline: <file under asks/> (<date>)" with
// his words under it, and that file passes `node asks/loop/check.mjs outline <file>` (argument, problems set up
// before his work, each part tagged to a problem, sources from the research on every section, his authorship)
// and asks/<dir>/JUDGE-<outline file> passes `check.mjs judge`: a separate judge named every row of his asks.
// Gated: writes to asks/wave*/structure-*.md, asks/**/PAGE.md, versions/*.md and canvas boards other than Master;
// Artifact publishes of those boards to the CS3 canvas; Workflow scripts and Bash commands that write those files.
// What it cannot do: judge whether the outline is good, or stop a lead from writing a false approval line. Writing
// one is a fabrication of his words, not a skipped step.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

let payload;
try { payload = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { process.exit(0); }
const { tool_name: tool, tool_input: input = {} } = payload;
const root = process.env.CLAUDE_PROJECT_DIR || payload.cwd || process.cwd();
const CS = path.join(root, 'reference/design-system-cs');
if (!fs.existsSync(CS)) process.exit(0);

const GATED = /reference\/design-system-cs\/(asks\/wave\d+\/structure-[a-z]\.md|asks\/(?:[\w-]+\/)*PAGE\.md|versions\/[\w-]+\.md|design-canvas\/project\/(?!Main\.dc|canvas\.json)[\w-]+\.dc\.html)/;
// The canvas moved to a fresh link on 18 Dec (the old one opened blank for him); both stay gated.
const CANVASES = ['11rgFSRLntxeGJRgSxspHL', 'Nyi4rbxNHDv2oHaW3j9fY5'];

function touchesGated() {
  if (['Write', 'Edit', 'MultiEdit', 'NotebookEdit'].includes(tool)) return GATED.test(path.resolve(root, input.file_path || ''));
  if (tool === 'Artifact') {
    if (!CANVASES.some((c) => String(input.url || '').includes(c)) || input.asset || (input.action && input.action !== 'publish')) return false;
    const keys = Array.isArray(input.files) ? input.files.map((x) => x.path || '') : Object.keys(input.files || {});
    return keys.some((k) => /\.dc\.html$/.test(k) && !/Main\.dc\.html$/.test(k));
  }
  if (tool === 'Workflow') {
    let s = input.script || '';
    if (input.scriptPath) { try { s += fs.readFileSync(input.scriptPath, 'utf8'); } catch {} }
    return /design-system-cs/.test(s) && /structure-\$?\{?[\w.]*\}?\.md|structure-[a-z]\.md|PAGE\.md|\.dc\.html/.test(s) && /\b(write|Write|rewrite|revise|draft)\b/.test(s);
  }
  if (tool === 'Bash') {
    const c = input.command || '';
    const hit = /(wave\d+\/)?structure-[a-z]\.md|PAGE\.md|design-canvas\/project\/[\w-]+\.dc\.html|loop\/render\.mjs/.test(c) && /design-system-cs|wave\d+\/structure|render\.mjs/.test(c);
    return hit && /(>|\bcp\b|\bmv\b|sed -i|\btee\b|open\([^)]*['"]w['"]|writeFileSync|render\.mjs)/.test(c);
  }
  return false;
}
if (!touchesGated()) process.exit(0);

function approvedOutline() {
  let a; try { a = fs.readFileSync(path.join(CS, 'asks/APPROVED.md'), 'utf8'); } catch { return 'asks/APPROVED.md could not be read'; }
  const m = [...a.matchAll(/^## A\d+ Outline: (\S+) \(/gm)].pop();
  if (!m) return 'APPROVED.md has no "## A<n> Outline: <file> (<date>)" entry: Chadwick has not approved an outline';
  const file = path.join(CS, 'asks', m[1]);
  if (!fs.existsSync(file)) return `the approved outline ${m[1]} does not exist`;
  const r = spawnSync('node', [path.join(CS, 'asks/loop/check.mjs'), 'outline', file], { encoding: 'utf8' });
  if (r.status !== 0) return `the approved outline ${m[1]} fails the outline check:\n${(r.stdout || '').trim()}`;
  // His words, not only the research: a separate judge reads the outline against every row of ASKS.md, every
  // STANDING-*.md ledger and ELEMENTS.md, and its file must pass the judge check and name the outline.
  const judge = path.join(path.dirname(file), `JUDGE-${path.basename(file)}`);
  if (!fs.existsSync(judge)) return `no judge of the outline against his asks: ${path.relative(path.join(CS, 'asks'), judge)} is missing`;
  if (!fs.readFileSync(judge, 'utf8').includes(path.basename(file))) return `${path.basename(judge)} does not name the outline it judged`;
  const j = spawnSync('node', [path.join(CS, 'asks/loop/check.mjs'), 'judge', judge], { encoding: 'utf8' });
  if (j.status !== 0) return `the outline's judge file fails (every ledger row and element must be named, verdict ready):\n${(j.stdout || '').trim()}`;
  return null;
}
const why = approvedOutline();
if (!why) process.exit(0);
process.stderr.write(`CS3 stage gate: page copy waits for an approved outline.\n${why}\n` +
  'Do this instead: write the outline (asks/wave3/LOOP.md), run node reference/design-system-cs/asks/loop/check.mjs outline <file> until OUTLINE OK, ' +
  'show it to him in chat as an outline, and after his yes record it in APPROVED.md with his words.\n');
process.exit(2);
