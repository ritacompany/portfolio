# Six laptops, one for each picture in Chadwick's two screenshots (27 Dec). Modelled, lit and rendered by script.
# Usage: python styles.py <style> <out folder> <hover 0 or 1> [samples] [size]     (needs: pip install bpy)
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Quaternion as Q, noise
style, out, h01 = sys.argv[1], sys.argv[2], float(sys.argv[3]); samples = int(sys.argv[4]) if len(sys.argv) > 4 else 48; size = int(sys.argv[5]) if len(sys.argv) > 5 else 900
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
look = {}; view = 'Standard'; dist = 11.4

if style == 'low-poly':       # candy pink and purple, thick, cut corners, flat faces, a camera bump and two hinge blocks
    pink, lav, pur, deep, key = mat('#f7a3e6', .5), mat('#cf74d6', .5), mat('#8d3fc4', .5), mat('#33205f', .6), mat('#7d63c4', .5); W, D, T, H = 3.3, 2.3, .36, 2.3
    finish(plate(W, D, .2, 0, T, n=1, top=.985), pink, .075, 1, True); finish(plate(W + .02, D + .02, .2, -.02, .1, n=1), lav, .03, 1, True)
    finish(at(plate(W - .3, 1.06, .07, T - .02, T + .012, n=1), 0, .32), deep, 0, 1, True)
    for r in range(5):
        for c in range(13):
            if r == 4 and 3 < c < 9 and c != 6: continue
            w = .225 * (4.9 if r == 4 and c == 6 else .84); o = finish(at(plate(w, .165, .03, T, T + .085, n=1, top=.86 if w < .5 else .97), (c - 6) * .225, .72 - r * .2), key if (r + c) % 5 else mat('#9a80da', .5), .014, 1, True)
    finish(at(plate(1.0, .5, .08, T - .01, T + .022, n=1), -.1, -.66), lav, .012, 1, True)
    for i, (x, y, c) in enumerate([(1.12, -.5, '#ffb52e'), (1.36, -.5, '#ff5a4a'), (1.12, -.7, '#ff7a3a'), (1.36, -.7, '#e9395c')]): finish(at(plate(.21, .16, .03, T, T + .07, n=1, top=.9), x, y), mat(c, .45), .015, 1, True)
    hinge(D / 2 - .12, T + .1); L = (0, H / 2, 0)
    finish(at(plate(W - .06, H, .2, -.13, .05, lid, n=1), *L), pur, .06, 1, True); finish(at(plate(W - .06, H, .2, .05, .13, lid, (W - .5, H - .44, .08), n=1), *L), mat('#a552d2', .5), .035, 1, True)
    finish(at(plate(W - .48, H - .42, .06, .045, .062, lid, n=1), *L), fade(['#7dffa0', '#3af146', '#1fd45a'], (.5, -.6, 0), -1.9, .3, lid, glow=.35, rough=.35), 0, 1, True); at(finish(ribbon(W - .55, .06, .13, lid, 4), mat('#1a1030', .5), .014, 1, True), *L)
    finish(at(plate(.72, .26, .07, -.1, .19, lid, n=1, top=.92), 0, H + .05), pur, .035, 1, True); finish(at(plate(.36, .12, .04, .19, .21, lid, n=1), 0, H + .05), mat('#ff9ff0', .5), 0, 1, True); finish(at(plate(.09, .07, .02, .21, .225, lid, n=1), 0, H + .05), deep, 0, 1, True)
    for x in (-1.0, 1.0): finish(at(plate(.5, .22, .05, T - .02, T + .2, n=1, top=.86), x, D / 2 - .13), mat('#ffc4f3', .5), .03, 1, True)
    look = dict(key=(360, '#ffe0c0', 1.0), rim=(420, '#6d5bff', 2), fill=(70, '#ffc8f3'), world=('#8f7fd0', .35))
