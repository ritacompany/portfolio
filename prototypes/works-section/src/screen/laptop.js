// The turning laptop with a screen that plays the story. The picture on the screen also lights the keys and the air around it, so all of
// them are fed from the same moment. From ../../../laptop-screen/src/laptop.js; the turning itself is ../../../work-animations and untouched.
import * as THREE from 'three';
import { FreeLaptop as Turning, Laptop, renderer, TODAY, clean } from '../../../work-animations/src/laptop.js';
import { sizes } from '../../../laptop-designer/src/shape.js';
import { draw, kit, wallpaper } from './story.js'; import { Player } from './player.js';
export { Laptop, renderer, TODAY, clean }; export const screenReady = async () => {};
const WIDE = 1024, BACK = ['bg', 'c1', 'c2', 'c3', 'angle', 'mid', 'noise', 'grain'];
export class FreeLaptop extends Turning {
  constructor(data, art, patterns) { const c = document.createElement('canvas'); c.width = WIDE; c.height = 665; const g = c.getContext('2d'); g.drawImage(art, 0, 0, c.width, c.height); super(data, c, patterns); this.art = art; this.screen = c; this.ink = g; this.shape = 0; this.player = new Player({}); this.shown = ''; this.drawn = 0;
    const t = document.createElement('canvas'); t.width = 32; t.height = 24; this.dot = t.getContext('2d', { willReadFrequently: true }); }
  update(S) { super.update(S); if (!this.player) return; const d = sizes(S), m = this.groups?.lid.children.find((o) => o.name === 'screen'); if (!m) return;
    if (m.userData.fit !== m.geometry) { m.userData.fit = m.geometry; const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + (p.getX(i) - d.sx) / d.sw, .5 + (p.getY(i) - d.sy) / d.sh); uv.needsUpdate = true; } // the canvas is the whole screen, whatever its shape
    this.u.uUv.value.set(1 / d.sw, 1 / d.sh); const shape = d.sw / d.sh; if (Math.abs(shape - this.shape) > 1e-3) { this.shape = shape; this.screen.height = Math.round(WIDE / shape); this.tex.dispose(); this.get(); } }
  setScreen(S) { this.player.set(S); const k = BACK.map((q) => this.player.S[q]).join(); if (k !== this.back) { this.back = k; this.get(); } this.shown = ''; this.fresh?.(); }
  get() { const bg = wallpaper(this.player.S, this.shape || 1.54); this.big = kit(this.art, bg); this.tiny = kit(this.art, bg, true); this.shown = ''; }
  // how far the screen is turned from your eye, in degrees, worked out from the pose and not from the last picture
  away(S, own) { const lid = this.groups.lid; lid.updateMatrix(); const q = this.pose(S, 0), a = new THREE.Quaternion(), n = new THREE.Vector3(0, 0, 1).transformDirection(lid.matrix); if (own) q.multiply(a.setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(own.ry))).multiply(a.setFromAxisAngle(new THREE.Vector3(1, 0, 0), THREE.MathUtils.degToRad(own.rx))); return THREE.MathUtils.radToDeg(n.applyQuaternion(q).angleTo(this.camera.position.clone().sub(this.mid))); }
  // move the clock and put that moment on the screen. Less motion: the M, and the finished week at once when the card is highlighted
  play(dt, see) { const P = this.player, ran = see.still ? false : P.tick(dt, see); if (see.still) { P.held = null; P.t = see.lit ? P.p.done + .5 : 0; } if (see.on) this.show(); return ran; }
  show() { if (!this.big) return; const P = this.player, key = P.name; if (key === this.shown) return; this.shown = key; this.drawn++; draw(this.ink, this.screen.width, this.screen.height, P.t, P.S, this.big, P.content); this.tex.needsUpdate = true; draw(this.dot, 32, 24, P.t, P.S, this.tiny, P.content); this.small = this.dot.getImageData(0, 0, 32, 24).data; this.airKey = ''; }
  get moment() { return this.shown; }
}
