"""High-poly kit of Nomad 2 in Blender and its bake into tiling sheets: five square sheets (stucco, stucco with joints, stone, trim, parts).
blender -b -P sheets.py -- <plan.json from export.mjs> <folder with CC0 scans> <out folder> [pixels=2048] [samples=64] [only,names]
Every sheet is a real scene lying flat (x right, y up, z towards the viewer): bevelled profiles, slabs of unequal height, a cut plate with the unit behind it.
It is baked onto one flat square: colour, normal, roughness, ambient occlusion. Works on the processor for tests and on a graphics card (OptiX/CUDA) for the real thing."""
import bpy, json, math, os, random, sys, time
import numpy as np

plan_f, scans, out = sys.argv[sys.argv.index('--') + 1:][:3]
rest = sys.argv[sys.argv.index('--') + 4:]
PX, SPP = int(rest[0]) if rest else 2048, int(rest[1]) if len(rest) > 1 else 64
ONLY = rest[2].split(',') if len(rest) > 2 else None
P = json.load(open(plan_f)); TRIM, PART, SIZE, LAY = P['TRIM'], P['PART'], P['SIZE'], P['LAY']
os.makedirs(out, exist_ok=True)
random.seed(5)


def lin(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in v]


_img = {}


def reset():
    _img.clear()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.samples = SPP; c.use_denoising = False
    pr = bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX', 'CUDA'):
        try:
            pr.compute_device_type = t; pr.get_devices(); g = [d for d in pr.devices if d.type == t]
            if g:
                for d in pr.devices: d.use = d.type == t
                c.device = 'GPU'; print('device', t, g[0].name); break
        except Exception as e: print(t, e)
    w = bpy.data.worlds.new('w'); s.world = w; w.light_settings.distance = .5


def image(name, kind):
    """a scan by its folder and the kind of map; ambientCG and Poly Haven name their files differently"""
    k = (name, kind)
    if k in _img: return _img[k]
    want = {'col': ('_Color.jpg', 'Diffuse.jpg'), 'nor': ('_NormalGL.jpg', 'nor_gl.jpg'), 'rough': ('_Roughness.jpg', 'Rough.jpg')}[kind]
    d = os.path.join(scans, name); f = next(os.path.join(d, x) for x in os.listdir(d) if x.endswith(want))
    im = bpy.data.images.load(f); im.colorspace_settings.name = 'sRGB' if kind == 'col' else 'Non-Color'
    if kind == 'col':
        a = np.empty(len(im.pixels), np.float32); im.pixels.foreach_get(a); a = a.reshape(-1, 4)[::97, :3]
        im['mean'] = float((np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4) @ [.2126, .7152, .0722]).mean())
    _img[k] = im; return im


