# The laptop as a real moulded see-through machine: two thin polycarbonate shells with ribs, clips and screw posts, parts packed right under the skin.
# Built from photos of real clear laptops, at the sizes in the designer settings. Light is traced, so a frosted wall is sharp where a part touches it and soft with distance.
# Usage: python laptop.py <laptop-designer folder> settings.json <textures> <out.png> key=value...     (finish=clear|frosted tint=#rrggbb deep=0..1 bg=#rrggbb spin=degrees tip=degrees close=1 aim=x,y,z size=900 samples=64 alpha=0|1)
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); A = dict(finish='clear', tint='#b9bdc9', deep='.5', bg='#9da09f', spin='-27', tip='24', close='1', aim='0,1,10.2', size='900', samples='64', alpha='0', blend='', lid='', x='0', y='0'); des, sf, tex, out = sys.argv[1:5]; A.update(a.split('=', 1) for a in sys.argv[5:])
sys.argv = [sys.argv[0], des, sf, out]; src = open(os.path.join(here, '../clear.py')).read(); exec(compile(src[:src.index('# ---- base: a hollow clear case')], 'clear.py', 'exec'))
if A['lid']: S['lidAngle'] = float(A['lid'])
FROST = A['finish'] == 'frosted'; IOR = 1.585


# ---- materials
def nodes(name): m = bpy.data.materials.new(name); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links; return m, N, K
def poly(name, rough, grain, wave=0, tint=None, deep=None):
    # polycarbonate: bends light more than glass, takes its colour from depth, and carries the fine grain of the steel mould it came out of
    m, N, K = nodes(name); N.clear(); g, t, x, lp, o = [N.new('ShaderNode' + n) for n in ('BsdfGlass', 'BsdfTransparent', 'MixShader', 'LightPath', 'OutputMaterial')]; g.distribution = 'MULTI_GGX'; g.inputs['IOR'].default_value = IOR; g.inputs['Roughness'].default_value = rough
    c = N.new('ShaderNodeTexCoord'); prev = None
    for scale, detail, dist, amt in ((38, 3, .0035, grain), (9, 1, .004, grain * .35), (.35, 1, .22, wave)):
        if amt: n, b = N.new('ShaderNodeTexNoise'), N.new('ShaderNodeBump'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; K.new(c.outputs['Object'], n.inputs['Vector']); K.new(n.outputs[0], b.inputs['Height']); b.inputs['Strength'].default_value = min(1, amt); b.inputs['Distance'].default_value = dist * max(1, amt); prev and K.new(prev.outputs[0], b.inputs['Normal']); prev = b
    if prev: K.new(prev.outputs[0], g.inputs['Normal'])
    T_, k = lin(tint or A['tint'])[:3], float(A['deep']) if deep is None else deep; t.inputs[0].default_value = (*[.9 * (1 - .35 * k) + .35 * k * c_ for c_ in T_], 1)  # what light keeps on its way in
    K.new(lp.outputs['Is Shadow Ray'], x.inputs[0]); K.new(g.outputs[0], x.inputs[1]); K.new(t.outputs[0], x.inputs[2]); K.new(x.outputs[0], o.inputs[0]); a = N.new('ShaderNodeVolumeAbsorption'); a.inputs['Color'].default_value = (*T_, 1); a.inputs['Density'].default_value = k * 3.2; K.new(a.outputs[0], o.inputs['Volume']); return m
def solid_(name, c, rough=.5, metal=0, grain=0, scale=60, dist=.004, coat=0, stretch=None, blotch=0):
    m, N, K = nodes(name); b = N['Principled BSDF']; I = b.inputs; I['Base Color'].default_value = lin(c); I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Coat Weight'].default_value = coat; c_, n, p = N.new('ShaderNodeTexCoord'), N.new('ShaderNodeTexNoise'), N.new('ShaderNodeMapping'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 4; p.inputs['Scale'].default_value = stretch or (1, 1, 1); K.new(c_.outputs['Object'], p.inputs[0]); K.new(p.outputs[0], n.inputs['Vector'])
    if grain: u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = grain; u.inputs['Distance'].default_value = dist; K.new(n.outputs[0], u.inputs['Height']); K.new(u.outputs[0], I['Normal'])
    r = N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = max(.02, rough - .1); r.inputs['To Max'].default_value = min(1, rough + .1); K.new(n.outputs[0], r.inputs['Value']); K.new(r.outputs[0], I['Roughness']); return m
def picture(name, f, rough=.45, high=None, over=None):  # a drawn sheet; `over` prints it on another colour using its see-through parts
    m, N, K = nodes(name); b = N['Principled BSDF']; i = N.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(f)); b.inputs['Roughness'].default_value = rough
    if over: x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs['A'].default_value = lin(over); K.new(i.outputs[0], x.inputs['B']); K.new(i.outputs[1], x.inputs['Factor']); K.new(x.outputs['Result'], b.inputs['Base Color']); n, u = N.new('ShaderNodeTexNoise'), N.new('ShaderNodeBump'); n.inputs['Scale'].default_value = 7; n.inputs['Detail'].default_value = 5; u.inputs['Strength'].default_value = .5; u.inputs['Distance'].default_value = .012; K.new(n.outputs[0], u.inputs['Height']); K.new(u.outputs[0], b.inputs['Normal'])
    else: K.new(i.outputs[0], b.inputs['Base Color'])
    if high: h, u = N.new('ShaderNodeTexImage'), N.new('ShaderNodeBump'); h.image = bpy.data.images.load(os.path.abspath(high)); h.image.colorspace_settings.name = 'Non-Color'; u.inputs['Strength'].default_value = .8; u.inputs['Distance'].default_value = .03; K.new(h.outputs[0], u.inputs['Height']); K.new(u.outputs[0], b.inputs['Normal'])
    return m