if style == 'soft-voxel':     # slate grey, very few parts, fat rounded blocks: five keys, one pad, a thick ring for a lid
    body, side, light, blk = mat('#7b7d94', .42), mat('#5d5f75', .45), mat('#a9abc0', .38), mat('#2f2f38', .5); W, D, T, H = 3.1, 1.95, .5, 2.2
    finish(plate(W, D, .46, 0, T - .06, n=14), side, .13, 7); finish(plate(W - .03, D - .03, .45, T - .13, T, n=14), body, .06, 6)
    for c in range(5): o = finish(at(plate(.47, .42, .09, T - .06, T + .2, n=6, top=.93), (c - 2) * .535, .3), blk, .05, 5); o.rotation_euler = (rad(9), 0, 0)
    finish(at(plate(1.12, .4, .15, T - .02, T + .085, n=10), 0, -.36), light, .04, 6)
    hinge(D / 2 - .2, T + .0); L = (0, H / 2, 0); finish(at(plate(W - .12, H, .42, -.16, .02, lid, n=14), *L), side, .07, 6); finish(at(plate(W - .12, H, .42, -.02, .16, lid, (W - .58, H - .46, .24), n=14), *L), body, .075, 7)
    finish(at(plate(W - .52, H - .4, .24, .0, .05, lid, n=12), *L), mat('#46ee58', .3, .5, .32), .02, 3); u = .108; M = pixmark(W - .72, u, 1.12)
    for _ in range(3): M = {(i, j) for i, j in M if (i, j - 1) in M or (i, j + 1) in M}; M = {(i, j) for i, j in M if (i - 1, j) in M or (i + 1, j) in M}
    at(finish(cells(M, u, .03, .17, lid), mat('#26262f', .4), .046, 5), *L)
    look = dict(key=(400, '#ffffff', 3.6), rim=(220, '#c9ccff', 2.4), fill=(190, '#eef2ff'), world=('#d6daea', .55))
if style == 'dithered':       # simple smooth shapes under red, green, yellow and blue light; render.py then breaks the shading into dots
    c = mat('#e9e9ee', .5); W, D, T, H = 3.3, 2.2, .2, 2.15; finish(plate(W, D, .2, 0, T, n=14), c, .06, 6); finish(at(plate(W - .4, 1.05, .06, T - .01, T + .003), 0, .34), mat('#20242e', .5))
    for r in range(4):
        for k in range(11):
            if r == 3 and 2 < k < 8 and k != 5: continue
            finish(at(plate(.265 * (4.86 if r == 3 and k == 5 else .82), .2, .04, T, T + .06, n=4), (k - 5) * .265, .73 - r * .255), c, .015, 3)
    finish(at(plate(1.1, .52, .07, T - .01, T + .008), 0, -.66), mat('#c4c4cf', .4)); hinge(D / 2 - .08, T + .05); L = (0, H / 2, 0); finish(at(plate(W, H, .18, -.08, .04, lid, n=14), *L), c, .035, 5); finish(at(plate(W - .16, H - .16, .12, .04, .052, lid), *L), mat('#0c0c12', .4))
    s = at(plate(W - .34, H - .34, .06, .052, .06, lid), *L); m = mat('#3af146', .4, glow=.9); N, K = m.node_tree.nodes, m.node_tree.links; t = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); K.new(t.outputs['Generated'], sp.inputs[0]); mix = lambda a, b, f: (lambda x: (x.__setattr__('data_type', 'RGBA'), [x.inputs[n].__setattr__('default_value', lin(v)) if isinstance(v, str) else K.new(v, x.inputs[n]) for n, v in (('A', a), ('B', b))], K.new(f, x.inputs['Factor']), x.outputs['Result'])[-1])(N.new('ShaderNodeMix'))
    r = mix(mix('#ffe92e', '#1fdc3c', sp.outputs['X']), mix('#ff3b2f', '#2b57ff', sp.outputs['X']), sp.outputs['Y']); [K.new(r, N['Principled BSDF'].inputs[i]) for i in ('Base Color', 'Emission Color')]; finish(s, m); at(finish(ribbon(W - .44, .058, .075, lid), mat('#08080c', .4), .004, 2), *L)
    look = dict(key=(260, '#ffd23a', 1.2), rim=(620, '#2f5bff', 2), fill=(240, '#ff4a3a'), world=('#3a7d4a', .35))
