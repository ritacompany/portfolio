// The exact words on the artboard were passed by three cold readers. Usage: node readers.mjs
import fs from 'node:fs'; import path from 'node:path'; import { readerCheck } from '../../../../.claude/hooks/lib-reader-check.mjs';
const here = path.dirname(new URL(import.meta.url).pathname), html = fs.readFileSync(path.join(here, '../../design-canvas/project/harness-a.dc.html'), 'utf8').replace(/<(script|helmet)[\s\S]*?<\/\1>/gi, '');
const text = [...html.matchAll(/<(p|h[1-6]|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => m[2].replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()).filter(Boolean);
const r = readerCheck(path.join(here, '../../../..'), text); console.log(r || `READERS_PASS ${text.length} pieces`); process.exit(r ? 1 : 0);
