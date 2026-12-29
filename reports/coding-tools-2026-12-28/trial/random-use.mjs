// Random use of the flat board tool. node fuzz.mjs URL SEED RUNS STEPS
// Extra words after those: workers=3 budget=540 (seconds for everything) only=rule,rule (cut only those)
// verbose=1 (print every step as it happens).
import * as fc from "fast-check"; // this installed copy has no default export
import { createRequire } from "module";
const { chromium } = createRequire(import.meta.url)("playwright");

const [URL_ = "http://localhost:7101/", SEED = "1", RUNS = "10", STEPS = "25"] = process.argv.slice(2);
const seed0 = Number(SEED), runs = Number(RUNS), steps = Number(STEPS);
const opt = Object.fromEntries(process.argv.slice(6).map((x) => x.split("=")));
const WORKERS = Number(opt.workers || 3), BUDGET = Number(opt.budget || 540) * 1000;
const ONLY = opt.only?.split(","), VERBOSE = !!opt.verbose;
const T0 = Date.now(), HOME = { width: 1800, height: 860 };
const WINDOWS = [HOME, { width: 1440, height: 900 }, { width: 1280, height: 720 }, { width: 1100, height: 700 }, { width: 1920, height: 1080 }];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------- the rules
const RULES = {
  alive: "The page never breaks: no error, and the editor and its bar stay there.",
  reach: "Every button of the bar, and the whole Sizes panel, can be seen and clicked at any time.",
  cover: "The bar never sits on top of the editor's own buttons.",
  looking: "Looking around (selecting, zooming, opening things, the grid, copying) never changes the drawing.",
  roundtrip: "Trying Real size, Full window, another screen size or another window size and coming back leaves the drawing as it was.",
  view: "Real size and Full window show the board one to one from its top left corner, Full window fills the window and follows it, and leaving brings the editor back.",
  select: "Select all picks exactly the things it names, all of them, on the page he is looking at.",
  panel: "The numbers in the Sizes panel are the sizes on the board.",
  slider: "A slider changes the thing it names on every box and leaves the other sizes alone.",
  sizesonly: "The Sizes panel only changes sizes and places: it never removes, adds or rewrites a layer.",
  overlap: "A slider never pushes boxes that were apart on top of each other.",
  undo: "Undo takes back exactly his last change, and redo puts it back.",
  reload: "Everything he changed is back after a reload.",
  startover: "Start over, once confirmed, gives back the drawing as it was at the very start.",
  copy: "Copy my changes gives text that tells every change he made, and tells none when there are none.",
  grid: "The Grid button and Shift G each show or hide the grid, and the button says which it is.",
};

// ---------------------------------------------------------------- reading the page (never writing)
const HELPERS = () => {
  const shown = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
  const bar = () => { const c = [...document.querySelectorAll("button")].find((b) => /^copy my changes/i.test(b.innerText.trim())); return c && (c.closest("[role=toolbar]") || c.parentElement); };
  const panel = () => { const i = document.querySelector('input[aria-label^="Box width"]'); return i && (i.closest("[role=group],[role=dialog]") || i.closest("aside,section,div[id]")); };
  const mid = (e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
  const hit = (e) => { const p = mid(e); const t = document.elementFromPoint(p.x, p.y); return !!t && (t === e || e.contains(t) || t.contains(e) && !t.matches("body,html") && t.closest("button") === e); };
  const canvas = () => [...document.querySelectorAll("canvas")].map((e) => [e, e.getBoundingClientRect()]).sort((a, b) => b[1].width * b[1].height - a[1].width * a[1].height)[0];
  const col = (l) => (l || []).filter((f) => f.visible !== false).map((f) => f.type + (f.color ? [f.color.r, f.color.g, f.color.b, f.color.a].map((v) => Math.round(v * 100)).join() : "") + Math.round((f.opacity ?? 1) * 100)).join(";");
  const sliders = () => {
    const p = panel(); if (!p) return [];
    const all = [...p.querySelectorAll("input")];
    return all.filter((i) => i.type === "range").map((r) => { const n = all[all.indexOf(r) + 1]; return { r, n, label: (n?.getAttribute("aria-label") || r.getAttribute("aria-label") || r.id).replace(/, typed$/, "") }; });
  };
  window.__look = {
    shown, bar, panel, mid, hit, sliders,
    snap() {
      const s = window.openPencil.getStore(), g = s.graph, st = s.state, nodes = {}, pages = s.getPages();
      const walk = (id, top) => g.getChildren(id).forEach((n, i) => {
        nodes[n.id] = { name: n.name, type: n.type, parent: id, i, top, x: n.x, y: n.y, w: n.width, h: n.height, turn: n.rotation || 0, flip: !!n.flipX + "," + !!n.flipY, seen: n.visible, lock: !!n.locked, op: n.opacity, r: n.cornerRadius, text: n.type === "TEXT" ? n.text : null, fs: n.fontSize, fw: n.fontWeight, auto: n.textAutoResize, fill: col(n.fills), line: col(n.strokes), grid: (n.layoutGrids || []).filter((q) => q.visible !== false).length };
        walk(n.id, top || n.id);
      });
      pages.forEach((p) => walk(p.id, null));
      const b = bar(), btn = b ? [...b.querySelectorAll("button")] : [], p = panel();
      const on = (re) => { const e = btn.find((x) => re.test(x.innerText.trim())); return e ? { text: e.innerText.trim(), on: e.getAttribute("aria-pressed") === "true" } : null; };
      return {
        nodes, page: st.currentPageId, pages: pages.map((q) => q.id), sel: [...st.selectedIds], ui: st.showUI, zoom: st.zoom, pan: [st.panX, st.panY], editing: !!st.editingTextId,
        view: on(/^(real size|full window|back to)/i), grid: on(/^grid$/i), buttons: btn.filter(shown).map((e) => e.innerText.trim()),
        panelOpen: !!p && shown(p), values: p ? Object.fromEntries(sliders().map((q) => [q.label, (q.n ?? q.r).value === "" ? null : Number((q.n ?? q.r).value)])) : {},
        canvas: (() => { const c = canvas()?.[1]; return c ? [c.x, c.y, c.width, c.height] : null; })(), win: [innerWidth, innerHeight],
      };
    },
    version() { const s = window.openPencil?.getStore?.(); return s ? s.state.sceneVersion + "|" + s.state.zoom + "|" + s.state.panX + "|" + s.state.panY + "|" + [...s.state.selectedIds].length + "|" + s.state.showUI : null; },
    popup() { return [...document.querySelectorAll("[role=menu],[role=alertdialog],[role=dialog],[role=listbox]")].some((e) => shown(e) && e.innerText.trim() && !e.contains(bar()) && e !== panel()); },
    layout() {
      const b = bar(); if (!b) return { nobar: true };
      const out = { lost: [], covered: [] };
      for (const e of b.querySelectorAll("button")) if (shown(e)) { const m = mid(e); if (m.x < 0 || m.y < 0 || m.x > innerWidth || m.y > innerHeight) out.lost.push([e.innerText.trim(), "is outside the window"]); else if (!hit(e)) out.lost.push([e.innerText.trim(), "is under something else"]); }
      const p = panel();
      if (p && shown(p)) { const r = p.getBoundingClientRect(); if (r.top < -1 || r.bottom > innerHeight + 1 || r.left < -1 || r.right > innerWidth + 1) out.lost.push(["Sizes panel", "runs out of the window"]); }
      for (const e of document.querySelectorAll("button,input,[role=tab],[role=menuitem]")) {
        if (b.contains(e) || p?.contains(e) || !shown(e)) continue;
        const m = mid(e), t = document.elementFromPoint(m.x, m.y);
        if (t && b.contains(t)) out.covered.push((e.getAttribute("aria-label") || e.title || e.innerText || e.placeholder || "a button").trim().split("\n")[0]);
      }
      return out;
    },
  };
};

// ---------------------------------------------------------------- comparing two readings
const TELL = { gone: "is gone", new: "is new", place: "is in another place", size: "has another size", words: "has other words", textsize: "has another text size", colour: "has another colour", hidden: "is shown or hidden differently", faint: "is more or less see-through", corner: "has other corners", turn: "is turned or flipped", bold: "is bolder or lighter", lock: "is locked or unlocked", name: "has another name", order: "is in another order", home: "sits inside something else", page: "a page was added or lost" };
const SIZEFREE = new Set(["gone", "new", "words", "colour", "hidden", "faint", "turn", "bold", "lock", "name", "home", "page"]);
const NOTCOPIED = new Set(["lock", "name", "order", "home", "page"]);
function label(id, ...snaps) {
  for (const s of snaps) { let n = s?.nodes[id]; if (!n) continue; const l = [n.name]; while (s.nodes[n.parent] && s.nodes[n.parent].parent && s.nodes[s.nodes[n.parent].parent]) { n = s.nodes[n.parent]; l.unshift(n.name); } return l.join(" > "); }
  return id;
}
function diff(a, b, { sizeFree = false, within = null } = {}) {
  const out = [], add = (id, kind, how = "") => { if (!sizeFree || SIZEFREE.has(kind)) out.push({ id, kind, say: `"${label(id, a, b)}" ${TELL[kind]}${how}` }); };
  const mine = (s, id) => !within || id === within || s.nodes[id].top === within;
  if (!within && a.pages.length !== b.pages.length) out.push({ id: "", kind: "page", say: `there were ${a.pages.length} pages and now ${b.pages.length}` });
  for (const id in a.nodes) {
    if (!mine(a, id)) continue;
    const p = a.nodes[id], q = b.nodes[id];
    if (!q) { if (!a.nodes[p.parent] || b.nodes[p.parent]) add(id, "gone"); continue; }
    const text = p.type === "TEXT", near = text ? 3 : 1, d = Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y));
    // Text is measured again when fonts arrive, so its own box may breathe a little. Moves of a whole px or more still count when the box kept its height.
    if (d > (text && Math.abs(p.h - q.h) < 0.5 && Math.abs(p.w - q.w) < 0.5 ? 0.9 : near)) add(id, "place", ` (${p.x.toFixed(1)}, ${p.y.toFixed(1)} became ${q.x.toFixed(1)}, ${q.y.toFixed(1)})`);
    if (!(text && (p.auto !== "NONE" || q.auto !== "NONE")) && Math.max(Math.abs(p.w - q.w), Math.abs(p.h - q.h)) > 1) add(id, "size", ` (${p.w.toFixed(1)} x ${p.h.toFixed(1)} became ${q.w.toFixed(1)} x ${q.h.toFixed(1)})`);
    if (text && p.text !== q.text) add(id, "words", ` (${JSON.stringify(p.text.slice(0, 24))} became ${JSON.stringify(q.text.slice(0, 24))})`);
    if (text && Math.abs(p.fs - q.fs) > 0.26) add(id, "textsize", ` (${p.fs.toFixed(1)} became ${q.fs.toFixed(1)})`);
    if (text && p.fw !== q.fw) add(id, "bold");
    if (p.fill !== q.fill || p.line !== q.line) add(id, "colour");
    if (p.seen !== q.seen) add(id, "hidden");
    if (Math.abs(p.op - q.op) > 0.01) add(id, "faint");
    if (Math.abs((p.r || 0) - (q.r || 0)) > 0.6) add(id, "corner", ` (${p.r} became ${q.r})`);
    if (Math.abs(p.turn - q.turn) > 0.1 || p.flip !== q.flip) add(id, "turn");
    if (p.lock !== q.lock) add(id, "lock");
    if (p.name !== q.name) add(id, "name");
    if (p.parent !== q.parent) add(id, "home"); else if (p.i !== q.i && Object.keys(a.nodes).length === Object.keys(b.nodes).length) add(id, "order");
  }
  for (const id in b.nodes) if (mine(b, id) && !a.nodes[id] && (!b.nodes[b.nodes[id].parent] || a.nodes[b.nodes[id].parent])) add(id, "new");
  return out;
}
// A layer he added may come back under another number: pair it by its name, kind and place in the tree.
function sameLayers(a, b) {
  const as = new Map(), out = { ...b, nodes: {} }, free = Object.keys(a.nodes).filter((id) => !b.nodes[id]);
  for (const id of Object.keys(b.nodes)) { // parents come before their children
    const n = b.nodes[id], parent = as.get(n.parent) || n.parent, i = a.nodes[id] ? -1 : free.findIndex((k) => a.nodes[k].parent === parent && a.nodes[k].type === n.type && a.nodes[k].name === n.name);
    if (i >= 0) as.set(id, free.splice(i, 1)[0]);
    out.nodes[as.get(id) || id] = { ...n, parent, top: as.get(n.top) || n.top };
  }
  return out;
}
const some = (d) => d.slice(0, 3).map((x) => x.say).join("; ") + (d.length > 3 ? `; and ${d.length - 3} more` : "");