if style == 'retro':          # a beige 90s slab: dark face with a wide side panel, a grey strip, keys right to the front edge
    bei, bei2, gre, gre2 = worn('#cfc398', .15, 64, 1), worn('#ddd3ad', .12, 40, 2), worn('#5c5b5d', .10, 64, 3), worn('#4a494c', .10, 48, 4); W, D, T, H = 3.3, 2.75, .46, 2.35
    finish(plate(W, D, .03, 0, T, n=1), bei, .035, 1, True); finish(plate(W + .05, D + .05, .03, .05, .13, n=1), bei, .02, 1, True); finish(at(plate(W - .1, .98, .02, T - .01, T + .05, n=1), 0, D / 2 - .56), gre, .015, 1, True)
    for x, w, d in ((-1.05, .8, .55), (-.1, .92, .55), (.98, 1.0, .55)): finish(at(plate(w, d, .02, T + .04, T + .07, n=1), x, D / 2 - .5), gre2, .01, 1, True)
    for k in range(6): finish(at(plate(.05, .4, .01, T + .06, T + .085, n=1), .72 + k * .1, D / 2 - .5), mat('#2b2a2c', .9), 0, 1, True)
    finish(at(plate(W - .16, 1.42, .02, T - .012, T + .006, n=1), 0, -.44), mat('#3a352a', .9), 0, 1, True); R = random.Random(7)
    for r in range(6):
        k = 0; x = -W / 2 + .12; row = [[1] * 14, [1] * 12 + [2.02], [1.5] + [1] * 11 + [1.52], [1.8] + [1] * 10 + [2.24], [2.3] + [1] * 9 + [2.76], [1.3, 1.3, 1.3, 6.5, 1.3, 1.15, 1.15]][r]
        for w in row: ww = w * .2186; o = finish(at(plate(ww - .028, .196, .012, T, T + .135 + R.random() * .014, n=1, top=.88 if w < 3 else .97), x + ww / 2 + (R.random() - .5) * .008, .13 - r * .228), bei2 if (r and 1 <= k < len(row) - 1) else bei, .014, 1, True); x += ww; k += 1
    hinge(D / 2 - .1, T + .1, 101); L = (0, H / 2, 0); finish(at(plate(W, H, .03, -.2, .04, lid, n=1), *L), bei, .04, 1, True); finish(at(plate(W - .1, H - .1, .02, .04, .1, lid, n=1), *L), gre, .02, 1, True)
    sw, sh = 2.36, 1.72; S = (.32, H / 2 + .1, 0); finish(at(plate(sw + .16, sh + .16, .02, .1, .14, lid, (sw, sh, .02), n=1), *S), gre2, .02, 1, True); finish(at(plate(sw, sh, .01, .09, .102, lid, n=1), *S), worn('#26301c', .035, 40, 9), 0, 1, True)
    u = sw / 34; at(finish(cells(pixmark(sw * .96, u, 1.0), u, .1, .108, lid), mat('#5cf04e', .6, glow=1.1), 0, 1, True), *S)
    for k in range(9): finish(at(plate(.34, .03, .005, .1, .115, lid, n=1), -1.27, .55 + k * .075), mat('#2b2a2c', .9), 0, 1, True)
    finish(at(plate(.3, .1, .01, .1, .125, lid, n=1), -1.27, H - .35), bei2, .01, 1, True); finish(at(plate(.07, .07, .01, .1, .13, lid, n=1), -1.27, H - .62), mat('#f85620', .5, glow=.6), 0, 1, True)
    for x in (-1.15, 1.15): rod(.1, .5, x, D / 2 - .1, T + .1, gre2, 8, True)
    look = dict(key=(430, '#fff0cc', .9), rim=(170, '#a8b4d8', 2), fill=(150, '#e8ecf5'), world=('#c9c9c4', .5))
if style == 'clay':           # cream, puffy and thick like bread: twelve blue pillows, a pink bar, grain everywhere
    cr, blu, pnk = clay('#f6d9a6'), clay('#b3d2e3'), clay('#f0a7a4'); W, D, T, H = 3.2, 2.05, .56, 2.2
    finish(plate(W, D, .52, 0, T, n=14), cr, .25, 10)
    for r in range(2):
        for c in range(6): o = finish(at(plate(.385, .37, .12, T - .07, T + .115, n=8), (c - 2.5) * .435, .5 - r * .395), blu, .085, 7); o.rotation_euler = (0, 0, rad((random.random() - .5) * 7))
    finish(at(plate(1.12, .4, .17, T - .07, T + .1, n=12), 0, -.4), pnk, .08, 7); hinge(D / 2 - .3, T - .02); L = (0, H / 2 + .02, 0)
    finish(at(plate(W - .1, H, .46, -.2, .02, lid, n=14), *L), cr, .1, 8); finish(at(plate(W - .1, H, .46, -.1, .2, lid, (W - .72, H - .62, .22), n=14), *L), cr, .125, 9); finish(at(plate(W - .6, H - .5, .24, -.02, .12, lid, n=12), *L), clay('#74df83', .15), .055, 6)
    for o in coil(W - .8, .1, .15, lid): o.data.materials.append(clay('#3b3340', .05)); o.location.y += H / 2 + .02
    look = dict(key=(380, '#fff1df', 3.8), rim=(150, '#ffd9e8', 3), fill=(170, '#fff2e6'), world=('#efe3da', .6)); dist = 11.6
