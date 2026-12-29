// What happens on the laptop's screen. Each idea is a small object: it is told when the card arrives, when the mouse comes,
// moves and goes, and it draws the screen for this moment. Chadwick's picture is never drawn again: it is uncovered,
// zoomed into, cut into strips or bent, always from its own pixels.
import line from './line.json';
import { Move, TRAVEL, OUT, clamp, mix } from './rule.js';
const GREEN = '#3bf545', PW = 2048, PH = 1330, PIC = PW / PH, LINEAR = (t) => t;
// Mondai's own colours, from site/css/tokens.css (--mondai-*), after the green in the picture
export const COLOURS = [null, '#00ffe7', '#cc14f9', '#ec6d3d'];

const canvas = (w, h, cpu) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.g = c.getContext('2d', { willReadFrequently: !!cpu }); return c; };
// the pictures at two sizes: full for the screen, tiny for working out the light it throws
export function prepare(art, apps) {
  const full = canvas(PW, PH, true); full.g.drawImage(art, 0, 0, PW, PH);
  const px = full.g.getImageData(0, 0, PW, PH), d = px.data, gr = [d[0], d[1], d[2]], c = (PH * 0.605 | 0) * PW * 4 + PW * 2, ink = [d[c], d[c + 1], d[c + 2]];
  for (let i = 0; i < d.length; i += 4) { const a = clamp((gr[1] - d[i + 1]) / (gr[1] - ink[1])); d[i] = ink[0]; d[i + 1] = ink[1]; d[i + 2] = ink[2]; d[i + 3] = Math.round(a * 255); }
  full.g.putImageData(px, 0, 0);
  const css = (q) => `rgb(${q.join()})`, at = (w, cpu) => { const s = w / PW, draw = (im, W, H) => { const k = canvas(W, H, cpu); k.g.imageSmoothingQuality = 'high'; k.g.drawImage(im, 0, 0, W, H); return k; };
    return { art: draw(art, w, Math.round(PH * s)), mark: draw(full, w, Math.round(PH * s)), layer: canvas(w, Math.round(PH * s), cpu), apps: apps.map((a) => draw(a, Math.round(a.width * Math.min(1, s * 1.6)), Math.round(a.height * Math.min(1, s * 1.6)))), green: css(gr), ink: css(ink) }; };
  return { big: at(PW, false), tiny: at(128, true) };
}
// where the picture sits on a screen of this size: the designer's own rule, as big as fits, green around it
const seat = (W, H) => { const k = Math.min(W / PIC, H); return { x: (W - k * PIC) / 2, y: (H - k) / 2, w: k * PIC, h: k }; };
const whole = (g, W, H, K) => { const s = seat(W, H); g.fillStyle = K.green; g.fillRect(0, 0, W, H); g.drawImage(K.art, s.x, s.y, s.w, s.h); };
const black = (g, W, H) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); };

// the middle line of the squiggle, a little longer at both ends so its cut ends are never trimmed
const P = line.points, far = (a, b, by) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); return [a[0] + (a[0] - b[0]) / l * by, a[1] + (a[1] - b[1]) / l * by]; };
const LINE = [far(P[0], P[1], 70), ...P, far(P.at(-1), P.at(-2), 70)], LONG = LINE.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - LINE[i][0], p[1] - LINE[i][1]), 0);
let track; const path = () => { if (!track) { track = new Path2D(); LINE.forEach((p, i) => (i ? track.lineTo(...p) : track.moveTo(...p))); } return track; };

const still = () => ({ arrive() {}, enter() {}, leave() {}, move() {}, reset() {}, rest() {}, tick: () => false, draw: whole });

