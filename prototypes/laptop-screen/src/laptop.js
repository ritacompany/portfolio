// The turning laptop of prototypes/work-animations with a screen that plays the story. The picture on the screen also lights the keys and
// the air around it, so all of them are fed from the same moment. Both folders are read and never changed.
import * as THREE from 'three';
import { FreeLaptop as Turning, Laptop, renderer, TODAY, clean } from '../../work-animations/src/laptop.js';
import { sizes } from '../../laptop-designer/src/shape.js';
import { draw } from './story.js'; import { load, make } from './load.js'; import { Player } from './player.js';
export { Laptop, renderer, TODAY, clean, load as screenReady };
const WIDE = 1024;
export class FreeLaptop extends Turning {
  constructor(data, art, patterns) { const c = document.createElement('canvas'); c.width = WIDE; c.height = 665; const g = c.getContext('2d'); g.drawImage(art, 0, 0, c.width, c.height); super(data, c, patterns); this.screen = c; this.ink = g; this.shape = 0; this.player = new Player({}); this.shown = ''; this.drawn = 0;
    const t = document.createElement('canvas'); t.width = 32; t.height = 24; this.dot = t.getContext('2d', { willReadFrequently: true }); }
  update(S) { super.update(S); if (!this.player) return; const d = sizes(S), m = this.groups?.lid.children.find((o) => o.name === 'screen'); if (!m) return;
    if (m.userData.fit !== m.geometry) { m.userData.fit = m.geometry; const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + (p.getX(i) - d.sx) / d.sw, .5 + (p.getY(i) - d.sy) / d.sh); uv.needsUpdate = true; } // the canvas is the whole screen, whatever its shape
    this.u.uUv.value.set(1 / d.sw, 1 / d.sh); const shape = d.sw / d.sh; if (Math.abs(shape - this.shape) > 1e-3) { this.shape = shape; this.screen.height = Math.round(WIDE / shape); this.tex.dispose(); this.shown = ''; this.get(); } }
  // mine: a picture of their own for the background. (own is taken: the turntable keeps the laptop's turn there)
  setScreen(S, mine) { this.player.set(S); const S1 = this.player.S, look = [S1.bg, S1.bright, S1.colour, S1.hue, S1.soft, S1.zoom, S1.side, mine?.length, mine?.slice(-40)].join(); if (look !== this.look) { this.look = look; this.mine = mine; this.get(); } this.shown = ''; }
  get() { const n = this.asked = (this.asked || 0) + 1; make(this.player.S, this.shape || 1.54, this.mine).then((k) => { if (n !== this.asked) return; this.kit = k; this.shown = ''; this.fresh?.(); }); }
  // how far the screen is turned from your eye, in degrees, worked out from the pose and not from the last picture
  away(S, own) { const lid = this.groups.lid; lid.updateMatrix(); const q = this.pose(S, 0), a = new THREE.Quaternion(), n = new THREE.Vector3(0, 0, 1).transformDirection(lid.matrix); if (own) q.multiply(a.setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(own.ry))).multiply(a.setFromAxisAngle(new THREE.Vector3(1, 0, 0), THREE.MathUtils.degToRad(own.rx))); return THREE.MathUtils.radToDeg(n.applyQuaternion(q).angleTo(this.camera.position.clone().sub(this.mid))); }
  // move the clock and put that moment on the screen. Less motion: always the same still
  play(dt, see) { const P = this.player; const ran = see.still ? false : P.tick(dt, see); if (see.still) P.t = P.p.done + 1; if (see.on) this.show(); return ran; }
  show() { if (!this.kit) return; const P = this.player, key = P.name; if (key === this.shown) return; this.shown = key; this.drawn++; draw(this.ink, this.screen.width, this.screen.height, P.t, P.S, this.kit.big); this.tex.needsUpdate = true; this.dot.save(); draw(this.dot, 32, 24, P.t, P.S, this.kit.tiny); this.dot.restore(); this.small = this.dot.getImageData(0, 0, 32, 24).data; this.airKey = ''; }
  get moment() { return this.shown; }
}
