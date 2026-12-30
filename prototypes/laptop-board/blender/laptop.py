# The laptop on the Framework card in six finishes, modelled and rendered in Blender. The screen is always the card's own
# picture, flat and untouched, at the same size. The keys are always the same 78. Body, edges, surface and light change.
# Usage: python laptop.py <finish> <out folder> <black|colour> [samples] [size] [blend]      (needs: pip install bpy)
from kit import *
import kit
from mathutils import Matrix
B = ink == 'black'
P = {  # thickness, corner, bevel, bevel steps, key height, key bevel, lid thickness, how far the frame grows outward
  'low-poly':   dict(T=.17, r=.17, b=.03, seg=1, kh=.06, kb=.012, lid=.10, grow=.05),
  'soft':       dict(T=.27, r=.26, b=.10, seg=8, kh=.075, kb=.03, lid=.17, grow=.13),
  'dotted':     dict(T=.13, r=.12, b=.03, seg=5, kh=.03, kb=.01, lid=.07, grow=.0),
  'retro':      dict(T=.30, r=.05, b=.022, seg=1, kh=.095, kb=.012, lid=.17, grow=.12),
  'clay':       dict(T=.31, r=.32, b=.14, seg=9, kh=.08, kb=.038, lid=.20, grow=.16),
  'blocks':     dict(T=.21, r=.0, b=.012, seg=2, kh=.09, kb=.008, lid=.12, grow=.09)}[style]
C = {  # case, frame round the screen, keys, trackpad, accent keys
  'low-poly': ('#e48fd6', '#8f43a6', '#54479c', '#d07fd4', ['#ffb52e', '#f2503f']),
  'soft':     ('#6c6e86', '#5a5c73', '#2b2c37', '#9294ab', []),
  'dotted':   ('#e9e9ee', '#15151a', '#d5d5dc', '#c4c4cf', []),
  'retro':    ('#cbbf94', '#565457', '#ddd3ad', '#565457', []),
  'clay':     ('#f3dbb2', '#f3dbb2', '#abcbdd', '#eda9a5', []),
  'blocks':   ('#46c0b0', '#2f6fd0', '#1c2350', '#6fe3ff', ['#ff8a3a', '#59d66b', '#3f86e8'])}[style]
if B: C = ('#4b484d', '#262528', '#17171a', '#3d3b40', [])
make = dict(retro=lambda c, i: worn(c, .05 if B else .12, 72, i), clay=lambda c, i: clay(c, .2), soft=lambda c, i: mat(c, .42, spec=.45)).get(style, lambda c, i: mat(c, .5))
case, frame, key, padm = [make(c, i + 1) for i, c in enumerate(C[:4])]; acc = [make(c, 9 + i) for i, c in enumerate(C[4])]
T, g, flat, puffy = P['T'], P['grow'], style in ('low-poly', 'retro'), style in ('soft', 'clay'); n = 1 if flat else 12
W2, H2 = W + 2 * g, H + 2 * g; SW, SH = W - .15, H - .17; cz = H / 2 + .02 + g


