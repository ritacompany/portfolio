#!/usr/bin/env node
// Collects Chadwick's typed messages that never reached .claude/harness/words/cs3.md on this branch, from two places:
//   1. words files on the other CS3 branches (git show), and
//   2. saved pages of session events (list_events, kinds user), given as folders on the command line.
// Writes outside-messages.json. Nothing in that file is written by hand. A typed message is an event that carries a
// client platform and is not synthetic. Usage: node extract-outside.mjs <folder with saved event pages>
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '../../..');
const out = [];
// Entries this branch's own words files already hold are not outside.
const own = new Set(['cs3', '_unfiled'].flatMap(n => fs.readFileSync(path.join(root, `.claude/harness/words/${n}.md`), 'utf8').split(/^## /m).slice(1).map(p => p.split('\n')[0].replace('Z', ''))));
for (const [ref, file, why] of [
  ['origin/claude/cs3-marques-organization', '.claude/harness/words/cs3.md', 'CS3 Marques organization session'],
  ['origin/claude/cs3-visual-library', '.claude/harness/words/_unfiled.md', 'CS3 visual library session'],
]) {
  const t = execFileSync('git', ['show', `${ref}:${file}`], { cwd: root, encoding: 'utf8' });
  const commit = execFileSync('git', ['rev-parse', '--short', ref], { cwd: root, encoding: 'utf8' }).trim();
  for (const part of t.split(/^## /m).slice(1)) {
    const [head, ...body] = part.split('\n');
    const m = head.match(/^(\S+) session (\S+)/); if (!m || own.has(head.replace('Z', ''))) continue;
    out.push({ at: m[1], session: m[2], source: `${ref.replace('origin/', '')}@${commit}:${file}`, why, text: body.join('\n').trim() });
  }
}
const NAMES = { session_01NtNprtM6vBkCCx72JNtfgE: 'CS3 concept animator session', session_01NtNprqFj8G5h6SdViHMawu: 'CS3 takeover lead session (7da30274)', session_01NtNprqy6nDjUp7gUL92tjW: 'CS3 lead session (29b6ff23)', session_01NtNprsde3o7VW7kBfYEx19: 'CS3 references session', session_01NtNprr8z6zHCzSiEhK23CC: 'CS3 Marques organization session', session_01NtNprrpCmrKAGE8wjDGGp8: 'CS3 visual library session' };
const dir = process.argv[2];
const seen = new Set();
if (dir) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.txt'))) {
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  if (!t.slice(0, 3000).includes('"ccr"')) continue;
  const a = t.indexOf('{"'); let d = null;
  for (let end = t.length; end > a && !d; end = t.lastIndexOf('}', end - 1)) { try { d = JSON.parse(t.slice(a, end + 1)); } catch { if (t.length - end > 4000) break; } }
  if (!d) { console.error('could not read', f); continue; }
  for (const e of ((d.ccr || d).data || [])) {
    const o = ((e.user || {}).internal_anthropic_catchall) || {};
    if (!o.client_platform || o.isSynthetic || seen.has(e.user.uuid)) continue;
    seen.add(e.user.uuid);
    let c = o.message.content; if (Array.isArray(c)) c = c.map(x => x.text || `[${x.type}]`).join(' ');
    out.push({ at: e.created_at, session: o.session_id, source: `session events ${o.session_id} ${e.user.uuid}`, why: NAMES[o.session_id] || '', text: c.trim() });
  }
}
// The pickup chat's own messages come from their verbatim copy in asks/source and are kept as they are.
const keep = JSON.parse(fs.readFileSync(path.join(here, 'outside-messages.json'), 'utf8')).filter(x => x.why === 'CS3 pickup session');
out.push(...keep);
fs.writeFileSync(path.join(here, 'outside-messages.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`${out.length} outside messages`);