// What the drawing is made of, worked out once from the untouched drawing.
function anatomy(s) {
  const kids = (id) => Object.keys(s.nodes).filter((k) => s.nodes[k].parent === id);
  const hasText = (id) => s.nodes[id].type === "TEXT" || kids(id).some(hasText);
  const boards = Object.keys(s.nodes).filter((id) => !s.nodes[id].top).map((id) => ({ id, boxes: kids(id).filter((k) => s.nodes[k].type !== "TEXT" && kids(k).length > 1 && hasText(k)), words: kids(id).filter((k) => s.nodes[k].type === "TEXT") })).filter((b) => b.boxes.length > 5).sort((a, b) => s.nodes[a.id].y - s.nodes[b.id].y);
  const b = boards[0]; if (!b) throw new Error("No board with boxes found in the drawing");
  const names = b.boxes.map((k) => kids(k).find((q) => s.nodes[q].type === "TEXT")), pics = b.boxes.map((k) => kids(k).find((q) => s.nodes[q].type !== "TEXT"));
  const ws = b.boxes.map((k) => s.nodes[k].w).sort((x, y) => x - y)[0];
  return { main: b.id, page: s.nodes[b.id].parent, boxes: b.boxes, plain: b.boxes.filter((k) => s.nodes[k].w < ws * 1.3), names, pics, words: b.words };
}

