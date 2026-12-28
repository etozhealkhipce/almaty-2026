# Blender: pictures of plants for cards, straight on (no perspective), colour times the shade between the leaves, clear background. Called by plants.mjs, not by hand.
#   blender -b -P plants.py -- <plants.json> <folder with the sources> <folder for the pictures> [tile …]
# Kinds of tiles: sprig = the leaves and twigs of one place at the rim of a bush (whole leaves only, no cut edges); whole = the plant from the side; wall = a clipped hedge that repeats after `period` metres,
# only what lies between `from` and `to` metres behind its face, or from the top; end = its narrow side; bed = many plants on a square metre that repeats, from the side or from the top.
import bpy, sys, os, re, json, math, random
import numpy as np
from mathutils import Vector, Matrix
conf, src, out = sys.argv[sys.argv.index('--') + 1:][:3]; ask = sys.argv[sys.argv.index('--') + 4:]; J = json.load(open(conf)); C = bpy.context
def read(name):
    """the plant without its patch of ground, one mesh; the colours become light, times the shade in the corners"""
    s = J['sources'][name]; C.scene.name = 'S'
    old = set(bpy.data.objects); bpy.ops.wm.usd_import(filepath=os.path.join(src, s['id'] + '.usda')); new = [o for o in bpy.data.objects if o not in old]; C.view_layer.update(); keep = []; of = {}
    for o in new:
        if o.type != 'MESH' or s.get('keep') and not re.search(s['keep'], o.name) or s.get('drop') and re.search(s['drop'], o.name): continue
        me = o.data.copy(); me.transform(o.matrix_world); keep.append(bpy.data.objects.new(name, me))
        for m in me.materials: of.setdefault(m, o.name)
    bpy.data.batch_remove(new)
    for m in {m for o in keep for m in o.data.materials if m}:
        t = m.node_tree; n = next(q for q in t.nodes if q.type == 'BSDF_PRINCIPLED'); e = t.nodes.new('ShaderNodeEmission'); a = t.nodes.new('ShaderNodeAmbientOcclusion'); a.samples = 4; a.inputs['Distance'].default_value = s.get('shade', .12); c = n.inputs['Base Color']
        # petals: a colour of our own (paint), and hardly any shade between them (soft), or a full head turns into stripes from the side
        soft = s.get('soft') and re.search(s['soft'], of.get(m, '')); own = next((p[1:] for p in s.get('paint', []) if re.search(p[0], of.get(m, ''))), None)
        if soft: a.inputs['Distance'].default_value = .012
        if own: a.inputs['Color'].default_value = (*own, 1)
        elif c.links: t.links.new(c.links[0].from_socket, a.inputs['Color'])
        else: a.inputs['Color'].default_value = c.default_value
        t.links.new(a.outputs['Color'], e.inputs[0]); o = next(q for q in t.nodes if q.type == 'OUTPUT_MATERIAL'); [t.links.remove(l) for l in list(o.inputs[0].links)]; t.links.new(e.outputs[0], o.inputs[0])
    for o in keep: C.scene.collection.objects.link(o)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in keep]; C.view_layer.objects.active = keep[0]
    if len(keep) > 1: bpy.ops.object.join()
    o = C.object; o.data.name = name; me = o.data; bpy.data.objects.remove(o); return me
def points(me): P = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', P); return P.reshape(-1, 3)
def islands(me):
    """number of the connected piece of every vertex: a leaf, a twig"""
    E = np.empty(len(me.edges) * 2, np.int64); me.edges.foreach_get('vertices', E); E = E.reshape(-1, 2); L = np.arange(len(me.vertices))
    while True:
        m = np.minimum(L[E[:, 0]], L[E[:, 1]]); K = L.copy(); np.minimum.at(K, E[:, 0], m); np.minimum.at(K, E[:, 1], m); K = K[K]
        if (K == L).all(): return L
        L = K
