// Runs inside the copy of the home page that the designer shows. It puts a canvas on the Framework card and tells the
// designer how big that card is and whether a mouse is on it; the designer draws the laptop and sends the picture back.
const card = document.querySelector('[data-card=framework]'), cv = document.createElement('canvas'), out = cv.getContext('bitmaprenderer'), tell = (m) => parent.postMessage({ laptop: 1, ...m }, '*');
cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;pointer-events:none;z-index:0'; card.prepend(cv);
const st = document.createElement('style'); st.textContent = '[data-card=framework] > :not(canvas){position:relative;z-index:1}[data-card=framework]{overflow:hidden}'; document.head.append(st);
// Where the laptop stands is the site's own rule (js/work-devices.js): as big as the hidden square asks and 12 pixels over its
// bottom edge. The designer draws a whole 480 by 507 card with its laptop's foot at 385.4, so that picture is sized and moved to fit.
let tall = 0; // how much of the picture's height the resting laptop takes, sent along with it
const media = card.querySelector('.wg-card__media'), square = card.querySelector('.wg-card__ph'); media.classList.add('has-device');
const size = () => { const c = card.getBoundingClientRect(), q = square.getBoundingClientRect(), foot = q.bottom - c.top - 12, room = foot - (media.getBoundingClientRect().top - c.top) - 2, k = Math.min(q.width / 217, tall ? room / (tall * 507) : 9) /* never up into the heading */, w = 480 * k, h = 507 * k, top = foot - 385.4 * k; Object.assign(cv.style, { width: w + 'px', height: h + 'px', left: (q.left + q.right) / 2 - c.left - w / 2 + 'px', top: top + 'px', maskImage: top + h < c.height - 2 ? 'linear-gradient(#000 88%, transparent)' : '' }); tell({ size: [w, h] }); }, home = () => document.getElementById('work').scrollIntoView({ behavior: 'instant', block: 'start' });
addEventListener('message', (e) => { if (e.source !== parent || !e.data?.picture) return; if (Math.abs(e.data.tall - tall) > .002) { tall = e.data.tall; size(); } out.transferFromImageBitmap(e.data.picture); cv.dataset.drawn = e.data.n; });
card.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') tell({ hover: 1 }); }); card.addEventListener('pointerleave', () => tell({ hover: 0 }));
addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && (a.getAttribute('href') || '#') === '#') { e.preventDefault(); e.stopPropagation(); } }, true); // this copy is one page, so its links stay put
// hold the work section in view while pictures and fonts above it settle, until he scrolls; a new width starts over
let w = innerWidth, his = false; for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(e, () => { his = true; }, { passive: true, capture: true });
addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; his = false; } }); new ResizeObserver(() => { if (!his) home(); }).observe(document.body); const sized = new ResizeObserver(size); sized.observe(card); sized.observe(square); addEventListener('load', () => { if (!his) home(); }); home(); size();