def material(name, color, scan=None, size=1.0, contrast=1.0, bump=1.0, rough=.8, vary=0.0, noise=0.0):
    """colour = what the surface looks like on average; the scan gives the grain, the relief and the roughness round that average"""
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    rgb = n.new('ShaderNodeRGB'); rgb.outputs[0].default_value = (*lin(color), 1); col = rgb.outputs[0]
    def mul(a, f):
        x = n.new('ShaderNodeVectorMath'); x.operation = 'SCALE'; l.new(a, x.inputs[0]); l.new(f, x.inputs['Scale']); return x.outputs[0]
    def calc(op, a, v, w=None):
        x = n.new('ShaderNodeMath'); x.operation = op
        l.new(a, x.inputs[0]) if hasattr(a, 'links') else setattr(x.inputs[0], 'default_value', a)
        l.new(v, x.inputs[1]) if hasattr(v, 'links') else setattr(x.inputs[1], 'default_value', v)
        if w is not None: x.inputs[2].default_value = w
        return x.outputs[0]
    geo = n.new('ShaderNodeTexCoord').outputs['Object']
    at = n.new('ShaderNodeAttribute'); at.attribute_type = 'GEOMETRY'; at.attribute_name = 'r'
    wpos = n.new('ShaderNodeNewGeometry').outputs['Position']
    if scan:
        mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / size,) * 3; l.new(wpos, mp.inputs[0])
        if vary: l.new(at.outputs['Color'], mp.inputs['Location'])
        t = n.new('ShaderNodeTexImage'); t.image = image(scan, 'col'); l.new(mp.outputs[0], t.inputs[0])
        bw = n.new('ShaderNodeRGBToBW'); l.new(t.outputs[0], bw.inputs[0])
        k = calc('MULTIPLY', bw.outputs[0], 1 / max(.02, t.image['mean'])); k = calc('POWER', k, contrast); col = mul(col, k)
        if bump:
            tn = n.new('ShaderNodeTexImage'); tn.image = image(scan, 'nor'); l.new(mp.outputs[0], tn.inputs[0])
            # the sheets lie flat and the scan is laid from above: its tangent frame is the world, so it can be used in world space on the faces that look up
            nm = n.new('ShaderNodeNormalMap'); nm.space = 'WORLD'; nm.inputs['Strength'].default_value = 1
            mixn = n.new('ShaderNodeMix'); mixn.data_type = 'VECTOR'; mixn.inputs['Factor'].default_value = bump; mixn.clamp_factor = False
            sep = n.new('ShaderNodeVectorMath'); sep.operation = 'MULTIPLY_ADD'; sep.inputs[1].default_value = (2, 2, 2); sep.inputs[2].default_value = (-1, -1, -1); l.new(tn.outputs[0], sep.inputs[0])
            ge = n.new('ShaderNodeNewGeometry'); add = n.new('ShaderNodeVectorMath'); add.operation = 'MULTIPLY_ADD'; add.inputs[1].default_value = (bump, bump, 0); l.new(sep.outputs[0], add.inputs[0]); l.new(ge.outputs['Normal'], add.inputs[2])
            nz = n.new('ShaderNodeVectorMath'); nz.operation = 'NORMALIZE'; l.new(add.outputs[0], nz.inputs[0]); l.new(nz.outputs[0], b.inputs['Normal']); n.remove(nm); n.remove(mixn)
        tr = n.new('ShaderNodeTexImage'); tr.image = image(scan, 'rough'); l.new(mp.outputs[0], tr.inputs[0]); r = calc('MULTIPLY_ADD', tr.outputs[0], .35, rough - .2); l.new(r, b.inputs['Roughness'])
    if vary:
        s = n.new('ShaderNodeSeparateXYZ'); l.new(at.outputs['Color'], s.inputs[0]); col = mul(col, calc('MULTIPLY_ADD', s.outputs[2], vary, 1 - vary / 2))
    if noise:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 9; t.inputs['Detail'].default_value = 5; l.new(wpos, t.inputs['Vector']); col = mul(col, calc('MULTIPLY_ADD', t.outputs[0], noise * 2, 1 - noise))
    l.new(col, b.inputs['Base Color']); void = geo; return m


def mesh(name, v, f, mat, bevel=0.0, seg=2, r=None, solid=0.0):
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(mat)
    q = r or [random.random() * 7, random.random() * 7, random.random()]; at = me.attributes.new('r', 'FLOAT_VECTOR', 'FACE'); at.data.foreach_set('vector', q * len(me.polygons))
    if solid: d = o.modifiers.new('s', 'SOLIDIFY'); d.thickness = solid; d.offset = 1
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.harden_normals = True
    if bevel:
        for p in me.polygons: p.use_smooth = True
    return o