// ---------------------------------------------------------------- one browser page in the hands of one person
let browser, START = null; // START: the untouched drawing, what it is made of and what Copy says about it
class Desk {
  static async open() {
    const d = new Desk();
    d.ctx = await browser.newContext({ viewport: HOME, permissions: ["clipboard-read", "clipboard-write"] });
    await d.ctx.addInitScript(HELPERS);
    d.page = await d.ctx.newPage(); d.errors = []; d.win = HOME; d.bootWin = HOME;
    d.page.on("pageerror", (e) => { if (!/ResizeObserver loop/.test(e.message)) d.errors.push(e.message.split("\n")[0]); });
    d.page.on("crash", () => d.errors.push("the page crashed"));
    d.page.on("dialog", (x) => x.accept().catch(() => {}));
    await d.page.goto(URL_); await d.ready();
    return d;
  }
  close() { return this.ctx.close().catch(() => {}); }
  async ready() {
    await this.page.waitForFunction(() => { const s = window.openPencil?.getStore?.(); return s && window.__look?.bar() && s.graph.getChildren(s.state.currentPageId).length; }, null, { timeout: 60000 });
    await this.settle(700, 8000);
  }
  // Wait until the drawing and the view have stopped moving.
  async settle(calm = 180, max = 2500) {
    const t = Date.now(); let v = null, since = Date.now();
    while (Date.now() - t < max) { const n = await this.page.evaluate(() => window.__look?.version()).catch(() => null); if (n !== v || n === null) { v = n; since = Date.now(); } else if (Date.now() - since >= calm) return; await sleep(50); }
  }
  snap() { return this.page.evaluate(() => window.__look.snap()); }
  async key(k) { await this.page.keyboard.press(k); }
  async clickAt(p, o) { await this.page.mouse.move(p.x, p.y); await this.page.mouse.click(p.x, p.y, o); }
  async drag(a, b, n = 5) { const m = this.page.mouse; await m.move(a.x, a.y); await m.down(); await m.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: n }); await m.move(b.x, b.y, { steps: n }); await sleep(60); await m.up(); }
  // Where a bar or panel button is, or null when he could not click it.
  find(where, re) { return this.page.evaluate(([where, src]) => { const L = window.__look, root = where === "bar" ? L.bar() : L.panel(); const e = root && [...root.querySelectorAll("button")].find((b) => new RegExp(src, "i").test(b.innerText.trim())); if (!e || !L.shown(e)) return null; if (where === "panel") e.scrollIntoView({ block: "nearest" }); return L.hit(e) ? L.mid(e) : null; }, [where, re.source]); }
  async press(where, re) { const p = await this.find(where, re); if (!p) return false; await this.clickAt(p); return true; }
  // Click something of the editor with the mouse, when it is really there to click.
  async tap(loc) {
    const l = loc.filter({ visible: true }).first(); if (!(await l.count())) return false;
    const p = await l.evaluate((e) => { e.scrollIntoView({ block: "nearest" }); const r = e.getBoundingClientRect(), p = { x: r.x + r.width / 2, y: r.y + r.height / 2 }, t = document.elementFromPoint(p.x, p.y); return t && (e.contains(t) || t.contains(e)) ? p : null; }).catch(() => null);
    if (!p) return false; await this.clickAt(p); return true;
  }
  // A point of a layer that is really the drawing under the pointer, or null.
  spot(id, fx, fy) {
    return this.page.evaluate(([id, fx, fy]) => {
      const s = window.openPencil.getStore(), g = s.graph; let n = g.getNode(id); if (!n || !n.visible) return null;
      let x = n.x + n.width * fx, y = n.y + n.height * fy;
      for (let p = g.getNode(n.parentId); p && p.id !== s.state.currentPageId; p = g.getNode(p.parentId)) { if (p.rotation || p.visible === false) return null; x += p.x; y += p.y; }
      const c = [...document.querySelectorAll("canvas")].map((e) => [e, e.getBoundingClientRect()]).sort((a, b) => b[1].width * b[1].height - a[1].width * a[1].height)[0];
      const q = { x: c[1].x + s.state.panX + x * s.state.zoom, y: c[1].y + s.state.panY + y * s.state.zoom };
      const t = document.elementFromPoint(q.x, q.y);
      return q.x > c[1].x + 24 && q.y > c[1].y + 24 && t && (t.tagName === "CANVAS" || t.contains(c[0])) ? q : null;
    }, [id, fx, fy]);
  }
}

// ---------------------------------------------------------------- what the test knows while he works
class Mind {
  constructor(s) { this.cur = s; this.places = new Map(); this.past = []; this.redo = null; this.unsure = false; this.dirty = false; this.lastCopy = null; this.touchedView = false; this.uiBefore = s.ui; this.places.set(this.mode(s), s); }
  // The same drawing may be laid out for several screens; only compare like with like.
  mode(s) { const b = s.nodes[START.a.main]; return (b ? `${Math.round(b.w)}x${Math.round(b.h)}` : "none") + (s.view?.on ? " view" : ""); }
}

class Run {
  constructor(desk) { this.d = desk; this.broken = new Map(); this.trace = []; this.stop = null; }
  fail(rule, kind, what) {
    const key = kind ? `${rule}/${kind}` : rule;
    if (!this.broken.has(key)) { this.broken.set(key, { rule, key, what, at: this.trace.length }); if (VERBOSE) console.log(`    BROKEN ${key}: ${what}`); }
  }
  away(s = this.m.cur) { return !s.pages.includes(START.a.page); }
  async begin() { this.m = new Mind(await this.d.snap()); }

  // Everything that must hold after any action. kind: "look", "edit" or "none" (the action judged itself).
  async after(name, kind) {
    const { d } = this, m = this.m, before = m.cur;
    if (kind !== "none") await d.settle();
    let s = await d.snap().catch(() => null);
    if (!s) { this.fail("alive", "", "the editor was gone"); await d.page.reload().catch(() => {}); await d.ready(); s = await d.snap(); m.unsure = true; }
    if (d.errors.length) this.fail("alive", "", `the page reported an error: ${d.errors.splice(0)[0]}`);
    if (!this.away(s) && !this.away(before)) {
      const k = m.mode(s);
      if (kind === "look") {
        const was = m.places.get(k), dd = was ? diff(was, s) : [];
        if (dd.length) { this.fail(k === m.mode(before) && !/window|Real size|Full window|screen/i.test(name) ? "looking" : "roundtrip", "", `after "${name}", ${some(dd)}`); m.places.clear(); m.past = []; m.unsure = true; m.redo = null; }
        m.places.set(k, s);
      } else if (kind === "edit") {
        const dd = diff(before, s);
        if (dd.length && dd.every((x) => x.kind === "page")) { m.dirty = true; m.places.clear(); }
        else if (dd.length) {
          const top = m.past.at(-1), same = /^(nudge|slider keys)/.test(name) && top?.name === name && m.mode(top.after) === k;
          m.past.push({ name, before: same ? top.before : before, alt: same ? before : null, after: s });
          m.redo = null; m.places.clear(); m.dirty = true;
          if (!/^(Sizes|slider)/.test(name) && dd.some((x) => (x.kind === "place" || x.kind === "size") && START.a.boxes.includes(x.id))) this.placed = true;
        }
        m.places.set(k, s);
      } else { m.places.set(k, s); }
    }
    m.cur = s;
    await this.layout(s, name);
    await this.panelTruth(s);
  }

  async layout(s) {
    if (s.editing || (await this.d.page.evaluate(() => window.__look.popup()))) return;
    const bad = async () => { const l = await this.d.page.evaluate(() => window.__look.layout()); return l; };
    let l = await bad(); if (l.nobar || l.lost.length || l.covered.length) { await sleep(500); l = await bad(); }
    if (l.nobar) return this.fail("alive", "", "the bar was gone");
    if (l.lost.length) this.fail("reach", "", l.lost.slice(0, 3).map(([n, w]) => `"${n}" ${w}`).join("; ") + ` (window ${s.win.join(" x ")})`);
    if (l.covered.length) this.fail("cover", this.away(s) ? "start page" : "", `the bar covers ${l.covered.slice(0, 5).map((x) => `"${x}"`).join(", ")} (window ${s.win.join(" x ")})`);
  }

  // Boxes agree with each other and with the panel. Boxes sized one by one by hand are left out.
  sizesOnBoard(s) {
    const a = START.a, here = (l) => l.map((id) => s.nodes[id]).filter(Boolean), one = (l, f) => { const v = l.map(f); return v.length > 1 && Math.max(...v) - Math.min(...v) < 0.6 ? v[0] : null; };
    const up = a.boxes.filter((id) => s.nodes[id]?.parent === a.main);
    if (!up.length) return {};
    return { "Box width": one(here(a.plain.filter((x) => up.includes(x))), (n) => n.w), "Box height": one(here(up), (n) => n.h), "Box corners": one(here(up), (n) => n.r), Names: one(here(a.names.filter((x, i) => up.includes(a.boxes[i]))), (n) => n.fs) };
  }
  async panelTruth(s) {
    if (!s.panelOpen || this.away(s)) return;
    const wrong = (q) => { const z = this.sizesOnBoard(q); return Object.keys(z).filter((k) => z[k] != null && q.values[k] != null &&Math.abs(q.values[k] - z[k]) > 1).map((k) => `the panel says ${k} ${q.values[k]} and on the board it is ${z[k].toFixed(1)}`); };
    if (!wrong(s).length) return;
    await sleep(1000); const again = await this.d.snap(), w = wrong(again);
    if (w.length) this.fail("panel", "", w.join("; "));
  }
}

