// The designer's own laptop (prototypes/laptop-designer/src, read and never changed), able to turn freely in space.
// Standing still it uses the designer's own sums. Turning, it goes round its own middle, which stays in one place on the card,
// and the plane that catches its shadow is gone: it floats, so nothing may look like a floor.
import * as THREE from 'three';
import { Laptop, renderer } from '../../laptop-designer/src/laptop3d.js';
import { TODAY, clean } from '../../laptop-designer/src/settings.js';
export { TODAY, clean, Laptop, renderer };
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), rad = THREE.MathUtils.degToRad;
export class FreeLaptop extends Laptop {
  constructor(...a) { super(...a); this.root.remove(this.floor); this.own = null; this.fit = { k: 1, up: 0 }; this.mid = new THREE.Vector3();
    this.trace = new THREE.DirectionalLight(0xffffff, 0); this.trace.position.set(-25, 90, 14); this.scene.add(this.trace); } // from almost straight above: the lid's face stays dark and only its edges catch it
  update(S) { this.pivot.position.set(0, 0, 0); super.update(S); }
  // the middle of the open laptop, which it turns round
  centre() { const lo = new THREE.Vector3(9e9, 9e9, 9e9), hi = lo.clone().negate(), v = new THREE.Vector3(), P = this.cloud; for (let i = 0; i < P.length; i += 3) { v.set(P[i], P[i + 1], P[i + 2]); lo.min(v); hi.max(v); } this.mid.addVectors(lo, hi).multiplyScalar(.5); }
  // a tall laptop needs more height while it goes round than while it stands. Turn it once in thought, then make it just small enough,
  // and move its middle just enough, to stay between the words above and below. hi and lo are those two lines, 1 at the top and -1 at the foot
  room(S, turned, hi, lo) {
    this.fit = { k: 1, up: 0 }; const f = super.frame(S, 0), cam = this.camera, m = new THREE.Matrix4(), a = new THREE.Quaternion(), v = new THREE.Vector3(), c = this.mid.clone().applyQuaternion(f.q), P = this.cloud, st = 3 * Math.max(1, Math.floor(P.length / 1800)); cam.zoom = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const mid = c.clone().applyMatrix4(m).y; let up = 0, down = 0; for (const own of turned) { const q = f.q.clone().multiply(a.setFromAxisAngle(AY, rad(own.ry))).multiply(a.setFromAxisAngle(AX, rad(own.rx))); for (let i = 0; i < P.length; i += st) { const y = v.set(P[i], P[i + 1], P[i + 2]).sub(this.mid).applyQuaternion(q).add(c).applyMatrix4(m).y - mid; if (y > up) up = y; if (y < down) down = y; } }
    up *= f.zoom; down *= -f.zoom; const k = Math.min(1, (hi - lo) / (up + down)), at = f.zoom * mid + f.y, to = Math.max(lo + down * k, Math.min(hi - up * k, at)); this.fit = { k, up: to - at };
  }
  frame(S, hover = 0, look = null, close = 1) {
    if (!this.own) return super.frame(S, hover, look, close);
    const f = super.frame(S, 0), rest = f.q, a = new THREE.Quaternion(), sc = 1 + (S.hoverSize / 100 - 1) * hover, q = this.pose(S, hover);
    q.multiply(a.setFromAxisAngle(AY, rad(this.own.ry))).multiply(a.setFromAxisAngle(AX, rad(this.own.rx)));
    this.pivot.position.copy(this.mid).applyQuaternion(rest).sub(this.mid.clone().multiplyScalar(sc).applyQuaternion(q));
    const { k, up } = this.fit, cam = this.camera, c = this.mid.clone().applyQuaternion(rest).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); // extents left the camera at zoom 1
    return { q, sc, zoom: f.zoom * k, x: f.x + f.zoom * c.x * (1 - k), y: f.y + f.zoom * c.y * (1 - k) + up + this.own.up / 507 * 2 };
  }
}