def stepped(w, h, u, z0, z1, parent):  # a plate whose corners are cut in square steps
    nx, ny = round(w / u / 2) * 2, round(h / u / 2) * 2; cut = [4, 2, 1, 1]; S = set()
    for i in range(nx):
        for j in range(ny):
            x, y = min(i, nx - 1 - i), min(j, ny - 1 - j)
            if x >= (cut[y] if y < 4 else 0): S.add((i - nx // 2, j - ny // 2))
    return cells(S, u, z0, z1, parent or root)


def body(w, h, z0, z1, parent, hole=None):
    return stepped(w, h, .075, z0, z1, parent) if style == 'blocks' else plate(w, h, P['r'], z0, z1, parent, hole, n=n)


# base
o = body(W2, D + g, 0, T, None); o = facet(o, .75, .034, 3) if style == 'low-poly' else o
for v in o.data.vertices: v.co.z = min(v.co.z, T)   # facets sink into the deck, never up through the trackpad
finish(o, case, P['b'], P['seg'], flat)
if not puffy:
    c = '#0c0c0e' if B else {'low-poly': '#24153f', 'retro': '#3a352a', 'blocks': '#10143a', 'dotted': '#30303a'}[style]
    finish(at(plate(KX1 - KX0 + .07, KY1 - KY0 + .07, .04, T - .05, T + .006, n=n), 0, (KY0 + KY1) / 2), mat(c, .8), 0, 1, flat)
rj = random.Random(5)


def k(i, x, y, w, h):
    m = key
    if acc and style == 'low-poly' and i in (0, 42, 70): m = acc[1 if i == 0 else 0]
    if acc and style == 'blocks': t = (x - KX0) / (KX1 - KX0) + rj.uniform(-.1, .1); m = acc[min(2, max(0, int(t * 3)))]
    s = 1.02 if style == 'soft' else .97
    q = at(plate(w * s, h * s, min({'soft': .05, 'clay': .065, 'dotted': .035}.get(style, .015), min(w, h) * .4), T - .04, T + P['kh'], n=1 if flat or style == 'blocks' else 6, top=(.84 if w < .4 else .95) if flat else 1), x, y)
    if style == 'clay': q.rotation_euler = (0, 0, rad(rj.uniform(-3, 3)))
    finish(q, m, min(P['kb'], h * .2), 4 if puffy else 1 if flat else 2, flat)


each_key(k)
pad(T - .04, T + {'soft': .035, 'clay': .04, 'blocks': .022}.get(style, .012), padm, {'soft': .12, 'clay': .15}.get(style, .05), bevel={'soft': .03, 'clay': .038}.get(style, .006), seg=5 if puffy else 1, flat=flat)

# lid: back, frame, then the screen, which is the same in all six
lid.location = (0, HY + g * .5, T + {'soft': -.02, 'clay': -.03}.get(style, .02)); lid.rotation_euler = (rad(180 - 103.2), 0, 0); L = (0, cz, 0)
o = body(W2, H2, -P['lid'], .0, lid); o = facet(o, .8, .03, 8) if style == 'low-poly' else o
for v in o.data.vertices: v.co.z = min(v.co.z, -.004)   # nothing may come through the screen
finish(at(o, *L), case, P['b'] * .8, P['seg'], flat)
lip = {'soft': .05, 'clay': .06, 'retro': .05, 'low-poly': .04, 'blocks': .05, 'dotted': .008}[style]; hole = (SW + .02, SH + .02, .035)
if style == 'blocks':
    f = finish(at(stepped(W2, H2, .075, -.02, lip, lid), *L), frame, 0); cut = at(plate(*hole, -.1, .3, lid, n=4), *L); cut.hide_render = True
    q = f.modifiers.new('hole', 'BOOLEAN'); q.object = cut; q.solver = 'EXACT'; f.modifiers.move(len(f.modifiers) - 1, 0)
else:
    e = .02 if style == 'dotted' else 0
    finish(at(plate(W2 - e, H2 - e, P['r'], 0 if e else -.03, lip, lid, hole, n=n), *L), frame, min(P['b'] * .6, lip * .7), P['seg'], flat)
s = at(plate(SW + .03, SH + .03, .035, .0, .004, lid, n=6), *L); s.name = 'screen'
m = bpy.data.materials.new('screen'); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear()
im = N.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../site/assets/work/laptop-screen.webp'))); im.extension = 'EXTEND'
e = N.new('ShaderNodeEmission'); u = N.new('ShaderNodeOutputMaterial'); K.new(im.outputs[0], e.inputs[0]); K.new(e.outputs[0], u.inputs[0]); s.data.materials.append(m); uv = s.data.uv_layers.new()
for l in s.data.loops: v = s.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (v.x / SW + .5, v.y / SH + .5)
finish(at(plate(.36, .075, .02, .003, .006, lid, n=4), 0, cz + SH / 2 - .026), mat('#020203', 1, spec=0), 0)
if flat or style == 'blocks': rod(.05, W * .72, 0, HY + g * .5 + .02, T + .01, frame, 8 if flat else 24, flat)

# the card's angle; a floor that only catches the shadow
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 0, 1), rad(-25)); bpy.context.view_layer.update(); lo, hi = Vector((9, 9, 9)), Vector((-9, -9, -9))
for o in scn.objects:
    if o.type == 'MESH' and not o.hide_render:
        for c in o.bound_box: p = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, p)); hi = Vector(map(max, hi, p))
kit.mid = mid = (lo + hi) / 2; cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))); cam.data.angle = rad(24); a = rad(19.5); d = 11.6
cam.location = mid + Vector((0, -math.cos(a) * d, math.sin(a) * d)); cam.rotation_euler = (rad(90) - a, 0, 0); cam.rotation_euler.rotate_axis('Z', -rad(3.2)); scn.camera = cam
if style != 'dotted': bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, lo.z)); bpy.context.object.is_shadow_catcher = True; bpy.context.object.name = 'floor'
lights(**{
  'low-poly': dict(key=(620, '#ffdcb8', .7), rim=(700, '#6a5bff', 1.4), fill=(90, '#ff9be8'), world=('#7a5fc4', .34)),
  'soft': dict(key=(380, '#ffffff', 3), rim=(300, '#d5d8ff', 2.2), fill=(130, '#f2f4ff'), world=('#dfe2f0', .5)),
  'dotted': dict(key=(380, '#ffc2a0', 1.2), rim=(640, '#4a6bff', 2), fill=(170, '#ff5a7a'), world=('#4a58b0', .45)),
  'retro': dict(key=(430, '#fff0cc', .9), rim=(190, '#a8b4d8', 2), fill=(150, '#e8ecf5'), world=('#c9c9c4', .5)),
  'clay': dict(key=(360, '#fff1df', 4), rim=(170, '#ffd9e8', 3), fill=(170, '#fff2e6'), world=('#efe3da', .6)),
  'blocks': dict(key=(440, '#e8fff4', 1.4), rim=(520, '#6a7bff', 2), fill=(110, '#a8c0ff'), world=('#55609a', .5))}[style])
if B:
    for l in bpy.data.lights: l.energy *= 1.5
r = scn.render; r.engine = 'CYCLES'; scn.cycles.samples = samples; scn.cycles.use_denoising = True; scn.cycles.device = 'CPU'; r.film_transparent = True; scn.view_settings.view_transform = 'Standard'
r.resolution_x = r.resolution_y = size; name = os.path.abspath(f'{out}/{style}-{ink}'); r.filepath = name + '.png'
if len(sys.argv) > 6: bpy.ops.wm.save_as_mainfile(filepath=name + '.blend')
bpy.ops.render.render(write_still=True)


# where the screen is, so no later step touches it
def plain(v):
    m = mat('#000000'); N = m.node_tree.nodes; q = N.new('ShaderNodeEmission'); q.inputs[0].default_value = (v, v, v, 1); m.node_tree.links.new(q.outputs[0], N['Material Output'].inputs[0]); return m


on, off = plain(1), plain(0)
for o in scn.objects:
    if o.type == 'MESH':
        o.data.materials.clear(); o.data.materials.append(on if o.name == 'screen' else off)
        for p in o.data.polygons: p.material_index = 0
scn.cycles.samples = 16; scn.cycles.use_denoising = False; r.filepath = name + '-mask.png'; bpy.ops.render.render(write_still=True)