def box(x0, y0, z0, x1, y1, z1, mat, bevel=.002, **k):
    v = [(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    return mesh('box', v, [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)], mat, bevel, **k)


def profile(pts, x0, x1, mat, bevel=.0015):
    """a profile [(y, z), …] from bottom to top, drawn out along x"""
    v = [(x, y, z) for x in (x0, x1) for y, z in pts]; n = len(pts); f = [(i, i + n, i + n + 1, i + 1) for i in range(n - 1)]
    return mesh('profile', v, f, mat, bevel, 3)


def cyl(x, y, z, r, h, mat, n=32, axis='z', bevel=0.0):
    v, f = [], []
    for i in range(n):
        a = 2 * math.pi * i / n
        for k in (0, h):
            c, s = r * math.cos(a), r * math.sin(a); v.append((x + c, y + s, z + k) if axis == 'z' else (x + k, y + c, z + s))
    for i in range(n): j = (i + 1) % n; f.append((2 * i, 2 * j, 2 * j + 1, 2 * i + 1))
    f.append(tuple(2 * i + 1 for i in range(n))); f.append(tuple(2 * i for i in reversed(range(n))))
    o = mesh('cyl', v, f, mat, bevel); return o


# ---------------------------------------------------------------- the sheets
def rough_plane(S, mat, amp=.0016, n=300, joints=()):
    """a wall of stucco: slightly wavy as a man with a trowel leaves it, repeated at the edges; joints = heights of V grooves"""
    rng = np.random.default_rng(3); N = n; x = np.linspace(-.1, S + .1, N); g = 14 / 1000
    ys = np.unique(np.concatenate([np.linspace(-.1, S + .1, N)] + [np.array([j - g, j - g * .55, j, j + g * .55, j + g]) + k * S for j in joints for k in (-1, 0, 1)])); ys = ys[(ys >= -.1) & (ys <= S + .1)]
    X, Y = np.meshgrid(x, ys); Z = np.zeros_like(X)
    for _ in range(40):
        a, b = rng.integers(-7, 8, 2); Z += np.sin(2 * math.pi * (a * X + b * Y) / S + rng.random() * 6.28) / (1 + abs(a) + abs(b))
    Z = Z * amp
    for j in joints:
        d = np.min([np.abs(Y - j - k * S) for k in (-1, 0, 1)], axis=0); Z -= .011 * np.clip((g - d) / (g * .45), 0, 1)
    m, k = Z.shape; v = np.stack([X, Y, Z], -1).reshape(-1, 3).tolist(); f = [(i * k + j, i * k + j + 1, i * k + k + j + 1, i * k + k + j) for i in range(m - 1) for j in range(k - 1)]
    o = mesh('stucco', v, f, mat)
    for p in o.data.polygons: p.use_smooth = True


def cream(S): rough_plane(S, material('cream', '#d2cdc0', 'Plaster002', 1.5, .8, 1.15, .86, noise=.045))
def brown(S): rough_plane(S, material('brown', '#7e6f54', 'Plaster002', 1.0, 1.0, 1.5, .88, noise=.1), joints=(0.02, 1.02, 2.02))


def stone(S):
    m = material('slab', '#7b7366', 'plaster_grey_04', 1.2, .5, .4, .62, vary=.34, noise=.05); j = material('joint', '#4b463e', None, rough=.95)
    box(-.1, -.1, -.03, S + .1, S + .1, -.004, j, 0)
    H, W = .3, .6; rows, n = round(S / H), round(S / W)
    for k in range(rows):
        for i in range(n):
            r = [random.random() * 7, random.random() * 7, random.random()]; z = random.uniform(-.0012, .0012); o = (k % 2) * W / 2; t = [random.uniform(-.0011, .0011) for _ in range(4)]
            for dx in (-S, 0, S):
                for dy in (-S, 0, S):
                    x, y = i * W + o + dx, k * H + dy
                    if x > S + .1 or x + W < -.1 or y > S + .1 or y + H < -.1: continue
                    b = box(x + .002, y + .002, -.012, x + W - .002, y + H - .002, z, m, .0016, r=r)
                    for q, e in zip((4, 5, 6, 7), t): b.data.vertices[q].co.z += e


def trim(S):
    an = material('anth', '#34383d', 'beige_wall_002', .5, .3, .12, .42, noise=.03); an2 = material('anth2', '#2f3338', None, rough=.36); rub = material('rubber', '#121314', None, rough=.75)
    wh = material('moulding', '#d6d1c6', 'Plaster002', 1.0, .5, .5, .84, noise=.04); zinc = material('cope', '#b9b7ae', None, rough=.45, noise=.05); sp = material('span', '#3a4048', None, rough=.2, noise=.03)
    a, b = -.2, S + .2
    y0, y1 = TRIM['frame']; w = y1 - y0
    profile([(y0 - .004, -.03), (y0 + .001, -.03), (y0 + .001, 0), (y0 + .009, .004), (y1 - .009, .004), (y1 - .001, 0), (y1 - .001, -.03), (y1 + .004, -.03)], a, b, an)
    for y in (y0 + .012, y1 - .012): box(a, y - .0012, .0025, b, y + .0012, .0046, rub, 0)
    y0, y1 = TRIM['sash']
    profile([(y0 - .004, -.02), (y0, -.02), (y0 + .002, 0), (y0 + .016, .008), (y1 - .014, .008), (y1 - .006, .002), (y1, 0), (y1 + .004, -.02)], a, b, an2); box(a, y1 - .008, 0, b, y1 - .003, .005, rub, .001)
    y0, y1 = TRIM['sill']
    profile([(y0 - .006, -.03), (y0 + .002, -.03), (y0 + .004, .004), (y0 + .03, .006), (y1 - .02, .002), (y1 - .004, -.002), (y1, -.012), (y1 + .006, -.03)], a, b, an, .003)
    for x in (0, 1, 2): box(x - .0015, y0, -.02, x + .0015, y1, .0075, an2, .0005)
    y0, y1 = TRIM['span']; box(a, y0 - .004, -.03, b, y1 + .004, -.012, sp, 0)
    for yy in (y0, y1 - .05): profile([(yy, -.02), (yy + .002, 0), (yy + .048, 0), (yy + .05, -.02)], a, b, an)
    y0, y1 = TRIM['belt']; box(a, y0 - .01, -.05, b, y1 + .01, -.03, rub, 0)
    for i in range(-1, 3): box(i + .004, y0 + .002, -.03, i + .996, y1 - .002, .002, an, .004)
    for i in range(-1, 3):
        for x in (.03, .5, .97):
            for y in (y0 + .03, y1 - .03): cyl(i + x, y, .002, .0055, .003, an2, 16, bevel=.001)
    y0, y1 = TRIM['mould']
    profile([(y0 - .01, -.07), (y0, -.06), (y0, -.045), (y0 + .05, -.045), (y0 + .055, -.025), (y0 + .1, -.02), (y0 + .11, -.004), (y0 + .16, 0), (y1 - .02, 0), (y1, -.03), (y1 + .01, -.07)], a, b, wh, .004)
    y0, y1 = TRIM['cope']; profile([(y0 - .008, -.03), (y0, -.03), (y0 + .004, .004), (y0 + .018, .006), (y1 - .01, .001), (y1, -.01), (y1 + .008, -.03)], a, b, zinc, .003)
    for i in range(-1, 3): box(i + .496, y0, -.02, i + .504, y1, .013, zinc, .002)
    y0, y1 = TRIM['white']; box(a, y0 - .008, -.03, b, y1 + .008, 0, wh, 0)


def plate(x0, y0, x1, y1, mat, pat, z=0.0, cell=.0025):
    """a steel sheet with a cut pattern: pat(u, v) in metres from the middle → True where metal stays"""
    nx, ny = round((x1 - x0) / cell), round((y1 - y0) / cell); X, Y = np.meshgrid((np.arange(nx) + .5) * cell - (x1 - x0) / 2, (np.arange(ny) + .5) * cell - (y1 - y0) / 2); keep = pat(X, Y)
    idx = -np.ones((ny + 1, nx + 1), int); v, f = [], []
    def V(i, j):
        if idx[j, i] < 0: idx[j, i] = len(v); v.append((x0 + i * cell, y0 + j * cell, z))
        return int(idx[j, i])
    for j, i in zip(*np.nonzero(keep)): f.append((V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)))
    return mesh('plate', v, f, mat, solid=.003)


