# One laptop, six graphic styles. The laptop is the site's own: its footprint, lid, 78 keys, trackpad, notch and pose are
# measured from site/assets/work/laptop.glb (keys.json). Only the style changes: surface, light, colour and drawing treatment.
# Usage: python styles.py <style> <out folder> <picture|green> [samples] [size]   (needs: pip install bpy)
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Quaternion as Q, noise
style, out, ink = sys.argv[1:4]; samples = int(sys.argv[4]) if len(sys.argv) > 4 else 48; size = int(sys.argv[5]) if len(sys.argv) > 5 else 900
os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; rad = math.radians; random.seed(4)
lin = lambda h: [((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92 for c in [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]] + [1]
def link(o, p=None): scn.collection.objects.link(o); o.parent = p; return o
root = link(bpy.data.objects.new('root', None)); lid = link(bpy.data.objects.new('lid', None), root)

# ---- shapes
def finish(o, mat, bevel=0, seg=4, flat=False, sub=0):
    if bevel: m = o.modifiers.new('b', 'BEVEL'); m.width = bevel; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = rad(35)
    if sub: m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = sub
    for p in o.data.polygons: p.use_smooth = not flat
    if not flat: m = o.modifiers.new('n', 'WEIGHTED_NORMAL'); m.keep_sharp = False
    o.data.materials.append(mat); return o
def ring(w, h, r, n): return [(sx * (w / 2 - r) + r * math.cos(a), sy * (h / 2 - r) + r * math.sin(a)) for q, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]) for a in [math.pi / 2 * (q + i / n) for i in range(n + 1)]]
def plate(w, h, r, z0, z1, parent=None, hole=None, n=10, top=1.0): # rounded plate; top below 1 tapers it
    bm = bmesh.new(); P = [bm.verts.new((x, y, z0)) for x, y in ring(w, h, r, n)]
    if hole: H = [bm.verts.new((x, y, z0)) for x, y in ring(*hole, n)]; f = [bm.faces.new((P[i], P[(i + 1) % len(P)], H[(i + 1) % len(P)], H[i])) for i in range(len(P))]
    else: f = [bm.faces.new(P)]
    e = [v for v in bmesh.ops.extrude_face_region(bm, geom=f)['geom'] if isinstance(v, bmesh.types.BMVert)]; bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=e)
    for v in e: v.co.x *= top; v.co.y *= top
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('p'); bm.to_mesh(me); return link(bpy.data.objects.new('p', me), parent or root)
def at(o, x=0, y=0, z=0): o.location = (x, y, z); return o
def cells(S, s, z0, z1, parent, cx=0, cy=0): # joined squares as one body
    bm = bmesh.new(); V = {}
    def v(i, j):
        if (i, j) not in V: V[i, j] = bm.verts.new((cx + i * s, cy + j * s, z0))
        return V[i, j]
    f = [bm.faces.new((v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1))) for i, j in sorted(S)]; bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=[q for q in bmesh.ops.extrude_face_region(bm, geom=f)['geom'] if isinstance(q, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.dissolve_limit(bm, angle_limit=rad(1), verts=bm.verts, edges=bm.edges); me = bpy.data.meshes.new('c'); bm.to_mesh(me); return link(bpy.data.objects.new('c', me), parent)
def rod(r, length, x, y, z, mat, n=32, flat=False):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=length, vertices=n, rotation=(0, rad(90), 0), location=(x, y, z)); o = bpy.context.object; o.parent = root; return finish(o, mat, r * .18, 2, flat)
# ---- his mark
C = [((226, 886), (380, 645), (470, 484), (594, 484)), ((594, 484), (750, 484), (860, 816), (1024, 816)), ((1024, 816), (1188, 816), (1298, 484), (1454, 484)), ((1454, 484), (1578, 484), (1668, 645), (1822, 886))]
bz = lambda c, t: tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * e + t ** 3 * d for a, b, e, d in zip(*c)); MW = 178 / 2048
path = lambda w, n=30: [((x - 1024) / 2048 * w, (665 - y) / 2048 * w) for q, c in enumerate(C) for x, y in (bz(c, i / n) for i in range(0 if q == 0 else 1, n + 1))]
def ribbon(w, z0, z1, parent, n=30, k=1.0):
    P = [Vector((*p, 0)) for p in path(w, n)]; r = MW * w / 2 * k; L, R = [], []
    for i, p in enumerate(P): t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); d = Vector((-t.y, t.x, 0)) * r; L.append(p + d); R.append(p - d)
    bm = bmesh.new(); a = [bm.verts.new((v.x, v.y, z0)) for v in L]; b = [bm.verts.new((v.x, v.y, z0)) for v in R]; f = [bm.faces.new((a[i], b[i], b[i + 1], a[i + 1])) for i in range(len(P) - 1)]
    bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=[q for q in bmesh.ops.extrude_face_region(bm, geom=f)['geom'] if isinstance(q, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('m'); bm.to_mesh(me); return link(bpy.data.objects.new('m', me), parent)
def coil(w, r, z, parent):
    cu = bpy.data.curves.new('m', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 8; cu.use_fill_caps = True; sp = cu.splines.new('POLY'); P = path(w, 14); sp.points.add(len(P) - 1)
    for p, (x, y) in zip(sp.points, P): p.co = (x, y, z, 1)
    o = link(bpy.data.objects.new('m', cu), parent); ends = []
    for x, y in (P[0], P[-1]): bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, y, z), segments=24, ring_count=16); e = bpy.context.object; e.parent = parent; [setattr(p, 'use_smooth', True) for p in e.data.polygons]; ends.append(e)
    return [o] + ends
def pixmark(w, u, k=1.0):
    P = path(w); n = int(w / u) + 2; return {(i, j) for i in range(-n, n) for j in range(-n, n) if min((x - (i + .5) * u) ** 2 + (y - (j + .5) * u) ** 2 for x, y in P) < (MW * w / 2 * k) ** 2}
# ---- materials
def mat(c, rough=.5, coat=0, glow=0, spec=.5, sss=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin(c); b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .15; b.inputs['Specular IOR Level'].default_value = spec
    if glow: b.inputs['Emission Color'].default_value = lin(c); b.inputs['Emission Strength'].default_value = glow
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.12, .07, .05); b.inputs['Subsurface Scale'].default_value = .4
    return m
def fade(stops, axis, a, b, ref=None, **k): # a colour that changes across the laptop
    m = mat(stops[0], **k); N, L = m.node_tree.nodes, m.node_tree.links; t = N.new('ShaderNodeTexCoord'); t.object = ref or root; d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; d.inputs[1].default_value = axis; L.new(t.outputs['Object'], d.inputs[0]); r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value, r.inputs['From Max'].default_value = a, b; L.new(d.outputs['Value'], r.inputs['Value']); c = N.new('ShaderNodeValToRGB'); e = c.color_ramp.elements
    for i in range(2, len(stops)): e.new(.5)
    for i, s in enumerate(stops): e[i].position = i / (len(stops) - 1)
    for i, s in enumerate(stops): e[i].color = lin(s)
    L.new(r.outputs['Result'], c.inputs['Fac']); L.new(c.outputs['Color'], N['Principled BSDF'].inputs['Base Color'])
    if k.get('glow'): L.new(c.outputs['Color'], N['Principled BSDF'].inputs['Emission Color'])
    return m
def clay(c, sss=.25): # matte, grainy, slightly uneven
    m = mat(c, .95, spec=.15, sss=sss); N, L = m.node_tree.nodes, m.node_tree.links; t = N.new('ShaderNodeTexCoord'); a = N.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 95; a.inputs['Detail'].default_value = 3; b = N.new('ShaderNodeTexNoise'); b.inputs['Scale'].default_value = 3.2
    L.new(t.outputs['Object'], a.inputs['Vector']); L.new(t.outputs['Object'], b.inputs['Vector']); bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .7; bu.inputs['Distance'].default_value = .02; L.new(a.outputs[0], bu.inputs['Height']); b2 = N.new('ShaderNodeBump'); b2.inputs['Strength'].default_value = .35; b2.inputs['Distance'].default_value = .16; L.new(b.outputs[0], b2.inputs['Height']); L.new(bu.outputs[0], b2.inputs['Normal']); L.new(b2.outputs[0], N['Principled BSDF'].inputs['Normal'])
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'OVERLAY'; mx.inputs['Factor'].default_value = .3; mx.inputs['A'].default_value = lin(c); L.new(a.outputs[0], mx.inputs['B']); L.new(mx.outputs['Result'], N['Principled BSDF'].inputs['Base Color']); return m
def worn(c, amt=.16, res=48, seed=1): # a tiny blurry free game texture, stretched big, every pixel showing
    im = bpy.data.images.new('t', res, res); b = [int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]; R = random.Random(seed); px = []
    for y in range(res):
        for x in range(res):
            n = noise.noise(Vector((x * .13, y * .13, seed))) * amt * .8 + (R.random() - .5) * amt * .62 - (.05 if R.random() > .99 else 0); px += [min(1, max(0, v + n * (1 if q < 2 else .8))) for q, v in enumerate(b)] + [1]
    im.pixels = px; im.pack(); m = mat(c, .9, spec=.12); N, L = m.node_tree.nodes, m.node_tree.links; i = N.new('ShaderNodeTexImage'); i.image = im; i.interpolation = 'Closest'; i.projection = 'BOX'; t = N.new('ShaderNodeTexCoord'); s = N.new('ShaderNodeVectorMath'); s.operation = 'SCALE'; s.inputs['Scale'].default_value = .62; L.new(t.outputs['Object'], s.inputs[0]); L.new(s.outputs[0], i.inputs['Vector']); L.new(i.outputs['Color'], N['Principled BSDF'].inputs['Base Color']); return m
def lights(key=(420, '#fff3e2', 3.0), rim=(300, '#a9a2ff', 2.2), fill=(170, '#d6ecff'), world=('#b8c2de', .4)):
    def area(loc, s, e, c): l = bpy.data.lights.new('l', 'AREA'); l.size = s; l.energy = e; l.color = lin(c)[:3]; o = link(bpy.data.objects.new('l', l)); o.location = mid + Vector(loc); o.rotation_euler = (mid - o.location).to_track_quat('-Z', 'Y').to_euler()
    area((-3.4, -3.8, 5.2), key[2], key[0], key[1]); area((4.6, 2.6, 2.6), rim[2], rim[0], rim[1]); area((3.4, -5, 1), 4, *fill)
    w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin(world[0]); w.node_tree.nodes['Background'].inputs[1].default_value = world[1]
def hinge(y, z, open=103.2): lid.location = (0, y, z); lid.rotation_euler = (rad(180 - open), 0, 0)
import json
U = 3.3 / .354; W, D, H, HY = 3.3, .248 * U, .2315 * U, .119 * U; KEYS = [[v * U for v in k[:4]] for k in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'keys.json')))['keys']]; PAD = (-.07947 * U, .07947 * U, -.11825 * U, -.01883 * U); G = ink == 'green'
KX0, KX1, KY0, KY1 = min(k[0] for k in KEYS), max(k[1] for k in KEYS), min(k[2] for k in KEYS), max(k[3] for k in KEYS)
def each_key(f):
    for i, (a, b, c, d) in enumerate(sorted(KEYS, key=lambda k: (-round(k[2] + k[3], 1), k[0]))): f(i, (a + b) / 2, (c + d) / 2, b - a, d - c)
