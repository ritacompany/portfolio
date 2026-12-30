// Three looks for the window on the laptop's screen, as SVG, 1000 by 649 (the shape of the laptop's screen). Every shape a viewer can tell
// apart carries data-part, so the check can count and measure them. No words anywhere.
import { readFileSync } from 'node:fs';
const m = 'data:image/webp;base64,' + readFileSync(new URL('../../../site/assets/work/laptop-screen.webp', import.meta.url)).toString('base64');
export const W = 1000, H = 649;
const r = (x, y, w, h, q, fill, more = '') => `<rect data-part x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${fill}" ${more}/>`;
const o = (x, y, q, fill, more = '') => `<circle data-part cx="${x}" cy="${y}" r="${q}" fill="${fill}" ${more}/>`;
const tick = (x, y, s, c, w) => `<path data-part d="M${x - .5 * s} ${y + .04 * s}L${x - .12 * s} ${y + .4 * s}L${x + .54 * s} ${y - .36 * s}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const M = (x, y, s, q, id) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${q}"/></clipPath><g data-part data-mark clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#3af146"/><image href="${m}" x="${x + s * .06}" y="${y + s * .21}" width="${s * .88}" height="${s * .572}" preserveAspectRatio="none"/></g>`;
const hand = (x, y, k = 1) => `<g data-hand transform="translate(${x} ${y}) scale(${k})"><path d="M0 0L0 58L14.5 45L24 67L36 62L26.5 40.5L46 40.5Z" fill="#fff" stroke="#050505" stroke-width="5" stroke-linejoin="round"/></g>`;
const noise = (id, a, f = .8) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${a} ${a} 0 0 ${-a * .62}"/></filter><rect data-noise width="${W}" height="${H}" filter="url(#${id})" style="mix-blend-mode:overlay"/>`;
const G = '#3af146', INK = '#0d0f0d';

export const LOOKS = [
  { id: 'a', name: 'A. A web page', bg: 'one colour', svg: () => { // laid out like a website: a menu across the top, a big heading and three cards. The first card is the item being done
    const x = 78, y = 52, w = 844, h = 545, cw = 244; return `<rect data-bg="flat" width="${W}" height="${H}" fill="#eceae3"/>
    <g data-window="${x},${y},${w},${h},52"><rect data-part x="${x}" y="${y}" width="${w}" height="${h}" rx="52" fill="${INK}"/><path data-part d="M${x} ${y + 84}V${y + 52}a52 52 0 0 1 52 -52H${x + w - 52}a52 52 0 0 1 52 52V${y + 84}Z" fill="#2a2e2a"/>
    ${['#ff5f57', '#febc2e', '#28c840'].map((c, i) => o(x + 54 + i * 36, y + 43, 13, c)).join('')}${r(x + 190, y + 21, w - 250, 44, 22, '#454b45')}
    ${M(x + 38, y + 108, 54, 18, 'ma')}${[0, 1].map((i) => r(x + 548 + i * 92, y + 125, 66, 20, 10, '#5d645d')).join('')}${r(x + 730, y + 111, 76, 48, 24, G)}
    ${r(x + 38, y + 196, 500, 46, 23, '#e9ede8')}${r(x + 38, y + 258, 330, 26, 13, '#5d645d')}
    ${[0, 1, 2].map((i) => { const X = x + 38 + i * (cw + 18), on = !i; return r(X, y + 318, cw, 190, 44, on ? G : '#232823') + o(X + 64, y + 380, on ? 30 : 28, 'none', `stroke="${on ? '#071a09' : '#697069'}" stroke-width="${on ? 14 : 10}"`) + r(X + 36, y + 456, [150, 120, 164][i], 28, 14, on ? '#071a09' : '#697069'); }).join('')}</g>
    ${hand(x + 106, y + 382, 1)}`; } },
  { id: 'b', name: 'B. One big list', bg: 'a gradient with noise', svg: () => { // only the thing that matters: this week, and the item being done
    const x = 92, y = 56, w = 816, h = 537; return `<defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1a8c"/><stop offset=".5" stop-color="#8a2be0"/><stop offset="1" stop-color="#ff6b8b"/></linearGradient></defs><rect data-bg="gradient" width="${W}" height="${H}" fill="url(#gb)"/>${noise('nb', 1.5)}
    <g data-window="${x},${y},${w},${h},66"><rect data-part x="${x}" y="${y}" width="${w}" height="${h}" rx="66" fill="${INK}"/>
    ${[0, 1, 2].map((i) => o(x + 60 + i * 38, y + 54, 14, '#767d76')).join('')}${r(x + 200, y + 34, w - 254, 40, 20, '#262a26')}
    ${[0, 1, 2, 3].map((i) => r(x + 36 + i * 188, y + 106, 180, 28, 14, i < 2 ? G : '#333933')).join('')}
    ${r(x + 36, y + 158, w - 72, 162, 52, G)}${o(x + 122, y + 239, 34, 'none', 'stroke="#071a09" stroke-width="15"')}${r(x + 196, y + 220, 380, 38, 19, '#071a09')}
    ${r(x + 36, y + 339, w - 72, 162, 52, '#1f231f')}${o(x + 122, y + 420, 32, 'none', 'stroke="#646b64" stroke-width="11"')}${r(x + 196, y + 402, 300, 36, 18, '#646b64')}</g>
    ${hand(x + 128, y + 246, 1.4)}`; } },
  { id: 'c', name: 'C. Floating panels', bg: 'a gradient with noise', svg: () => { // the browser comes apart: its bar, the list and the week's progress are separate rounded pieces with the background between them
    const p = 'rgba(9,11,14,.84)', x = 74, y = 52; return `<defs><radialGradient id="gc" cx=".2" cy=".12" r="1.15"><stop offset="0" stop-color="#5dffb0"/><stop offset=".38" stop-color="#15b8b0"/><stop offset=".72" stop-color="#1746c8"/><stop offset="1" stop-color="#150b57"/></radialGradient></defs><rect data-bg="gradient" width="${W}" height="${H}" fill="url(#gc)"/>${noise('nc', 1.5)}
    <g data-window="${x},${y},852,545,46"><rect data-part x="${x}" y="${y}" width="852" height="92" rx="46" fill="${p}"/>
    ${[0, 1, 2].map((i) => o(x + 54 + i * 38, y + 46, 14, '#8a9299')).join('')}${r(x + 196, y + 24, 546, 44, 22, 'rgba(255,255,255,.18)')}${M(x + 772, y + 18, 56, 20, 'mc')}
    ${r(x, y + 112, 578, 433, 60, p)}
    ${[0, 1, 2].map((i) => { const Y = y + 194 + i * 134, on = i === 1; return (on ? r(x + 26, Y - 58, 526, 116, 58, 'rgba(58,241,70,.22)', `stroke="${G}" stroke-width="9"`) : '') + (i === 0 ? o(x + 92, Y, 32, G) + tick(x + 92, Y, 31, '#06210a', 10) : o(x + 92, Y, on ? 26 : 26, 'none', `stroke="${on ? G : '#7b838a'}" stroke-width="${on ? 13 : 10}"`)) + r(x + 154, Y - 15, [260, 310, 220][i], 30, 15, on ? '#eef2f4' : '#6a7279'); }).join('')}
    ${r(x + 598, y + 112, 254, 433, 60, G)}${o(x + 725, y + 328, 76, 'none', 'stroke="rgba(6,33,10,.22)" stroke-width="34"')}<path data-part d="M${x + 725} ${y + 252}a76 76 0 0 1 0 152" fill="none" stroke="#06210a" stroke-width="34" stroke-linecap="round"/></g>
    ${hand(x + 98, y + 336, 1.35)}`; } },
];
export const svg = (l, w = W) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${w * H / W}" style="display:block">${l.svg()}</svg>`;
