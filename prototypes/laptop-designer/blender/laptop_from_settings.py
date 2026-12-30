# Renders the laptop from a settings file saved on the designer page.
# Usage: python laptop_from_settings.py settings.json out.png [samples] [height in pixels] [rest|hover] [blend]   (needs: pip install bpy)
# The first half is ../src/shape.js in Python, step for step (checks/same-shape.mjs compares the two). The second half is
# the camera, pose, light and surface of ../src/laptop3d.js. Lengths are centimetres.
import json, math, os, re, sys
from math import floor, pi, cos, sin, sqrt, hypot, atan2, radians
HERE = os.path.dirname(os.path.abspath(__file__)); HALF = pi / 2; CORNERS = [(1, 1), (-1, 1), (-1, -1), (1, -1)]; PIC = 2048 / 1330; M32 = 0xffffffff
clamp = lambda v, a, b: max(a, min(b, v)); mix = lambda a, b, t: a + (b - a) * t; rnd = lambda v: floor(v + .5)
DATA, PLANS, PARTS = [json.load(open(os.path.join(HERE, f'../src/{f}.json'))) for f in ('data', 'plans', 'parts')]


def hsh(x, y, z, s):
    h = (x * 374761393 + y * 668265263 + z * 1440662683 + s * 1274126177) & M32; h = ((h ^ h >> 13) * 1274126177) & M32
    return (h ^ h >> 16) / 4294967296


def cell(x, y, z, s): i, j, k = floor(x), floor(y), floor(z); return x - i, y - j, z - k, [hsh(i + a, j + b, k + c, s) for c in (0, 1) for b in (0, 1) for a in (0, 1)]


def slope(x, y, z, s):
    u, v, w, (p, q, r, t, P, Q, R, Z) = cell(x, y, z, s); a, b, c = (n * n * (3 - 2 * n) for n in (u, v, w)); da, db, dc = (6 * n * (1 - n) for n in (u, v, w))
    f0, f1, g0, g1 = mix(p, q, a), mix(r, t, a), mix(P, Q, a), mix(R, Z, a); lo, hi = mix(f0, f1, b), mix(g0, g1, b)
    return mix(lo, hi, c) * 2 - 1, 2 * da * mix(mix(q - p, t - r, b), mix(Q - P, Z - R, b), c), 2 * db * mix(f1 - f0, g1 - g0, c), 2 * dc * (hi - lo)


noise = lambda x, y, z, s: slope(x, y, z, s)[0]
field = lambda p, k, s: [noise(p[0] * k, p[1] * k, p[2] * k, s + i) for i in range(3)]


stair_cuts = lambda m: [floor(m - sqrt(m * m - (m - k - .5) ** 2) + .5) for k in range(m)]


class Line:  # an outline: four corners, at(i) is the same outline pulled in by i
    def __init__(o, w, h, r, n, cx=0, cy=0, step=0, mid=None):
        o.w, o.h, o.r, o.n, o.cx, o.cy, o.mid, o.stairs = w, h, min(r, w / 2 - .001, h / 2 - .001), n, cx, cy, mid, None
        if step:
            m = clamp(rnd(o.r / step), 2, 12); cut = stair_cuts(m); K = next((i for i, c in enumerate(cut) if c <= 0), m); st = [(0, K)]
            for k in range(K - 1, -1, -1):
                for p in ((cut[k], k + 1), (cut[k], k)):
                    if p != st[-1]: st.append(p)
            lim = min(step, min(w, h) / 2 / (m + 1)); o.stairs = [(a * lim, b * lim) for a, b in st]
        o.normals = None if o.stairs else []
        if not o.stairs:
            for q, c in enumerate(CORNERS):
                o.normals += [(cos(HALF * (q + j / n)), sin(HALF * (q + j / n))) for j in range(n + 1)]
                if mid is not None and q in (1, 3): o.normals.append((c[0], 0))

    def at(o, i):
        X, Y, rr, out = o.w / 2 - i, o.h / 2 - i, max(o.r - i, 0), []
        for q, (sx, sy) in enumerate(CORNERS):
            if o.stairs: c = [(o.cx + sx * (X - a), o.cy + sy * (Y - b)) for a, b in (o.stairs[::-1] if q % 2 else o.stairs)]
            else: c = [(o.cx + sx * (X - rr) + rr * cos(HALF * (q + j / o.n)), o.cy + sy * (Y - rr) + rr * sin(HALF * (q + j / o.n))) for j in range(o.n + 1)]
            out.append(c)
            if o.mid is not None and q in (1, 3): out.append([(o.cx + sx * X, o.mid)])
        return out


flat = lambda l: [p for c in l for p in c]
def cross(a, b, c): return ((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
def unit(v): l = sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2) or 1; return (v[0] / l, v[1] / l, v[2] / l)


class Mesh:
    def __init__(m, name='', mat=''): m.name, m.mat, m.p, m.n = name, mat, [], []
    def tri(m, a, b, c, na, nb, nc):
        x = cross(a, b, c)
        if x[0] ** 2 + x[1] ** 2 + x[2] ** 2 >= 1e-14: m.p += [a, b, c]; m.n += [na, nb, nc]
    def quad(m, a, b, c, d, na, nb, nc, nd): m.tri(a, b, c, na, nb, nc); m.tri(a, c, d, na, nc, nd)


def loft(m, line, rings, flip=False):
    L = [[(x, y, z) for x, y in flat(line.at(i))] for i, z, _ in rings]; N = len(L[0]); s = -1 if flip else 1; v = lambda q, t: (s * q[0] * cos(t), s * q[1] * cos(t), sin(t))
    for r in range(len(rings) - 1):
        A, B, ta, tb = L[r], L[r + 1], rings[r][2], rings[r + 1][2]
        for j in range(N):
            k = (j + 1) % N
            if line.normals: na, nb = line.normals[j], line.normals[k]
            else: a, b = L[0][j], L[0][k]; dx, dy = b[0] - a[0], b[1] - a[1]; l = hypot(dx, dy) or 1; na = nb = (dy / l, -dx / l)
            m.quad(A[j], A[k], B[k], B[j], v(na, ta), v(nb, ta), v(nb, tb), v(na, tb))


def fan(m, pts, z, up=1):
    c = (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts), z); n = (0, 0, up)
    for j, p in enumerate(pts): q = pts[(j + 1) % len(pts)]; a, b = (*p, z), (*q, z); m.tri(c, *((a, b) if up > 0 else (b, a)), n, n, n)