def pad(z0, z1, m, r=.08, **k): return finish(at(plate(PAD[1] - PAD[0], PAD[3] - PAD[2], r, z0, z1), 0, (PAD[2] + PAD[3]) / 2), m, **k)
SW, SH = W - .17, H - .2; L = (0, H / 2 + .02, 0) # screen
def notch(z0, z1, m, **k): return finish(at(plate(.42, .1, .03, z0, z1, lid, n=k.pop('n', 5)), 0, H / 2 + .02 + SH / 2 - .04), m, **k)
def hinge(T, open=103.2): lid.location = (0, HY, T); lid.rotation_euler = (rad(180 - open), 0, 0)
def facet(o, cut, amt, seed=0): # break big flat faces into a few uneven planes
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm, faces=bm.faces)
    for _ in range(9):
        e = [q for q in bm.edges if q.calc_length() > cut]
        if not e: break
        bmesh.ops.subdivide_edges(bm, edges=e, cuts=1); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
    for v in bm.verts: q = v.co * 7.3 + Vector((seed, 0, 0)); n = Vector((noise.noise(q), noise.noise(q + Vector((9, 0, 0))), noise.noise(q + Vector((0, 9, 0))))); v.co += Vector((n.x * 1.6, n.y * 1.6, n.z)) * amt
    bm.to_mesh(o.data); bm.free(); return o