// ---------------------------------------------------------------- the actions
const ACTIONS = [];
// can(m, s): is there something to do it on. go(r, ...args): do it, return "look", "edit" or "none"; false when he could not.
class Act {
  constructor(def, args) { this.def = def; this.args = args; }
  toString() { return this.def.say(...this.args); }
  check() { return true; }
  async run(_m, r) {
    if (r.over || r.trace.length >= steps || Date.now() > r.deadline) return;
    const s = r.m.cur, name = this.toString();
    if (!!this.def.away !== r.away(s) && this.def.away !== "both") return;
    if (this.def.can && !this.def.can(s, r, ...this.args)) return;
    r.trace.push(name); r.acts.push(this);
    if (VERBOSE) console.log(`    ${r.trace.length}. ${name}`);
    let kind; const t0 = Date.now();
    try { kind = await this.def.go(r, ...this.args); } catch (e) { if (/closed|crash/i.test(e.message)) throw e; if (VERBOSE) console.log("      (could not: " + e.message.split("\n")[0] + ")"); kind = "edit"; r.m.unsure = true; }
    if (kind === false) {
      r.trace.pop(); r.acts.pop(); if (VERBOSE) console.log("      (not possible here)");
      const q = await r.d.snap().catch(() => null); if (q) { if (diff(s, q).length) { r.m.unsure = true; r.m.past = []; r.m.places.clear(); } r.m.cur = q; } // half a move may still have left something
      return;
    }
    const t1 = Date.now(); await r.after(name, kind);
    if (VERBOSE) console.log(`      ${t1 - t0} ms to do, ${Date.now() - t1} ms to check`);
    if (r.stop && r.broken.has(r.stop)) r.over = true;
  }
}
const act = (weight, say, args, go, extra = {}) => { const def = { say, go, ...extra }; ACTIONS.push({ weight, arbitrary: fc.noShrink(fc.tuple(...args)).map((a) => new Act(def, a)) }); };
const pick = (...l) => fc.constantFrom(...l), frac = pick(0, 0.1, 0.25, 0.4, 0.5, 0.65, 0.8, 1), nth = fc.nat(10);
const selected = (s) => s.sel.length > 0, inBar = (re) => (s) => s.buttons.some((b) => re.test(b));

// The bar
act(5, () => "Real size / Full window, on or off", [], async (r) => {
  const b = r.m.cur; if (!(await r.d.press("bar", /^(real size|full window|back to)/))) return false;
  await r.d.settle(350); const s = await r.d.snap(); r.m.touchedView = false;
  if (s.view.on === b.view.on) r.fail("view", "", "the button did nothing");
  if (s.view.on) { r.m.uiBefore = b.ui; await checkView(r, "turned on"); }
  else if (r.m.uiBefore && !s.ui) r.fail("view", "", "leaving it did not bring the editor's panels back");
  return "look";
}, { can: (s) => !!s.view });
async function checkView(r, when) {
  if (r.m.touchedView) return;
  const wrong = (s) => {
    const b = s.nodes[START.a.main]; if (!s.view?.on || !b || b.turn) return null;
    const full = r.fullWindow, x = s.canvas[0] + s.pan[0] + b.x * s.zoom, y = s.canvas[1] + s.pan[1] + b.y * s.zoom;
    if (Math.abs(s.zoom - 1) > 0.005) return `it shows at ${Math.round(s.zoom * 100)}%`;
    if (full && (Math.abs(b.w - s.win[0]) > 1 || Math.abs(b.h - s.win[1]) > 1)) return `the board is ${Math.round(b.w)} x ${Math.round(b.h)} in a window of ${s.win.join(" x ")}`;
    // A board smaller than the window may sit in the middle of it instead of in its corner.
    const ok = (at, size, win) => Math.abs(at) <= 1.5 || (size < win && Math.abs(at - (win - size) / 2) <= 2);
    if (!ok(x, b.w, s.win[0]) || !ok(y, b.h, s.win[1])) return `the board's corner is at ${Math.round(x)}, ${Math.round(y)} of the window, not in its corner`;
    return null;
  };
  let w; for (let i = 0; i < 12; i++) { w = wrong(await r.d.snap()); if (!w) return; await sleep(250); }
  r.fail("view", when, `when ${when}, ${w}`);
}
act(2, () => "Sizes, open or close", [], async (r) => { const was = r.m.cur.panelOpen; if (!(await r.d.press("bar", /^sizes$/))) return false; if (!(await panelIs(r, !was))) r.fail("reach", "", "the Sizes button did not open or close the panel"); return "look"; }, { can: inBar(/^sizes$/i) });
const inField = (r) => r.d.page.evaluate(() => !!document.activeElement?.matches("input:not([type=range]),textarea,[contenteditable=true]"));
const gridCheck = (how) => async (r) => {
  const b = r.m.cur; if (how === "key" && (await inField(r))) return false; if (how === "button") { if (!(await r.d.press("bar", /^grid$/))) return false; } else await r.d.key("Shift+G");
  await r.d.settle(300); const s = await r.d.snap(), shown = (q) => (q.nodes[START.a.main]?.grid || 0) > 0;
  if (s.nodes[START.a.main]) {
    if (shown(s) === shown(b)) r.fail("grid", "", `${how === "button" ? "the Grid button" : "Shift G"} did not ${shown(b) ? "hide" : "show"} the grid`);
    else if (s.grid.on !== shown(s)) r.fail("grid", "", `the grid is ${shown(s) ? "shown" : "hidden"} but the button says otherwise`);
  }
  return "look";
};
act(1, () => "Grid button", [], gridCheck("button"), { can: (s) => !!s.grid });
act(1, () => "Shift G", [], gridCheck("key"), { can: (s) => !!s.grid });
const SELECT = { Boxes: (a) => a.boxes, Names: (a) => a.names, Words: (a) => a.words, "All text": (a) => [...a.names, ...a.words], Pictures: (a) => a.pics };
act(5, (k) => `Select all ${k}`, [pick(...Object.keys(SELECT))], async (r, k) => {
  if (!(await r.d.press("bar", new RegExp(`^${k}$`)))) return false;
  await r.d.settle(); const s = await r.d.snap(), a = START.a, got = new Set(s.sel);
  const inPlace = (id) => { const n = s.nodes[id], p = START.s.nodes[id].parent; return n && n.parent === p && (p === a.main || s.nodes[p]?.parent === a.main); };
  const free = (id) => { for (let n = s.nodes[id]; n; n = s.nodes[n.parent]) if (n.lock || !n.seen) return false; return true; };
  const want = SELECT[k](a).filter((id) => id && inPlace(id) && free(id)), missed = want.filter((id) => !got.has(id));
  const others = [...a.boxes, ...a.names, ...a.words, ...a.pics, a.main].filter((id) => !SELECT[k](a).includes(id) && got.has(id));
  if (missed.length) r.fail("select", "", `Select all ${k} left out ${missed.length} of ${want.length}, first "${label(missed[0], s)}"`);
  if (others.length) r.fail("select", "", `Select all ${k} also took "${label(others[0], s)}"`);
  if (got.size && s.page !== a.page) r.fail("select", "other page", `on another page, Select all ${k} selected ${got.size} layers he cannot see`);
  return "look";
}, { can: (s, r, k) => s.buttons.includes(k) });
act(5, () => "Copy my changes", [], async (r) => {
  await r.d.page.evaluate(() => navigator.clipboard.writeText("something copied before"));
  if (!(await r.d.press("bar", /^copy my changes/))) return false;
  let text; for (let i = 0; i < 40; i++) { await sleep(150); text = await r.d.page.evaluate(() => navigator.clipboard.readText()); if (text !== "something copied before") break; }
  if (text === "something copied before") { r.fail("copy", "nothing", "nothing was copied within 6 seconds"); return "look"; }
  judgeCopy(r, text, await r.d.snap()); return "look";
}, { can: (s) => !!s.nodes[START.a.main] });
function judgeCopy(r, text, s) {
  const m = r.m, a = START.a, mode = m.mode(s), real = (d) => d.filter((x) => !NOTCOPIED.has(x.kind));
  const against = (o, when) => {
    const alike = o.mode === mode, d = real(diff(o.s, s, { within: a.main, sizeFree: !alike }));
    if (d.length && text === o.text) r.fail("copy", `misses ${d[0].kind}`, `the text is the same as ${when} although ${some(d)}`);
    return d;
  };
  const d = against({ s: START.s, text: START.text, mode: START.mode }, "for the untouched drawing");
  if (m.lastCopy) against(m.lastCopy, "at the last copy");
  // Things only a hand can do to one box must be told with the box's name.
  for (const x of d) if (["gone", "words", "hidden", "colour", "faint"].includes(x.kind)) {
    const box = a.boxes.find((b) => x.id === b || START.s.nodes[x.id]?.parent === b); if (!box) continue;
    const name = START.s.nodes[box].name; if (!text.toLowerCase().includes(name.toLowerCase())) { r.fail("copy", `misses ${x.kind}`, `${x.say}, but the text does not mention "${name}"`); break; }
  }
  if (mode === START.mode && text !== START.text && !diff(START.s, s).length) r.fail("copy", "invents", `the drawing is as it was at the start but the text says: ${text.split("\n").filter((l) => !START.text.includes(l)).slice(0, 3).join(" / ")}`);
  const told = Number(/box width:\s*([\d.]+)/i.exec(text)?.[1]), w = r.sizesOnBoard(s)["Box width"];
  if (told && w && !s.view?.on && Math.round(s.nodes[a.main].w) === Math.round(START.s.nodes[a.main].w) && Math.abs(told - w) > 1) r.fail("copy", "wrong size", `the text says box width ${told} and on the board it is ${w.toFixed(1)}`);
  m.lastCopy = { s, text, mode };
}
act(2, (sure) => (sure ? "Start over, and confirm" : "Start over, once, then leave it"), [pick(true, true, false)], async (r, sure) => {
  if (!(await r.d.press("bar", /^start over/))) return false;
  await sleep(350); if (!sure) return "look";
  if (!(await r.d.press("bar", /^(clear|yes|sure|really|confirm|start over)/))) return false;
  await sleep(600); await r.d.ready(); await againFrom(r); const s = await r.d.snap(), same = r.m.mode(s) === START.mode;
  const d = diff(START.s, s, { sizeFree: !same }); if (d.length) r.fail("startover", "", some(d));
  r.m = new Mind(s); r.placed = false; return "none";
}, { away: "both" });
async function againFrom(r) { r.d.bootWin = r.d.win; }

