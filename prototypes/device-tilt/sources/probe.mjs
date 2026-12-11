#!/usr/bin/env node
// Cheap 3D pre-filter for portfolio sites. Reads URLs (one per line, or "source<TAB>url"),
// fetches each home page and up to 12 of its scripts, and reports which 3D runtimes it loads.
// A hit means "worth a screenshot", not "has a device in a card": a person still looks.
//
//   node probe.mjs list.txt > results.jsonl     probe a list
//   node probe.mjs --selftest                   positive and negative controls
//
// Node 18+ (global fetch). No dependencies.
import { readFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36';
const STRONG = {
  spline: /spline\.design\/|\.splinecode|@splinetool|spline-viewer/i,
  three: /WebGLRenderer|THREE\.REVISION|three\.module\.js|three@0\.\d|from\s*["']three["']|PerspectiveCamera\(/,
  r3f: /@react-three\/|react-three-fiber/i,
  modelviewer: /<model-viewer|@google\/model-viewer|model-viewer\.min\.js/i,
  gltf: /\.(glb|gltf)(["'?#\s)]|$)/i,
};
const WEAK = {
  unicorn: /unicorn\.studio|unicornstudio/i,
  webgl: /getContext\(\s*["'](webgl2?|experimental-webgl)["']/,
  ogl: /\bogl\b.*Renderer|curtainsjs|pixi\.js|babylon/i,
};
const MAX_BYTES = 4_000_000;
const MAX_SCRIPTS = 12;

async function get(url, ms = 20000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: '*/*' }, redirect: 'follow', signal: ctl.signal });
    const buf = await r.arrayBuffer();
    return { status: r.status, url: r.url, text: Buffer.from(buf.slice(0, MAX_BYTES)).toString('utf8') };
  } catch (e) {
    return { status: 0, url, text: '', error: e.name === 'AbortError' ? 'timeout' : String(e.message || e) };
  } finally { clearTimeout(t); }
}

function scan(text, found, where) {
  for (const [k, re] of Object.entries(STRONG)) if (!found.strong[k] && re.test(text)) found.strong[k] = where;
  for (const [k, re] of Object.entries(WEAK)) if (!found.weak[k] && re.test(text)) found.weak[k] = where;
}

function scriptUrls(html, base) {
  const out = new Set();
  const re = /<(?:script[^>]+src|link[^>]+rel=["']?modulepreload["']?[^>]+href)=["']([^"']+)["']|<link[^>]+href=["']([^"']+\.m?js[^"']*)["'][^>]+rel=["']?modulepreload/gi;
  let m;
  while ((m = re.exec(html))) {
    const src = m[1] || m[2];
    try {
      const u = new URL(src, base);
      if (/googletagmanager|google-analytics|gtag|hotjar|clarity\.ms|plausible|segment|intercom|crisp|cookie/i.test(u.href)) continue;
      out.add(u.href);
    } catch {}
  }
  // Framer and some bundlers list modules in an import map or JSON blob
  for (const mm of html.matchAll(/https:\/\/(?:framerusercontent\.com|cdn\.prod\.website-files\.com|unpkg\.com|cdn\.jsdelivr\.net)\/[^"'\s)]+?\.m?js/g)) out.add(mm[0]);
  return [...out].slice(0, MAX_SCRIPTS);
}

export async function probe(url) {
  const found = { strong: {}, weak: {} };
  const page = await get(url);
  const res = { url, final: page.url, status: page.status, error: page.error };
  if (!page.text) return { ...res, verdict: 'unreachable' };
  scan(page.text, found, 'html');
  // a Spline or three.js iframe embed is itself the signal
  for (const m of page.text.matchAll(/<iframe[^>]+src=["']([^"']+)["']/gi)) if (/spline\.design|sketchfab|vectary/i.test(m[1])) found.strong.embed = m[1];
  if (!Object.keys(found.strong).length) {
    const scripts = scriptUrls(page.text, page.url);
    res.scripts = scripts.length;
    await Promise.all(scripts.map(async (s) => {
      const js = await get(s, 15000);
      if (js.text) scan(js.text, found, new URL(s).pathname.split('/').pop());
    }));
  }
  const strong = Object.keys(found.strong);
  const weak = Object.keys(found.weak);
  return { ...res, strong, weak, verdict: strong.length ? '3d' : weak.length ? 'maybe' : 'flat' };
}

async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

async function selftest() {
  const pos = await probe('https://threejs.org/examples/webgl_loader_gltf.html');
  const neg = await probe('https://example.com/');
  const ok = pos.verdict === '3d' && neg.verdict === 'flat';
  console.log(JSON.stringify({ positive: pos.verdict, positiveSignals: pos.strong, negative: neg.verdict }));
  console.log(ok ? 'selftest passed' : 'selftest FAILED');
  process.exit(ok ? 0 : 1);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = process.argv[2];
  if (arg === '--selftest') await selftest();
  else if (arg) {
    const rows = readFileSync(arg, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
      .map((l) => { const [a, b] = l.split('\t'); return b ? { source: a, url: b } : { source: '', url: a }; });
    await pool(rows, 8, async (r) => { const p = await probe(r.url); console.log(JSON.stringify({ source: r.source, ...p })); });
  } else { console.error('usage: node probe.mjs <list.txt> | --selftest'); process.exit(2); }
}