// A. One line: it draws itself, and on hover it runs out one side and back in the other
function oneLine(env) {
  const seen = new Move(1), run = new Move(0);
  return { arrive() { seen.set(0); seen.to(1, env.beat * 2, env.now(), LINEAR); }, enter() { run.to(1, env.beat * 2 * Math.max(.4, 1 - run.v), env.now(), LINEAR); }, leave() { run.to(0, env.beat * 1.5 * Math.max(.4, run.v), env.now(), LINEAR); }, move() {},
    reset() { seen.set(0); run.set(0); }, rest() { seen.set(1); run.set(0); }, tick(now) { const a = seen.tick(now), b = run.tick(now); return a || b; },
    draw(g, W, H, K) {
      const r = run.v, parts = seen.v < 1 ? [[0, TRAVEL(seen.v)]] : r <= 0 || r >= 1 ? null : [[TRAVEL(clamp(r / .78)), 1], [0, TRAVEL(clamp((r - .22) / .78))]];
      if (!parts) return whole(g, W, H, K);
      const s = seat(W, H), L = K.layer, q = L.g; g.fillStyle = K.green; g.fillRect(0, 0, W, H); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, L.width, L.height); q.scale(L.width / PW, L.width / PW);
      q.lineWidth = line.thick * 1.3; q.lineCap = 'butt'; q.lineJoin = 'round'; q.strokeStyle = '#000';
      for (const [a, b] of parts) if (b - a > .001) { q.setLineDash([(b - a) * LONG, LONG * 3]); q.lineDashOffset = -a * LONG; q.stroke(path()); }
      q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-in'; q.drawImage(K.mark, 0, 0); g.drawImage(L, s.x, s.y, s.w, s.h);
    } };
}

// B. Look inside: the camera goes into the black of the line, and the black is the product
function lookInside(env) {
  const wake = new Move(1), dive = new Move(0), page = new Move(0); let timer = 0;
  const next = () => { timer = env.later(env.beat * 2.5, () => { if (page.v < K_LAST) { page.to(Math.round(page.v) + 1, env.beat, env.now(), TRAVEL); env.kick(); if (Math.round(page.b) < K_LAST) next(); } }); };
  const K_LAST = 2, F = [1024, 806], DEEP = Math.log(19);
  return { arrive() { wake.set(0); wake.to(1, env.beat * 2, env.now(), LINEAR); },
    enter() { env.cancel(timer); if (dive.v < .5 && !page.on) page.set(0); dive.to(1, env.beat * 2 * Math.max(.4, 1 - dive.v), env.now(), LINEAR); next(); }, leave() { env.cancel(timer); dive.to(0, env.beat * 1.2 * Math.max(.4, dive.v), env.now(), LINEAR); }, move() {},
    reset() { env.cancel(timer); wake.set(0); dive.set(0); page.set(0); }, rest() { env.cancel(timer); wake.set(1); dive.set(0); page.set(0); }, tick(now) { const a = wake.tick(now), b = dive.tick(now), c = page.tick(now); return a || b || c; },
    draw(g, W, H, K) {
      if (wake.v <= 0) return black(g, W, H);
      const t = dive.v > 0 ? TRAVEL(clamp(dive.v / .66)) : 1 - TRAVEL(clamp(wake.v)), z = Math.exp(DEEP * t), s = seat(W, H);
      if (t <= 0) return whole(g, W, H, K);
      const k = s.w / PW, fx = s.x + F[0] * k, fy = s.y + F[1] * k, pull = (1 - 1 / z) / (1 - Math.exp(-DEEP)), cx = mix(fx, W / 2, pull), cy = mix(fy, H / 2, pull);
      g.fillStyle = K.green; g.fillRect(0, 0, W, H); g.drawImage(K.mark, cx + (s.x - fx) * z, cy + (s.y - fy) * z, s.w * z, s.h * z);
      const up = clamp((dive.v - .42) / .58); if (up <= 0) return;
      const size = mix(.72, 1, OUT(up)), i = Math.floor(page.v), f = page.v - i; g.save(); g.globalAlpha = clamp(up * 2.2); g.fillStyle = '#060606'; g.fillRect(0, 0, W, H); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.translate(W / 2, H / 2); g.scale(size, size);
      for (const [n, dy] of [[i, -f], [i + 1, 1 - f]]) { const a = K.apps[n]; if (!a || (n > i && !f)) continue; const c = Math.max(W / a.width, H / a.height); g.drawImage(a, -a.width * c / 2, -a.height * c / 2 + dy * H, a.width * c, a.height * c); } g.restore();
    } };
}

