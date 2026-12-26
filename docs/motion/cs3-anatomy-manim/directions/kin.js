// The shared look: the concept animator's cards, lines, labels and icons, drawn as solids by the Anatomy kit.
// Seen from straight above (elevation 90, azimuth 90) a scene IS the flat picture. Tip the camera and the same parts have height.
// The kit's own functions (iso, slabOf, cylinder, solidSvg ...) are in scope when this runs; see build.mjs.
const ICON = {
  grid: '<rect x="4" y="4" width="7" height="7" rx=".5"/><rect x="13" y="4" width="7" height="7" rx=".5"/><rect x="4" y="13" width="7" height="7" rx=".5"/><rect x="13" y="13" width="7" height="7" rx=".5"/>',
  loop: '<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M17.5 3.5v3.8h-3.8"/>',
  doc: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6"/>',
  code: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
  list: '<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01"/>',
  dots: '<circle cx="6" cy="12" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>',
  check: '<rect x="4" y="4" width="16" height="16" rx=".5"/><path d="M8 12.5l3 3 5-6"/>',
  checks: '<path d="M4 7.5l2 2 3.5-4M4 15.5l2 2 3.5-4M12 8h8M12 16h8"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>',
  layers: '<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/>',
  spark: '<path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z"/>',
  person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c.9-3.4 3.6-5 7-5s6.1 1.6 7 5"/>',
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sine = (t) => (1 - Math.cos(Math.PI * clamp(t))) / 2;
const seg = (t, a, b) => clamp((t - a) / (b - a)), out = (t) => 1 - (1 - clamp(t)) ** 4, mix = (a, b, t) => a + (b - a) * t;
const spring = (t) => t <= 0 ? 0 : 1 - Math.exp(-9 * t) * (Math.cos(12 * t) + 9 / 12 * Math.sin(12 * t));
const hue = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');
// A camera that keeps the world point c on the screen point o. px is screen pixels for one unit, seen from above.
function camera(px, az, el, c, o) { const p = { origin: [0, 0], scale: px / Math.sqrt(1.6), azimuth: az, elevation: el }, [x, y] = iso([c[0], c[1], c[2] || 0], p); return { ...p, origin: [o[0] - x, o[1] - y] }; }
// tip 0 is the flat picture, tip 1 is the machine.
const tipped = (tip, c, o, px0, px1, az = 60, el = 38) => camera(mix(px0, px1, tip), mix(90, az, tip), mix(90, el, tip), c, o);

function Kin(P) {
  const at = (p) => iso(p, P), K = {};
  K.P = P;
  K.solid = (paths, cls = '', style = '') => `<g class="k ${cls}"${style ? ` style="${style}"` : ''}>${solidSvg(paths, { tone: 'hi', crease: 'none' })}</g>`;
  K.box = (x, y, w, d, z, h, r = 1, cls = '', style = '') => K.solid(slabOf({ x, y, w, d, r: Math.min(r, w / 2, d / 2) }, z, h, P, 6), cls, style);
  K.can = (x, y, r, z, h, cls = '', style = '') => K.solid(cylinder(x, y, r, z, h, P, r > 14 ? 72 : 32), cls, style);
  K.icon = (name, x, y, z, s, cls = '') => `<g class="ic ${cls}" transform="${topMatrix([x, y], z, P, 'x')} scale(${s / 24})">${ICON[name]}</g>`;
  K.text = (t, x, y, z, s = 6.4, cls = '', anchor = 'start') => `<text class="lb ${cls}" transform="${topMatrix([x, y], z, P, 'x')}" font-size="${s}" text-anchor="${anchor}">${t}</text>`;
  K.flat = (x, y, w, d, r, z, cls = 'bar', style = '') => `<path class="${cls}"${style ? ` style="${style}"` : ''} d="${planOutline({ x, y, w, d, r: Math.min(r, w / 2, d / 2) }, z, P, 5)}"/>`;
  K.line = (pts, cls = 'ln', style = '') => `<path class="${cls}"${style ? ` style="${style}"` : ''} d="${pathOf(pts.map(at))}"/>`;
  K.face = (pts, cls, style = '') => `<path class="${cls}"${style ? ` style="${style}"` : ''} d="${pathOf(pts.map(at), true)}"/>`;
  K.disc = (x, y, r, z, cls, style = '') => `<path class="${cls}"${style ? ` style="${style}"` : ''} d="${ring(x, y, r, z, P, 40)}"/>`;
  // One of the animator's cards. Inside labels sit under the icon, outside labels on the ground below the card.
  K.card = ({ x, y, w, d, z = 0, h = 8, icon, bars = 0, inside, label, on = 0, cls = '', is = 13, ls = 5.6 }) => {
    const T = z + h, o = [K.box(x, y, w, d, z, h, 4, 'card ' + cls)];
    if (on > 0) o.push(`<g opacity="${on}">${K.box(x, y, w, d, z, h, 4, 'card mine')}</g>`);
    const c = on > .5 ? 'dk' : '';
    if (icon) o.push(K.icon(icon, x + 6, y + 6, T, is, c));
    for (let i = 0; i < bars; i++) o.push(K.flat(x + 7, y + 8.5 + is + i * 6.2, (w - 14) * [.62, .82, .5][i], 3, 1.5, T, on > .5 ? 'bar on' : 'bar'));
    if (inside) [].concat(inside).forEach((t, i) => o.push(K.text(t, x + 7, y + is + 9 + ls + i * (ls + 2), T, ls, c)));
    if (label) o.push(K.text(label, x, y + d + 11, z));
    return o.join('');
  };
  K.person = (x, y, z, k = 1) => k <= 0 ? '' : `<g opacity="${clamp(k)}">${K.can(x, y, 6.4, z, 2.4, 'me')}${K.icon('person', x - 4.4, y - 4.4, z + 2.4, 8.8, 'pk')}</g>`;
  return K;
}
const KIN_CSS = `
  .iso-svg path,.iso-svg circle,.iso-svg rect{vector-effect:non-scaling-stroke}
  .k .iso-fill{fill:#0b0b0d}.k .iso-top{fill:#0b0b0d}.k .iso-edge{stroke:#5c645b;stroke-width:1.6px}
  .k .iso-shade[data-shade="0"]{fill:#060607}.k .iso-shade[data-shade="1"]{fill:#0d0d0f}.k .iso-shade[data-shade="2"]{fill:#17181a}.k .iso-shade[data-shade="3"]{fill:#1d1e20}
  .ground .iso-top,.ground .iso-fill{fill:#121214}.ground .iso-edge{stroke:#2c2f2c}
  .part .iso-top{fill:#1c1d1f}.part .iso-edge{stroke:#4a504a}
  .mine .iso-top,.mine .iso-fill{fill:#39f145}.mine .iso-shade{fill:#09c916!important}.mine .iso-shade[data-shade="0"],.mine .iso-shade[data-shade="1"]{fill:#099a15!important}.mine .iso-edge{stroke:#39f145}
  .lit .iso-top,.lit .iso-fill{fill:#eefae8}.lit .iso-shade{fill:#a4aea3!important}.lit .iso-shade[data-shade="0"],.lit .iso-shade[data-shade="1"]{fill:#767c74!important}.lit .iso-edge{stroke:#0b0b0d}
  .me .iso-top,.me .iso-fill{fill:#16081a}.me .iso-edge{stroke:#d643fa}.me .iso-shade{fill:#7a0c95!important}
  .ic *{fill:none;stroke:#c9cfc6;stroke-width:1.9px;stroke-linecap:round;stroke-linejoin:round}.ic.dk *{stroke:#080908}.ic.pk *{stroke:#d643fa}
  .lb{font-family:Satoshi;font-weight:500;letter-spacing:.1em;fill:#a4aea3}.lb.dk{fill:#080908}.lb.hi{fill:#eefae8}
  .gap{fill:#000;stroke:none}.bar{fill:#2a2c29;stroke:none}.bar.on{fill:#09c916}.ln{fill:none;stroke:#c9cfc6;stroke-width:1.8px;stroke-linejoin:round}.ln.q{stroke:#3a3f39}
  .sw{fill:none;stroke:#39f145;stroke-width:3px}.band{fill:#39f145;opacity:.1;stroke:none}.dot{fill:#39f145;stroke:none}
  .flag{fill:#e7480d;stroke:none}.pole{fill:none;stroke:#c9cfc6;stroke-width:2.4px;stroke-linecap:round}.hole{fill:#040405;stroke:#5c645b;stroke-width:1.6px}
  .dialface{fill:#060607;stroke:none}.needle{fill:none;stroke:#eefae8;stroke-width:5px;stroke-linecap:round}`;