// The Sizes panel
const slidersNow = (r) => r.d.page.evaluate(() => window.__look.sliders().map((q) => q.label));
async function slider(r, i, move) {
  const labels = await slidersNow(r), name = labels[i % labels.length], before = await r.d.snap();
  if ((await move(i % labels.length)) === false) return false;
  await r.d.settle(300); let s = await r.d.snap();
  for (let n = 0; n < 6 && s.values[name] !== before.values[name] && !diff(before, s).length; n++) { await sleep(250); s = await r.d.snap(); } // the board may follow a moment later
  const lost = diff(before, s).filter((x) => ["gone", "new", "words", "colour", "hidden", "page"].includes(x.kind));
  if (lost.length) r.fail("sizesonly", "", `after moving ${name}, ${some(lost)}`);
  const n = s.values[name], a = START.a, up = a.boxes.filter((id) => s.nodes[id]?.parent === a.main && !s.nodes[id].lock);
  const tested = { "Box width": [a.plain.filter((x) => up.includes(x)), "w"], "Box height": [up, "h"], "Box corners": [up, "r"] }[name];
  if (tested && n != null && Math.abs(n - before.values[name]) > 0.6) { const odd = tested[0].filter((id) => Math.abs(s.nodes[id][tested[1]] - n) > 1); if (odd.length) r.fail("slider", "", `${name} was set to ${n} but "${label(odd[0], s)}" has ${s.nodes[odd[0]][tested[1]].toFixed(1)}`); }
  if (name !== "Whole board") { const moved = Object.keys(s.values).filter((k) => k !== name && k !== "Whole board" && s.values[k] != null && before.values[k] != null && Math.abs(s.values[k] - before.values[k]) > 1); if (moved.length) r.fail("slider", "others", `moving ${name} from ${before.values[name]} to ${n} also changed ${moved.map((k) => `${k} from ${before.values[k]} to ${s.values[k]}`).join(", ")}`); }
  const hits = (q) => { const b = a.boxes.map((id) => q.nodes[id]).filter((x) => x && x.parent === a.main && !x.turn); let c = 0; b.forEach((p, j) => b.slice(j + 1).forEach((o) => { if (Math.min(p.x + p.w, o.x + o.w) - Math.max(p.x, o.x) > 1 && Math.min(p.y + p.h, o.y + o.h) - Math.max(p.y, o.y) > 1) c++; })); return c; };
  // Boxes he placed by hand may meet: that is his doing.
  if (!r.placed && !hits(before) && hits(s)) r.fail("overlap", "", `${name} at ${n} put ${hits(s)} pairs of boxes on top of each other`);
  return "edit";
}
const openPanel = (s) => s.panelOpen && !!s.nodes[START.a.main];
const NAMES = ["Whole board", "Box width", "Box height", "Space between boxes", "Box corners", "Pictures", "Names", "Name from the edge", "Board from the left", "Space before the words"];
const which = fc.nat(NAMES.length - 1);
// Opening the panel is part of using it: he opens it when it is shut.
const withPanel = (go) => async (r, ...a) => { if (!r.m.cur.panelOpen) { if (!(await r.d.press("bar", /^sizes$/))) return false; if (!(await panelIs(r, true))) return false; await sleep(150); } return go(r, ...a); };
async function panelIs(r, open) { for (let n = 0; n < 15; n++) { await sleep(150); if ((await r.d.snap()).panelOpen === open) return true; } return false; }
const hasPanel = (s) => inBar(/^sizes$/i)(s) && !!s.nodes[START.a.main];
act(8, (i, f) => `Sizes: drag ${NAMES[i]} to ${Math.round(f * 100)}% of its slider`, [which, frac], withPanel((r, i, f) => slider(r, i, async (j) => {
  const p = await r.d.page.evaluate((j) => { const q = window.__look.sliders()[j].r; q.scrollIntoView({ block: "nearest" }); const b = q.getBoundingClientRect(); return { x: b.x, y: b.y + b.height / 2, w: b.width, f: (q.value - q.min) / (q.max - q.min) }; }, j);
  await r.d.drag({ x: p.x + 7 + (p.w - 14) * p.f, y: p.y }, { x: p.x + 7 + (p.w - 14) * f, y: p.y }, 3);
})), { can: hasPanel });
act(2, (i, k) => `slider keys: ${NAMES[i]}, ${k} three times`, [which, pick("ArrowRight", "ArrowLeft")], withPanel((r, i, k) => slider(r, i, async (j) => {
  const l = await r.d.page.evaluate((j) => { const q = window.__look.sliders()[j].r; q.scrollIntoView({ block: "nearest" }); const b = q.getBoundingClientRect(); return { x: b.x + 7 + (b.width - 14) * ((q.value - q.min) / (q.max - q.min)), y: b.y + b.height / 2 }; }, j);
  await r.d.clickAt(l); for (let n = 0; n < 3; n++) await r.d.key(k);
})), { can: hasPanel });
act(4, (i, f) => `Sizes: type ${NAMES[i]}, ${Math.round(f * 100)}% of the way`, [which, frac], withPanel((r, i, f) => slider(r, i, async (j) => {
  const l = await r.d.page.evaluate((j) => { const { r, n } = window.__look.sliders()[j]; n.scrollIntoView({ block: "nearest" }); const b = n.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, min: +n.min, max: +n.max }; }, j);
  await r.d.clickAt(l); await r.d.key("End"); for (let n = 0; n < 7; n++) await r.d.key("Backspace");
  await r.d.page.keyboard.type(String(Math.round(l.min + (l.max - l.min) * f))); await r.d.key("Enter");
})), { can: hasPanel });
act(3, (i) => `Sizes: screen size button ${i + 1}`, [fc.nat(3)], withPanel(async (r, i) => {
  const p = await r.d.page.evaluate((i) => { const L = window.__look, e = [...L.panel().querySelectorAll("button")].filter((b) => /\d+ x \d+/.test(b.innerText))[i]; if (!e) return null; e.scrollIntoView({ block: "nearest" }); return L.hit(e) ? L.mid(e) : null; }, i);
  if (!p) return false; r.m.touchedView = true; await r.d.clickAt(p); await r.d.settle(350); return "look";
}), { can: hasPanel });
act(2, (i) => `Sizes: ${["Fill the space beside the words", "Put the boxes on the grid", "Line up every name"][i]}`, [fc.nat(2)], withPanel(async (r, i) => {
  const before = await r.d.snap(); if (!(await r.d.press("panel", [/^fill the space/, /^put the boxes on/, /^line up every/][i]))) return false;
  await r.d.settle(300); const lost = diff(before, await r.d.snap()).filter((x) => ["gone", "new", "words", "colour", "hidden", "page"].includes(x.kind));
  if (lost.length) r.fail("sizesonly", "", some(lost)); return "edit";
}), { can: hasPanel });