SHELL = poly('shell', .2 if FROST else .012, .55 if FROST else .05, 0 if FROST else .022); INNER = poly('posts', .05, .1)
STEEL2 = solid_('brushed', '#a9acb1', .32, 1, .25, 5, .004, stretch=(1, 40, 1)); ZINC = solid_('zinc', '#8d9197', .42, 1, .15, 20); SCREW = solid_('screw', '#c9ccd1', .22, 1); GRAPH = solid_('pouch', '#1c1d20', .42, 0, .5, 6, .014); PLAS = solid_('black', '#141518', .5, 0, .3, 90, .002); RUBR = solid_('rubber', '#1a1b1d', .8, 0, .2, 60); KAPT = solid_('kapton', '#a8651c', .25, 0, .2, 5, coat=.6); COPR = solid_('copper', '#b87447', .3, 1, .2, 12); FLEX = solid_('flex', '#26221c', .4, 0, .1, 8, coat=.3); MESH = solid_('mesh', '#3a3c41', .4, 1)
KEYM = solid_('key', '#0d0d0f', .52, 0, .35, 110, .0012); BED = solid_('bed', '#060607', .6); REDP = solid_('red', '#c8252b', .45); GAS = solid_('foam', '#232427', .95, 0, .8, 40, .01)


# ---- moulding: join shapes into one solid piece of plastic, the way it comes out of the tool
def fix(o):  # freeze modifiers into the mesh
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; return o
def melt(objs):  # many small solids as one mesh
    bpy.context.view_layer.update(); bpy.ops.object.select_all(action='DESELECT'); [(fix(o), o.select_set(True)) for o in objs]; bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return o
def carve(a, b, op):
    m = a.modifiers.new('x', 'BOOLEAN'); m.object = b; m.operation = op; m.solver = 'EXACT'; m.use_self = True; bpy.context.view_layer.update(); fix(a); bpy.data.objects.remove(b); return a
