# The laptop, modelled and rendered in Blender by script. No Blender window needed.
# Usage: python laptop.py <out folder> <hover amount, 0 to 1> [samples] [size] [--files]     (needs: pip install bpy)
import bpy, bmesh, math, sys, os
from mathutils import Vector, noise
out, h01 = sys.argv[1], float(sys.argv[2]); samples = int(sys.argv[3]) if len(sys.argv) > 3 else 96; size = int(sys.argv[4]) if len(sys.argv) > 4 else 1000
os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; K = 1 - h01  # how far the corner has come apart
W, D, H = 3.3, 2.2, 2.2; rad = math.radians
def rgb(h, a=1): v = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]; return [((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92 for c in v] + [a]
def link(o, parent=None): sc.collection.objects.link(o); o.parent = parent; return o
root = link(bpy.data.objects.new('root', None)); lid = link(bpy.data.objects.new('lid', None), root)

# ---------------- shapes
def finish(o, bevel, seg=4, mat=None):
    if bevel: m = o.modifiers.new('bevel', 'BEVEL'); m.width = bevel; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = rad(40)
    m = o.modifiers.new('normals', 'WEIGHTED_NORMAL'); m.keep_sharp = False
    for p in o.data.polygons: p.use_smooth = True
    if mat: o.data.materials.append(mat)
    return o
def plate(name, w, h, r, z0, z1, parent, hole=None, n=10):  # rounded rectangle, w by h, from z0 to z1
    def ring(w, h, r): return [(sx * (w / 2 - r) + r * math.cos(a), sy * (h / 2 - r) + r * math.sin(a)) for q, (sx, sy) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]) for a in [math.pi / 2 * (q + i / n) for i in range(n + 1)]]
    bm = bmesh.new(); P = [bm.verts.new((x, y, z0)) for x, y in ring(w, h, r)]
    if hole:
        Q = [bm.verts.new((x, y, z0)) for x, y in ring(*hole)]; f = [bm.faces.new((P[i], P[(i + 1) % len(P)], Q[(i + 1) % len(P)], Q[i])) for i in range(len(P))]
    else: f = [bm.faces.new(P)]
    e = bmesh.ops.extrude_face_region(bm, geom=f); bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); return link(bpy.data.objects.new(name, me), parent)
