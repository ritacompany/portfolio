// The pictures and the two typefaces the screen is drawn with.
import art from '../../../site/assets/work/laptop-screen.webp';
import blocks from './img/blocks.webp'; import streaks from './img/streaks.webp'; import bands from './img/bands.webp';
import heebo from '../../../site/assets/fonts/heebo-var-latin.woff2'; import plex from '../../../site/assets/fonts/plex-mono-400.woff2';
import { kit, wallpaper } from './story.js';
export const PICTURES = { blocks, streaks, bands };
const pic = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const held = new Map(), one = (src) => { if (!held.has(src)) held.set(src, pic(src)); return held.get(src); };
export async function load() { const faces = [new FontFace('LS Heebo', `url(${heebo})`, { weight: '100 900' }), new FontFace('LS Plex', `url(${plex})`)]; const [a] = await Promise.all([one(art), ...faces.map((f) => f.load().then((x) => document.fonts.add(x)).catch(() => {}))]); return a; }
// what is drawn from, for these settings and this shape of screen. own is a picture of their own, as an address
export async function make(S, aspect, own) { const a = await one(art), im = await one(S.bg === 'own' && own ? own : PICTURES[S.bg] || blocks).catch(() => one(blocks)), bg = wallpaper(im, S, aspect); return { big: kit(a, bg), tiny: kit(a, bg, true) }; }
