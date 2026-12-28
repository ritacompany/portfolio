# Shapes, materials and lights for laptop.py. Sizes are measured from the card's own laptop file; ../styles/keys.json holds its 78 keys.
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
U = 3.3 / .354; W, D, H, HY = 3.3, .248 * U, .2315 * U, .119 * U; KEYS = [[v * U for v in k[:4]] for k in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../styles/keys.json')))['keys']]; PAD = (-.07947 * U, .07947 * U, -.11825 * U, -.01883 * U)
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