def part(me, inside):
    """copy with the pieces whose middle is inside(points) → bool"""
    L, P = islands(me), points(me); u, ix, n = np.unique(L, return_inverse=True, return_counts=True); M = np.stack([np.bincount(ix, P[:, k]) / n for k in range(3)], 1); ok = inside(M)[ix]
    import bmesh
    b = bmesh.new(); b.from_mesh(me); b.verts.ensure_lookup_table(); bmesh.ops.delete(b, geom=[v for v, k in zip(b.verts, ok) if not k], context='VERTS'); q = me.copy(); b.to_mesh(q); b.free(); return q
def copies(t): return [Matrix.Translation(c[:3]) @ Matrix.Rotation(c[3], 4, 'Z') @ Matrix.Scale(c[4], 4) for c in t.get('copies', [[0, 0, 0, 0, 1]])]
def rim(me, n, size):
    """the n-th best place at the rim of the bush: where most leaves are, away from the better ones → place, way out"""
    P = points(me); P = P[np.random.default_rng(1).choice(len(P), min(len(P), 30000), False)]; mid = np.array([np.median(P[:, 0]), np.median(P[:, 1]), P[:, 2].max() * .35]); got = []
    for q in P[::60]:
        o = q - mid; l = np.linalg.norm(o)
        if l < .3 * P[:, 2].max() or o[2] < 0: continue
        o /= l; c = q - o * size * .3; d = P - c; a = d @ o; b = np.linalg.norm(d - np.outer(a, o), axis=1); got.append((int(((np.abs(a) < size * .45) & (b < size * .4)).sum()) - 1.6 * int(((a > size * .5) & (b < size * .4)).sum()), tuple(c), tuple(o)))
    got.sort(reverse=True); L = []
    for g in got:
        if all(np.linalg.norm(np.subtract(g[1], h[1])) > size * .55 for h in L): L.append(g)
        if len(L) > n: return L[n][1:]
    return L[-1][1:]
def put(me, M=None): o = bpy.data.objects.new('x', me); C.scene.collection.objects.link(o); o.matrix_world = M or Matrix(); return o
def shoot(name, px, mid, look, up, w, h, near=0, far=100):
    """camera at mid looking along `look`, w x h metres; only what lies between near and far metres behind the plane through mid"""
    S = C.scene; look = Vector(look).normalized(); up = Vector(up); up = (up - look * up.dot(look)).normalized(); right = look.cross(up); back = 50
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera = cam; cam.matrix_world = Matrix.Translation(Vector(mid) - look * back) @ Matrix((right, up, -look)).transposed().to_4x4()
    d = cam.data; d.type = 'ORTHO'; d.ortho_scale = max(w, h); d.sensor_fit = 'HORIZONTAL' if w >= h else 'VERTICAL'; d.clip_start = back + near; d.clip_end = back + far
    S.render.resolution_x, S.render.resolution_y = px; r = (w / px[0]) / (h / px[1]); S.render.pixel_aspect_x, S.render.pixel_aspect_y = (max(1, r), max(1, 1 / r)); d.ortho_scale = max(w, h * 1.0)
    S.render.engine = 'CYCLES'; S.cycles.samples = 28; S.cycles.use_denoising = False; S.cycles.max_bounces = 1; S.cycles.pixel_filter_type = 'BOX'; S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'; S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'
    if not S.world: S.world = bpy.data.worlds.new('w')
    S.render.filepath = os.path.join(out, name + '.png'); bpy.ops.render.render(write_still=True); print('TILE', name, px, flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True); have = {}