def shades(o, cols, seed=1): # a few flat tones, one per facet
    R = random.Random(seed); o.data.materials.clear(); [o.data.materials.append(m) for m in cols]
    for p in o.data.polygons: t = (p.center.x / SW + .5) * .55 - (p.center.y / SH) * .45 + R.uniform(-.16, .16) + .12; p.material_index = min(len(cols) - 1, max(0, int(t * len(cols))))
look = {}
if style == 'low-poly':
    T = .24; pink, edge, pur, purE, dk = mat('#f19fe2', .55), mat('#ffc9f3', .5), mat('#9a45ab', .55), mat('#d983da', .5), mat('#24153f', .6)
    b = finish(facet(plate(W, D, .17, .03, T, n=1), .8, .026, 3), pink, .035, 1, True); finish(plate(W - .14, D - .14, .16, -.04, .05, n=1), mat('#5a2350', .6), .02, 1, True)
    finish(at(plate(KX1 - KX0 + .07, KY1 - KY0 + .07, .05, T - .05, T + .014, n=1), 0, (KY0 + KY1) / 2), dk, 0, 1, True); kA, kB, kC, kD = mat('#54479c', .5), mat('#6f63bd', .5), mat('#ffb52e', .45), mat('#f2503f', .45)
    each_key(lambda i, x, y, w, h: finish(at(plate(w * .97, h * .97, .03, T, T + .085, n=1, top=.8 if w < .4 else .95), x, y), kD if i == 0 else kC if i in (42, 70) else kA if (i * 7) % 5 else kB, .012, 1, True))
    finish(facet(at(plate(PAD[1] - PAD[0], PAD[3] - PAD[2], .07, T - .04, T + .022, n=1), 0, (PAD[2] + PAD[3]) / 2), .9, .004, 5), mat('#d987dc', .4), .008, 1, True)
    hinge(T + .03); finish(at(facet(plate(W, H, .16, -.13, .0, lid, n=1), .8, .02, 8), *L), mat('#6d2f80', .6), .03, 1, True); finish(at(plate(W, H, .16, .0, .075, lid, (SW, SH, .05), n=1), *L), pur, .028, 1, True).data.materials.append(purE)
    s = at(facet(plate(SW + .02, SH + .02, .03, .0, .02, lid, n=1), .62, .03, 2), *L); finish(s, pink, 0, 1, True)
    for v in s.data.vertices: v.co.z = min(.03, max(.0, v.co.z))
    shades(s, [mat(c, .6, glow=.36, spec=.1) for c in (['#7dff86', '#5af862', '#3af146', '#25dc4c', '#17bf52'] if G else ['#74e8f5', '#57dcf0', '#40cdea', '#2fb9e0', '#2aa3d4'])], 6)
    at(finish(ribbon(SW - .3, .03, .11, lid, 4), mat('#17101f' if G else '#ffffff', .5, glow=0 if G else .5), .012, 1, True), *L); notch(.0, .085, pur, bevel=.01, seg=1, flat=True, n=1)
    look = dict(key=(560, '#ffdcb8', .7), rim=(620, '#6a5bff', 1.4), fill=(70, '#ff9be8'), world=('#7a5fc4', .34))
