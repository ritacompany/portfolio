#!/usr/bin/env node
// Figma home file per account (fix record fixes/2026-12-12-figma-home-per-account.md).
// He keeps his current design in a different Figma file on each of his two accounts, so the right
// file depends on which account the Figma connector is signed in as, not on the design.
//   post  (PostToolUse on __whoami): records the handle for this session and connector, and tells
//         the session its home file.
//   pre   (PreToolUse on mcp__): any Figma call with a fileKey is refused until whoami has run on
//         that connector; then a call to the other account's home file is refused unless his recent
//         messages name that file, with a reason that sends the session to its own home file.
import fs from 'node:fs';
import path from 'node:path';

const mode = process.argv[2] || 'pre';
let p;
try { p = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { process.exit(0); }
const root = process.env.CLAUDE_PROJECT_DIR || p.cwd || process.cwd();
const tool = p.tool_name || '';
const server = (tool.match(/^mcp__(.+?)__/) || [])[1];
if (!server) process.exit(0);

let map;
try { map = JSON.parse(fs.readFileSync(path.join(root, '.claude/figma-home.json'), 'utf8')); } catch { process.exit(0); }
const stateFile = path.join(root, '.claude/state/figma-account.json');
const readState = () => { try { return JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { return {}; } };
const key = `${p.session_id || 'none'}|${server}`;
const homeFor = (handle) => map.accounts[handle] || map.anyOtherAccount;
const where = (h) => `${h.fileName} (fileKey ${h.file}), page ${h.pageName}${h.page ? ` ${h.page}` : ''}`;

if (mode === 'post') {
  if (!/__whoami$/.test(tool)) process.exit(0);
  const raw = typeof p.tool_response === 'string' ? p.tool_response : JSON.stringify(p.tool_response || '');
  const m = raw.match(/\\?"handle\\?"\s*:\s*\\?"([^"\\]+)/);
  if (!m) process.exit(0);
  const handle = m[1];
  const state = readState();
  state[key] = handle;
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
  const h = homeFor(handle);
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext:
    `Figma here is signed in as ${handle}. His home file on this account is ${where(h)}: he moves his current design there every time. Any design he names without a link is in that file; open it there first and do not ask him for a link before you have looked.` } }));
  process.exit(0);
}

const fileKey = (p.tool_input || {}).fileKey;
if (!fileKey) process.exit(0);
const handle = readState()[key];
if (!handle) {
  console.error(`Blocked: which Figma file holds his current design depends on the account this connector is signed in as. Call mcp__${server}__whoami first; it tells you the account and his home file there (.claude/figma-home.json).`);
  process.exit(2);
}
const home = homeFor(handle);
const others = [...Object.values(map.accounts), map.anyOtherAccount].filter(h => h.file !== home.file);
const other = others.find(h => h.file === fileKey);
if (!other) process.exit(0);

// He can still send a session to the other account's file by naming it.
function recentTyped(file) {
  if (!file || !fs.existsSync(file)) return [];
  const out = [];
  for (const l of fs.readFileSync(file, 'utf8').trim().split('\n')) {
    let e; try { e = JSON.parse(l); } catch { continue; }
    if (e.type !== 'user' || e.isSidechain || e.isMeta) continue;
    const c = e.message && e.message.content;
    const t = typeof c === 'string' ? c : Array.isArray(c) && c.some(x => x.type === 'text') ? c.filter(x => x.type === 'text').map(x => x.text).join('\n') : null;
    if (t && !/^Base directory for this skill/.test(t)) out.push(t.replace(/<system-reminder[\s\S]*?<\/system-reminder[^>]*>/g, ''));
  }
  return out.slice(-3);
}
const said = recentTyped(p.transcript_path).join('\n').toLowerCase();
if (said.includes(fileKey.toLowerCase()) || (other.names || []).some(n => said.includes(n))) process.exit(0);
console.error(`Blocked: ${where(other)} is his home file on his other Figma account. This connector is signed in as ${handle}, and on this account his home file is ${where(home)}: he moves his current design there every time. Look for what he named there. Open ${other.fileName} only if he names it or gives its link.`);
process.exit(2);
