(() => {
  const isCaps = (el, t) => getComputedStyle(el).textTransform === 'uppercase' || (/[A-Z]/.test(t) && t === t.toUpperCase() && /[A-Z]{3}/.test(t));
  const rows = {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode, t = n.textContent.trim();
    if (!t || t.length < 2) continue;
    const el = n.parentElement; if (!el) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.visibility === 'hidden' || cs.display === 'none' || r.width === 0 || +cs.opacity === 0) continue;
    const fam = cs.fontFamily.split(',')[0].replace(/"/g, '').slice(0, 40);
    const fs = parseFloat(cs.fontSize), ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing);
    const caseV = isCaps(el, t) ? 'caps' : 'sentence';
    const key = [fam, Math.round(fs * 10) / 10, cs.fontWeight, cs.lineHeight, Math.round(ls / fs * 1000) / 10, caseV, cs.color].join('|');
    if (!rows[key]) rows[key] = { font: fam, size: Math.round(fs * 10) / 10, weight: cs.fontWeight, lh: cs.lineHeight, trackingPct: Math.round(ls / fs * 1000) / 10, case: caseV, color: cs.color, count: 0, sample: t.slice(0, 40) };
    rows[key].count++;
  }
  return Object.values(rows).sort((a, b) => b.size - a.size);
})()