def plain(name, w, h, r, z0, z1, p, cx=0, cy=0, bev=0, n=12): o = slab(name, w, h, r, z0, z1, p, cx, cy, n=n); bev and done(o, SHELL, bev, 5); return o
def block(x, y, z, w, d, h, p, turn=0, bev=.012): o = slab('b', w, d, min(.03, w * .2, d * .2), 0, h, p, n=2); o.location = (x, y, z); o.rotation_euler = (0, 0, turn); done(o, SHELL, min(bev, w * .2, d * .2), 2); return o
def tube(r, h, x, y, z, p, n=36): o = rod(r, h, x, y, z + h / 2, SHELL, p, n=n, bevel=.02); return o
def finish(o, m):
    o.data.materials.clear(); o.data.materials.append(m); [setattr(f, 'material_index', 0) or setattr(f, 'use_smooth', True) for f in o.data.polygons]; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.set_sharp_from_angle(angle=rad(32)); return o
def round_(w, d, inset, step, skip=lambda x, y: False):  # places all round the edge, unevenly spaced like real ribs: x, y, turn
    P = []; hx, hy = w / 2 - inset, d / 2 - inset
    for side, L in ((0, w - 5), (1, d - 5)):
        k = int(L / step)
        for i in range(k + 1):
            u = -L / 2 + L * i / k + R.uniform(-.16, .16) * step
            for s in (-1, 1): q = (u, s * hy, 0) if side == 0 else (s * hx, u, pi / 2); skip(*q[:2]) or P.append(q)
    return P


ks = dict(S, material='none', letters=True); [ks.setdefault(k, v) for k, v in dict(matKeys=False, matSize=1, matMix=0, mirror=0).items()]; d = L.Sizes(ks); cr = S['corner']; E = max(.12, S['edge']); WT = .15; SPLIT = .86
KW, KH, PW, PH = d.kw + .5, d.kh + .5, d.pw, d.ph; SC = [(sx * (W / 2 - 1.15), y) for sx in (-1, 1) for y in (-D / 2 + 1.15, -1.9, D / 2 - 1.3)] + [(sx * 8.6, -D / 2 + .72) for sx in (-1, 1)]
PORTS = [(-W / 2, 8.6, 1.0, .36), (-W / 2, 6.9, 1.0, .36), (W / 2, 8.6, 1.0, .36), (W / 2, 6.4, 1.62, .6)]
# the top deck: skin and skirt, then everything moulded onto its inside
deck = plain('deck', W, D, cr, SPLIT, T, base, bev=E, n=16); cut = plain('cut', W - 2 * WT, D - 2 * WT, cr - WT, SPLIT - 1, T - WT, base, bev=.08, n=16); carve(deck, cut, 'DIFFERENCE')
near = lambda x, y, r=1.0: any(math.hypot(x - a, y - b) < r for a, b in SC) or any(abs(x - a) < 1.2 and abs(y - b) < c / 2 + .35 for a, b, c, _ in PORTS)
bits = []
for i, (x, y, t) in enumerate(round_(W, D, WT + .13, 1.42, near)):
    nx, ny = (0, -math.copysign(1, y)) if t == 0 else (-math.copysign(1, x), 0)
    if i % 5 == 2:  # a snap: two arms and a bar
        for s in (-1, 1): bits.append(block(x + (s * .3 if t == 0 else 0), y + (0 if t == 0 else s * .3), .42, .1, .13, T - WT - .4, base, t))
        bits.append(block(x, y, .42, .7, .13, .16, base, t))
    else: bits.append(block(x + nx * .06, y + ny * .06, SPLIT - .1, .075, .4, T - WT - SPLIT + .12, base, t))
for x, y in SC:
    bits.append(tube(.3, 1.2, x, y, T - WT - 1.18, base)); [bits.append(block(x + .38 * math.cos(a), y + .38 * math.sin(a), T - WT - .7, .34, .07, .72, base, a)) for a in [pi / 4 + pi / 2 * q for q in range(4)]]