if style == 'soft-voxel':
    T = .4; c1, c2, c3, c4 = mat('#6c6e86', .5), mat('#505267', .55), mat('#989ab1', .45), mat('#25262f', .5); finish(plate(W, D, .3, 0, T, n=12), c1, .12, 7)
    rows = {}; [rows.setdefault(round(k[3], 1), []).append(k) for k in KEYS]; Y = sorted(rows, reverse=True) # same keyboard, grouped into fewer and fatter keys
    kw, kh = (KX1 - KX0) / 9, (KY1 - KY0) / 4
    for r in range(4):
        for c in range(9):
            if r == 3 and 2 <= c <= 6 and c != 4: continue
            w = kw * (5 if r == 3 and c == 4 else 1); finish(at(plate(w - .035, kh - .035, .1, T - .08, T + .13, n=6), KX0 + kw * (c + .5), KY1 - kh * (r + .5)), c4 if r != 3 or c != 4 else c2, .05, 5)
    pad(T - .04, T + .05, c3, .16, bevel=.04, seg=5); hinge(T - .02); finish(at(plate(W, H + .1, .32, -.2, .02, lid, n=12), *L), c2, .09, 7); finish(at(plate(W, H + .1, .32, -.04, .14, lid, (W - .42, H - .34, .2), n=12), *L), c1, .075, 7)
    finish(at(plate(W - .36, H - .28, .2, .0, .05, lid, n=10), *L), mat('#46ee58' if G else '#c3c6da', .4, .3, .3 if G else .0), .02, 3); u = .1; M = pixmark(SW - .62, u, 1.12)
    for _ in range(3): M = {(i, j) for i, j in M if (i, j - 1) in M or (i, j + 1) in M}; M = {(i, j) for i, j in M if (i - 1, j) in M or (i + 1, j) in M}
    at(finish(cells(M, u, .03, .17, lid), c4, .046, 5), *L); look = dict(key=(330, '#ffffff', 3), rim=(230, '#d5d8ff', 2.2), fill=(110, '#f2f4ff'), world=('#dfe2f0', .45))