if style == 'hybrid':         # a smooth case with stepped pixel edges, glowing keys and a black screen of pixel clusters; render.py draws it as pixels
    ca = fade(['#7df0b4', '#46cdb2', '#2d8fd0', '#2b4fd0'], (1, .15, .1), -1.5, 1.5, rough=.5); dk = mat('#0d1330', .6); W, D, T, H = 3.3, 2.35, .3, 2.25; u = .11
    finish(plate(W, D, .1, 0, T, n=3), ca, .03, 2); finish(at(plate(W - .24, 1.16, .03, T - .02, T + .004), 0, .32), dk); K = ['#ff8a3a', '#ffb347', '#f2632e', '#59d66b', '#2fb8a0', '#3f86e8']
    for r in range(5):
        for c in range(13):
            if r == 4 and 3 < c < 9 and c != 6: continue
            t = c / 12 + (random.random() - .5) * .3 + r * .03; col = K[min(5, max(0, int(t * 5.4)))]; finish(at(plate(.232 * (4.86 if r == 4 and c == 6 else .8), .168, .02, T, T + .1, n=2), (c - 6) * .232, .75 - r * .215), mat(col, .5, glow=.22), .012, 1)
    finish(at(cells({(i, j) for i in range(-5, 5) for j in range(-2, 2)} - {(-5, -2), (4, 1)}, u, T, T + .03, root), .0, -.68), mat('#6fe3ff', .4, glow=.3)); rod(.1, W - .7, 0, D / 2 - .06, T + .07, mat('#1f3f9c', .5), 10)
    hinge(D / 2 - .06, T + .08); L = (0, H / 2, 0); finish(at(plate(W, H, .1, -.1, .03, lid, n=3), *L), ca, .03, 2); finish(at(plate(W, H, .1, .03, .09, lid, (W - .36, H - .36, .03), n=3), *L), ca, .015, 2); finish(at(plate(W - .34, H - .34, .03, .02, .035, lid), *L), mat('#04050a', .9, spec=.05))
    m = pixmark(W - .72, .075, 1.0); at(finish(cells(m, .075, .035, .075, lid), mat('#4df25a', .5, glow=1.3), 0, 1, True), *L); used = {(i + a, j + b) for i, j in m for a in range(-2, 3) for b in range(-2, 3)}; R = random.Random(11)
    for q in range(60): # clusters, never single pixels
        x, y = R.randint(-17, 15), R.randint(-11, 10); S = {(x, y)}
        for _ in range(R.randint(3, 9)): a = R.choice(sorted(S)); S.add((a[0] + R.choice([-1, 1, 0]), a[1] + R.choice([-1, 0, 1])))
        S = {p for p in S if p not in used and -18 <= p[0] < 18 and -11 <= p[1] < 11 and abs(p[1]) > 1}
        if len(S) > 2: at(finish(cells(S, .075, .035, .06, lid), mat(R.choice(['#8a5bff', '#4d7dff', '#37d8c0', '#2fae4a', '#b04dff']), .5, glow=1.0), 0, 1, True), *L); used |= {(i + a, j + b) for i, j in S for a in (-1, 0, 1) for b in (-1, 0, 1)}
    look = dict(key=(420, '#d8fff0', 1.4), rim=(520, '#4a5bff', 2), fill=(90, '#8fb0ff'), world=('#2c3a78', .45))

# ---- the card's own pose and camera
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 1, 0), -rad(4.6)) @ Q((1, 0, 0), rad(-2.5)) @ Q((0, 0, 1), rad(-25 + 9.4 * h01)); bpy.context.view_layer.update(); lo, hi = Vector((9, 9, 9)), Vector((-9, -9, -9))
for o in scn.objects:
    if o.type == 'MESH':
        for c in o.bound_box: p = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
mid = (lo + hi) / 2; cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); cam.data.angle = rad(24); a = rad(17.7); d = dist - .8 * h01; cam.location = mid + Vector((0, -math.cos(a) * d, math.sin(a) * d)); cam.rotation_euler = (rad(90) - a, 0, 0); scn.camera = cam
lights(**look); r = scn.render; r.engine = 'CYCLES'; scn.cycles.samples = samples; scn.cycles.use_denoising = True; scn.cycles.device = 'CPU'; r.film_transparent = True; scn.view_settings.view_transform = view; r.resolution_x = r.resolution_y = size; name = f"{out}/{style}-{'hover' if h01 else 'rest'}"
r.filepath = os.path.abspath(name + '.png'); bpy.ops.render.render(write_still=True)
if style == 'hybrid': # a second picture with one flat colour per part, so render.py can find where parts meet
    for i, o in enumerate(x for x in scn.objects if x.type == 'MESH'): m = bpy.data.materials.new('id'); m.use_nodes = True; N = m.node_tree.nodes; e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (((i * 37) % 97) / 97, ((i * 61) % 89) / 89, ((i * 17) % 83) / 83, 1); m.node_tree.links.new(e.outputs[0], N['Material Output'].inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
    scn.cycles.samples = 1; scn.cycles.pixel_filter_type = 'BOX'; scn.cycles.filter_width = .01; scn.cycles.use_denoising = False; r.filepath = os.path.abspath(name + '-id.png'); bpy.ops.render.render(write_still=True)
if not h01: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f'{out}/{style}.blend'))