for name, t in J['tiles'].items():
    if ask and name not in ask: continue
    kind = next(k for k in ('sprig', 'whole', 'wall', 'end', 'bed') if k in t)
    for o in list(C.scene.objects): bpy.data.objects.remove(o)
    for s in ([t[kind]] if isinstance(t[kind], str) else t[kind]):
        if s not in have: have[s] = read(s)
    me = have[t[kind]] if isinstance(t[kind], str) else None
    if kind == 'sprig':
        t['at'], t['out'] = rim(me, t['pick'], t['size'][0]); t['look'] = t.get('look', t['pick'] * 1.3); o = Vector(t['out']).normalized(); s = Vector((math.cos(t['look']), math.sin(t['look']), 0)); s = (s - o * s.dot(o)).normalized(); d = o.cross(s); w, h = t['size']; c = np.array(t['at']); A = lambda v: np.array(v)
        put(part(me, lambda M: (((M - c) @ A(s)) / (w * .47)) ** 2 + (np.maximum(0, (M - c) @ A(o)) / (h * .48)) ** 2 + (np.minimum(0, (M - c) @ A(o)) / (h * .5)) ** 2 + (((M - c) @ A(d)) / (t['deep'] / 2)) ** 2 < 1))
        shoot(name, t['px'], t['at'], d, o, w, h, -5)
    elif kind == 'whole':
        P = points(me); a = t['look']; r = np.array([math.cos(a), math.sin(a), 0]); x = P @ r; z = P[:, 2]; w, h = t['w'], t['h']; mid = r * (np.quantile(x, .01) + np.quantile(x, .99)) / 2; mid[2] = h / 2; [put(me, M) for M in copies(t)]; shoot(name, t['px'], mid, (-math.sin(a), math.cos(a), 0), (0, 0, 1), w, h, -9); print('SIZE', name, round(w, 3), round(h, 3))
    elif kind == 'wall':
        p = t['period']; [put(me, Matrix.Translation((p * k, 0, 0)) @ M) for k in (-2, -1, 0, 1, 2) for M in copies(t)]; P = np.concatenate([points(me) @ np.array(M.to_3x3()).T + np.array(M.translation) for M in copies(t)])
        if t.get('top'): y0, y1 = t['y']; shoot(name, t['px'], (0, 0, P[:, 2].max()), (0, 0, -1), (0, 1, 0), p, y1 - y0, -.05, .5)
        else: z0, z1 = t['z']; shoot(name, t['px'], (0, P[:, 1].min(), (z0 + z1) / 2), (0, 1, 0), (0, 0, 1), p, z1 - z0, t['from'] - .02, t['to'])
    elif kind == 'end': [put(me, M) for M in copies(t)]; y0, y1 = t['y']; z0, z1 = t['z']; shoot(name, t['px'], (points(me)[:, 0].max(), 0, (z0 + z1) / 2), (-1, 0, 0), (0, 0, 1), y1 - y0, z1 - z0, -.05, .9)
    elif kind == 'bed':
        # n plants on a metre, one after another where most room is left, everything repeats after a metre
        R = random.Random(t.get('seed', 1)); at = []; row = not t.get('top')
        for i in range(t['n']):
            best = max(((R.random(), R.random()) for _ in range(30)), key=lambda q: min([math.hypot((q[0] - a[0] + .5) % 1 - .5, (q[1] - a[1] + .5) % 1 - .5) for a in at] or [1])); at.append(best)
        for i, (x, y) in enumerate(at):
            M = Matrix.Rotation(R.random() * 6.283, 4, 'Z') @ Matrix.Rotation(R.uniform(-.12, .12), 4, 'X') @ Matrix.Scale(t.get('scale', 1) * R.uniform(.82, 1.15), 4); m = have[t['bed'][i % len(t['bed'])]]
            for a in (-1, 0, 1):
                for b in ((0,) if row else (-1, 0, 1)): put(m, Matrix.Translation((x + a - .5, (y - .5) * (t.get('deep', .3) if row else 1) + b, 0)) @ M)
        if row: shoot(name, t['px'], (0, -1, t['h'] / 2), (0, 1, 0), (0, 0, 1), 1, t['h'])
        else: shoot(name, t['px'], (0, 0, 2), (0, 0, -1), (0, 1, 0), 1, 1, 0, 2 - t.get('above', 0))
