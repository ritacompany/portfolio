# The laptop from a designer settings file, dressed in one material. The screen picture is the card's own, untouched.
# Usage: python render.py <laptop-designer folder> <settings.json> <textures folder> <material> <out.png> [samples] [size]
# Textures: ambientCG and Poly Haven, both CC0. get-textures.sh downloads them.   (needs: pip install bpy)
import bpy, glob, json, math, os, sys
from mathutils import Matrix, Vector, Quaternion as Q
des, sf, tex, kind, out = sys.argv[1:6]; samples = int(sys.argv[6]) if len(sys.argv) > 6 else 32; size = int(sys.argv[7]) if len(sys.argv) > 7 else 900
sys.path.insert(0, os.path.join(des, 'blender')); import laptop_from_settings as L
S = json.load(open(sf)); S = S.get('settings', S); rad = math.radians
lin = lambda h: [((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92 for c in [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]] + [1]
# folder, how many centimetres one tile covers, bump, tint, metal, roughness (None: from the map), clear coat
M = {'brushed':  dict(t='Metal009', cm=14, bump=.15, tint='#c9c9d2', metal=1),
     'satin':    dict(c='#b4b4bd', metal=1, rough=.36, speck=.25),
     'gloss':    dict(c='#e9e7ec', rough=.22, coat=1),
     'clear':    dict(c='#a9c6ff', rough=.2, see=1),
     'rubber':   dict(c='#2a2a31', rough=.82, sheen=.35, speck=.6),
     'leather':  dict(t='Leather033A', cm=26, bump=1, tint='#d8a878'),
     'terrazzo': dict(t='Terrazzo018', cm=24, bump=.05, rough=.25, coat=.6),
     'onyx':     dict(t='Onyx013', cm=34, bump=.05, rough=.16, coat=.8),
     'wool':     dict(t='wool', cm=11, bump=1.2)}[kind]
KEYS = {'brushed': '#17171a', 'satin': '#17171a', 'gloss': '#f4f3f6', 'clear': '#eef3ff', 'rubber': '#1a1a1f', 'leather': '#e9dcc8', 'terrazzo': '#f3f0ea', 'onyx': '#d9d5cf', 'wool': '#f1ece2'}[kind]; INK = '#111114' if int(KEYS[1:3], 16) > 128 else '#d8d8dc'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene


def surface():
    m = bpy.data.materials.new(kind); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; I = b.inputs; tc = N.new('ShaderNodeTexCoord').outputs['Object']
    I['Metallic'].default_value = M.get('metal', 0); I['Coat Weight'].default_value = M.get('coat', 0); I['Coat Roughness'].default_value = .06; I['Sheen Weight'].default_value = M.get('sheen', 0); I['Roughness'].default_value = M.get('rough', .5)
    if M.get('see'): I['Transmission Weight'].default_value = .82; I['IOR'].default_value = 1.35
    h = None
    if 't' in M:
        s = N.new('ShaderNodeVectorMath'); s.operation = 'SCALE'; s.inputs['Scale'].default_value = 1 / M['cm']; K.new(tc, s.inputs[0])
        def pic(name, data):
            f = glob.glob(f"{tex}/{M['t']}/*_{name}.jpg"); n = N.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(os.path.abspath(f[0])); n.projection = 'BOX'; n.projection_blend = .15; K.new(s.outputs[0], n.inputs[0])
            if data: n.image.colorspace_settings.name = 'Non-Color'
            return n.outputs[0]
        c = pic('Color', False)
        if M.get('tint', '#ffffff') != '#ffffff': x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs['Factor'].default_value = 1; K.new(c, x.inputs['A']); x.inputs['B'].default_value = [min(1, v * 1.7) for v in lin(M['tint'])[:3]] + [1]; c = x.outputs['Result']
        K.new(c, I['Base Color']); h = pic('Displacement', True)
        if 'rough' not in M: K.new(pic('Roughness', True), I['Roughness'])
    else:
        I['Base Color'].default_value = lin(M['c'])
        if M.get('speck'): n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 14; n.inputs['Detail'].default_value = 2; K.new(tc, n.inputs['Vector']); h = n.outputs[0]
    if h is not None: u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = min(1, M.get('bump', M.get('speck', .3))); u.inputs['Distance'].default_value = .12 * max(1, M.get('bump', .3)) if 't' in M else .012; K.new(h, u.inputs['Height']); K.new(u.outputs[0], I['Normal'])
    return m


def plain(c, rough=.5, spec=.4):
    m = bpy.data.materials.new('plain'); m.use_nodes = True; I = m.node_tree.nodes['Principled BSDF'].inputs; I['Base Color'].default_value = lin(c); I['Roughness'].default_value = rough; I['Specular IOR Level'].default_value = spec; return m


def glow(c=None, image=None):
    m = bpy.data.materials.new('glow'); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; N.clear(); e, o = N.new('ShaderNodeEmission'), N.new('ShaderNodeOutputMaterial'); K.new(e.outputs[0], o.inputs[0])
    if image: i = N.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(image)); i.extension = 'EXTEND'; K.new(i.outputs[0], e.inputs[0]); lp = N.new('ShaderNodeLightPath'); a, b = N.new('ShaderNodeMath'), N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; b.operation = 'MAXIMUM'; K.new(lp.outputs['Is Glossy Ray'], a.inputs[0]); a.inputs[1].default_value = .4; a.inputs[2].default_value = .12; K.new(lp.outputs['Is Camera Ray'], b.inputs[0]); K.new(a.outputs[0], b.inputs[1]); K.new(b.outputs[0], e.inputs[1])   # full strength to look at, gentler as a light on the keyboard
    else: e.inputs[0].default_value = lin(c)
    return m


d = L.Sizes(S); parts, tops = L.keys(S); groups = dict(base=L.base(S) + parts, lid=L.lid(S)); skin = surface(); mats = dict(frame=plain('#08080a', .3), bed=plain('#0b0b0d', .8), screen=glow(image=os.path.join(des, '../../site/assets/work/laptop-screen.webp'))); keys = plain(KEYS, .5)
up = Matrix.Rotation(math.pi / 2, 4, 'X'); ax, ay, az = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)); pose = up @ (Q(az, rad(S['lean'])) @ Q(ax, rad(S['tip'])) @ Q(ay, rad(S['turn']))).to_matrix().to_4x4()
root = Matrix.Translation((0, -12.6, 4.37)) @ Matrix.Rotation(-math.pi / 2, 4, 'X'); hinge = root @ Matrix.Translation((0, d.hinge_y, d.hinge_z)) @ Matrix.Rotation(rad(180 - S['lidAngle']), 4, 'X') @ Matrix.Translation((0, 0, d.lift)); screen = None
for g, at in (('base', root), ('lid', hinge)):
    for m in groups[g]:
        me = bpy.data.meshes.new(m.name); me.from_pydata(m.p, [], [(i, i + 1, i + 2) for i in range(0, len(m.p), 3)]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set(m.n); o = bpy.data.objects.new(m.name, me); scn.collection.objects.link(o); o.matrix_world = pose @ at
        me.materials.append(mats.get(m.mat) or (keys if m.mat.startswith(('keys', 'accent')) else skin))
        if m.name == 'screen': screen = o; u = me.uv_layers.new(); [setattr(u.data[i], 'uv', v) for i, v in enumerate(m.uv)]
ink = glow(INK)
for loops in L.letters(S, tops):
    if not loops: continue
    cu = bpy.data.curves.new('l', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    for l in loops: s = cu.splines.new('POLY'); s.points.add(len(l) - 1); s.use_cyclic_u = True; [setattr(p, 'co', (a[0], a[1], 0, 1)) for p, a in zip(s.points, l)]
    cu.materials.append(ink); o = bpy.data.objects.new('l', cu); scn.collection.objects.link(o); o.matrix_world = pose @ root @ Matrix.Translation((0, 0, loops[0][0][2] + .004))
# one studio for all: a big soft light from the left, a narrow one behind on the right, a dim room
def lamp(at, w, h, power, c='#ffffff'): l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y, l.energy, l.color = w, h, power, lin(c)[:3]; o = bpy.data.objects.new('l', l); scn.collection.objects.link(o); o.location = at; o.rotation_euler = (Vector((0, 0, 0)) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
flat = 'flat' in sys.argv
if not flat: lamp((-45, -40, 62), 60, 40, 60000, '#fff4e8'); lamp((58, 34, 30), 14, 60, 42000, '#e2e8ff'); lamp((10, 60, 55), 70, 14, 26000)
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .57, .65, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1.3 if flat else .3
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); scn.collection.objects.link(cam); scn.camera = cam; e = rad(17.7); dist = 113.6; cam.location = (0, -math.cos(e) * dist, math.sin(e) * dist); cam.rotation_euler = (math.pi / 2 - e, 0, 0); cam.data.lens_unit = 'FOV'; cam.data.angle = rad(23.5); cam.data.clip_end = 1000; cam.data.shift_y = -.01
r = scn.render; r.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = samples; scn.cycles.use_denoising = True; scn.cycles.max_bounces = 8 if M.get('see') else 4; r.film_transparent = True; scn.view_settings.view_transform = 'Standard'; r.resolution_x = r.resolution_y = size; r.filepath = os.path.abspath(out); bpy.ops.render.render(write_still=True)