frame = lambda w, h, x, y, dn, th: [block(x + s * (w / 2 + th / 2), y, T - WT - dn, th, h + 2 * th, dn + .02, base) for s in (-1, 1)] + [block(x, y + s * (h / 2 + th / 2), T - WT - dn, w, th, dn + .02, base) for s in (-1, 1)]
bits += frame(KW + .16, KH + .16, d.kx, d.ky, .3, .09) + frame(PW + .3, PH + .3, d.px, d.py, .22, .08)
for sx in (-1, 1): bits += [block(sx * (W / 2 - 2.1), -1.62, T - WT - .34, 3.1, .07, .36, base), block(sx * 11.9, -D / 2 + 1.02, T - WT - .3, 6.4, .07, .32, base)]
carve(deck, melt(bits), 'UNION')
for w, h, r_, x, y in ((KW, KH, .28, d.kx, d.ky), (PW + .06, PH + .06, S['padRound'] + .03, d.px, d.py)): carve(deck, plain('hole', w, h, r_, SPLIT - .5, T + 1, base, x, y, n=8), 'DIFFERENCE')
def ports(o): [carve(o, block(x, y, SPLIT - h / 2, 1.6, w, h, base, 0, .1), 'DIFFERENCE') for x, y, w, h in PORTS]
ports(deck); carve(deck, melt([rod(.12, 2, x, y, T - WT - 1.2, SHELL, base) for x, y in SC]), 'DIFFERENCE'); carve(deck, block(0, D / 2 - .4, SPLIT + .1, W * .76, 1.3, 2, base), 'DIFFERENCE'); finish(deck, SHELL)
# the bottom tub: thinner, with a tongue that rises inside the deck
tub = plain('tub', W, D, cr, 0, SPLIT - .012, base, bev=E * 1.6, n=16); lip = plain('lip', W - 2 * WT - .03, D - 2 * WT - .03, cr - WT, SPLIT - .4, SPLIT + .13, base, n=16); carve(tub, lip, 'UNION'); carve(tub, plain('cut', W - 2 * WT - .19, D - 2 * WT - .19, cr - WT - .08, WT, SPLIT + 1, base, bev=.05, n=16), 'DIFFERENCE')
bits = [tube(.34, .3, x, y, WT - .02, base) for x, y in SC] + [block(x, y, WT - .02, .08, .5, .5, base, t) for x, y, t in round_(W, D, WT + .28, 2.15, near)] + [block(sx * a, -D / 2 + 5.9, WT - .02, .08, 8.8, .24, base) for sx in (-1, 1) for a in (8.02, 16.75)] + [block(0, y, WT - .02, W - 3, .08, .2, base) for y in (-1.55, 9.9)]
carve(tub, melt(bits), 'UNION'); ports(tub); finish(tub, SHELL)
for x in (-W / 2 + 2.6, W / 2 - 2.6):
    for y in (-D / 2 + 2.4, D / 2 - 2.4): rod(.62, .1, x, y, -.04, RUBR, base, n=48)
for x, y in SC: rod(.105, 1.1, x, y, T - WT - .75, SCREW, base, n=20); rod(.22, .12, x, y, WT + .3, SCREW, base, n=24, bevel=.03)
fl = WT + .03


def sheet(x, y, z, w, e, m, p=base, r=.05, flip=False):  # a flat printed face
    o = slab('sheet', w, e, r, 0, .004, p, n=4); o.location = (x, y, z); o.data.materials.append(m); uv = o.data.uv_layers.new()
    for l in o.data.loops: v = o.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (.5 + v.x / w, .5 + v.y / e)
    return o