if style in ('dithered', 'hybrid', 'retro'):
    P = style == 'hybrid'; R_ = style == 'retro'; T = .42 if R_ else .24 if P else .15; fl = R_; n = 1 if R_ else 4 if P else 12
    if R_: c1, c2, c3, c4 = worn('#cbbf94', .2, 44, 1), worn('#ddd3ad', .15, 36, 2), worn('#5c5b5d', .15, 44, 3), worn('#4a494c', .15, 36, 4)
    elif P: c1 = fade(['#7df0b4', '#46cdb2', '#2d8fd0', '#2b4fd0'], (1, .15, .1), -1.5, 1.5, rough=.55); c3 = mat('#0d1330', .7); c4 = c1
    else: c1 = mat('#e9e9ee', .5); c3 = mat('#20242e', .5); c4 = c1; c2 = c1
    finish(plate(W, D, .05 if R_ else .12, 0, T, n=n), c1, .03 if R_ else .03 if P else .045, 1 if R_ else 2 if P else 5, fl); finish(at(plate(KX1 - KX0 + .07, KY1 - KY0 + .07, .04, T - .03, T + .008, n=2), 0, (KY0 + KY1) / 2), mat('#3a352a', .9) if R_ else c3)
    if R_: finish(at(plate(W - .12, .24, .02, T - .01, T + .05, n=1), 0, HY - .06), c3, .012, 1, True); rj = random.Random(5)
    KC = ['#ff8a3a', '#ffb347', '#f2632e', '#59d66b', '#2fb8a0', '#3f86e8']; rk = random.Random(4)
    def k(i, x, y, w, h):
        if P: t = (x - KX0) / (KX1 - KX0) + rk.uniform(-.14, .14); m = mat(KC[min(5, max(0, int(t * 5.6)))], .5, glow=.22); finish(at(plate(w * .92, h * .9, .02, T, T + .085, n=2), x, y), m, .01, 1)
        elif R_: finish(at(plate(w * .97, h * .97, .012, T, T + .12 + rj.random() * .014, n=1, top=.86 if w < .5 else .97), x + rj.uniform(-.004, .004), y), c1 if i % 14 in (0, 13) or w > .3 else c2, .012, 1, True)
        else: finish(at(plate(w * .96, h * .96, .035, T, T + .045, n=4), x, y), c1, .014, 3)
    each_key(k); pad(T - .02, T + .02, mat('#6fe3ff', .5, glow=.3) if P else c4 if R_ else mat('#c4c4cf', .4), .03 if R_ else .06, bevel=.008, seg=1, flat=fl); hinge(T + .04)
    finish(at(plate(W, H, .05 if R_ else .12, -.22 if R_ else -.1, .03, lid, n=n), *L), c1, .035 if R_ else .03, 1 if R_ else 3, fl); fr = .34 if R_ else .22 if P else .1; hw, hh = W - fr, H - fr
    finish(at(plate(W - (.1 if R_ else 0), H - (.1 if R_ else 0), .03 if R_ else .12, .03, .09 if R_ or P else .045, lid, (hw, hh, .03), n=n), *L), c3 if R_ else c1 if P else mat('#0c0c12', .4), .015 if R_ or P else .004, 1, fl)
    if P or R_:
        scr = mat('#04050a', .9, spec=.05) if P else worn('#26301c', .035, 44, 9); on = '#4df25a' if P else '#5cf04e'
        if G: scr = mat('#3af146', .6, glow=.4) if P else worn('#4be04a', .07, 44, 9); on = '#06070c'
        finish(at(plate(hw + .02, hh + .02, .02, .02, .034, lid, n=1), *L), scr, 0, 1, True); u = .075; m = pixmark(hw - .3, u, 1.0); at(finish(cells(m, u, .034, .06 if P else .042, lid), mat(on, .5, glow=0 if G else 1.2), 0, 1, True), *L)
    if P:
        used = {(i + a, j + b) for i, j in m for a in range(-2, 3) for b in range(-2, 3)}; R = random.Random(11); nx, ny = int(hw / 2 / u) - 1, int(hh / 2 / u) - 1
        for q in range(70):
            S = {(R.randint(-nx, nx - 1), R.randint(-ny, ny - 1))}
            for _ in range(R.randint(3, 9)): a = R.choice(sorted(S)); S.add((a[0] + R.choice([-1, 1, 0]), a[1] + R.choice([-1, 0, 1])))
            S = {p for p in S if p not in used and -nx <= p[0] < nx and -ny <= p[1] < ny}
            if len(S) > 2: at(finish(cells(S, u, .034, .05, lid), mat(R.choice(['#0fa13c', '#0d8f4a', '#9dff7a'] if G else ['#8a5bff', '#4d7dff', '#37d8c0', '#2fae4a', '#b04dff']), .5, glow=.3 if G else 1.0), 0, 1, True), *L); used |= {(i + a, j + b) for i, j in S for a in (-1, 0, 1) for b in (-1, 0, 1)}
        look = dict(key=(420, '#d8fff0', 1.4), rim=(520, '#4a5bff', 2), fill=(90, '#8fb0ff'), world=('#2c3a78', .45))
    elif R_: look = dict(key=(430, '#fff0cc', .9), rim=(170, '#a8b4d8', 2), fill=(150, '#e8ecf5'), world=('#c9c9c4', .5))
    else:
        s = at(plate(hw + .02, hh + .02, .04, .02, .034, lid), *L)
        if G: m = fade(['#e9ff7a', '#3af146', '#0f9d6a'], (.5, -.6, 0), -1.9, .4, lid, rough=.5, glow=.8)
        else:
            m = mat('#3af146', .4, glow=.85); N, K = m.node_tree.nodes, m.node_tree.links; t = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); K.new(t.outputs['Generated'], sp.inputs[0])
            def mx(a, b, f):
                q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; K.new(f, q.inputs['Factor'])
                for n_, v in (('A', a), ('B', b)):
                    if isinstance(v, str): q.inputs[n_].default_value = lin(v)
                    else: K.new(v, q.inputs[n_])
                return q.outputs['Result']
            r = mx(mx('#2fe04a', '#ffe92e', sp.outputs['X']), mx('#101010', '#ff3426', sp.outputs['X']), sp.outputs['Y']); [K.new(r, N['Principled BSDF'].inputs[i]) for i in ('Base Color', 'Emission Color')]
        finish(s, m); at(finish(ribbon(hw - .16, .034, .045, lid), mat('#08080c', .4), .003, 2), *L); notch(.03, .05, mat('#0c0c12', .4)); look = dict(key=(330, '#ffd83a', 1.2), rim=(620, '#2f5bff', 2), fill=(200, '#ff4a3a'), world=('#2f8d45', .4))
