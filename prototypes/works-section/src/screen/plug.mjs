// The lines that go into a copy of the turntable (../../../work-animations/src/home.js), as exact replacements, so the build stops when that
// file changes. Plugging this in for good means making these edits there.
const LINES = [
  // the laptop's screen: it rests on the M and plays while the card is highlighted. Without a mouse the card in the middle of the window counts as that
  ["import { FreeLaptop, Laptop, TODAY, clean, renderer } from './laptop.js';", "import { FreeLaptop, Laptop, TODAY, clean, renderer } from './screen/laptop.js';"],
  ['w, h, c.o.v.toFixed(3), stats.look].join()', 'w, h, c.o.v.toFixed(3), stats.look, L.moment].join()'],
  ['busy ||= going; let by = false;', "busy ||= going; if (L) { const away = L.away(O.laptop, own(lap)), r = lap.el.getBoundingClientRect(), near = Math.abs(r.top + r.height / 2 - innerHeight / 2) < innerHeight * .28; busy = L.play(reduced ? 0 : dt * O.rate / 1000, { on: lap.on, away, still: reduced, lit: O.touch ?? !mouse ? near && away < 75 : !!(lap.over || lap.auto || lap.focus) }) || busy; } let by = false;"],
  ["toggle('is-hover', !!(c.over || c.auto)); if (reduced) return;", "toggle('is-hover', !!(c.over || c.auto)); if (reduced) { kick(); return; }"],
  ['Laptop.setToday(L, TODAY); stand();', "Laptop.setToday(L, TODAY); L.fresh = () => { drawnAs = ''; kick(); }; L.setScreen(O.screen || {}); stand();"],
  ['let again = false; if (m.rule)', "let again = false; if (m.touch !== undefined) O.touch = m.touch ? true : undefined; if (m.screen) { O.screen = m.screen; L?.setScreen(m.screen); } if (m.restart) L?.player.restart(); if (m.show) L?.player.show(m.show); if (m.size) { O.size = m.size; drawnAs = phoneAs = ''; if (L) fit(); } if (m.rule)"],
  // the objects stand up as the section comes in, but the laptop's lid is open from the start: "i dont think we need to open the laptop in the begining"
  ['open = c.q < 1 ? mix(6, O.laptop.lidAngle, c.q) : O.laptop.lidAngle;', 'open = O.laptop.lidAngle;'],
  // in a small window the cards are in view before anyone scrolls, and then they stand up by themselves. That is decided again for each window, or full screen would find them standing already
  ['const again = () => { fit();', 'const again = () => { if (O.arrive === \'open\' && !reduced) { for (const [k, el] of [...cards.map((c) => [c.i, c.el]), ...(O.title ? [[\'title\', title]] : [])]) { if (!tall1(el)) delete clock[k]; else clock[k] ||= new Move(1); } scrub(); } fit();'],
  // the objects' sizes, over what the site gives them. The two that are drawn by the graphics card get more pixels, so bigger is not blurry
  ["const O = { turn: 'spin',", "const O = { size: { lap: 1, square: 1, phone: 1 }, turn: 'spin',"],
  ["maskImage: top + H < c.height - 2 ? 'linear-gradient(#000 88%, transparent)' : '' }); }", "maskImage: top + H < c.height - 2 ? 'linear-gradient(#000 88%, transparent)' : '', transform: O.size.lap === 1 ? '' : `scale(${O.size.lap})`, transformOrigin: `50% ${((lap.el.querySelector('.wg-card__kind').getBoundingClientRect().bottom + lap.el.querySelector('.wg-card__tags').getBoundingClientRect().top) / 2 - c.top - top).toFixed(1)}px` }); }"],
  ['[data-card=framework] > :not(canvas){position:relative;z-index:1}', '[data-card=framework] > :not(canvas){position:relative;z-index:1}:is([data-card=haven],[data-card=design-system]) > :is(.wg-card__head,.wg-card__kind,.wg-card__tags){position:relative;z-index:1}'],
  ['dpr = Math.min(devicePixelRatio, 2) / (stats.rough', 'dpr = Math.min(devicePixelRatio, 2) * Math.max(1, O.size.lap) / (stats.rough'],
  ['s = sh ? size(p) : 1 + .035 * p, high', 's = (sh ? size(p) : 1 + .035 * p) * O.size.square, high'],
  ['flat.style.transform = p || tip || turned || up ?', 'flat.style.transform = p || tip || turned || up || s !== 1 ?'],
  ['D.renderer.domElement.style.opacity = c.o.v; if (key === phoneAs)', "D.renderer.domElement.style.opacity = c.o.v; if (phoneSize !== O.size.phone) { phoneSize = O.size.phone; D.renderer.domElement.style.transform = phoneSize === 1 ? '' : `scale(${phoneSize})`; D.renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * Math.max(1, phoneSize)); phoneAs = ''; } if (key === phoneAs)"],
  ["let D = null, REST = null, phoneAs = '',", "let phoneSize = 1, D = null, REST = null, phoneAs = '',"],
  // one frame that goes wrong must not stop the ones after it: without this the objects would only move while someone scrolls
  ['function frame(at) {\n', 'function frame(at) { try { step(at); } catch (x) { stats.broke = (stats.broke || 0) + 1; if (stats.broke < 4) console.error(x); if (!raf) raf = -setTimeout(() => { raf = 0; kick(); }, stats.broke < 60 ? 16 : 500); } }\nfunction step(at) {\n'],
  // steady: what Chadwick describes, "rotate softly" with nothing touching it, and "if you scroll in or out, then you get that like driven by speed
  // moment". In view the scroll leaves the soft turn alone. Only coming in and leaving speed it up, and always the same way round. Off unless asked for
  ["const v = Math.abs(ds) < .6 ? clamp(ds / dt * O.rule.drive, -4, 4) : 0,", "const v = Math.abs(ds) >= .6 ? 0 : O.steady ? clamp(Math.abs(ds) / dt * O.rule.drive, 0, 4) * SCRUB(clamp((off - .24) / .3)) : clamp(ds / dt * O.rule.drive, -4, 4),"],
  // holds: the object under the mouse comes round and stays while the page scrolls, as it did until the cards began to wait. Only the white and the words wait
  ["const met = !!(c.over || c.auto || c.focus), goes", "const met = !!(c.over || c.auto || c.focus || (O.holds && window.CardWait?.under === c.el)), goes"],
  ["let again = false; if (m.touch", "let again = false; for (const k of ['steady', 'holds']) if (m[k] !== undefined) O[k] = !!m[k]; if (m.touch"],
];
export const plug = (s) => { for (const [a, b] of LINES) { if (s.split(a).length !== 2) throw new Error('home.js of the turntable changed, so look again: ' + a); s = s.replace(a, () => b); } return s.replaceAll("from './rule.js'", "from '../../work-animations/src/rule.js'").replaceAll("from './turns.js'", "from '../../work-animations/src/turns.js'"); };