// The drawing itself
const boxName = (i) => (START ? START.s.nodes[START.a.boxes[i % START.a.boxes.length]].name : `box ${i + 1}`);
const boxId = (i) => START.a.boxes[i % START.a.boxes.length];
const onBoard = (s) => s.page === START.a.page && !!s.nodes[START.a.main];
const hasBox = (s, r, i) => onBoard(s) && !!s.nodes[boxId(i)];
act(5, (i, shift) => `click the box "${boxName(i)}"${shift ? " with Shift" : ""}`, [nth, pick(false, false, true)], async (r, i, shift) => {
  const p = await r.d.spot(boxId(i), 0.06, 0.07); if (!p) return false;
  if (shift) await r.d.page.keyboard.down("Shift"); await r.d.clickAt(p); if (shift) await r.d.page.keyboard.up("Shift"); await sleep(250); return "look";
}, { can: hasBox });
act(6, (i, dx, dy) => `drag the box "${boxName(i)}" by ${dx}, ${dy} on the screen`, [nth, pick(-60, -9, 7, 40, 120), pick(-50, 0, 11, 60)], async (r, i, dx, dy) => {
  const p = await r.d.spot(boxId(i), 0.06, 0.07); if (!p) return false; await r.d.key("Escape"); await r.d.drag(p, { x: p.x + dx, y: p.y + dy }); return "edit";
}, { can: hasBox });
act(4, (i, t, how) => `double click the name in "${boxName(i)}", type ${JSON.stringify(t)}, then ${how}`, [nth, pick("Hi", "The new name", "É 2"), pick("Escape", "click beside the board")], async (r, i, t, how) => {
  const id = START.a.names[i % START.a.names.length], p = await r.d.spot(id, 0.5, 0.5); if (!p) return false;
  await r.d.key("Escape"); await r.d.key("Escape");
  for (let n = 0; n < 3; n++) { await r.d.page.mouse.dblclick(p.x, p.y); await sleep(350); if ((await r.d.snap()).editing) break; }
  if (!(await r.d.snap()).editing) return "look";
  await r.d.key("Control+a"); await r.d.page.keyboard.type(t); await sleep(150);
  if (how === "Escape") await r.d.key("Escape"); else { const s = await r.d.snap(); await r.d.clickAt({ x: s.canvas[0] + 40, y: s.canvas[1] + s.canvas[3] * 0.7 }); }
  await sleep(150); if ((await r.d.snap()).editing) await r.d.key("Escape"); return "edit";
}, { can: hasBox });
act(5, (k) => `nudge: ${k}`, [pick("ArrowRight", "ArrowDown", "ArrowLeft", "Shift+ArrowRight", "Shift+ArrowUp")], async (r, k) => {
  if (await r.d.page.evaluate(() => document.activeElement?.matches("input,textarea,[role=tab],[role=menuitem]"))) return false; // the arrow belongs to that field
  await r.d.key(k); await sleep(450); return "edit";
}, { can: selected });
const KEYS = { "Delete": "Delete", "Ctrl D (duplicate)": "Control+d", "Ctrl G (group)": "Control+g", "Ctrl Shift G (ungroup)": "Control+Shift+g", "Ctrl Shift H (hide or show)": "Control+Shift+h", "Ctrl Shift L (lock)": "Control+Shift+l", "Alt A (align left)": "Alt+a", "Alt Shift H (spread out)": "Alt+Shift+h", "] (bring to front)": "]", "Shift H (flip)": "Shift+h", "Ctrl B (bold)": "Control+b", "Ctrl X (cut)": "Control+x", "Shift A (auto layout)": "Shift+a" };
act(6, (k) => `key ${k}`, [pick(...Object.keys(KEYS))], async (r, k) => {
  if (await r.d.page.evaluate(() => document.activeElement?.matches("input,textarea"))) return false;
  await r.d.key(KEYS[k]); await sleep(150); return "edit";
}, { can: selected });
act(2, () => "copy and paste with Ctrl C, Ctrl V", [], async (r) => { if (await r.d.page.evaluate(() => document.activeElement?.matches("input,textarea"))) return false; await r.d.key("Control+c"); await sleep(400); await r.d.key("Control+v"); await sleep(500); return "edit"; }, { can: selected });
act(2, (i, t) => `right click the box "${boxName(i)}", ${t}`, [nth, pick("Duplicate", "Delete", "Bring to front", "Show/Hide", "Flip horizontal")], async (r, i, t) => {
  const p = await r.d.spot(boxId(i), 0.06, 0.07); if (!p) return false; await r.d.clickAt(p, { button: "right" }); await sleep(250);
  const it = r.d.page.locator("[role=menuitem]", { hasText: t }).filter({ visible: true }).first(); if (!(await it.count())) { await r.d.key("Escape"); return "look"; }
  if (!(await r.d.tap(it))) { await r.d.key("Escape"); return "look"; } return "edit";
}, { can: hasBox });
act(2, (w, h) => `draw a rectangle of ${w} x ${h} on the board`, [pick(30, 120), pick(30, 80)], async (r, w, h) => {
  const p = await r.d.spot(START.a.main, 0.7, 0.06); if (!p) return false; await r.d.key("Escape"); if (await r.d.page.evaluate(() => document.activeElement?.matches("input,textarea"))) return false;
  await r.d.key("r"); await r.d.drag(p, { x: p.x + w, y: p.y + h }); await sleep(100); await r.d.key("v"); return "edit";
}, { can: onBoard });
act(8, () => "Undo (Ctrl Z)", [], (r) => backOrForth(r, "undo"));
act(3, () => "Redo (Ctrl Shift Z)", [], (r) => backOrForth(r, "redo"), { can: (s, r) => !!r.m.redo });
async function backOrForth(r, dir) {
  const m = r.m, s0 = m.cur, top = m.past.at(-1);
  if (dir === "undo" && top && m.mode(top.after) !== m.mode(s0)) return false; // the change was made on another screen size: nothing sure to expect
  if (dir === "redo" && m.mode(m.redo.after) !== m.mode(s0)) return false;
  await r.d.key(dir === "undo" ? "Control+z" : "Control+Shift+z"); await r.d.settle(300);
  const s = await r.d.snap();
  if (m.mode(s) !== m.mode(s0)) { // it left Full window or the other screen: fair, as long as the drawing there is the one he knew
    const was = m.places.get(m.mode(s)), d = was ? diff(was, s) : [];
    if (d.length && !m.unsure) r.fail("undo", "other screen", `it changed the screen size and ${some(d)}`);
    m.unsure = true; m.past = []; m.redo = null; m.places.clear(); return "none";
  }
  if (dir === "undo") {
    const drawn = (a) => diff(a, s).filter((x) => x.kind !== "page"); // the editor does not count adding a page as a change to undo
    const want = top ? top.before : s0; let d = drawn(want); if (d.length && top?.alt) { const e = drawn(top.alt); if (!e.length) d = e; }
    if (d.length && !m.unsure) r.fail("undo", !top ? "nothing to undo" : /^(Sizes|slider)/.test(top.name) ? "sizes" : "drawing", top ? `after "${top.name}" and undo, ${some(d)}` : `he had changed nothing since the page opened, yet after undo ${some(d)}`);
    if (d.length || !top) { m.redo = null; if (d.length) { m.past = []; m.unsure = true; } } else { m.past.pop(); m.redo = { name: top.name, before: s, after: top.after }; }
  } else {
    const d = diff(m.redo.after, s); if (d.length && !m.unsure) r.fail("undo", "redo", `after "${m.redo.name}", undo and redo, ${some(d)}`);
    if (d.length) { m.past = []; m.unsure = true; } else m.past.push({ name: m.redo.name, before: m.redo.before, after: s }); m.redo = null;
  }
  m.places.clear(); return "none";
}