def scroll(w, h, edge=.05):
    """interlaced leaves, mirrored to both sides. The photographs show a cut ornament of about this scale, its exact drawing cannot be read on them"""
    def pat(X, Y):
        c = (w - 2 * edge) / 4; u, v = np.abs(((X + 2 * c) / c) % 2 - 1) * 1.0, np.abs((Y / c) % 2 - 1) * 1.0
        a = np.sin(u * 7 + 2.2 * np.sin(v * 5)) * np.sin(v * 7 + 2.2 * np.sin(u * 5)); hole = a > .4
        return ~hole | (np.abs(X) > w / 2 - edge) | (np.abs(Y) > h / 2 - edge)
    return pat


def parts(S):
    # painted steel in a light grey: the game tints it cream, brown or grey as the wall behind it
    st = material('steel', '#c9c9c9', 'beige_wall_002', .5, .3, .15, .5, noise=.04); dk = material('dark', '#26282a', None, rough=.8); ac = material('unit', '#6f716f', None, rough=.5); an = material('anth', '#34383d', None, rough=.42)
    wh = material('white', '#dedfdc', None, rough=.35); gl = material('glow', '#e9e2cf', None, rough=.3); disp = material('disp', '#101418', None, rough=.15)
    box(-.05, -.05, -.62, 2.05, 2.05, -.6, dk, 0)
    # front: frame of flat bars, the cut plate a little behind it, the unit with its fan in the dark
    x0, y0, x1, y1 = PART['front']; w, h = x1 - x0, y1 - y0; plate(x0 + .02, y0 + .02, x1 - .02, y1 - .02, st, scroll(w - .04, h - .04), -.012)
    for q in ((x0, y0, x1, y0 + .035), (x0, y1 - .035, x1, y1), (x0, y0 + .035, x0 + .035, y1 - .035), (x1 - .035, y0 + .035, x1, y1 - .035)): box(q[0], q[1], -.05, q[2], q[3], 0, st, .003)
    for x in (x0 + .06, x1 - .06):
        for y in (y0 + .06, y1 - .06): cyl(x, y, -.01, .008, .006, st, 20, bevel=.0015)
    box(x0 + .08, y0 + .2, -.4, x1 - .08, y0 + .82, -.2, ac, .015); cx, cy = x0 + .38, y0 + .51; cyl(cx, cy, -.21, .25, .012, dk, 48)
    for r in range(1, 9): bpy.ops.mesh.primitive_torus_add(location=(cx, cy, -.19), major_radius=.03 * r, minor_radius=.0025, major_segments=48, minor_segments=8); bpy.context.object.data.materials.append(ac)
    # side: the plate folded back, with louvres
    x0, y0, x1, y1 = PART['side']; box(x0, y0, -.03, x1, y1, 0, st, .003)
    for i in range(14): yy = y0 + .2 + i * .06; profile([(yy, -.001), (yy + .004, .008), (yy + .02, .002), (yy + .022, -.001)], x0 + .08, x1 - .08, st, .001)
    # foot: open frame with cross bars, one sees the unit from below
    x0, y0, x1, y1 = PART['foot']; box(x0, y0, -.02, x1, y0 + .04, 0, st, .003); box(x0, y1 - .04, -.02, x1, y1, 0, st, .003)
    for i in range(7): x = x0 + (x1 - x0 - .03) * i / 6; box(x, y0, -.02, x + .03, y1, -.002, st, .003)
    box(x0 + .08, y0 + .1, -.3, x1 - .08, y1 - .1, -.14, ac, .01); cyl(x0 + .1, y0 + .3, -.1, .012, .5, dk, 16, 'x')
    x0, y0, x1, y1 = PART['top']; box(x0, y0, -.03, x1, y1, 0, st, .004)
    x0, y0, x1, y1 = PART['rad']; box(x0, y0, -.05, x1, y1, -.004, wh, .004)
    for i in range(9): x = x0 + .02 + i * .0415; box(x, y0 + .02, -.01, x + .026, y1 - .02, .002, wh, .004)
    x0, y0, x1, y1 = PART['grille']; box(x0, y0, -.05, x1, y1, -.03, dk, 0)
    for i in range(12): yy = y0 + .02 + i * .031; profile([(yy, -.02), (yy + .006, 0), (yy + .012, 0), (yy + .024, -.02)], x0, x1, an, .001)
    for q in ((x0, y0, x1, y0 + .02), (x0, y1 - .02, x1, y1), (x0, y0, x0 + .02, y1), (x1 - .02, y0, x1, y1)): box(q[0], q[1], -.02, q[2], q[3], .004, an, .002)
    x0, y0, x1, y1 = PART['bell']; box(x0, y0, -.03, x1, y1, 0, st, .006); box(x0 + .03, y0 + .19, -.01, x1 - .03, y1 - .03, .001, disp, .002)
    for i in range(3):
        for j in range(4): cyl(x0 + .055 + i * .045, y0 + .035 + j * .038, -.004, .013, .008, wh, 24, bevel=.002)
    x0, y0, x1, y1 = PART['lamp']; box(x0, y0, -.03, x1, y1, -.004, an, .004); box(x0 + .02, y0 + .02, -.02, x1 - .02, y1 - .02, .003, gl, .006)