// C. New colour: the picture is cut into strips that roll round to the next colour, one after the other
function newColour(env) {
  const N = 7, LAG = .075, roll = new Move(1); let from = 0, to = 0; // -1 is the dark screen before anything has arrived
  const go = (n) => { from = to; to = n; roll.set(0); roll.to(1, env.beat * 2, env.now(), LINEAR); };
  return { arrive() { to = -1; go(0); }, enter() { if (!roll.on) go(to + 1); }, leave() {}, move() {}, reset() { from = to = -1; roll.set(1); }, rest() { from = to = 0; roll.set(1); }, tick: (now) => roll.tick(now), colour: () => to,
    draw(g, W, H, K) {
      const s = seat(W, H), face = (n, x, w, y) => { if (n < 0) { g.fillStyle = '#000'; g.fillRect(x, y, w, H); return; } g.fillStyle = COLOURS[n % COLOURS.length] || K.green; g.fillRect(x, y, w, H);
        const a = Math.max(x, s.x), b = Math.min(x + w, s.x + s.w); if (b > a) g.drawImage(K.mark, (a - s.x) / s.w * K.mark.width, 0, (b - a) / s.w * K.mark.width, K.mark.height, a, y + s.y, b - a, s.h); };
      if (!roll.on) { if (to === 0) return whole(g, W, H, K); return face(to, 0, W, 0); }
      for (let i = 0; i < N; i++) { const x = Math.round(W * i / N), w = Math.round(W * (i + 1) / N) - x, t = TRAVEL(clamp((roll.v - i * LAG) / (1 - (N - 1) * LAG))), y = Math.round(H * t); g.save(); g.beginPath(); g.rect(x, 0, w, H); g.clip(); if (t < 1) face(from, x, w, -y); if (t > 0) face(to, x, w, H - y); g.restore(); }
    } };
}

// D. Plucked: the line is a string held at both ends. The mouse pushes it; let go and it rings until it is still
function plucked(env) {
  const N = 48, y = new Float64Array(N), v = new Float64Array(N), DT = 1 / 600, C2 = (5.4 * (N - 1)) ** 2, X0 = 160 / PW, X1 = 1888 / PW; let finger = null, last = 0, awake = false;
  const wake = () => { if (!awake) { awake = true; last = env.now(); } };
  const pluck = (at, by) => { for (let i = 1; i < N - 1; i++) { const u = i / (N - 1); y[i] += by * (u < at ? u / at : (1 - u) / (1 - at)); } wake(); };
  const calm = () => { y.fill(0); v.fill(0); finger = null; awake = false; };
  const at = (x) => { const u = clamp((x - X0) / (X1 - X0)) * (N - 1), i = Math.min(N - 2, u | 0); return mix(y[i], y[i + 1], u - i); };
  return { arrive() { calm(); pluck(.5, .3); }, enter(u, w) { finger = { u: .5, w: 0 }; this.move(u, w); }, leave() { finger = null; wake(); }, move(u = .5, w = 0) { if (!finger) return; finger.u = clamp((u - X0) / (X1 - X0), .08, .92); finger.w = clamp(w, -1, 1) * .3; wake(); }, reset: calm, rest: calm,
    tick(now) { if (!awake) return false; let steps = Math.min(120, Math.round((now - last) / 1000 / DT)); if (steps < 1) return true; last = now; let e = 0;
      while (steps--) { for (let i = 1; i < N - 1; i++) { let a = C2 * (y[i - 1] - 2 * y[i] + y[i + 1]) / 1 - 2.6 * v[i] + 26 * (v[i - 1] - 2 * v[i] + v[i + 1]); if (finger) { const d = (i / (N - 1) - finger.u) / .1, k = Math.exp(-d * d); a += k * (5200 * (finger.w - y[i]) - 40 * v[i]); } v[i] += a * DT; } for (let i = 1; i < N - 1; i++) y[i] += v[i] * DT; }
      for (let i = 0; i < N; i++) e = Math.max(e, Math.abs(v[i]) * .08, finger ? 0 : Math.abs(y[i])); if (e < .0012) { if (!finger) { y.fill(0); } v.fill(0); awake = false; } return awake; },
    draw(g, W, H, K) { let flat = true; for (let i = 0; i < N; i++) if (y[i]) { flat = false; break; } if (flat) return whole(g, W, H, K);
      const s = seat(W, H), m = K.mark, st = Math.max(1, Math.round(W / 512)); g.fillStyle = K.green; g.fillRect(0, 0, W, H); for (let x = Math.floor(s.x); x < s.x + s.w; x += st) { const u = (x - s.x) / s.w, w = Math.min(st, s.x + s.w - x); if (u < 0) continue; g.drawImage(m, u * m.width, 0, w / s.w * m.width, m.height, x, s.y + at(u + w / 2 / s.w) * s.h, w, s.h); } },
    bend: () => Math.max(...y.map(Math.abs)) };
}
export const SCREENS = { today: still, line: oneLine, inside: lookInside, colour: newColour, pluck: plucked };