// The editor around it
act(2, (k) => `zoom key ${k}`, [pick("Shift+Digit1", "Control+0", "Control+=", "Control+-", "Shift+Digit2")], async (r, k) => {
  // In a number field the key would go into the field.
  if (await inField(r)) return false; r.m.touchedView = true; await r.d.key(k); await sleep(200); return "look"; });
act(2, (z, dy) => `${z ? "zoom" : "scroll"} with the wheel ${dy > 0 ? "down" : "up"}`, [fc.boolean(), pick(-240, 240)], async (r, z, dy) => {
  const c = r.m.cur.canvas; r.m.touchedView = true; await r.d.page.mouse.move(c[0] + c[2] * 0.4, c[1] + c[3] * 0.5); if (z) await r.d.page.keyboard.down("Control"); await r.d.page.mouse.wheel(0, dy); if (z) await r.d.page.keyboard.up("Control"); await sleep(200); return "look";
});
act(1, () => "Escape", [], async (r) => { await r.d.key("Escape"); return "look"; });
act(1, () => "Ctrl backslash (hide or show the panels)", [], async (r) => { r.m.touchedView = true; await r.d.key("Control+Backslash"); await sleep(200); const s = await r.d.snap(); r.m.uiBefore = s.view?.on ? false : s.ui; return "look"; });
act(1, (t) => `open the ${t} menu and close it`, [pick("File", "Edit", "View", "Object", "Arrange", "Help")], async (r, t) => {
  const it = r.d.page.locator("[role=menubar] [role=menuitem]", { hasText: t }).first(); if (!(await it.isVisible())) return false;
  if (!(await r.d.tap(it))) return false; await sleep(200); await r.d.key("Escape"); await sleep(150); return "look";
});
act(2, (i, b) => `layers list: ${b === "row" ? "click" : b} row ${i + 1}`, [fc.nat(6), pick("row", "row", "Hide", "Lock")], async (r, i, b) => {
  const row = r.d.page.locator("[role=treeitem]").filter({ visible: true }).nth(i); if (!(await row.count())) return false;
  const box = await row.boundingBox(); if (!box) return false; await r.d.page.mouse.move(box.x + 120, box.y + 12); await sleep(80);
  if (!(await r.d.tap(b === "row" ? row : row.locator(`button[aria-label^="${b}"],button[title^="${b}"]`)))) return false;
  await sleep(200); return b === "row" ? "look" : "edit";
}, { can: (s) => s.ui });
act(2, (t) => `Design panel: ${t}`, [pick("Align left", "Align top", "Flip horizontal", "Flip vertical", "Rotate")], async (r, t) => {
  const it = r.d.page.locator(`[role=tabpanel] button[aria-label^="${t}" i],[role=tabpanel] button[title^="${t}" i]`).filter({ visible: true }).first(); if (!(await it.count())) return false;
  return (await r.d.tap(it)) ? "edit" : false;
}, { can: (s) => s.ui && selected(s) });
act(1, () => "add a page", [], async (r) => {
  const it = r.d.page.locator('button[aria-label="Add page"],button[title="Add page"]').first(); if (!(await it.isVisible().catch(() => false))) return false;
  if (!(await r.d.tap(it))) return false; await sleep(300); await r.d.key("Escape"); return "edit";
}, { can: (s) => s.ui && s.pages.length < 3 });
act(3, () => "go back to the first page", [], async (r) => { if (!(await r.d.tap(r.d.page.getByText(START.pageName, { exact: true })))) return false; await sleep(300); return "look"; }, { can: (s) => s.ui && s.page !== START.a.page && s.pages.includes(START.a.page) });
act(1, () => "Preview, then Escape", [], async (r) => { if (!(await r.d.tap(r.d.page.locator('button[aria-label^="Preview"],button[title^="Preview"]')))) return false; await sleep(700); await r.d.key("Escape"); await sleep(400); if (!(await r.d.snap()).view) await r.d.key("Escape"); return "look"; }, { can: (s) => s.ui });
act(1, () => "close the drawing's tab, then Cancel", [], async (r) => {
  r.m.left = r.m.cur; if (!(await r.d.tap(r.d.page.locator('button[aria-label^="Close "]')))) return false; await sleep(500);
  await r.d.tap(r.d.page.locator("[role=alertdialog] button", { hasText: "Cancel" })); await sleep(250); return "look";
}, { can: (s, r) => s.ui && r.m.dirty });
act(1, (h) => (h ? "go to the start page tab" : "open a new tab in the editor"), [fc.boolean()], async (r, h) => {
  r.m.left = r.m.cur; if (!(await r.d.tap(h ? r.d.page.getByRole("tab", { name: "Home" }) : r.d.page.locator('button[aria-label="New tab"],button[title="New tab"]')))) return false; await sleep(500); return "look";
}, { can: (s) => s.ui });
act(8, () => "go back to the drawing's tab", [], async (r) => {
  if (!(await r.d.tap(r.d.page.getByRole("tab", { name: START.doc })))) return false;
  await r.d.settle(400); const s = await r.d.snap(), was = r.m.left;
  if (was && !r.away(s) && r.m.mode(s) === r.m.mode(was)) { const d = diff(was, s); if (d.length) r.fail("looking", "", `after going to another tab and back, ${some(d)}`); }
  return "look";
}, { away: true });
act(3, (t) => `on the start page, press ${t} in the bar`, [pick("Boxes", "Sizes", "Real size / Full window", "Pictures")], async (r, t) => ((await r.d.press("bar", t.startsWith("Real") ? /^(real size|full window|back to)/ : new RegExp(`^${t}$`))) ? (r.m.touchedView = true, await sleep(400), "look") : false), { away: true });