if style == 'clay':
    T = .5; cr, blu, pnk = clay('#f6dcae'), clay('#b3d2e3'), clay('#f0a7a4'); finish(plate(W, D, .42, 0, T, n=14), cr, .22, 10); kw, kh = (KX1 - KX0) / 8, (KY1 - KY0) / 3
    for r in range(3):
        for c in range(8):
            if r == 2 and 2 <= c <= 5 and c != 2: continue
            w = kw * (4 if r == 2 and c == 2 else 1); o = finish(at(plate(w - .05, kh - .05, .11, T - .07, T + .1, n=8), KX0 + kw * (c + (2 if w > kw else .5)), KY1 - kh * (r + .5)), blu, .08, 7); o.rotation_euler = (0, 0, rad(random.uniform(-2.5, 2.5)))
    pad(T - .07, T + .07, pnk, .2, bevel=.07, seg=7); hinge(T - .06); finish(at(plate(W - .04, H + .12, .4, -.2, .02, lid, n=14), *L), cr, .1, 8); finish(at(plate(W - .04, H + .12, .4, -.1, .19, lid, (W - .58, H - .46, .2), n=14), *L), cr, .12, 9); finish(at(plate(W - .46, H - .34, .22, -.02, .11, lid, n=12), *L), clay('#74df83' if G else '#cdb9d6', .15), .05, 6)
    for o in coil(SW - .62, .1, .14, lid): o.data.materials.append(clay('#3b3340' if G else '#f7efe6', .05)); o.location.y += H / 2 + .02
    look = dict(key=(360, '#fff1df', 4), rim=(140, '#ffd9e8', 3), fill=(170, '#fff2e6'), world=('#efe3da', .6))

