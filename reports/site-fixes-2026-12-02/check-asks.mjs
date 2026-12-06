// Fails unless every ask id in ASKS.md appears in exactly one session ledger listed in SESSIONS.
import fs from 'node:fs'; import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const asks = [...fs.readFileSync(path.join(dir,'ASKS.md'),'utf8').matchAll(/^- (A\d+):/gm)].map(m=>m[1]);
const ledgers = fs.readdirSync(dir).filter(f=>/^GATES-.+\.md$/.test(f));
const owners = {}; for (const l of ledgers) { const t = fs.readFileSync(path.join(dir,l),'utf8');
  for (const a of asks) if (new RegExp(`^- \\[[ x]\\] [^\\n]*\\b${a}\\b`,'m').test(t)) (owners[a] ||= []).push(l); }
const bad = asks.filter(a=>(owners[a]||[]).length!==1);
if (!asks.length) { console.log('NO ASKS FOUND'); process.exit(1); }
if (bad.length) { console.log('UNOWNED OR DOUBLE: '+bad.map(a=>a+'='+(owners[a]||[]).join('+')).join(', ')); process.exit(1); }
console.log(`ALL_ASKS_OWNED ${asks.length}`);