def bake(name, S):
    # one object with the modifiers applied: hundreds of single ones cost a minute for every map
    s = bpy.context.scene; bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active = s.objects[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); high = [bpy.context.object]
    me = bpy.data.meshes.new('flat'); me.from_pydata([(0, 0, 0), (S, 0, 0), (S, S, 0), (0, S, 0)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new(name='uv')
    for i, c in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[i].uv = c
    low = bpy.data.objects.new('flat', me); s.collection.objects.link(low); m = bpy.data.materials.new('low'); m.use_nodes = True; me.materials.append(m); t = m.node_tree.nodes.new('ShaderNodeTexImage'); m.node_tree.nodes.active = t
    bpy.ops.object.select_all(action='DESELECT')
    for o in high: o.select_set(True)
    low.select_set(True); bpy.context.view_layer.objects.active = low
    kw = dict(use_selected_to_active=True, cage_extrusion=.06, max_ray_distance=1.2, margin=0)
    for kind, args in (('col', dict(type='DIFFUSE', pass_filter={'COLOR'})), ('nor', dict(type='NORMAL')), ('rough', dict(type='ROUGHNESS')), ('ao', dict(type='AO'))):
        im = bpy.data.images.new(name + kind, PX, PX, float_buffer=False); im.colorspace_settings.name = 'sRGB' if kind == 'col' else 'Non-Color'; t.image = im; s.cycles.samples = SPP * 4 if kind == 'ao' else SPP; q = time.time()
        bpy.ops.object.bake(**args, **kw); im.filepath_raw = os.path.join(out, f'{name}_{kind}.png'); im.file_format = 'PNG'; im.save(); print('BAKED', name, kind, round(time.time() - q, 1), 's', flush=True)


tris = {}
for name, i in LAY.items():
    if ONLY and name not in ONLY: continue
    reset(); globals()[name](SIZE[i]); dg = bpy.context.evaluated_depsgraph_get(); n = 0
    for o in bpy.context.scene.objects:
        if o.type == 'MESH': e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); n += len(me.loop_triangles); e.to_mesh_clear()
    tris[name] = n; print('HIGH', name, n, 'triangles', flush=True); bake(name, SIZE[i])
json.dump(tris, open(os.path.join(out, 'high.json'), 'w'))
