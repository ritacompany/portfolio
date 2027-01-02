// Draws the site's own laptop between realistic and pixel. The card's code renders its normal picture first;
// this reads that picture and redraws it. The model, pose, light, screen and hover stay the card's.
import * as THREE from '/vendor/three-0.170/three.module.min.js';
const rad = THREE.MathUtils.degToRad, TILT = 20.03;
// the lid's own axes in the model's space: x across, up the screen, out of the screen
const up = new THREE.Vector3(0, -Math.sin(rad(TILT)), -Math.cos(rad(TILT))), out = new THREE.Vector3(1, 0, 0).cross(up);
const LID = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), up, out).setPosition(0, -11.88, -.25), LIDI = LID.clone().invert();
export const LOOKS = {
  now: null,
  surface: { mode: 1, glow: .6, rim: .07 },
  dots: { mode: 2, px: 1.5, glow: .6 },
  stepped: { mode: 1, glow: .6, rim: .2, gain: 1.35, voxels: 1 },
  low: { mode: 3, px: 2.5, glow: .6, rim: .2 },
};
const vert = 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const frag = `precision highp float; precision highp sampler2D; varying vec2 vU;
uniform sampler2D tC, tP; uniform vec2 res; uniform vec3 cell, org; uniform float mode, px, glow, dpr, rim, gain; uniform mat4 toClipB, toClipL;
float lum(vec3 c){ return dot(c, vec3(.299,.587,.114)); }
float bayer2(vec2 a){ a = floor(a); return fract(a.x/2. + a.y*a.y*.75); }
float bayer(vec2 a){ return bayer2(.5*a)*.25 + bayer2(a); }
float bayer8(vec2 a){ return bayer(.5*a)*.25 + bayer2(a); }
vec4 pos(vec2 u){ vec4 p = texture2D(tP, u); if (p.a > .5) return p; vec2 e = 1./res; for (int i=0;i<8;i++){ float a = float(i)*.7854; p = texture2D(tP, u + e*vec2(cos(a), sin(a))*1.5); if (p.a > .5) return p; } return vec4(0.); }
vec3 G = vec3(.235,.953,.286);
// tone in flat steps with its own colour kept, then the screen's light in dithered steps
vec3 tone(vec3 c, float lv, float g, float th){ float l = lum(c), t = floor(pow(l, .86)*lv + .5)/lv; c = l > .004 ? c*min(t/l, 3.) : vec3(t); c = mix(vec3(lum(c)), c, .7); return c + G*floor(g*6. + th)/6.*(.05 + l*.9); }
vec2 proj(vec3 q, float id){ vec4 c = (id < 1.5 ? toClipB : toClipL) * vec4(q, 1.); return c.xy/c.w*.5+.5; }
vec4 un(vec4 c){ return c.a > 0. ? vec4(c.rgb/c.a, c.a) : c; }
// green light from the screen on the deck, strongest at the hinge
float spill(vec4 p, vec3 n){ if (p.a > 1.5) return 0.; return max(0., -n.z) * exp(-(p.y + 11.5)/8.5) * smoothstep(20., 11., abs(p.x)); }
void main(){
  vec4 self = texture2D(tC, vU), o = self; vec4 p = pos(vU); vec2 frag = vU*res;
  if (p.a < .5 && mode < 2.5) { gl_FragColor = self; return; }
  if (mode < 1.5) {
    vec2 e = 1./res; vec4 a = texture2D(tP, vU+vec2(e.x,0.)), b = texture2D(tP, vU-vec2(e.x,0.)), c = texture2D(tP, vU+vec2(0.,e.y)), d = texture2D(tP, vU-vec2(0.,e.y));
    vec3 dx = abs(a.a-p.a)<.1 && (abs(b.a-p.a)>.1 || distance(a.xyz,p.xyz) < distance(b.xyz,p.xyz)) ? a.xyz-p.xyz : p.xyz-b.xyz, dy = abs(c.a-p.a)<.1 && (abs(d.a-p.a)>.1 || distance(c.xyz,p.xyz) < distance(d.xyz,p.xyz)) ? c.xyz-p.xyz : p.xyz-d.xyz;
    vec3 n = normalize(cross(dx, dy)), m = abs(n); if (p.a < 1.5 ? n.z > 0. && m.z > .7 : false) n = -n; if (p.a > 2.5) m = vec3(0.,0.,1.);
    vec3 O = org; if (p.a < 1.5) O.y = -8.126; vec3 k = floor((p.xyz-O)/cell), q = (k+.5)*cell+O; vec2 ij;
    if (m.z >= m.x && m.z >= m.y) { q.z = p.z; ij = k.xy; } else if (m.y >= m.x) { q.y = p.y; ij = k.xz; } else { q.x = p.x; ij = k.yz; }
    bool key = p.a < 1.5 && p.y > -9.9 && p.y < 1.5 && abs(p.x) < 13.9;   // on the keys the tiny letters are left out
    vec4 s = vec4(0.); float w = 0.;
    for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++) { vec3 t = q; vec2 h = vec2(float(i),float(j))*(p.a > 2.5 ? .14 : .09); if (m.z >= m.x && m.z >= m.y) t.xy += h; else if (m.y >= m.x) t.xz += h; else t.yz += h;
      vec2 u = proj(t, p.a); vec4 r = texture2D(tP, u); if (abs(r.a-p.a) < .1 && distance(r.xyz, t) < .6) { vec4 v = un(texture2D(tC, u)); if (key) { if (w < .5 || lum(v.rgb) < lum(s.rgb)) s = v; w = 1.; } else { s += v; w += 1.; } } }
    vec3 col = w > 0. ? s.rgb/w : un(self).rgb; float th = bayer8(ij) - .5;
    if (p.a > 2.5) col = mix(vec3(.02), G, step(.36, lum(col)));   // the mark, one clean colour a pixel
    else { col = tone(col*(key ? 1.25 : 1.)*gain, 36., spill(p, vec3(0.,0.,m.z > .7 ? -1. : 0.))*glow, bayer(ij));
      // a one pixel light edge where the laptop meets the background
      vec3 cx = vec3(cell.x,0.,0.), cy = vec3(0.,cell.y,0.); if (p.a > 1.5 && m.z > .7 && (texture2D(tP, proj(q+cx, p.a)).a < .5 || texture2D(tP, proj(q-cx, p.a)).a < .5 || texture2D(tP, proj(q+cy, p.a)).a < .5)) col += rim; }
    o = vec4(col*self.a, self.a);
  } else if (mode < 2.5) {
    vec2 ij = floor(frag/(px*dpr)); float th = bayer8(ij); vec2 cu = (ij+.5)*px*dpr/res; vec4 s = un(texture2D(tC, cu)); vec4 me = un(self); vec4 cp = pos(cu);
    if (p.a > 2.5) o = self; else { float base = lum(abs(cp.a-p.a)<.1 ? s.rgb : me.rgb); vec2 e = 1./res; float g = spill(p, vec3(0.,0.,p.z < .1 ? -1. : 0.)) * glow;
      if (texture2D(tP, vU).a < .5) base = 0.;
      float t = p.a > 1.5 ? 0. : clamp(base*1.7 + g*.55, 0., .94); float on = step(th + .03, t); vec3 hi = mix(vec3(.47,.45,.50), vec3(.30,.78,.36), clamp(g*1.3, 0., 1.)); vec3 col = mix(me.rgb*.5, hi, on); o = vec4(col*self.a, self.a); }
  } else {
    vec2 P = vec2(px*dpr), ij = floor(frag/P), cu = (ij+.5)*P/res; vec4 c = texture2D(tP, cu); vec4 s = vec4(0.); float w = 0.;
    if (c.a < .5) { gl_FragColor = vec4(0.); return; }
    for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++) { vec2 u = cu + vec2(float(i),float(j))*P*.3/res; if (abs(texture2D(tP,u).a-c.a)<.1) { s += un(texture2D(tC,u)); w += 1.; } }
    vec3 col = s.rgb/max(w,1.); float th = bayer(ij)-.5; vec2 e = P/res;
    if (c.a > 2.5) col = mix(vec3(.02), G, step(.36, lum(col)));
    else { col = tone(col, 14., spill(c, vec3(0.,0.,c.z < .1 ? -1. : 0.))*glow, bayer(ij));
      if (texture2D(tP, cu+vec2(0.,e.y)).a < .5 || (c.a > 1.5 && (texture2D(tP, cu-vec2(e.x,0.)).a < .5 || texture2D(tP, cu+vec2(e.x,0.)).a < .5))) col = max(col, vec3(rim+.08)); }   // the same light edge
    o = vec4(col, 1.);
  }
  gl_FragColor = o;
}`;
export function make(d, look, voxels) {
  const L = LOOKS[look], r = d.renderer; if (!L) return () => r.render(d.scene, d.camera);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false,
    uniforms: { tC: { value: null }, tP: { value: null }, res: { value: new THREE.Vector2() }, dpr: { value: r.getPixelRatio() }, mode: { value: L.mode }, cell: { value: new THREE.Vector3(.47333, .4625, .42) }, org: { value: new THREE.Vector3(-9.2317, 0, 0) }, px: { value: L.px || 1 }, glow: { value: L.glow || 0 }, rim: { value: L.rim || 0 }, gain: { value: L.gain || 1 }, toClipB: { value: new THREE.Matrix4() }, toClipL: { value: new THREE.Matrix4() } } }));
  quad.frustumCulled = false; const qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.Camera(), U = quad.material.uniforms;
  const lid = d.pivot.getObjectByName('ctmNimOYaZdxEUt'), base = d.pivot.getObjectByName('JHXSPAhIxdKpDCS'), parts = [];
  const pm = (id, m) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { M: { value: new THREE.Matrix4() }, id: { value: id } }, toneMapped: false, blending: THREE.NoBlending,
    vertexShader: 'uniform mat4 M; varying vec3 q; void main(){ q = (M*vec4(position,1.)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float id; varying vec3 q; void main(){ gl_FragColor = vec4(q, id); }' });
  if (voxels) voxels(d, THREE, { lid, base, LID });
  for (const [g, id, I] of [[base, 1, new THREE.Matrix4()], [lid, 2, LIDI]]) { g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert();
    g.traverse((o) => { if (!o.isMesh || !o.visible || o.material.opacity === 0) return; const m = pm(o.material.name === 'screen' ? 3 : id); m.uniforms.M.value.copy(I).multiply(inv).multiply(o.matrixWorld); parts.push([o, o.material, m]); }); }
  let rt, copy;
  return () => {
    const s = r.getDrawingBufferSize(new THREE.Vector2()); if (!rt || rt.width !== s.x || rt.height !== s.y) { rt?.dispose(); copy?.dispose(); rt = new THREE.WebGLRenderTarget(s.x, s.y, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); copy = new THREE.FramebufferTexture(s.x, s.y); copy.minFilter = copy.magFilter = THREE.LinearFilter; }
    r.setRenderTarget(null); r.render(d.scene, d.camera); r.copyFramebufferToTexture(copy);
    const env = d.scene.environment; for (const p of parts) { p[1] = p[0].material; p[0].material = p[2]; } r.setRenderTarget(rt); r.render(d.scene, d.camera); r.setRenderTarget(null); for (const p of parts) p[0].material = p[1];
    const vp = new THREE.Matrix4().multiplyMatrices(d.camera.projectionMatrix, d.camera.matrixWorldInverse); U.toClipB.value.copy(vp).multiply(base.matrixWorld); U.toClipL.value.copy(vp).multiply(lid.matrixWorld).multiply(LID);
    U.tC.value = copy; U.tP.value = rt.texture; U.res.value.copy(s); r.render(qs, qc);
  };
}