// The window and the page
act(4, (i) => `make the window ${WINDOWS[i].width} x ${WINDOWS[i].height}`, [fc.nat(WINDOWS.length - 1)], async (r, i) => {
  if (r.d.win === WINDOWS[i]) return false; r.d.win = WINDOWS[i]; await r.d.page.setViewportSize(WINDOWS[i]); await sleep(300); await r.d.settle(300);
  if (r.m.cur.view?.on && r.fullWindow) await checkView(r, "the window changed size"); return "look";
}, { away: "both" });
act(4, () => "reload the page", [], async (r) => {
  const before = r.away() ? r.m.left : r.m.cur, m = r.m; await sleep(2000);
  await r.d.page.reload(); await r.d.ready(); let s = await r.d.snap(); if (!before) { r.m = new Mind(s); return "none"; }
  // Come back to the same screen before comparing, when a button for it exists.
  if (before.view?.on && !s.view?.on && r.d.win === r.d.bootWin) { if (await r.d.press("bar", /^(real size|full window)/)) { await r.d.settle(500); s = await r.d.snap(); } }
  const alike = m.mode(before) === m.mode(s), d = diff(before, sameLayers(before, s), { sizeFree: !alike });
  if (before.pages.length > s.pages.length) r.fail("reload", "pages", `${before.pages.length - s.pages.length} page he added is gone`);
  const here = (q, id) => { let n = q.nodes[id]; while (n && q.nodes[n.parent]) n = q.nodes[n.parent]; return n?.parent === START.a.page; };
  const lost = d.filter((x) => here(before, x.id) || here(s, x.id)); for (const k of new Set(lost.map((x) => x.kind))) r.fail("reload", k, some(lost.filter((x) => x.kind === k)));
  r.d.bootWin = r.d.win; const c = m.lastCopy; r.m = new Mind(s); r.m.dirty = m.dirty; r.m.lastCopy = c; if (d.length) r.m.lastCopy = null; return "none";
}, { away: "both" });

const commands = fc.commands([...ACTIONS.flatMap((a) => Array(a.weight).fill(a.arbitrary))], { maxCommands: steps * 2, size: "max" }); // about half cannot be done at the moment they come up; a run stops at STEPS done

// ---------------------------------------------------------------- playing, shrinking, telling
// Pages take seconds to open, so a few are opened ahead.
const shelf = []; let ending = false;
const stock = () => { while (!ending && shelf.length < WORKERS) shelf.push(Desk.open().catch((e) => ({ dead: e }))); };
async function takeDesk() { for (;;) { const p = shelf.shift() || Desk.open(); stock(); const d = await p; if (!d.dead) return d; if (Date.now() - T0 > BUDGET) throw d.dead; } }

async function play(cmds, { stop = null, deadline = Infinity } = {}) {
  const d = await takeDesk(), r = new Run(d); r.stop = stop; r.deadline = deadline; r.acts = []; r.fullWindow = START.fullWindow;
  try { await r.begin(); await fc.asyncModelRun(() => ({ model: {}, real: r }), cmds); }
  catch (e) { r.fail("alive", "", "the page stopped answering: " + e.message.split("\n")[0]); }
  await d.close(); return r;
}
// A seed whose list is close to the asked length: fast-check also makes very short ones.
const asked = (seed, more) => ({ seed, numRuns: 1, noDefaultPlugins: true, plugins: [fc.unbiased()], ...more });
async function seedFor(i) { for (let k = 0; ; k++) { const s = seed0 * 1000 + i * 100 + k; const [c] = await fc.sample(commands, asked(s)); if ([...c].length >= steps * 1.8 || k > 90) return s; } }
async function pool(jobs) { const q = [...jobs]; await Promise.all(Array.from({ length: WORKERS }, async () => { while (q.length) await q.shift()(); })); }

browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
{ // Meet the untouched drawing.
  const d = await Desk.open(), s = await d.snap(); START = { s, a: anatomy(s), fullWindow: /^full window/i.test(s.view?.text || "") };
  START.mode = new Mind(s).mode(s);
  [START.doc, START.pageName] = await d.page.evaluate((id) => { const q = window.openPencil.getStore(); return [q.state.documentName, q.getPages().find((p) => p.id === id).name]; }, START.a.page);
  await d.page.evaluate(() => navigator.clipboard.writeText("-")); await d.press("bar", /^copy my changes/);
  for (let i = 0; i < 40; i++) { await sleep(150); START.text = await d.page.evaluate(() => navigator.clipboard.readText()); if (START.text !== "-") break; }
  await d.close();
}
console.log(`${URL_}  seed ${seed0}, ${runs} runs of up to ${steps} steps`);
stock();
const found = new Map(), perRun = [];
await pool(Array.from({ length: runs }, (_, i) => i).filter((i) => !opt.run || i + 1 === Number(opt.run)).map((i) => async () => {
  const t0 = Date.now(), seed = await seedFor(i); let r;
  if (VERBOSE) console.log(`    list made in ${Date.now() - t0} ms, ${Date.now() - T0} ms since the start`);
  await fc.assert(fc.property(commands, async (c) => { r = await play(c, { deadline: T0 + BUDGET * 0.75 }); if (r.broken.size) throw new Error("broken"); }), asked(seed, { endOnFailure: true }));
  perRun[i] = r;
  for (const b of r.broken.values()) { const f = found.get(b.key); if (!f) found.set(b.key, { ...b, seed, runs: [i + 1], list: r.trace.slice(0, b.at) }); else { f.runs.push(i + 1); if (b.at < f.at) Object.assign(f, { ...b, seed, list: r.trace.slice(0, b.at) }); } }
  console.log(`run ${i + 1} (${r.trace.length} actions, ${Math.round((Date.now() - T0) / 1000)} s): ${[...new Set([...r.broken.values()].map((b) => b.rule))].join(", ") || "all rules held"}`);
}));
const todo = [...found.values()].filter((f) => opt.cut !== "0" && (!ONLY || ONLY.includes(f.rule))).sort((a, b) => a.at - b.at), end = T0 + BUDGET; let left = todo.length;
await pool(todo.map((f) => async () => {
  // Share what time is left fairly between the rules still to cut.
  const deadline = Date.now() + Math.max(0, ((end - Date.now()) * WORKERS) / Math.max(WORKERS, left)); left--;
  let tries = 0; f.done = true;
  await fc.assert(fc.property(commands, async (c) => {
    if (Date.now() > deadline - 2000) { f.done = false; return; }
    if (![...c].length) return; tries++;
    const r = await play(c, { stop: f.key, deadline }), b = r.broken.get(f.key);
    if (b) { if (r.trace.length <= f.list.length) Object.assign(f, { list: r.trace, what: b.what, again: true }); throw new Error(b.what); }
  }), asked(f.seed));
  f.tries = tries;
}));
ending = true;
console.log("");
for (const rule of Object.keys(RULES)) {
  const l = [...found.values()].filter((f) => f.rule === rule); if (!l.length) continue;
  console.log(`BROKEN: ${RULES[rule]}`);
  for (const f of l) {
    console.log(`  What happened: ${f.what}.  [${f.key}, run ${[...new Set(f.runs)].sort((a, b) => a - b).join(", ")}]`);
    console.log(`  Shortest list${f.again ? (f.done ? "" : " so far (time ran out)") : f.done ? " (did not happen again when repeated)" : " (not cut, no time left)"}:`);
    f.list.forEach((x, i) => console.log(`    ${i + 1}. ${x}`));
  }
  console.log("");
}
if (!found.size) console.log("Every rule held.");
console.log(`${new Set([...found.values()].map((f) => f.rule)).size} of ${Object.keys(RULES).length} rules broken, ${Math.round((Date.now() - T0) / 1000)} s`);
await browser.close(); process.exit(found.size ? 1 : 0);