def cells(name, S, s, org, z0, z1, parent):  # joined blocks as ONE body: no walls inside, flat faces merged
    bm = bmesh.new(); V = {}; v = lambda i, j: V.setdefault((i, j), bm.verts.new((org[0] + i * s, org[1] + j * s, z0)) if (i, j) not in V else V[i, j])
    f = [bm.faces.new((v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1))) for i, j in sorted(S)]
    e = bmesh.ops.extrude_face_region(bm, geom=f); bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=[q for q in e['geom'] if isinstance(q, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.dissolve_limit(bm, angle_limit=rad(1), verts=bm.verts, edges=bm.edges)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); return link(bpy.data.objects.new(name, me), parent)

# ---------------- colour: one field over the whole laptop, so every piece knows its place
def material(name, stops, along, rough=.38, glow=0, coat=.25):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); tc.object = along[0]; dot = N.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'; dot.inputs[1].default_value = along[1]; L.new(tc.outputs['Object'], dot.inputs[0])
    r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value, r.inputs['From Max'].default_value = along[2]; L.new(dot.outputs['Value'], r.inputs['Value'])
    c = N.new('ShaderNodeValToRGB'); e = c.color_ramp.elements; c.color_ramp.interpolation = 'EASE'
    for i, h in enumerate(stops): q = e[i] if i < 2 else e.new(1); q.position = i / (len(stops) - 1); q.color = rgb(h)
    for i, h in enumerate(stops): e[i].color = rgb(h)
    L.new(r.outputs['Result'], c.inputs['Fac']); L.new(c.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .2
    if glow: L.new(c.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = glow
    return m
span = (-1.55, 1.55); case = material('case', ['#74f2c8', '#4fd2e6', '#5b8dff', '#7068ff'], (root, (1, 0, .12), span)); keyM = material('keys', ['#3fb4c0', '#3c82e6', '#5254e0'], (root, (1, 0, 0), span), .45)
screen = material('screen', ['#d6ff6a', '#5cf54a', '#17d964'], (lid, (.5, -.62, 0), (-1.75, 0.25)), .3, .55, .5); ink = material('ink', ['#0b0b12', '#0b0b12'], (root, (1, 0, 0), span), .28, 0, .6); well = material('well', ['#12304a', '#141a52'], (root, (1, 0, 0), span), .5); pad = material('pad', ['#8df0dc', '#7fb4ff'], (root, (1, 0, 0), span), .3)

# ---------------- base
T = .24; finish(plate('base', W, D, .22, 0, T, root, n=16), .06, 6, case)
finish(plate('well', W - .36, 1.08, .07, T - .02, T + .004, root), 0, mat=well).location.y = .34
cols, rows = 13, 5; kw, kd = (W - .46) / cols, .2
for r in range(rows):
    for c in range(cols):
        if r == rows - 1 and 3 < c < 9 and c != 6: continue
        wide = r == rows - 1 and c == 6; k = finish(plate('key', kw * (4.84 if wide else .84), kd * .82, .03, T, T + .075, root, n=4), .018, 3, pad if wide else keyM); k.location = ((c - 6) * kw, .34 - (r - 2) * kd, 0)
finish(plate('pad', 1.1, .5, .07, T - .01, T + .012, root), .006, 2, pad).location.y = -.68
bpy.ops.mesh.primitive_cylinder_add(radius=.075, depth=W - .9, vertices=40, rotation=(0, rad(90), 0), location=(0, D / 2 - .07, T + .02)); h = bpy.context.object; h.parent = root; finish(h, .01, 2, well)

# ---------------- lid. Its own space: x across, y up the screen, z towards you
lid.location = (0, D / 2 - .07, T + .04); lid.rotation_euler = (rad(180 - 103.2), 0, 0); s = .11; nx, ny = 30, 20; org = (-W / 2, 0)
field = lambda i, j: .37 - math.hypot((i / nx - 1) * 1.15, (j / ny - 1) * .85) + noise.noise(Vector((i * .22, j * .22, 7))) * .07
gone = {(i, j) for i in range(nx + 1) for j in range(ny + 1) if field(i + .5, j + .5) > 0}
cut = cells('cut', gone, s, org, -1, 1, lid); cut.hide_render = True
def broken(o):
    if K: m = o.modifiers.new('cut', 'BOOLEAN'); m.object = cut; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'
    return o
at = lambda o: setattr(o, 'location', (0, H / 2, 0)) or o
finish(broken(at(plate('back', W, H, .2, -.09, .03, lid, n=16))), .035, 5, case); finish(broken(at(plate('frame', W, H, .2, .03, .075, lid, (W - .34, H - .34, .07), n=16))), .012, 3, case)
finish(broken(at(plate('screen', W - .33, H - .33, .07, .03, .04, lid))), 0, mat=screen)
# the mark: pixels, but one body
C = [((226, 886), (380, 645), (470, 484), (594, 484)), ((594, 484), (750, 484), (860, 816), (1024, 816)), ((1024, 816), (1188, 816), (1298, 484), (1454, 484)), ((1454, 484), (1578, 484), (1668, 645), (1822, 886))]
bz = lambda c, t: tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * e + t ** 3 * d for a, b, e, d in zip(*c)); sw = W - .36; pts = [((x - 1024) / 2048 * sw, (665 - y) / 2048 * sw) for c in C for x, y in (bz(c, i / 30) for i in range(31))]; u = .055
mark = {(i, j) for i in range(-30, 30) for j in range(-20, 20) if min((x - (i + .5) * u) ** 2 + (y - (j + .5) * u) ** 2 for x, y in pts) < (178 / 2048 * sw / 2) ** 2}
finish(cells('mark', mark, u, (0, H / 2), .035, .10, lid), .012, 3, ink)
# the loose corner: a few clusters, bigger near the body and smaller further out
if K:
    seeds = [(23.5, 19), (26, 17.2), (28.8, 14.6), (28.6, 11.8), (27.4, 19.6), (29.4, 17.4), (29.6, 19.6), (25.2, 19.8)]; groups = {}
    for i, j in gone:
        if i < nx and j < ny and not (i == nx - 1 and j == ny - 1): groups.setdefault(min(range(len(seeds)), key=lambda q: max(abs(seeds[q][0] - i - .5), abs(seeds[q][1] - j - .5))), set()).add((i, j))
    for q, G in groups.items():
        cx, cy = seeds[q]; far = max(0, field(cx, cy)) / .37; ex, ey = cx / nx - .74, cy / ny - .56; mv = K * Vector((.05 + ex * (.5 + 1.5 * far), .06 + ey * (.35 + 1.1 * far), .10 * far * math.sin(q * 2.1)))
        inner = {(i, j) for i, j in G if i < nx - 2 and j < ny - 2 + (0)}; piv = link(bpy.data.objects.new('piv', None), lid); piv.location = mv; c0 = Vector((org[0] + cx * s, org[1] + cy * s, 0)); piv.location = mv + c0; piv.rotation_euler = (K * far * .35 * math.sin(q * 3.3), K * far * .4 * math.cos(q * 1.7), K * far * .22 * math.sin(q * 5.1))
        for S_, a, b, m in ((G, -.09, .035, case), (G - inner, .035, .075, case), (inner, .035, .045, screen)):
            if S_: o = finish(cells('piece', S_, s, org, a, b, piv), .014 if m is case else 0, 3, m); o.location = -c0

# ---------------- pose and camera, the site's own numbers
root.rotation_mode = 'QUATERNION'; from mathutils import Quaternion as Q
q = Q((0, 1, 0), -rad(4.6)) @ Q((1, 0, 0), rad(-2.5)) @ Q((0, 0, 1), rad(-25 + 9.4 * h01)); root.rotation_quaternion = q; bpy.context.view_layer.update()
lo, hi = Vector((9, 9, 9)), Vector((-9, -9, -9))
for o in sc.objects:
    if o.type == 'MESH' and o.name.split('.')[0] in ('base', 'back'):
        for c in o.bound_box: p = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
mid = (lo + hi) / 2; cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); cam.data.angle = rad(24); a = rad(17.7); dist = 11.6 - h01; cam.location = mid + Vector((.12, -math.cos(a) * dist, math.sin(a) * dist + .14)); cam.rotation_euler = (rad(90) - a, 0, 0); sc.camera = cam
# ---------------- light: a large soft key, a violet rim, a soft room
def area(name, loc, size, power, colour):
    l = bpy.data.lights.new(name, 'AREA'); l.size = size; l.energy = power; l.color = rgb(colour)[:3]; o = link(bpy.data.objects.new(name, l)); o.location = mid + Vector(loc); o.rotation_euler = (mid - o.location).to_track_quat('-Z', 'Y').to_euler()
area('key', (-3.4, -3.8, 5.2), 3.2, 420, '#fff3e2'); area('rim', (4.6, 2.6, 2.6), 2.2, 420, '#8f86ff'); area('fill', (3.4, -5, 1), 4, 190, '#d6ecff')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = rgb('#aab6d8'); w.node_tree.nodes['Background'].inputs[1].default_value = .35
sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.device = 'CPU'; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x = sc.render.resolution_y = size
sc.render.filepath = os.path.abspath(f'{out}/frame-{round(h01 * 100):03d}.png'); bpy.ops.render.render(write_still=True)
if '--files' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f'{out}/laptop.blend')); bpy.ops.export_scene.gltf(filepath=os.path.abspath(f'{out}/laptop.glb'), export_apply=True)