def ring_face(m, A, B, z):
    P, l = flat(A), flat(B); Q = [p for i, p in enumerate(l) if hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > 1e-6]; N, n, near = len(Q), (0, 0, 1), []; v = lambda p: (p[0], p[1], z)
    def on(t): i = floor(t); f = t - i; a, b = Q[i % N], Q[(i + 1) % N]; return (mix(a[0], b[0], f), mix(a[1], b[1], f))
    for p in P:
        best, t = 1e18, 0
        for i in range(N):
            a, b = Q[i], Q[(i + 1) % N]; x, y = b[0] - a[0], b[1] - a[1]; f = clamp(((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y), 0, 1); d = (a[0] + x * f - p[0]) ** 2 + (a[1] + y * f - p[1]) ** 2
            if d < best - 1e-9: best, t = d, i + f
        near.append(t)
    for j, a in enumerate(P):
        k = (j + 1) % len(P); c, t, e = P[k], near[j], near[k]
        if e < t: e = e + N if t - e > N / 2 else t
        stops, i = [t], floor(t) + 1
        while i < e - 1e-9: stops.append(i); i += 1
        R = [on(q) for q in stops + [e]]; gap = lambda q: (c[0] - a[0]) * (q[1] - a[1]) - (c[1] - a[1]) * (q[0] - a[0]); w = 0
        for i, q in enumerate(R):
            if gap(q) < gap(R[w]) - 1e-9: w = i
        for i in range(1, len(R)): m.tri(v(a if i <= w else c), v(R[i]), v(R[i - 1]), n, n, n)
        m.tri(v(a), v(c), v(R[w]), n, n, n)


def round_top(i0, z1, b, seg, tilt=0): return [(i0 + b * k / seg, z1 - b + b * k / seg, mix(tilt, HALF, k / seg)) if seg == 1 else (i0 + b * (1 - cos(HALF * k / seg)), z1 - b + b * sin(HALF * k / seg), mix(tilt, HALF, k / seg)) for k in range(seg + 1)]


def plate(m, line, z0, z1, b, seg, inset=0, taper=0, open=False, foot=True, sides=None):
    b = min(b, (z1 - z0) * .49)
    if taper: tilt = atan2(taper, z1 - z0); rings = [(inset, z0, tilt)] + (round_top(inset + taper, z1, b, seg, tilt) if b > 0 else [(inset + taper, z1, tilt)])
    else: rings = ([(i, z0 - z, -t) for i, z, t in reversed(round_top(inset, 0, b, seg))] if b > 0 and foot else [(inset, z0, 0)]) + (round_top(inset, z1, b, seg) if b > 0 else [(inset, z1, 0)])
    cut = len(rings) - 1 - (seg if b > 0 else 0) if sides else 0
    if cut: loft(sides, line, rings[:cut + 1])
    loft(m, line, rings[cut:]); top = rings[-1][0]
    if not open: fan(m, flat(line.at(top)), z1)
    if foot: fan(m, flat(line.at(rings[0][0])), z0, -1)
    return top


def subdivide(m, cut):
    L = cut * cut; d = lambda a, b: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2; h = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
    for _ in range(7):
        p, n, more = [], [], False
        for i in range(0, len(m.p), 3):
            P, N = m.p[i:i + 3], m.n[i:i + 3]; s = [d(P[0], P[1]) > L, d(P[1], P[2]) > L, d(P[2], P[0]) > L]; c = sum(s)
            if not c: p += P; n += N; continue
            more = True; V = lambda q: (P[q % 3], N[q % 3]); E = lambda q: (h(P[q % 3], P[(q + 1) % 3]), h(N[q % 3], N[(q + 1) % 3]))
            if c == 3: t = [V(0), E(0), E(2), E(0), V(1), E(1), E(2), E(1), V(2), E(0), E(1), E(2)]
            elif c == 1: q = s.index(True); t = [V(q), E(q), V(q + 2), E(q), V(q + 1), V(q + 2)]
            else: q = s.index(False); t = [V(q + 2), E(q + 2), E(q + 1), E(q + 2), V(q), V(q + 1), E(q + 2), V(q + 1), E(q + 1)]
            p += [x[0] for x in t]; n += [x[1] for x in t]
        m.p, m.n = p, n
        if not more: break


def uneven(m, amount):
    k, seen, e = .23, {}, amount * 1.7 * .23
    for i, (p, n) in enumerate(zip(m.p, m.n)):
        f = seen.get(p) or seen.setdefault(p, [slope(p[0] * k, p[1] * k, p[2] * k, s) for s in (11, 12, 13)])
        m.n[i] = unit([n[a] - (f[0][a + 1] * n[0] + f[1][a + 1] * n[1] + f[2][a + 1] * n[2]) * e for a in range(3)]); m.p[i] = tuple(p[a] + f[a][0] * amount for a in range(3))


def facet(m, amount, seed, top):
    seen = {}
    for i, p in enumerate(m.p):
        if p not in seen: f = field(p, .68, seed); seen[p] = (p[0] + f[0] * amount * 1.4, p[1] + f[1] * amount * 1.4, min(top, p[2] + f[2] * amount))
        m.p[i] = seen[p]


def flatten(m, k):
    for i in range(0, len(m.p), 3): x = unit(cross(*m.p[i:i + 3])); m.n[i:i + 3] = [unit([mix(n[a], x[a], k) for a in range(3)]) for n in m.n[i:i + 3]]


class Sizes:
    def __init__(d, S):
        T, W, D = d.T, d.W, d.D = S['baseThick'], S['width'], S['depth']; d.flat = S['facets'] > 0
        d.n = rnd(mix(4, 1, min(1, S['facets'] * 2))) if d.flat else 6 if S['clay'] > 0 else 8; d.seg = 1 if d.flat else 3 if S['clay'] > 0 else 6; d.step = .25 + S['steps'] * .9 if S['steps'] > 0 else 0; d.edge = min(S['edge'], T * .49)
        m = clamp(rnd(S['corner'] / d.step), 2, 12) if d.step else 0; C = m * d.step if m else S['corner']; bite = max(min(c, k + 1) for k, c in enumerate(stair_cuts(m))) * d.step if m else .293 * C; cut_in = max(0, bite - .3); straight = D / 2 - C - .1; lim = lambda v, size, room: clamp(v, -(room / 2 - size / 2), room / 2 - size / 2)
        trim = 2 * d.edge + .7 + (2 * min(.95, W * .021) if S['deck'] == 'inset' else 0); room_x, room_y = W - trim, D - trim; front = -room_y / 2 + cut_in; d.margin = .1 if S['deck'] == 'strip' else .28; d.frame = min(.95, W * .021); wide = room_x - 2 * cut_in; d.kw = min(S['kbW'], wide - 2 * d.margin); d.kh = min(S['kbH'], room_y - 2 * cut_in - 2 * d.margin - 1.6, room_y / 2 - cut_in + straight - 2 * d.margin - .15)
        d.kx = lim(S['kbX'], d.kw + 2 * d.margin, wide); d.ky = clamp(S['kbY'], max(front + 1.5, .15 - straight) + d.margin + d.kh / 2, room_y / 2 - d.kh / 2 - d.margin - cut_in); d.sink = clamp(S['keySink'], .02, T - .12)
        back = d.ky - d.kh / 2 - d.margin - .15; room = max(.6, back - front)
        d.pw = min(S['padW'], wide - .1); d.ph = min(S['padH'], room - .1); d.px = lim(S['padX'], d.pw + .1, wide); d.py = clamp(S['padY'], front + d.ph / 2 + .05, back - d.ph / 2 - .05)
        d.pad_top = T - min(S['padDepth'], T - .25); d.split = clamp(d.py + d.ph / 2 + .05 + (d.ky - d.kh / 2 - d.margin - d.py - d.ph / 2 - .05) / 2, -straight, straight)
        d.hinge_y, d.hinge_z, d.lift, d.low, d.LH, d.LT = D / 2 - .52, T - .07, -.72, -clamp(T - .25 - .23 * S['lidThick'], 0, .6), S['lidHeight'], S['lidThick']
        d.fl, d.fr, d.ft, d.fb = min(S['frameL'], W * .45), min(S['frameR'], W * .45), min(S['frameT'], d.LH * .45), min(S['frameB'], d.LH * .45); thin = min(d.fl, d.fr, d.ft, d.fb)
        d.sw, d.sh = W - d.fl - d.fr, d.LH - d.ft - d.fb; d.sx, d.sy = (d.fl - d.fr) / 2, d.low + d.fb + d.sh / 2; d.face = .012 + S['screenDepth']; d.rim = min(S['rim'], thin * .6); lip = thin - d.rim; d.sr = min(max(S['screenRound'], 3.42 * (bite - lip + 1.8 * min(S['edge'] * .6, d.face * .7, lip * .3)) + .05), d.sw / 2, d.sh / 2)


X0, X1, Y0, Y1, GX, GY = -13.614, 13.614, -1.23, 9.63, .249, .25


def key_rects(S, d):
    mx, my = (X0 + X1) / 2, (Y0 + Y1) / 2; fx, fy = (d.kw + S['gapX']) / (X1 - X0 + GX), (d.kh + S['gapY']) / (Y1 - Y0 + GY); out = []
    for i, (x0, x1, y0, y1, label, *_) in enumerate(PLANS.get(S['kbPlan']) or DATA['keys']):
        half = S['kbPlan'] == 'laptop' and y1 - y0 < 1; gy, hy = (S['gapY'] * .32, .08) if half else (S['gapY'], GY); C = S['clay']
        k = dict(i=i, w=max(.12, (x1 - x0 + GX) * fx - S['gapX']), h=max(.12, (y1 - y0 + hy) * fy - gy), x=d.kx + ((x0 + x1) / 2 - mx) * fx, y=d.ky + ((y0 + y1) / 2 - my) * fy, a=0, label=label)
        if C > 0: k['x'] += noise(i * 1.7, .5, .5, 31) * .1 * C; k['y'] += noise(i * 1.7, 5.5, .5, 31) * .1 * C; k['a'] = noise(i * 1.7, 9.5, .5, 31) * .09 * C
        out.append(k)
    return out


key_group = lambda i: 2 if i < 14 else 3 if i == 72 else 1 if i in (27, 28, 42, 54, 55) or i > 65 else 0
def wears(S, i):  # a pattern shares his own key colours out differently
    m, P = S['keyLayout'], PLANS.get(S['kbPlan'])
    if P: l = P[i][4]; word = isinstance(l, str); g = P[i][5]; end = l in ('<esc', '<enter', '>enter', '<return', '>return'); space = g == 3; arrow = word and l[:1] == '*' and len(l) > 2; edge = (g == 1 and not arrow) or (g == 2 and 4 < i < 9)
    else: g, end, arrow, space = key_group(i), i in (0, 54), i == 67 or i > 74, i == 72; edge = (g == 1 and not arrow) or 4 < i < 9 or i == 13
    if m == 'one': w = 0
    elif m == 'own': w = g
    elif m == 'esc': w = int(i == 0)
    elif m == 'pair': w = int(end)
    elif m == 'trio': w = int(end or space)
    elif m == 'arrows': w = int(end or arrow)
    elif m == 'edge': w = int(edge)
    elif m == 'pop': w = 2 if end else int(edge)
    elif m == 'popspace': w = 2 if end or space else int(edge)
    elif P:
        row = lambda k: floor(k[3] * 10 + .5)
        if m == 'stripe': w = 1 + len({row(k) for k in P[:i + 1]}) % 2 if end or (g == 1 and not arrow) else 0
        else: R = [n for n, k in enumerate(P) if row(k) == row(P[i])]; t = R.index(i) / (len(R) - 1) + (hsh(i, 3, 0, 61) - .5) * .14; w = 0 if t < .3 else 2 if t < .64 else 1
    elif m == 'stripe': w = 1 + sum(i >= q for q in (0, 14, 28, 42, 55, 68)) % 2 if i in (0, 13) or (g == 1 and not arrow) else 0
    else: at = [0, 14, 28, 42, 55, 68, 78]; r = sum(i >= q for q in at) - 1; t = (i - at[r]) / (at[r + 1] - at[r] - 1) + (hsh(i, 3, 0, 61) - .5) * .14; w = 0 if t < .3 else 2 if t < .64 else 1
    return 1 - w if S['keySwap'] and w < 2 else w
def key_colour(S, k, i, d): return accent(S, k, i, d) or (3 + wears(S, i) if wears(S, i) else 0)
def dish(S, d, k, x, y):  # the top of a styled key: how far a point sits above or below a flat one, with its slope
    m, H = S['keyStyle'], S['keyHeight']; t = clamp((k['y'] - d.ky) / (d.kh / 2), -1, 1); i = S['keyTaper'] * .25 * min(k['w'], k['h']); X, Y = k['w'] / 2 - i, k['h'] / 2 - i; s = min(X, Y); a, b = clamp(x / X, -1, 1), clamp(y / Y, -1, 1); A, B = 1 - a * a, 1 - b * b
    lift = .22 * H * (t + 1) / 2 if m == 'round' else 0 if m == 'low' else .12 * H * t * t; lean = .16 * t if m == 'desk' else .22 * t if m == 'tall' else 0; e = .07 * s if m == 'low' else -.13 * s if m == 'desk' else -.2 * s
    if m == 'desk': return (lift + lean * y + e * A, -2 * e * a / X, lean)
    return (lift + lean * y + e * A * B, -2 * e * a * B / X, lean - 2 * e * b * A / Y)


def accent(S, k, i, d):
    m, l, P = S['accentKeys'], k['label'], PLANS.get(S['kbPlan']); word = isinstance(l, str)
    if m == 'few': return 2 if i == 0 else 1 if l in ('<enter', '>enter', '<return', '>return') or (P[i][5] == 3 if P else i == 72) else 0
    if m == 'arrows': return int(word and l[:1] == '*' and len(l) >= 3)
    if m == 'words': return int(word and len(l) > 1 and l[0] in '<>')
    if m == 'top': return int(P[i][5] == 2 if P else i < 14)
    if m == 'sweep': return 1 + clamp(floor(((k['x'] - d.kx) / d.kw + .5 + noise(i * 1.3, .5, .5, 57) * .12) * 3), 0, 2)
    return 0


def letters(S, rects, who=None):  # each letter as closed outlines on its key, then the arrow triangles
    out, t, z = [], (S['letterWeight'] - 100) / 800, S['letterSize']; adv = lambda c: mix(DATA['thin'][c][0], DATA['heavy'][c][0], t)
    def put(k, loops): c, q = cos(k['a']), sin(k['a']); who is not None and who.append(wears(S, k['i'])); out.append([[(k['x'] + x * c - y * q, k['y'] + x * q + y * c, k['z'] + .004 + (k['bend'](x, y) if 'bend' in k else 0)) for x, y in l] for l in loops])
    def word(k, s, size, x, y, align):
        gap = S['letterSpace'] * size; w = sum(adv(c) * size for c in s) + gap * (len(s) - 1); p = -w / 2 if align == 0 else 0 if align < 0 else -w
        for c in s: put(k, [[(x + p + mix(a[0], b[0], t) * size + mix(a[1], b[1], t) * size * S['letterLean'], y + mix(a[1], b[1], t) * size) for a, b in zip(A, B)] for A, B in zip(DATA['thin'][c][1], DATA['heavy'][c][1])]); p += adv(c) * size + gap
    for k in rects:
        l, e, cap = k['label'], .17, .711; pair = isinstance(l, list)
        if S['letterPlace'] == 'corner' and not (not pair and l[:1] == '*' and len(l) > 2):
            x, top = -k['tw'] / 2 + z * .16, k['th'] / 2 - z * .12
            if pair: s = min(z * .72, k['th'] * .42); word(k, l[0], s, x, top - s * cap, -1); word(k, l[1], s, x, top - s * cap * 2 - s * .22, -1)
            elif len(l) > 1: s = min(z * .62, k['th'] * .6); word(k, l[1:], s, x, top - s * cap, -1)
            elif l: word(k, l, z, x, top - z * cap, -1)
            continue
        if isinstance(l, list): s = z * .86; g = s * .2 * (1 + S['letterSpace'] * 4); H = 2 * s * cap + g; word(k, l[0], s, 0, H / 2 - s * cap, 0); word(k, l[1], s, 0, -H / 2, 0)
        elif l[:1] == '*' and len(l) > 2: r, a = z * .36, dict(up=1, left=2, down=3, right=0)[l[1:]] * HALF; put(k, [[(r * cos(a + q * pi * 2 / 3), r * sin(a + q * pi * 2 / 3)) for q in range(3)]])
        elif l[:1] in ('<', '>') and len(l) > 1: s = z * .66; left = l[0] == '<'; word(k, l[1:], s, -k['w'] / 2 + e if left else k['w'] / 2 - e, -k['h'] / 2 + e + s * .12, -1 if left else 1)
        elif l[:1] == '^' and len(l) > 1: word(k, l[1:], z * .66, 0, -k['h'] / 2 + e + z * .08, 0)
        elif l: word(k, l, z, 0, -z * cap / 2, 0)
    return out


def dome(m, r, h, x, y, z, coarse):  # a round cap standing on z
    t, n, k = Mesh(), 1 if coarse else 5, 1 if coarse else 6; L = Line(2 * r, 2 * r, r, n); rings = [(r * (1 - cos(a)), z + h * sin(a), a) for a in (HALF * i / k * .96 for i in range(k + 1))]
    loft(t, L, rings); fan(t, flat(L.at(rings[k][0])), rings[k][1]); m.p += [(p[0] + x, p[1] + y, p[2]) for p in t.p]; m.n += t.n


# the copied details, read from ../src/parts.json the way fit() in ../src/shape.js does
def length(e, names): return e if not isinstance(e, str) else sum((-1 if s == '-' else 1) * (float(n) if n else 1) * (names[k] if k else 1) for s, n, k in re.findall(r'([+-]?)(\d*\.?\d*)([A-Za-z]*)', e) if n or k)


def band(m, r0, r1, a0, a1, z0, z1, b=0):
    n, u = max(2, math.ceil((a1 - a0) / 9)), (0, 0, 1); at = lambda j: radians(a0 + (a1 - a0) * j / n); P = lambda r, j, z: (r * cos(at(j)), r * sin(at(j)), z); N = lambda j, s: (s * cos(at(j)), s * sin(at(j)), 0)
    top, A, B = z1, r0, r1; U = lambda j, s: (N(j, s)[0] * .7071, N(j, s)[1] * .7071, .7071)
    if b:
        z1 -= b
        for j in range(n): k = j + 1; m.quad(P(B, j, z1), P(B, k, z1), P(B - b, k, top), P(B - b, j, top), N(j, 1), N(k, 1), U(k, 1), U(j, 1)); m.quad(P(A, k, z1), P(A, j, z1), P(A + b, j, top), P(A + b, k, top), N(k, -1), N(j, -1), U(j, -1), U(k, -1))
        for j, s in () if a1 - a0 > 359 else ((0, -1), (n, 1)):
            e = (-s * sin(at(j)), s * cos(at(j)), 0); q = [P(A, j, z0), P(B, j, z0), P(B, j, z1), P(B - b, j, top), P(A + b, j, top), P(A, j, z1)]
            for i in range(1, 5): m.tri(q[0], *((q[i], q[i + 1]) if s < 0 else (q[i + 1], q[i])), e, e, e)
    for j in range(n): k = j + 1; m.quad(P(r0 + b, j, top), P(r1 - b, j, top), P(r1 - b, k, top), P(r0 + b, k, top), u, u, u, u); m.quad(P(r1, j, z0), P(r1, k, z0), P(r1, k, z1), P(r1, j, z1), N(j, 1), N(k, 1), N(k, 1), N(j, 1)); m.quad(P(r0, k, z0), P(r0, j, z0), P(r0, j, z1), P(r0, k, z1), N(k, -1), N(j, -1), N(j, -1), N(k, -1))


def rod(m, x0, x1, y, z, r, e, n):
    k, low = 5 if e > .3 else 1, min(e, r * .8); H = [(x0, r - low, -1)]
    for i in range(1, k + 1): a = HALF * i / k; H.append((x0 + e * (1 - cos(a)), r - low * (1 - sin(a)), -cos(a)) if k > 1 else (x0 + e, r, 0))
    H += [(x0 + x1 - x, q, -t) for x, q, t in reversed(H)]; c = lambda j: (cos(j / n * HALF * 4), sin(j / n * HALF * 4)); P = lambda h, j: (h[0], y + h[1] * c(j)[0], z + h[1] * c(j)[1])
    def N(t, j): w = sqrt(1 - t * t); return (t, w * c(j)[0], w * c(j)[1])
    for a, b in zip(H, H[1:]):
        ta, tb = (a[2], b[2]) if k > 1 else (0, 0)
        for j in range(n): m.quad(P(a, j + 1), P(b, j + 1), P(b, j), P(a, j), N(ta, j + 1), N(tb, j + 1), N(tb, j), N(ta, j))
    for j in range(n): m.tri((x1, y, z), P(H[-1], j), P(H[-1], j + 1), *[(1, 0, 0)] * 3); m.tri((x0, y, z), P(H[0], j + 1), P(H[0], j), *[(-1, 0, 0)] * 3)


def fit(out, parts, names, S, d, edge=None):
    seg, here, L = 1 if d.flat else 3, 'lid part ' if edge else 'part ', lambda e: length(e, names)
    for q in parts:
        on = 'deck' if q['k'] == 'bar' else q['on']
        if (on in ('lid', 'back')) != bool(edge): continue
        for side in (('right', 'left') if q.get('mirrorSide') else (on,)):
            for flip in ((1, -1) if q.get('mirror') else (1,)):
                x, y = L(q.get('x', 0)) * flip, L(q.get('y', 0)); z0, z1 = q['z'] if isinstance(q.get('z'), list) else (0, 0); w = L(q['w']) if 'w' in q else L(q['d']) if 'd' in q else 0; h = L(q['h']) if 'h' in q else w; r = w / 2 if q['k'] == 'disc' else L(q.get('r', 0)); shapes = []; b = q.get('b', 0)
                p_, n_ = dict(deck=(lambda p: (x + p[0], y + p[1], d.T + p[2]), lambda n: n), lid=(lambda p: (x + p[0], y + p[1], d.face + p[2]), lambda n: n), back=(lambda p: (x - p[0], y + p[1], -d.LT - p[2]), lambda n: (-n[0], n[1], -n[2])), rear=(lambda p: (x - p[0], d.D / 2 + p[2], y + p[1]), lambda n: (-n[0], n[2], n[1])), front=(lambda p: (x + p[0], -d.D / 2 - p[2], y + p[1]), lambda n: (n[0], -n[2], n[1])), right=(lambda p: (d.W / 2 + p[2], x + p[0], y + p[1]), lambda n: (n[2], n[0], n[1])), left=(lambda p: (-d.W / 2 - p[2], x - p[0], y + p[1]), lambda n: (-n[2], -n[0], n[1])))[side]
                if q['k'] in ('plate', 'disc'):
                    if w < .02 or h < .02: continue
                    def make(g, a, c, e, mat):
                        m = Mesh(); plate(m, Line(w + 2 * g, h + 2 * g, max(r + g, .01), 2 if d.flat else 8 if q['k'] == 'disc' else 4), a, c, e, seg, foot=False)
                        if 'bend' in q: subdivide(m, w / 6); m.p = [(p[0], p[1] - q['bend'] * (2 * p[0] / w) ** 2, p[2]) for p in m.p]
                        shapes.append((mat, m))
                    low = max(.012, min(z1 * .4, z0 + .02))
                    if 'seam' in q: make(q['seam'] * 2.1, min(z0, -.01), low - .004, 0, 'soft'); make(q['seam'], min(z0, -.01), low, 0, 'groove')
                    if q['m'] == 'groove' and min(w, h) < .1: make(.045, z0, z1 - .004, 0, 'soft')
                    make(0, z0, z1, b, q['m'])
                elif q['k'] in ('ring', 'edge'):
                    m, ln, i, t = Mesh(), edge if q['k'] == 'edge' else Line(w, h, max(r, .01), 2 if d.flat else 6), q.get('i', 0), q['t']; loft(m, ln, [(i, z0, 0)] + (round_top(i, z1, b, seg) if b else [(i, z1, 0)])); ring_face(m, ln.at(i + b), ln.at(i + t - b), z1); loft(m, ln, ([(i + t - a, z, u) for a, z, u in reversed(round_top(0, z1, b, seg))] if b else [(i + t, z1, 0)]) + [(i + t, z0, 0)], True)
                    if q['k'] == 'edge': m.p = [(p[0] - x, p[1] - y, p[2]) for p in m.p]
                    shapes.append((q['m'], m))
                else:
                    m = Mesh(); shapes.append((q['m'], m))
                    if q['k'] == 'arc': band(m, L(q['r0']), L(q['r1']), q['a0'], q['a1'], z0, z1, b)
                    if q['k'] == 'bowl': ln = Line(2 * r, 2 * r, r, 8); R_ = [(r * i / 7, q['z'] + (.01 if q.get('floor') else -q['h'] * (1 - (1 - i / 7) ** 2)), HALF + math.atan(2 * q['h'] * (1 - i / 7) / r * 2.2)) for i in range(7)]; loft(m, ln, R_); fan(m, flat(ln.at(R_[6][0])), R_[6][1])
                    if q['k'] == 'dome': dome(m, r, L(q['h']), 0, 0, q['z'], d.flat)
                    if q['k'] == 'dots': [dome(m, q['s'], .006, (i - (q['nx'] - 1) / 2) * q['d'], (j - (q['ny'] - 1) / 2) * q['d'], q.get('z', 0), d.flat or q['s'] < .15) for i in range(q['nx']) for j in range(q['ny'])]
                    if q['k'] == 'bar': rod(m, -w / 2, w / 2, 0, q['z'], q['r'], q['e'], 8 if d.flat else 22)
                for mat, m in shapes:
                    name = q['n'] if 'n' in q and mat == q['m'] else here + mat; o = next((o for o in out if o.name == name and o.mat == mat and hasattr(o, 'copied')), None)
                    if not o: o = Mesh(name, mat); o.copied = True; out.append(o)
                    o.p += [p_(p) for p in m.p]; o.n += [n_(n) for n in m.n]


def bulge(m, amount, W, y0, y1):  # an edge pushed out in the middle
    s = 1 if y1 > y0 else -1
    for i, ((x, y, z), n) in enumerate(zip(m.p, m.n)): u, t = clamp(2 * x / W, -1, 1), clamp((y - y0) / (y1 - y0), 0, 1); k = s * amount * (1 - u * u); fx = -s * amount * t * 4 * u / W; fy = k / (y1 - y0) if 0 < t < 1 else 0; a = n[1] / (1 + fy); m.p[i] = (x, y + k * t, z); m.n[i] = unit((n[0] - fx * a, a, n[2]))
    for i in range(0, len(m.p), 3):  # slivers that turned over on the way
        g, n = cross(*m.p[i:i + 3]), m.n[i]
        if g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < -1e-9:
            for l in (m.p, m.n): l[i + 1], l[i + 2] = l[i + 2], l[i + 1]


def base(S):
    d = Sizes(S); T, W, D = d.T, d.W, d.D; out = []
    def add(*a): out.append(Mesh(*a)); return out[-1]
    body, sides, line = add('body', 'case'), add('edges', 'sides'), Line(W, D, S['corner'], d.n, step=d.step, mid=d.split); top = plate(body, line, 0, T, d.edge, d.seg, open=True, sides=sides)
    A, well, pr = line.at(top), Line(d.kw + 2 * d.margin, d.kh + 2 * d.margin, .3, 1 if d.flat else 4, d.kx, d.ky), min(S['padRound'], d.ph / 2, d.pw / 2); kind = S['padStyle']; seam = .1 if kind == 'flat' else 0; slot = Line(d.pw + seam, d.ph + seam, pr + seam / 2, 2 if d.flat else 8, d.px, d.py)
    panel, E = body, A
    if S['deck'] == 'inset': E = line.at(top + d.frame); panel = add('panel', 'deck'); ring_face(body, A, E, T)
    ring_face(panel, [E[0], E[1], E[2], E[5]], well.at(0), T); ring_face(panel, [E[5], E[2], E[3], E[4]], slot.at(0), T)
    bed = add('bed', 'bed'); loft(bed, well, [(0, T, 0), (0, T - d.sink, 0)], True); fan(bed, flat(well.at(-.2)), T - d.sink)
    if kind == 'flat':
        deep = T - min(d.pad_top, T) + .1; up = max(0, d.pad_top - T); loft(body, slot, [(0, T, 0), (0, T - deep, 0)], True); fan(add('slot', 'bed'), flat(slot.at(-.1)), T - deep)
        plate(add('trackpad', 'pad'), Line(d.pw, d.ph, pr, 2 if d.flat else 8, d.px, d.py), T - deep, d.pad_top, min(up * .85, S['edge'] * .4), d.seg, foot=False)
    else: fan(panel, flat(slot.at(0)), T)
    names = dict(W=d.W, D=d.D, T=T, c=S['corner'], R=d.W / 2, F=-d.D / 2, B=d.D / 2, kx=d.kx, kl=d.kx - d.kw / 2 - d.margin, kr=d.kx + d.kw / 2 + d.margin, kb=d.ky - d.kh / 2 - d.margin, kt=d.ky + d.kh / 2 + d.margin, px=d.px, py=d.py, pw=d.pw, ph=d.ph, pm=min(d.pw, d.ph), pc=min(d.pw, d.ph * .68), pe=min(d.pw, d.ph * 1.4), pl=d.px - d.pw / 2, pr=d.px + d.pw / 2, pb=d.py - d.ph / 2, pt=d.py + d.ph / 2, pround=pr)
    if kind != 'flat': fit(out, PARTS['pad'][kind], names, S, d)
    for k in ('deck', 'hinge', 'front', 'rear'): fit(out, PARTS[k].get(S[k], []), names, S, d)
    if S['grille'] == 'deck':
        m = add('grille', 'hole'); room = (W - d.kw) / 2 - d.margin - d.edge - abs(d.kx) - .3
        for q in (-1, 1):
            for i in range(min(4, floor(room / .34))):
                for j in range(14): dome(m, .1, .006, d.kx + q * (d.kw / 2 + d.margin + .3 + (i + .5) * .34), d.ky + d.kh / 2 - .2 - j * .34, T, True)
    if S['thumb'] > .2:
        m, w, e = add('thumb', 'case'), min(S['thumb'], W - 2 * max(S['corner'], 5 * d.step) - .4) / 2, .008; R = [(-D / 2 + i - e * cos(t), z + e * sin(t), t) for i, z, t in [(0, min(max(d.edge, T - .62), T - d.edge), 0)] + round_top(0, T, max(d.edge, .001), d.seg) + [(d.edge + .28, T, HALF)]]
        if w > .1:
            for a, b in zip(R, R[1:]): na, nb = (0, -cos(a[2]), sin(a[2])), (0, -cos(b[2]), sin(b[2])); m.quad((-w, a[0], a[1]), (w, a[0], a[1]), (w, b[0], b[1]), (-w, b[0], b[1]), na, na, nb, nb)
    bar, r, ln, n = add('hinge', 'frame'), .3, W * .392, 8 if d.flat else 20; P = lambda x, q: (x, d.hinge_y + r * q[1], d.hinge_z + r * q[2])
    for j in range(n):
        a, b = [(0, cos(q / n * HALF * 4), sin(q / n * HALF * 4)) for q in (j, j + 1)]; bar.quad(P(-ln, b), P(ln, b), P(ln, a), P(-ln, a), b, b, a, a)
        bar.tri((ln, d.hinge_y, d.hinge_z), P(ln, a), P(ln, b), *[(1, 0, 0)] * 3); bar.tri((-ln, d.hinge_y, d.hinge_z), P(-ln, b), P(-ln, a), *[(-1, 0, 0)] * 3)
    if S['bow'] > 0:
        for m in out:
            if m.name != 'hinge': subdivide(m, 2.0137); bulge(m, S['bow'], W, -D / 2 + 1.4, -D / 2 + .7)
    if S['wedge'] > 0:
        for m in out: m.p = [(p[0], p[1], p[2] + S['wedge'] * T * clamp(1 - p[2] / T, 0, 1) * clamp((D / 2 - p[1]) / D, 0, 1)) for p in m.p]
    if S['facets'] > 0:
        for m in (body, sides): subdivide(m, 7); facet(m, S['facets'] * .42, 3, T)
    if S['clay'] > 0:
        for m in out:
            if m.name != 'hinge': subdivide(m, 3); uneven(m, S['clay'] * .3)
    if d.flat: [flatten(m, min(1, S['facets'] * 5)) for m in out]
    return out


def keys(S):
    d = Sizes(S); out = [Mesh(m, m) for m in ('keys', 'accent1', 'accent2', 'accent3', 'keysMod', 'keysTop', 'keysSpace', 'keyRing', 'stick')]; z0 = d.T - d.sink; z1 = z0 + S['keyHeight']; tops = key_rects(S, d)
    for i, k in enumerate(tops):
        m, rim, stem, s, up, seg = Mesh(), Mesh(), Mesh(), min(k['w'], k['h']), 0, 1 if d.flat else 3; R, b = min(S['keyRound'], s * .48), min(S['keyEdge'], s * .22); lift = 0
        if S['keyStyle'] == 'round':  # a cap on a stem, held in a metal rim
            r, T, n = min(.12, s * .1), min(.34, S['keyHeight'] * .45), 2 if d.flat else 5; e = r / 2
            plate(stem, Line(s * .36, s * .36, s * .17, 2), z0, z1 - T, 0, 1, foot=False, open=True); plate(m, Line(k['w'] - 2 * r, k['h'] - 2 * r, max(.02, R - r), n), z1 - T, z1, min(b, .05), seg)
            loft(rim, Line(k['w'], k['h'], R, n), [(0, z1 - T, 0)] + round_top(0, z1 + .05, e, seg) + [(r * .85, z1 + .05 - e * .4, HALF * 1.5), (r, z1 - .1, HALF * 2)])
        else: plate(m, Line(k['w'], k['h'], R, 1 if d.flat else 4), z0, z1, b, seg, foot=False, taper=S['keyTaper'] * .25 * s)
        if S['keyStyle'] != 'flat':
            subdivide(m, max(.4, s * .4)); m.p += stem.p; m.n += stem.n; up = dish(S, d, k, 0, 0)[0]; k['bend'] = lambda x, y, k=dict(k), up=up: dish(S, d, k, x, y)[0] - up + .01
            for q in (m, rim):
                for j, (p, v) in enumerate(zip(q.p, q.n)): f = clamp((p[2] - z0) / (z1 - z0), 0, 1); g = dish(S, d, k, p[0], p[1]); q.p[j] = (p[0], p[1], p[2] + f * g[0]); q.n[j] = unit((v[0] - f * g[1] * v[2], v[1] - f * g[2] * v[2], v[2]))
        if S['clay'] > 0: f = field((k['x'], k['y'], d.T), .23, 11); lift = f[2] * S['clay'] * .3; k['x'] += f[0] * S['clay'] * .3; k['y'] += f[1] * S['clay'] * .3
        if d.flat: flatten(m, min(1, S['facets'] * 5)); flatten(rim, min(1, S['facets'] * 5))
        c, q, o = cos(k['a']), sin(k['a']), out[key_colour(S, k, i, d)]; k['z'] = z1 + lift + up; E = (0 if S['keyStyle'] == 'round' else S['keyTaper'] * .25 * s) + b * .6 + (min(.12, s * .1) if S['keyStyle'] == 'round' else 0); k['tw'], k['th'] = k['w'] - 2 * E, k['h'] - 2 * E; o.p += [(k['x'] + p[0] * c - p[1] * q, k['y'] + p[0] * q + p[1] * c, p[2] + lift) for p in m.p]; o.n += [(v[0] * c - v[1] * q, v[0] * q + v[1] * c, v[2]) for v in m.n]
        o = out[7]; o.p += [(k['x'] + p[0] * c - p[1] * q, k['y'] + p[0] * q + p[1] * c, p[2] + lift) for p in rim.p]; o.n += [(v[0] * c - v[1] * q, v[0] * q + v[1] * c, v[2]) for v in rim.n]
    if S['stick']:
        g, h, b = [next(k for k in tops if k['label'] == l) for l in 'GHB']; x, y, r = (g['x'] + h['x']) / 2, (g['y'] + b['y']) / 2, .3; plate(out[8], Line(2 * r, 2 * r, r, 1 if d.flat else 5, x, y), z0, g['z'] + .04, 0, 1, foot=False, open=True); dome(out[8], r, .16, x, y, g['z'] + .04, d.flat)
    return [m for m in out if m.p], tops


def lid(S):
    d = Sizes(S); out = []
    def add(*a): out.append(Mesh(*a)); return out[-1]
    line, shell = Line(d.W, d.LH, S['corner'], d.n, cy=d.low + d.LH / 2, step=d.step), add('lid', 'lidBack'); side, e = add('lidEdge', 'lidRim'), min(S['edge'], d.LT * .45)
    under = [(i, -d.LT - z, -t) for i, z, t in reversed(round_top(0, 0, e, d.seg))] if e > 0 else [(0, -d.LT, 0)]; even = clamp((.4 - e) / .2, 0, 1); over = [(i, z, mix(t, HALF, even) if k else t) for k, (i, z, t) in enumerate(round_top(0, 0, e, d.seg))] if e > 0 else [(0, 0, 0)]
    fan(shell, flat(line.at(under[0][0])), -d.LT, -1); loft(side, line, under + over); fan(side, flat(line.at(over[-1][0])), 0)
    for m in (shell, side):
        if S['facets'] > 0: subdivide(m, 7); facet(m, S['facets'] * .42, 8, 0)
        if S['clay'] > 0: subdivide(m, 3); uneven(m, S['clay'] * .3); m.p = [(p[0], p[1], min(p[2], -.004)) for p in m.p]
    frame, thin = add('frame', 'frame'), min(d.fl, d.fr, d.ft, d.fb) - d.rim; b = min(S['edge'] * .6, d.face * .7, thin * .3); hole = Line(d.sw, d.sh, d.sr, 3 if d.flat else 8, d.sx, d.sy)
    top = plate(frame, line, -.02, d.face, b, d.seg, inset=d.rim, open=True, foot=False); hb = b * .8; H = [(-hb, d.face, HALF)]; sl = min(S['screenSlope'], thin * .75); tilt = atan2(sl, d.face)
    if sl > .02: hb, H = sl, [(-sl, d.face, tilt)]
    elif hb > .002: H += [(-hb * (1 - cos(HALF * k / d.seg)), d.face - hb + hb * sin(HALF * k / d.seg), HALF * k / d.seg) for k in range(d.seg - 1, -1, -1)]
    ring_face(frame, line.at(top), hole.at(-hb), d.face); loft(frame, hole, H + [(0, 0, tilt if sl > .02 else 0)], True); hb = b * .8
    if S['clay'] > 0:
        subdivide(frame, 3); f = S['clay'] * .22
        frame.p = [(p[0], p[1], max(.02, p[2] + noise(p[0] * .3, p[1] * .3, 2.5, 77) * f * .35 * min(1, p[2] / .3))) if p[2] > .02 else p for p in frame.p]
    if S['notch']: nw, nh = min(S['notchW'], d.sw * .8), min(S['notchH'], d.sh * .5); plate(add('notch', 'frame'), Line(nw, nh + .2, min(.22, nw / 2, nh / 2), 1 if d.flat else 5, d.sx, d.sy + d.sh / 2 - nh / 2 + .1), .013, max(.02, d.face - hb * .5), 0, 1, foot=False)
    if S['latch']: w, h = min(3.6, d.W * .2), min(.7, max(.3, d.ft * .45)); plate(add('latch', 'lidRim'), Line(w, h, .12, 1 if d.flat else 4, 0, d.low + d.LH - h / 2 - .06), d.face - .01, d.face + .16, .05, 1 if d.flat else 3, foot=False)
    if S['grille'] == 'lid':
        m, u = add('lidGrille', 'hole'), .4; up = .5 if S['hinge'] == 'plain' else 1.5; nx, ny = clamp(floor((d.fl - .5) / u) + 1, 3, 9), min(9, floor((d.fb - .2 - up) / u) + 1)
        for i in range(nx):
            for j in range(ny): dome(m, .12, .006, -d.W / 2 + .6 + (i + .5) * u, d.low + up + (j + .5) * u, d.face, True)
    names = dict(W=d.W, LH=d.LH, c=S['corner'], R=d.W / 2, top=d.low + d.LH, bot=d.low, sl=d.sx - d.sw / 2, sr=d.sx + d.sw / 2, sb=d.sy - d.sh / 2, st=d.sy + d.sh / 2)
    for k in ('bezel', 'hinge', 'back'): fit(out, PARTS[k].get(S[k], []), names, S, d, line)
    if S['arch'] > 0:
        y1 = d.low + d.LH
        for m in out: subdivide(m, 2.0137); bulge(m, S['arch'], d.W, y1 - d.ft + d.ft * .1, y1 - d.ft * .45)
    if d.flat: [flatten(m, min(1, S['facets'] * 5)) for m in out]
    s = add('screen', 'screen'); fan(s, flat(Line(d.sw + .12, d.sh + .12, d.sr + .06, 8, d.sx, d.sy).at(0)), .012); k = min(d.sw / PIC, d.sh); s.uv = [(.5 + (p[0] - d.sx) / (k * PIC), .5 + (p[1] - d.sy) / k) for p in s.p]
    return out


# ---------------------------------------------------------------- the picture
TILE = dict(onyx=34, terrazzo=24); CASE = ('case', 'sides', 'lidBack', 'lidRim', 'pad', 'deck'); COLOUR = dict(case='cCase', sides='cSides', lidBack='cBack', lidRim='cRim', frame='cFrame', keys='cKeys', keysMod='cKeysMod', keysTop='cKeysTop', keysSpace='cKeysSpace', keyRing='cRing', stick='cStick', ball='cBall', accent1='cAcc1', accent2='cAcc2', accent3='cAcc3', pad='cPad', deck='cDeck', bed='cBed', hole=None, blue=None, groove=None, soft=None)


# the screen as a lamp, the same sums as LAMP in ../src/laptop3d.js
def lamp(np, p, n, half, bend):  # how much of the screen each point sees
    c = [np.array([x * half[0], y * half[1], 0]) - p for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; c = [v / np.linalg.norm(v, axis=-1, keepdims=True) for v in c]; f = 0
    for a, b in zip(c, c[1:] + c[:1]): x = (a * b).sum(-1, keepdims=True); y = abs(x); v = (.8543985 + (.4965155 + .0145206 * y) * y) / (3.417594 + (4.1616724 + y) * y); f = f + np.cross(a, b) * np.where(x > 0, v, .5 / np.sqrt(np.maximum(1 - x * x, 1e-7)) - v)
    f = f * np.where(f[..., 2:] > 0, -1, 1); l = np.linalg.norm(f, axis=-1); e = np.maximum((l * l + (f * n).sum(-1)) / (l + 1), 0); return np.where(p[..., 2] > .001, (e * 5) ** bend * .2, 0)


def render(S, out, samples=48, H=1014, hover=0, blend=False):
    import bpy, numpy as np
    from mathutils import Matrix, Vector, Quaternion as Q
    glow = S['glow'] ** .75 * 10 if S['glowLook'] != 'none' else 0; dim = 1 - S['glowDim'] * .94 if S['glowLook'] != 'none' else 1; S = dict(S, light=S['light'] * dim, fill=S['fill'] * dim); PICTURE = os.path.abspath(os.path.join(HERE, '../../../site/assets/work/laptop-screen.webp'))
    lin = lambda h: [((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92 for c in [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]] + [1]
    bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene; scn.render.engine = 'CYCLES'; d = Sizes(S); parts, tops = keys(S); groups = dict(base=base(S) + parts, lid=lid(S))
    ax, ay, az = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)); up = Matrix.Rotation(HALF, 4, 'X')  # the page has y up, Blender has z up
    rest = Q(az, radians(S['lean'])) @ Q(ax, radians(S['tip'])) @ Q(ay, radians(S['turn'])); q = Q(ay, radians(S['hoverTurn'] * hover)) @ rest; grow = 1 + (S['hoverSize'] / 100 - 1) * hover
    root = Matrix.Translation((0, -12.6, 4.37)) @ Matrix.Rotation(-HALF, 4, 'X'); hinge = root @ Matrix.Translation((0, d.hinge_y, d.hinge_z)) @ Matrix.Rotation(radians(180 - S['lidAngle']), 4, 'X') @ Matrix.Translation((0, 0, d.lift)); local = dict(base=root, lid=hinge)
    # the camera, and where the laptop lands on the card
    dist, e = 28.39 * 4, radians(17.7); cam = Matrix.Translation((0, sin(e) * dist, cos(e) * dist)) @ Matrix.Rotation(-e, 4, 'X'); view = np.array(cam.inverted()); f = 1 / math.tan(radians(12)); asp = 480 / 507
    cloud = np.array([[*(local[g] @ Vector(m.p[i])), 1] for g in groups for m in groups[g] if not m.mat.startswith(('keys', 'accent')) for i in range(0, len(m.p), max(1, len(m.p) // 900))])
    def extents(q, s): P = cloud @ (view @ np.array(q.to_matrix().to_4x4() @ Matrix.Scale(s, 4))).T; x, y = P[:, 0] * f / asp / -P[:, 2], P[:, 1] * f / -P[:, 2]; return x.min(), x.max(), y.min(), y.max()
    r, now, still = extents(rest, 1), extents(q, grow), extents(q, 1); w = .59962 * S['size'] / 100; zoom = w * min(480 * .97 / (w * (r[1] - r[0]) / 2 * 480), (385.4 - 8) / (w * (r[3] - r[2]) / 2 * 507), 1)
    x = -zoom * (r[0] + r[1]) / 2; y = 1 - 2 * (385.4 - S['height']) / 507 - zoom * now[2] - zoom * ((now[3] - now[2]) - (still[3] - still[2])) * .14
    c = bpy.data.objects.new('camera', bpy.data.cameras.new('camera')); scn.collection.objects.link(c); scn.camera = c; c.matrix_world = up @ cam; c.data.sensor_fit = 'VERTICAL'; c.data.sensor_height = 24; c.data.lens = 12 * f * zoom; c.data.shift_x, c.data.shift_y, c.data.clip_start, c.data.clip_end = -x * asp / 2, -y / 2, 1, 1000

    x_, y_ = x, y; half, bend, pk = (d.sw / 2, d.sh / 2), 4.8 - S['glowReach'] * 3, min(d.sw / PIC, d.sh)
    if glow:
        im = bpy.data.images.load(PICTURE); im.colorspace_settings.name = 'Non-Color'; im.alpha_mode = 'CHANNEL_PACKED'; a_ = np.empty(im.size[0] * im.size[1] * 4, 'f4'); im.pixels.foreach_get(a_); small = a_.reshape(im.size[1], im.size[0], 4)[:1328, :, :3].reshape(83, 16, 128, 16, 3).mean((1, 3)); small = np.where(small > .04045, ((small + .055) / 1.055) ** 2.4, small / 12.92)
    def colour(px, py, away):  # the part of the picture nearest to a point, softer the further away
        if not S['glowOwn']: return np.broadcast_to(np.array(lin(S['cGlow'])[:3]), px.shape + (3,))
        t = 0; m = (away * 1.6 + 2) / 2
        for i in range(-2, 3):
            for j in range(-2, 3): u, v = .5 + (np.clip(px, -half[0] * .92, half[0] * .92) + i * m * .5) / (pk * PIC), .5 + (np.clip(py, -half[1] * .92, half[1] * .92) + j * m * .5) / pk; t = t + small[np.clip(v * 83, 0, 82).astype(int), np.clip(u * 128, 0, 127).astype(int)]
        return t / 25
    def light_on(me, m, g):  # how much of the screen's light lands on every point of a piece
        T = np.array((local['lid'] @ Matrix.Translation((d.sx, d.sy, .012))).inverted() @ local[g]); P, N = np.array(m.p) @ T[:3, :3].T + T[:3, 3], np.array(m.n) @ T[:3, :3].T; open_ = S['gapY'] / (S['gapY'] + S['keyHeight'] * 1.5 + .05) if m.mat == 'bed' else 1
        N = N / np.linalg.norm(N, axis=-1, keepdims=True); e = lamp(np, P, N, half, bend) * glow * open_
        def put(name, v): c = me.color_attributes.new(name, 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.concatenate([v, np.ones((len(P), 1))], 1).astype('f4').ravel())
        put('glow', colour(P[:, 0], P[:, 1], np.maximum(P[:, 2], 0)) * e[:, None])
        # and its sheen: a soft smear of the screen in the case, seen from where the camera is
        M = np.array((pose @ local['lid'] @ Matrix.Translation((d.sx, d.sy, .012))).inverted()); w = M @ np.append(np.array(up @ cam)[:3, 3], 1); V = w[:3] - P; V /= np.linalg.norm(V, axis=-1, keepdims=True); nv = (N * V).sum(-1); R = 2 * nv[:, None] * N - V; ok = (P[:, 2] > 0) & (R[:, 2] < 0)
        rough = 1 - (.2 if S['material'] != 'none' and m.mat not in CASE and not (S['matKeys'] and m.mat.startswith(('keys', 'accent'))) else S['shine']) * (.95 if m.mat in CASE or (S['matKeys'] and S['material'] != 'none') else .8)
        t = np.where(ok, -P[:, 2] / np.minimum(R[:, 2], -1e-3), 0); hx, hy = P[:, 0] + R[:, 0] * t, P[:, 1] + R[:, 1] * t; soft = 1.2 + t * (.12 + .5 * rough); st = lambda v: (lambda q: q * q * (3 - 2 * q))(np.clip((v + soft) / (2 * soft), 0, 1))
        put('sheen', colour(hx, hy, soft * .8) * (ok * st(half[0] - abs(hx)) * st(half[1] - abs(hy)) * (.03 + .7 * (1 - np.clip(nv, 0, 1)) ** 5) * np.exp(-t / (5 + 26 * S['glowReach'])) * min(glow, 8) * .3 * open_ * (1 - (S['mirror'] if m.mat in CASE else 0)))[:, None])

    def room(me, m, g):  # the light of the room the laptop keeps from itself, the same sums as SHADE in ../src/laptop3d.js
        T = np.array((local['lid'] @ Matrix.Translation((0, d.low + d.LH / 2, 0))).inverted() @ local[g]); P, N = np.array(m.p) @ T[:3, :3].T + T[:3, 3], np.array(m.n) @ T[:3, :3].T; N = N / np.linalg.norm(N, axis=-1, keepdims=True); e = lamp(np, P, N, (d.W / 2, d.LH / 2), 1); y = np.maximum(P[:, 1] + d.LH / 2, 0)
        e = np.where(P[:, 2] > .3, e, np.where(N[:, 2] > .3, .5 * (1 - y / np.sqrt(y * y + 90)), 0)); k = 1 - S['contact'] * .8 * e
        if m.mat.startswith(('keys', 'accent')): z = np.clip((np.array(m.p)[:, 2] - d.T + d.sink) / (S['keyHeight'] * .9), 0, 1); k = k * (1 + (.3 + .7 * z * z * (3 - 2 * z) - 1) * S['contact'])
        c = me.color_attributes.new('dim', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.stack([k, k, k, np.ones(len(P))], 1).astype('f4').ravel())

    def material(k):
        m = bpy.data.materials.new(k); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; col = lin(S[COLOUR[k]]) if COLOUR[k] else lin(dict(hole='#17171a', blue='#2f4fb0').get(k) or S['cCase']); col = [c * dict(groove=.19, soft=.62).get(k, 1) for c in col[:3]] + [1]; on = S['material'] != 'none'; skin = S['material'] if S['material'] in ('plastic', 'paint', 'brushed') else None; worn = k in CASE or (skin and k == 'frame') or (S['matKeys'] and on and k.startswith(('keys', 'accent'))); metal, shine = (.3, .2) if on and not worn else (S['metal'], S['shine']); pattern = S['material'] if worn and S['material'] in TILE else None
        if k == 'keyRing': metal, shine, worn = .95, .72 / .95, True
        b.inputs['Metallic'].default_value = metal * (1 if worn else .9 if k in ('frame', 'bed', 'hole', 'blue', 'groove', 'soft') else .2); b.inputs['Roughness'].default_value = 1 - shine * (.95 if worn else .8)
        def new(t, **a): n = N.new('ShaderNode' + t); [setattr(n, i, v) for i, v in a.items()]; return n
        def math(op, a, z=0, clamp=False): n = new('Math', operation=op, use_clamp=clamp); [L.new(v, n.inputs[i]) if hasattr(v, 'links') else setattr(n.inputs[i], 'default_value', v) for i, v in enumerate((a, z))]; return n.outputs[0]
        at = new('TexCoord').outputs['Object']; shade = None
        if S['worn'] > 0:  # little square patches, some darker, some lighter
            s = new('VectorMath', operation='MULTIPLY_ADD'); L.new(at, s.inputs[0]); s.inputs[1].default_value = (4.2,) * 3; s.inputs[2].default_value = (.37, .37, .37); g = new('VectorMath', operation='FLOOR'); L.new(s.outputs[0], g.inputs[0]); a = new('TexWhiteNoise'); L.new(g.outputs[0], a.inputs['Vector']); z = new('TexNoise'); z.inputs['Scale'].default_value = .13; L.new(g.outputs[0], z.inputs['Vector'])
            shade = math('ADD', 1, math('MULTIPLY', math('ADD', math('MULTIPLY', math('SUBTRACT', z.outputs[0], .5), 1.4), math('MULTIPLY', math('SUBTRACT', a.outputs[0], .5), .8)), S['worn'] * .75))
        if S['grain'] > 0:
            z = new('TexNoise'); z.inputs['Scale'].default_value = 8; L.new(at, z.inputs['Vector']); t = math('ADD', 1, math('MULTIPLY', math('SUBTRACT', z.outputs[0], .5), S['grain'] * 1.1)); shade = math('MULTIPLY', shade, t) if shade else t
            u = new('Bump'); u.inputs['Strength'].default_value = min(1, S['grain']); u.inputs['Distance'].default_value = .07; L.new(z.outputs[0], u.inputs['Height']); L.new(u.outputs[0], b.inputs['Normal'])
        if skin and (worn or (skin == 'plastic' and k.startswith(('keys', 'accent')))):  # moulded plastic, silver paint or long brushed scratches
            z = new('TexNoise'); z.inputs['Scale'].default_value = dict(plastic=17, paint=26, brushed=1)[skin]
            if skin == 'brushed': s = new('VectorMath', operation='MULTIPLY'); L.new(at, s.inputs[0]); s.inputs[1].default_value = (.5, 15, 15); L.new(s.outputs[0], z.inputs['Vector'])
            else: L.new(at, z.inputs['Vector'])
            t = math('ADD', 1, math('MULTIPLY', math('SUBTRACT', z.outputs[0], .5), .2)); shade = math('MULTIPLY', shade, t) if shade else t
        if S['contact'] > 0: a = new('VertexColor'); a.layer_name = 'dim'; shade = math('MULTIPLY', shade, a.outputs['Color']) if shade else a.outputs['Color']
        if shade: v = new('VectorMath', operation='SCALE'); v.inputs[0].default_value = col[:3]; L.new(math('MAXIMUM', shade, 0), v.inputs['Scale']); L.new(v.outputs[0], b.inputs['Base Color'])
        else: b.inputs['Base Color'].default_value = col
        if pattern:  # the same picture the page lays on the case, on all three sides
            v = new('VectorMath', operation='SCALE'); L.new(at, v.inputs[0]); v.inputs['Scale'].default_value = 1 / (TILE[pattern] * S['matSize']); pic = new('TexImage', projection='BOX', projection_blend=.15); pic.image = bpy.data.images.load(os.path.join(HERE, f'../src/img/{pattern}.webp')); L.new(v.outputs[0], pic.inputs[0])
            tint = new('Mix', data_type='RGBA', blend_type='MULTIPLY'); tint.inputs['Factor'].default_value = S['matMix']; L.new(pic.outputs[0], tint.inputs['A']); tint.inputs['B'].default_value = [c * 2.2 for c in col[:3]] + [1]; skin = tint.outputs['Result']
            if shade: v = new('VectorMath', operation='SCALE'); L.new(skin, v.inputs[0]); L.new(math('MAXIMUM', shade, 0), v.inputs['Scale']); skin = v.outputs[0]
            L.new(skin, b.inputs['Base Color'])
        if S['edgeLight'] > 0:
            geo = new('NewGeometry'); t = new('VectorTransform', vector_type='NORMAL', convert_from='WORLD', convert_to='CAMERA'); L.new(geo.outputs['Normal'], t.inputs[0]); xyz = new('SeparateXYZ'); L.new(t.outputs[0], xyz.inputs[0]); dot = new('VectorMath', operation='DOT_PRODUCT'); L.new(geo.outputs['Normal'], dot.inputs[0]); L.new(geo.outputs['Incoming'], dot.inputs[1])
            side = new('MapRange', interpolation_type='SMOOTHSTEP'); L.new(math('ADD', math('MULTIPLY', xyz.outputs[0], .8), math('MULTIPLY', xyz.outputs[1], .5)), side.inputs['Value']); side.inputs['From Min'].default_value, side.inputs['From Max'].default_value = -.2, .9
            amount = math('MINIMUM', math('MULTIPLY', math('MULTIPLY', math('POWER', math('SUBTRACT', 1, dot.outputs['Value'], True), 3.2), side.outputs[0]), S['edgeLight'] * 1.3), .92); em = new('Emission'); em.inputs[0].default_value = lin(S['cEdge']); mx = new('MixShader'); L.new(amount, mx.inputs[0]); L.new(b.outputs[0], mx.inputs[1]); L.new(em.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N['Material Output'].inputs[0])
        if glow:
            g = new('VertexColor'); g.layer_name = 'glow'
            skin = b.inputs['Base Color']; add = new('VectorMath', operation='ADD'); add.inputs[1].default_value = (.08,) * 3
            if skin.links: L.new(skin.links[0].from_socket, add.inputs[0])
            else: add.inputs[0].default_value = skin.default_value[:3]
            mul = new('VectorMath', operation='MULTIPLY'); L.new(g.outputs['Color'], mul.inputs[0]); L.new(add.outputs[0], mul.inputs[1]); g = new('VertexColor'); g.layer_name = 'sheen'; both = new('VectorMath', operation='ADD'); L.new(mul.outputs[0], both.inputs[0]); L.new(g.outputs['Color'], both.inputs[1]); L.new(both.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1
        return m

    def shine(name, colour=None, image=None):
        m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.remove(N['Principled BSDF']); em = N.new('ShaderNodeEmission'); L.new(em.outputs[0], N['Material Output'].inputs[0])
        if image: im = N.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(image); im.extension = 'EXTEND'; im.image.alpha_mode = 'NONE'; L.new(im.outputs[0], em.inputs[0]); lp, a, c = N.new('ShaderNodeLightPath'), N.new('ShaderNodeMath'), N.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; c.operation = 'MAXIMUM'; L.new(lp.outputs['Is Glossy Ray'], a.inputs[0]); a.inputs[1].default_value = S['mirror']; L.new(a.outputs[0], c.inputs[0]); L.new(lp.outputs['Is Camera Ray'], c.inputs[1]); L.new(c.outputs[0], em.inputs[1])
        else: em.inputs[0].default_value = lin(colour)
        return m

    pose = up @ q.to_matrix().to_4x4() @ Matrix.Scale(grow, 4); mats = {k: material(k) for k in COLOUR}; mats['screen'] = shine('screen', image=os.path.abspath(os.path.join(HERE, '../../../site/assets/work/laptop-screen.webp'))); solid, screen = [], None
    for g in groups:
        for m in groups[g]:
            if (glow or S['contact'] > 0) and m.name in ('body', 'edges', 'trackpad', 'bed', 'thumb', 'hinge', 'panel', 'part deck'): subdivide(m, 1.2)
            me = bpy.data.meshes.new(m.name); me.from_pydata(m.p, [], [(i, i + 1, i + 2) for i in range(0, len(m.p), 3)]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set(m.n); glow and m.mat != 'screen' and light_on(me, m, g); S['contact'] > 0 and m.mat != 'screen' and room(me, m, g); o = bpy.data.objects.new(m.name, me); scn.collection.objects.link(o); o.matrix_world = pose @ local[g]; me.materials.append(mats[m.mat])
            if m.name == 'screen': screen = o; u = me.uv_layers.new(); [setattr(u.data[i], 'uv', v) for i, v in enumerate(m.uv)]
            else: solid.append(o)
    if S['letters']:
        flat_z, who = {}, []; glyphs = letters(S, tops, who)
        for loops, g in zip(glyphs, who):
            if loops: flat_z.setdefault((round(loops[0][0][2], 4), g), []).extend(loops)
        for (z, g), loops in flat_z.items():
            ink = ('letters', 'lettersMod', 'lettersTop', 'letters')[g]
            cu = bpy.data.curves.new('letters', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
            for l in loops: s = cu.splines.new('POLY'); s.points.add(len(l) - 1); s.use_cyclic_u = True; [setattr(p, 'co', (a[0], a[1], 0, 1)) for p, a in zip(s.points, l)]
            cu.materials.append(mats.get(ink) or mats.setdefault(ink, shine(ink, S['c' + ink[0].upper() + ink[1:]]))); o = bpy.data.objects.new('letters', cu); scn.collection.objects.link(o); o.matrix_world = pose @ root @ Matrix.Translation((0, 0, z + .004)); solid.append(o)
    # light: the page's own soft room, one main light and the coloured edge light from behind
    def sun(direction, colour, strength, shadow): l = bpy.data.lights.new('light', 'SUN'); l.energy = strength; l.color = colour; l.angle = .03; l.use_shadow = shadow; o = bpy.data.objects.new('light', l); scn.collection.objects.link(o); o.rotation_euler = (up.to_3x3() @ Vector(direction)).to_track_quat('Z', 'Y').to_euler(); return o
    a, e, s = radians(S['lightTurn']), radians(S['lightUp']), min(1, S['shadow'] * 1.4); to = (sin(a) * cos(e), sin(e), cos(a) * cos(e)); warm = [mix(1, v, abs(S['warmth'])) for v in lin('#ffb26b' if S['warmth'] > 0 else '#7fa8ff')[:3]]; suns = [sun(to, warm, S['light'] * (1 - s), False)]
    if s > 0: suns.append(sun(to, warm, S['light'] * s, True))
    if S['edgeLight'] > 0: suns.append(sun((60, 13, -34), lin(S['cEdge'])[:3], S['edgeLight'] * 5 * dim, False))
    wd = bpy.data.worlds.new('room'); scn.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes['Background']; bg.inputs[1].default_value = S['fill']; im = wd.node_tree.nodes.new('ShaderNodeTexEnvironment'); im.image = bpy.data.images.load(os.path.join(HERE, 'room.hdr')); wd.node_tree.links.new(im.outputs[0], bg.inputs[0])
    for o in solid + [screen]: o.visible_diffuse = o.visible_glossy = o.visible_shadow = s > 0
    screen.visible_diffuse, screen.visible_glossy = False, S['mirror'] > 0
    r = scn.render; r.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = samples; scn.cycles.max_bounces = 3 if s > 0 else 1 if S['mirror'] > 0 else 0; r.film_transparent = True; r.resolution_y = H; r.resolution_x = rnd(H * asp); r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'; scn.view_settings.view_transform = 'Raw'; tmp = os.path.abspath(out) + '.tmp.exr'
    try: scn.cycles.use_denoising = True
    except Exception: pass
    if blend: bpy.ops.wm.save_as_mainfile(filepath=os.path.splitext(os.path.abspath(out))[0] + '.blend')
    def shoot():
        r.filepath = tmp; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(tmp); im.colorspace_settings.name = 'Non-Color'; W, h = im.size; a = np.empty(W * h * 4, 'f4'); im.pixels.foreach_get(a); bpy.data.images.remove(im); os.remove(tmp); return a.reshape(h, W, 4)
    screen.is_holdout = True; body = shoot(); screen.is_holdout = False; under = None
    for o in solid: o.is_holdout = True
    scn.cycles.samples = 32; scn.cycles.use_denoising = False; pic = shoot()
    if s > 0 and not glow and not S['contact']:  # the shadow on the card, left out with the glow, which floats
        for o in solid + [screen]: o.is_holdout = False; o.visible_camera = False
        bg.inputs[1].default_value = 0; suns[0].hide_render = True; bpy.ops.mesh.primitive_plane_add(size=800); fl = bpy.context.object; fl.matrix_world = pose @ root @ Matrix.Translation((0, 0, -.02)); fl.is_shadow_catcher = True; under = shoot()[..., 3] * S['shadow'] * .55
    # tone and dots, the same sums the page does; the screen's picture goes on last, untouched
    al = np.clip(body[..., 3:], 0, 1); c = body[..., :3] / np.maximum(al, 1e-6); x = c.min(-1, keepdims=True); c = c - np.where(x < .08, x - 6.25 * x * x, .04); peak = c.max(-1, keepdims=True); over = 1 - .24 ** 2 / (peak + .24 - .76); g = 1 - 1 / (.15 * (peak - over) + 1); c = np.where(peak < .76, c, c * over / np.maximum(peak, 1e-6) * (1 - g) + over * g)
    srgb = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055); c = np.clip(srgb(np.clip(c, 0, 1)), 0, 1); h, W = al.shape[:2]
    if S['dots'] > 0:
        px = max(1, rnd(S['dotSize'] * W / 480)); yy, xx = np.mgrid[0:h, 0:W] // px; v = 0
        for i in range(3): a, b = xx // 2 ** i % 2, yy // 2 ** i % 2; v = v + np.where(a == b, a, np.where(a == 1, 2, 3)) * 2 ** (4 - 2 * i)
        st = 1 / mix(9, 4, S['dots']); c = c + (np.clip(np.floor(c / st + ((v + .5) / 64 - .5)[..., None] + .5) * st, 0, 1) - c) * min(1, S['dots'] * 2)
    if S['grain'] > 0: c = np.clip(c + (np.random.default_rng(3).random((h, W, 1)) - .5) * S['grain'] * .09, 0, 1)
    pa = np.clip(pic[..., 3:], 0, 1); pc = srgb(np.clip(pic[..., :3] / np.maximum(pa, 1e-6), 0, 1)); A = np.clip(al + pa, 0, 1); C = c * al + pc * pa
    if under is not None: A = A + under[..., None] * (1 - A)
    if glow:  # the light on the card and the haze round the screen, worked out for every point of the picture
        M = np.array((pose @ local['lid'] @ Matrix.Translation((d.sx, d.sy, .012))).inverted()); w = np.array(up @ cam); jj, ii = np.mgrid[0:h, 0:W]
        ray = np.stack([((ii + .5) / W * 2 - 1 - x_) * asp / (f * zoom), ((jj + .5) / h * 2 - 1 - y_) / (f * zoom), -np.ones((h, W))], -1) @ w[:3, :3].T; eye = w[:3, 3]
        smooth = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); hit = lambda T, z: (lambda o, r: (o + r * ((z - o[2]) / r[..., 2:]), (z - o[2]) / r[..., 2]))(T[:3, :3] @ eye + T[:3, 3], ray @ T[:3, :3].T)
        # light in the air, the same walk as BEAM in ../src/laptop3d.js: twelve spots on the screen, each shining forwards only and stopped by the laptop's body
        to_lid = np.array((pose @ local['lid']).inverted()); to_base = np.array((pose @ local['base']).inverted()); spot = np.array(local['base'].inverted() @ local['lid']); step = max(1, W // 160); rd = ray[::step, ::step]; rd = rd / np.linalg.norm(rd, axis=-1, keepdims=True); mid = ((np.array(pose @ local['lid']) @ np.array([d.sx, d.sy, 14, 1]))[:3] - eye) @ np.moveaxis(rd, -1, 0).reshape(3, -1); mid = mid.reshape(rd.shape[:2])
        cell = d.sw * d.sh / 12; long = 7 + 60 * S['glowReach'] ** 1.6; lo, hi = np.array([-d.W / 2, -d.D / 2, 0]), np.array([d.W / 2, d.D / 2, d.T]); air = np.zeros(rd.shape, 'f4'); go = lambda T, v: v @ T[:3, :3].T + T[:3, 3]; dt = 130 / 40
        lamps = [((kx - 1.5) / 4 * d.sw, (ky - 1) / 3 * d.sh) for ky in range(3) for kx in range(4)]; lamps = [(go(spot, np.array([d.sx + a_, d.sy + b_, .012])), colour(np.full(1, a_), np.full(1, b_), np.full(1, 2.))[0]) for a_, b_ in lamps]
        for i in range(40):
            v = eye + rd * (mid - 65 + dt * (i + .5))[..., None]; z = go(to_lid, v)[..., 2] - .012; v = go(to_base, v)
            for at, tint in lamps:
                away = at - v; r2 = (away ** 2).sum(-1); r1 = np.sqrt(r2); u = 1 / (away + 1e-4); l_, h_ = (lo - v) * u, (hi - v) * u; n_, f_ = np.minimum(l_, h_), np.maximum(l_, h_); clear = np.minimum(np.minimum(f_[..., 0], f_[..., 1]), np.minimum(f_[..., 2], .97)) <= np.maximum(np.maximum(n_[..., 0], n_[..., 1]), np.maximum(n_[..., 2], 0))
                air += (tint * (np.where((z > 0) & clear, z, 0) / (r1 * (r2 + cell)) * np.exp(-r1 / long))[..., None]).astype('f4')
        gy, gx = np.clip(np.arange(h) / step, 0, air.shape[0] - 1), np.clip(np.arange(W) / step, 0, air.shape[1] - 1); y0, x0 = np.minimum(gy.astype(int), air.shape[0] - 2), np.minimum(gx.astype(int), air.shape[1] - 2); fy, fx = (gy - y0)[:, None, None], (gx - x0)[None, :, None]; air = (air[y0][:, x0] * (1 - fx) + air[y0][:, x0 + 1] * fx) * (1 - fy) + (air[y0 + 1][:, x0] * (1 - fx) + air[y0 + 1][:, x0 + 1] * fx) * fy
        air = air * cell * dt * .06 * glow * .4 * S['glowRoom']; m_ = np.maximum(air.max(-1, keepdims=True), 1e-5); k = np.clip(1 - np.exp(-m_ * .4), 0, .92) * (1 - np.clip(al + pa, 0, 1)); C = C + srgb(air / m_) * k; A = A + k
        pl, ahead = hit(M, 0); g = np.maximum(abs(pl[..., 0]) - half[0] + d.sr, 0), np.maximum(abs(pl[..., 1]) - half[1] + d.sr, 0); far = np.hypot(*g) + np.minimum(np.maximum(abs(pl[..., 0]) - half[0], abs(pl[..., 1]) - half[1]) + d.sr, 0) - d.sr; c3 = M[:3, :3] @ eye + M[:3, 3] - pl; face = smooth(.02, .45, c3[..., 2] / np.linalg.norm(c3, axis=-1)); bend2 = min(S['corner'], d.W / 2, d.LH / 2); ox, oy = abs(pl[..., 0] + d.sx) - d.W / 2 + bend2, abs(pl[..., 1] + d.sy - d.low - d.LH / 2) - d.LH / 2 + bend2
        on = mix(.4, 1, smooth(-.3, .5, np.hypot(np.maximum(ox, 0), np.maximum(oy, 0)) + np.minimum(np.maximum(ox, oy), 0) - bend2)); k = np.clip(on * S['glowHaze'] * min(1, glow * .12) * (.55 * np.exp(-far / 1.1) + .5 * np.exp(-far / (1.2 + 3 * S['glowReach']))) * face * (1 - smooth(22, 38, far)) * (far >= .1) * (ahead > 0), 0, .9)[..., None]; C = C * (1 - k) + srgb(colour(pl[..., 0], pl[..., 1], np.maximum(far, 0))) * k; A = k + A * (1 - k)
    done = np.concatenate([np.clip(C / np.maximum(A, 1e-6), 0, 1), A], -1).astype('f4'); im = bpy.data.images.new('out', W, h, alpha=True); im.pixels.foreach_set(done.ravel()); im.filepath_raw = os.path.abspath(out); im.file_format = 'PNG'; im.save()


if __name__ == '__main__':
    raw = json.load(open(sys.argv[1])); S = raw.get('settings', raw)
    [S.setdefault(k + g, S[k]) for k, gs in (('cKeys', ('Mod', 'Top', 'Space')), ('cLetters', ('Mod', 'Top'))) for g in gs]
    [S.setdefault(k, v) for k, v in dict(padStyle='flat', cBall='#6d7076', hinge='barrels' if S.get('bigHinge') else 'plain', front='drive' if S.get('drive') else 'plain', bezel='plain', back='plain', rear='plain', deck='plain', cDeck='#8b8d91', arch=0, bow=0, wedge=0, screenSlope=0, kbPlan='laptop', letterPlace='middle', letterLean=0, contact=0, latch=False, grille='none', stick=False, cStick='#3fae6b', keyStyle='flat', keyLayout='own', keySwap=False, cRing='#85858c', material='none', matKeys=False, matSize=1, matMix=0, mirror=0, glowLook='none', glow=.5, glowReach=.6, glowRoom=.4, glowHaze=.3, glowDim=.3, glowOwn=True, cGlow='#4a7dff').items()]
    S.setdefault('cRim', S['cBack']); S.setdefault('rim', .1 if S['edge'] > .2 else .18)  # files saved before the lid's edge had its own colour
    if sys.argv[2] == '--points':  # for checks/same-shape.mjs
        ks, tops = keys(S); json.dump({m.name: [m.p, m.n] for m in base(S) + ks + lid(S)} | {'letters': letters(S, tops)}, open(sys.argv[3], 'w'))
    else: render(S, sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 48, int(sys.argv[4]) if len(sys.argv) > 4 else 1014, int('hover' in sys.argv), 'blend' in sys.argv)