# ---- keyboard: their own flat keys on a steel tray that runs out under the deck, as real ones do
tray = done(slab('tray', KW + 1.7, KH + 1.1, .3, T - WT - .36, T - WT - .31, base, d.kx, d.ky, n=6), STEEL2, .01, 2); done(slab('bed', KW - .02, KH - .02, .26, T - WT - .31, T - .2, base, d.kx, d.ky, n=6), BED, .01, 2)
for i in range(17): [rod(.075, .02, d.kx + (i - 8) * 1.7, d.ky + s * (KH / 2 + .3), T - WT - .3, BED, base, n=16, bevel=.002) for s in (-1, 1)]
for i in range(5): [rod(.13, .05, d.kx + (i - 2) * 6.6 + .8, d.ky + s * (KH / 2 + .32), T - WT - .28, SCREW, base, n=20) for s in (-1, 1)]
parts, tops = L.keys(ks); up_ = -.01
for m in parts:
    me = bpy.data.meshes.new(m.name); me.from_pydata([(a, b, c + up_) for a, b, c in m.p], [], [(i, i + 1, i + 2) for i in range(0, len(m.p), 3)]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set(m.n); me.materials.append(KEYM); link(bpy.data.objects.new(m.name, me), base)
i_ = src.index('who = []; glyphs'); exec(compile(src[i_:src.index('# trackpad: a thin')], 'letters', 'exec'))
ink_.node_tree.nodes['Emission'].inputs[0].default_value = lin('#cfd0d2') if 'Emission' in ink_.node_tree.nodes else lin('#cfd0d2')
# ---- trackpad: a clear plate over its own circuit board
done(slab('pad', PW, PH, S['padRound'], T - .11, T + .004, base, d.px, d.py, n=8), SHELL, .02, 3); done(slab('padb', PW - .1, PH - .1, .45, T - .22, T - .125, base, d.px, d.py, n=8), solid_('edge', '#1d3a2c', .5), .01, 2); sheet(d.px, d.py, T - .124, PW - .14, PH - .14, picture('padboard', f'{tex}/pad.png', .42, f'{tex}/pad-h.png'), r=.42)
# ---- batteries: big flat pouches either side, right under the skin
for sx, n_ in ((-1, 'a'), (1, 'b')):
    x, y, w, e, z1 = sx * 12.42, -D / 2 + 5.95, 8.1, 8.9, T - WT - .1; done(slab('cell', w, e, .22, fl + .22, z1, base, x, y, n=8), GRAPH, .1, 5); sheet(x, y, z1 + .001, w - .3, e - .3, picture('label' + n_, f'{tex}/cell-{n_}.png', .4, over='#1c1d20'), r=.12)
    done(slab('seal', w - .1, .5, .05, z1 - .25, z1 - .2, base, x, y + e / 2 + .18), ZINC, .01, 2); box(x - sx * 1.2, y + e / 2 + .02, z1 - .02, 2.6, .66, .03, KAPT, base, .005); box(x + sx * 2.6, y + e / 2 + .22, z1 - .22, .9, .34, .2, PLAS, base, .03)
    wire([(x + sx * (2.4 + q * .12), y + e / 2 + .3, z1 - .1) for q in (0,)] + [(x + sx * 2.7, y + e / 2 + .75, z1 - .15), (x + sx * 1.6, y + e / 2 + 1.0, z1 - .2), (x - sx * .5, y + e / 2 + 1.25, z1 - .35)], .045, REDP, base); wire([(x + sx * 2.75, y + e / 2 + .3, z1 - .1), (x + sx * 2.95, y + e / 2 + .82, z1 - .15), (x + sx * 1.7, y + e / 2 + 1.12, z1 - .2), (x - sx * .5, y + e / 2 + 1.4, z1 - .35)], .045, PLAS, base)
done(slab('cellm', PW - 1.2, PH - 1.0, .3, fl + .1, T - .42, base, 0, d.py - .1, n=8), GRAPH, .1, 5)
# ---- speakers down each side of the keyboard, sealed black boxes with a driver and a fine mesh
for sx in (-1, 1):
    x = sx * (W / 2 - 1.98); z1 = T - WT - .07; done(slab('spk', 2.1, 9.2, .4, fl, z1 - .12, base, x, 3.4, n=8), PLAS, .06, 4); done(slab('drv', 1.5, 3.3, .7, z1 - .12, z1 - .03, base, x, .9, n=14), RUBR, .04, 4); done(slab('cone', 1.0, 2.7, .48, z1 - .06, z1 - .0, base, x, .9, n=14), MESH, .03, 4); done(slab('gsk', 2.1, 9.2, .4, z1 - .12, z1 - .09, base, x, 3.4, n=8, hole=(1.86, 8.96, .3, x, 3.4)), GAS, 0); sheet(x, 5.4, z1 - .118, 1.1, 1.9, picture('sl' + str(sx), f'{tex}/cell-a.png', .5, over='#d5d6d6'))
    [rod(.1, .05, x + a * .82, 3.4 + b * 4.3, z1 - .1, SCREW, base, n=18) for a in (-1, 1) for b in (-1, 1)]
# ---- under the keyboard and behind it: the long board, a heat pipe, fin stacks, the cables to the screen
sheet(0, 4.3, fl + .3, W - 7.6, 11.6, picture('mainboard', f'{tex}/main.png', .4, f'{tex}/main-h.png')); box(0, 4.3, fl + .22, W - 7.6, 11.6, .078, solid_('edge2', '#18342a', .5), base, .01)
zb, yb = T - WT - .12, D / 2 - 1.62
for sx in (-1, 1):
    [box(sx * (4.4 + i * .105), yb - .2, fl + .25, .028, 1.0, .8, COPR if sx < 0 else ZINC, base, 0) for i in range(52)]; done(slab('pipe', 9.4, .62, .3, zb - .32, zb - .2, base, sx * 6.6, yb - .28, n=10), COPR, .05, 4)
    done(slab('plate', 3.3, 1.15, .14, zb - .16, zb - .06, base, sx * 13.0, yb + .02, n=6), ZINC, .02, 3); [rod(.15, .07, sx * 13.0 + q, yb + .02, zb - .04, SCREW, base, n=22) for q in (-1.2, 0, 1.2)]
    wire([(sx * 2.2, yb - .7, zb - .3), (sx * 2.6, yb - .1, zb - .12), (sx * 3.4, yb + .5, zb - .1), (sx * 10.6, yb + .62, zb - .1), (sx * 11.2, yb + .9, zb)], .05, PLAS, base); wire([(sx * 2.0, yb - .7, zb - .3), (sx * 2.4, yb + .02, zb - .12), (sx * 3.2, yb + .62, zb - .1), (sx * 10.4, yb + .74, zb - .1), (sx * 11.2, yb + 1.0, zb)], .038, SCREW, base)
sheet(0, yb + .1, zb - .2, 6.4, 1.2, picture('stripb', f'{tex}/strip.png', .42, f'{tex}/strip-h.png')); box(0, yb + .1, zb - .27, 6.4, 1.2, .068, solid_('edge3', '#18342a', .5), base, .01); box(-1.4, yb + .1, zb - .19, 1.5, .8, .1, PLAS, base, .02); box(1.2, yb + .1, zb - .19, 1.1, .62, .14, ZINC, base, .03)
for x, y, w, h in PORTS: s = -1 if x < 0 else 1; done(slab('prt', 1.0, w - .06, .16, SPLIT - h / 2 + .03, SPLIT + h / 2 - .03, base, x - s * .56, y, n=6), SCREW, .04, 3); box(x - s * .1, y, SPLIT - h * .22, .12, w * .72, h * .44, PLAS, base, .02); box(x - s * 1.3, y, SPLIT - .3, 1.0, w + .5, .06, solid_('edge4', '#18342a', .5), base, .01)
# ---- hinge
rod(.25, W * .72, 0, D / 2 - .5, T - .02, PLAS, base, 'X', 48, .03)
for sx in (-1, 1): rod(.29, 3.0, sx * 10.2, D / 2 - .5, T - .02, STEEL2, base, 'X', 48, .03)

# ---- lid: a shell with the same ribs and clips round a real display panel
lid.location = (0, D / 2 - .52, T + .02); lid.rotation_euler = (rad(180 - S['lidAngle']), 0, 0); cy, LW, RIM = LH / 2 + .25, W, .62; LWT = .13
back = plain('back', LW, LH, cr, -LT, 0, lid, 0, cy, bev=min(E, LT * .3), n=16); carve(back, plain('cut', LW - 2 * LWT, LH - 2 * LWT, cr - LWT, -LT + LWT, -LWT, lid, 0, cy, bev=.05, n=16), 'DIFFERENCE')
uw, uh = LW - 2 * RIM, LH - 2 * RIM - 1.1; uy = cy + .55; carve(back, plain('hole', uw + .04, uh + .04, .5, -LWT - .2, 1, lid, 0, uy, n=8), 'DIFFERENCE'); bits = []
for i, (x, y, t) in enumerate(round_(LW, LH, LWT + .1, 1.55)): bits.append(block(x, y + cy, -LT + LWT - .02, .5 if i % 5 == 1 else .07, .24, LT - 2 * LWT + .04 if i % 5 != 1 else .3, lid, t))
for sx in (-1, 1): bits += [tube(.2, LT - 2 * LWT + .04, sx * x, cy - LH / 2 + .95, -LT + LWT - .02, lid) for x in (3.2, 7.2, 12.2, 16.4)] + [block(sx * (1.2 + 1.45 * i), cy - LH / 2 + .55, -LT + LWT - .02, .06, .55, .5, lid) for i in range(11)]
carve(back, melt(bits), 'UNION'); finish(back, SHELL); [rod(.1, .5, sx * x, cy - LH / 2 + .95, -.4, SCREW, lid, n=18) for sx in (-1, 1) for x in (3.2, 7.2, 12.2, 16.4)]
done(slab('panel', uw - .1, uh - .1, .3, -LT + LWT + .06, -.1, lid, 0, uy, n=8), ZINC, .04, 3); done(slab('unit', uw, uh, .5, -.1, .012, lid, 0, uy, n=12), PLAS, .015, 2); sw, sh = uw - .7, uh - .7; i_ = src.index("scr = slab('screen'"); exec(compile(src[i_:src.index('# the strip under the screen')], 'screen', 'exec'))
sheet(0, cy - LH / 2 + 1.0, -LT + LWT + .14, 5.6, .8, bpy.data.materials['stripb'], lid); box(0, cy - LH / 2 + 1.0, -LT + LWT + .07, 5.6, .8, .068, solid_('edge5', '#18342a', .5), lid, .01)
for sx in (-1, 1): wire([(sx * 2.8, cy - LH / 2 + 1.0, -.55), (sx * 4.6, cy - LH / 2 + 1.42, -.5), (sx * 9.4, cy - LH / 2 + 1.4, -.5), (sx * 10.2, cy - LH / 2 + .2, -.5)], .05, PLAS, lid); wire([(sx * 2.8, cy - LH / 2 + .85, -.55), (sx * 4.8, cy - LH / 2 + 1.3, -.5), (sx * 9.6, cy - LH / 2 + 1.28, -.5), (sx * 10.4, cy - LH / 2 + .2, -.5)], .035, REDP if sx > 0 else SCREW, lid); done(slab('hp', 2.6, 1.0, .1, -LT + LWT + .04, -LT + LWT + .16, lid, sx * 10.2, cy - LH / 2 + .75, n=5), STEEL2, .02, 2)

# ---- camera
root.rotation_mode = 'QUATERNION'; root.rotation_quaternion = Q((0, 0, 1), rad(float(A['spin']))); cam = link(bpy.data.objects.new('c', bpy.data.cameras.new('c'))); scn.camera = cam; e = rad(float(A['tip'])); dist = 150; mid = Vector([float(v) for v in A['aim'].split(',')]); cam.location = mid + Vector((0, -math.cos(e) * dist, math.sin(e) * dist)); cam.rotation_euler = (pi / 2 - e, 0, 0); cam.data.lens_unit = 'FOV'; cam.data.angle = rad(21.5 / float(A['close'])); cam.data.clip_end = 3000
# ---- a photo studio: one big soft light over the back, two long strips for the edges, black flags so clear edges have something dark to show
def hide(o): o.visible_camera = False; o.visible_diffuse = o.visible_shadow = False; return o
def panel(at, w, h, c, k=1): m, N, K = nodes('panel'); N.clear(); q, o_ = N.new('ShaderNodeEmission'), N.new('ShaderNodeOutputMaterial'); q.inputs[0].default_value = lin(c); q.inputs[1].default_value = k; K.new(q.outputs[0], o_.inputs[0]); bpy.ops.mesh.primitive_plane_add(size=1, location=at); o = bpy.context.object; o.scale = (w, h, 1); o.rotation_euler = (Vector((0, 0, 6)) - Vector(at)).to_track_quat('Z', 'Y').to_euler(); o.data.materials.append(m); return hide(o)
def light(at, w, h, power, c='#ffffff'): l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y, l.energy, l.color = w, h, power, lin(c)[:3]; o = link(bpy.data.objects.new('l', l)); o.location = at; o.rotation_euler = (Vector((0, 0, 4)) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); return o
B = lin(A['bg'])[:3]; bright = .3 * B[0] + .59 * B[1] + .11 * B[2]; world = bpy.data.worlds.new('w'); scn.world = world; world.use_nodes = True; bg = world.node_tree.nodes['Background'].inputs; bg[0].default_value = (*B, 1); bg[1].default_value = 1
if A['alpha'] == '0':
    bm = bmesh.new(); prof = [(-400, 0), (60, 0), (100, 3), (140, 18), (170, 50), (180, 100), (180, 400)]; P, G_ = [bm.verts.new((-600, y, z - .1)) for y, z in prof], [bm.verts.new((600, y, z - .1)) for y, z in prof]; [bm.faces.new((P[i], G_[i], G_[i + 1], P[i + 1])) for i in range(len(prof) - 1)]; me = bpy.data.meshes.new('sweep'); bm.to_mesh(me); sw_ = link(bpy.data.objects.new('sweep', me)); s = sw_.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 3; done(sw_, solid_('floor', A['bg'], .9)); bg[1].default_value = .35
light((-30, 62, 84), 70, 46, 150000 * (1 if bright > .1 else .8), '#fbfcff'); light((-78, -14, 46), 16, 90, 46000, '#ffffff'); light((82, 10, 40), 10, 100, 52000, '#f4f7ff'); light((10, -90, 70), 50, 24, 36000)
if bright > .1: panel((-46, -52, 14), 7, 90, '#000000'); panel((60, -40, 12), 8, 90, '#000000'); panel((0, -90, 8), 150, 8, '#000000'); panel((-70, 40, 26), 12, 110, '#000000'); panel((74, 52, 26), 12, 110, '#000000')
else: panel((0, -95, 9), 150, 5, '#ffffff', 1.4); panel((-60, -40, 14), 3, 90, '#ffffff', 2); panel((66, -30, 12), 3, 90, '#ffffff', 2)
r = scn.render; r.engine = 'CYCLES'; C = scn.cycles; C.device = 'CPU'; C.samples = int(A['samples']); C.use_adaptive_sampling = True; C.adaptive_threshold = .03; C.use_denoising = True; C.denoising_prefilter = 'ACCURATE'; C.max_bounces = 20; C.transmission_bounces = 18; C.transparent_max_bounces = 24; C.glossy_bounces = 6; C.diffuse_bounces = 2; C.volume_bounces = 0; C.caustics_reflective = C.caustics_refractive = False; C.sample_clamp_indirect = 5; C.blur_glossy = .3
r.film_transparent = A['alpha'] == '1'; C.film_transparent_glass = A['alpha'] == '1'; C.film_transparent_roughness = .5; scn.view_settings.view_transform = 'Standard'; r.resolution_x, r.resolution_y = int(A['size']), round(int(A['size']) * .9); r.use_persistent_data = True; r.filepath = os.path.abspath(out)
if A['blend']: bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(A['blend']))
else: bpy.ops.render.render(write_still=True)
