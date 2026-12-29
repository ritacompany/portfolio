// The designer's own laptop (prototypes/laptop-designer/src, read and never changed) with a screen that can change.
// The picture on the screen is also the lamp that lights the keys, so both are made from the same canvas.
import { Laptop, renderer } from '../../laptop-designer/src/laptop3d.js';
import { TODAY, clean } from '../../laptop-designer/src/settings.js';
import { sizes } from '../../laptop-designer/src/shape.js';
export { TODAY, clean };
export class LiveLaptop extends Laptop {
  constructor(data, kit, patterns) { const c = document.createElement('canvas'); c.width = 2048; c.height = 1330; const g = c.getContext('2d'); g.fillRect(0, 0, 1, 1); super(data, c, patterns); this.screen = c; this.ink = g; this.kit = kit;
    const t = document.createElement('canvas'); t.width = 32; t.height = 24; this.dot = t.getContext('2d', { willReadFrequently: true }); }
  update(S) { super.update(S); const d = sizes(S), m = this.groups.lid.children.find((o) => o.name === 'screen'), h = Math.max(64, Math.round(2048 * d.sh / d.sw));
    // the canvas is the whole screen, whatever its shape, so a product screen reaches every edge
    if (m && m.userData.fit !== m.geometry) { m.userData.fit = m.geometry; const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + (p.getX(i) - d.sx) / d.sw, .5 + (p.getY(i) - d.sy) / d.sh); uv.needsUpdate = true; }
    if (this.screen.height !== h) { this.screen.height = h; this.tex.dispose(); this.stale = true; }
    this.u.uUv.value.set(1 / d.sw, 1 / d.sh); }
  // put this moment of an idea on the screen
  show(idea) { const c = this.screen, g = this.ink; g.imageSmoothingQuality = 'high'; g.save(); idea.draw(g, c.width, c.height, this.kit.big); g.restore(); this.tex.needsUpdate = true;
    this.dot.save(); idea.draw(this.dot, 32, 24, this.kit.tiny); this.dot.restore(); this.small = this.dot.getImageData(0, 0, 32, 24).data; this.airKey = ''; this.stale = false; }
}
export { Laptop, renderer };