# ---- the site's pose, camera and size, the same for all six; a floor that only catches the shadow
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 0, 1), rad(-25)); bpy.context.view_layer.update(); lo, hi = Vector((9, 9, 9)), Vector((-9, -9, -9))
for o in scn.objects:
    if o.type == 'MESH':
        for c in o.bound_box: p = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
mid = (lo + hi) / 2; cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); cam.data.angle = rad(24); a = rad(19.5); d = 11.6; cam.location = mid + Vector((0, -math.cos(a) * d, math.sin(a) * d)); cam.rotation_euler = (rad(90) - a, 0, rad(0)); cam.rotation_euler.rotate_axis('Z', -rad(3.2)); scn.camera = cam
if style not in ('hybrid', 'dithered'): bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, lo.z)); bpy.context.object.is_shadow_catcher = True
lights(**look); r = scn.render; r.engine = 'CYCLES'; scn.cycles.samples = samples; scn.cycles.use_denoising = True; scn.cycles.device = 'CPU'; r.film_transparent = True; scn.view_settings.view_transform = 'Standard'; r.resolution_x = r.resolution_y = size; name = f"{out}/{style}-{ink}"
r.filepath = os.path.abspath(name + '.png'); bpy.ops.render.render(write_still=True)
if style == 'hybrid':
    for i, o in enumerate(x for x in scn.objects if x.type == 'MESH'): m = bpy.data.materials.new('id'); m.use_nodes = True; N = m.node_tree.nodes; e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (((i * 37) % 97) / 97, ((i * 61) % 89) / 89, ((i * 17) % 83) / 83, 1); m.node_tree.links.new(e.outputs[0], N['Material Output'].inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
    scn.cycles.samples = 1; scn.cycles.pixel_filter_type = 'BOX'; scn.cycles.filter_width = .01; scn.cycles.use_denoising = False; r.filepath = os.path.abspath(name + '-id.png'); bpy.ops.render.render(write_still=True)
