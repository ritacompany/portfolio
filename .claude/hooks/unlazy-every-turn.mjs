#!/usr/bin/env node
// unlazy for substantial work, the same scope as his rule in the personal CLAUDE.md: "Substantial work
// (a build, an audit, research, a process change) writes its gates first with the unlazy skill. A quick
// question or one small fix needs none." (First added 2 Nov; scoped to the rule 19 Dec, his ask: keep the
// hook, stop the redo.)
//
// A turn (from his latest typed message) counts as substantial when any of these happened in it:
//   1. an agent, workflow or cloud session was started (Agent, Task, Workflow, create_session)
//   2. three or more different files were written or edited (a build)
//   3. a process file was written or edited: any CLAUDE.md, anything under .claude/, or a
//      WORKING_LOOP, LEDGER, TRACKER or *_PROCESS doc (a process change)
//   4. twenty or more tool calls, bookkeeping tools aside (research or an audit)
//   5. his message asks for unlazy
// Anything short of that is a quick question or a small fix and passes. unlazy loaded anywhere since the
// session started or last compacted counts (compaction can drop the skill text, so it is needed again).
//
//   stop (default)  Stop hook. Blocks a substantial turn that never loaded unlazy. Never twice in a row.
//   post            PostToolUse hook. The moment a turn becomes substantial without unlazy, says so once,
//                   so the skill loads before the work rather than as a redo after the done claim.
// Tests: .claude/hooks/tests/first-time-cases.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const mode = process.argv[2] || 'stop';
let p = {}; try { p = JSON.parse(fs.readFileSync(0, 'utf8')); } catch {}
if ((mode === 'stop' && p.stop_hook_active) || !p.transcript_path || !fs.existsSync(p.transcript_path)) process.exit(0);
const rows = fs.readFileSync(p.transcript_path, 'utf8').trim().split('\n').map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);

let since = 0;
for (let i = rows.length - 1; i >= 0; i--) {
  const e = rows[i];
  if ((e.type === 'system' && e.subtype === 'compact_boundary') || e.isCompactSummary) { since = i; break; }
}
const textOf = e => { const c = e.message && e.message.content; return typeof c === 'string' ? c : Array.isArray(c) && !c.some(x => x.type === 'tool_result') ? c.filter(x => x.type === 'text').map(x => x.text).join(' ') : ''; };
let start = 0, ask = '';
for (let i = rows.length - 1; i >= 0; i--) {
  const e = rows[i]; if (e.type !== 'user' || e.isSidechain || e.isMeta) continue;
  const t = textOf(e).replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '').trim();
  // Sub-agent hand-backs, skill text and notifications arrive as user rows; only his typed messages start a turn.
  if (t && !/^(Base directory for this skill|Another Claude session sent a message|<task-notification|<agent-message|\[SYSTEM NOTIFICATION|Stop hook feedback|\[Request interrupted)/.test(t)) { start = i; ask = t; break; }
}

const AGENTS = /^(Agent|Task|Workflow)$|__create_session$/;
const WRITES = /^(Write|Edit|MultiEdit|NotebookEdit)$/;
const BOOKKEEPING = /^(Skill|ToolSearch|TaskCreate|TaskUpdate|TaskList|TaskGet|WrapUp|MarkChapter|AskUserQuestion)$/;
const PROCESS = /(^|\/)(CLAUDE\.md|\.claude\/.+|[^/]*WORKING_LOOP[^/]*\.md|LEDGER\.md|TRACKER\.md|[^/]*_PROCESS\.md)$/;
const root = process.env.CLAUDE_PROJECT_DIR || p.cwd || process.cwd();
const rel = f => path.relative(root, path.resolve(root, f || '')).split(path.sep).join('/');

let loaded = false;
const files = new Set(); let steps = 0; const why = [];
rows.forEach((e, i) => {
  if (i < since || e.type !== 'assistant' || e.isSidechain) return;
  for (const x of (e.message && e.message.content) || []) {
    if (x.type !== 'tool_use') continue;
    if (x.name === 'Skill' && /unlazy/.test((x.input && x.input.skill) || '')) { loaded = true; continue; }
    if (i < start) continue;
    if (!BOOKKEEPING.test(x.name)) steps++;
    if (AGENTS.test(x.name) && !why.includes('an agent or workflow started')) why.push('an agent or workflow started');
    if (WRITES.test(x.name)) {
      const f = rel((x.input && (x.input.file_path || x.input.notebook_path)) || '');
      files.add(f);
      if (PROCESS.test(f) && !why.includes('a process file changed')) why.push('a process file changed');
    }
  }
});
if (files.size >= 3) why.push(`${files.size} files changed`);
if (steps >= 20) why.push(`${steps} tool calls`);
if (/\bunlazy\b/i.test(ask)) why.push('his message asks for unlazy');

if (!why.length || loaded) process.exit(0);
const reason = why.join(', ');

if (mode === 'post') {
  // Once per turn: the note names the turn's first typed row, so a new message can earn a new note.
  const flag = path.join(os.tmpdir(), `unlazy-note-${String(p.session_id || 'x').slice(0, 40)}-${start}`);
  if (fs.existsSync(flag)) process.exit(0);
  try { fs.writeFileSync(flag, ''); } catch {}
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: `This turn is now substantial work (${reason}). Load the unlazy skill and write its gates before going further; the Stop hook holds a substantial turn that never loaded it.` } }));
  process.exit(0);
}
process.stdout.write(JSON.stringify({ decision: 'block', reason: `Substantial work this turn (${reason}) without the unlazy skill. Load it (Skill unlazy), check the work against it, then finish.` }));
process.exit(0);
