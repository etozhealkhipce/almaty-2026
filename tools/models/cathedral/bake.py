"""Bake and export of the cathedral: blender -b -P bake.py -- <out folder> [samples=12] [size=2048]
1 every wall gets a place on one low picture (red = occlusion between the real cornices, surrounds and towers, green = dirt where water runs, blue = tone);
  the red channel is drawn by Cycles with a parallel camera square to each wall, so that the foremost surface counts and nothing overlaps
2 small parts get their occlusion per face by rays
3 near.bin and mid.bin (gzip): quantised vertices, read by src/cathedral-near.js"""
import bpy, collections, gzip, json, math, os, sys, time
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
import build as B, backs
from kernel import MAT, NAMES
a = sys.argv[sys.argv.index('--') + 1:]; OUT = a[0]; SPP = int(a[1]) if len(a) > 1 else 12; SIZE = int(a[2]) if len(a) > 2 else 2048; os.makedirs(OUT, exist_ok=True); T0 = time.time(); R = np.random.default_rng(1907)
LAY = np.array([MAT[n][0] for n in NAMES]); GROUP = {'west': 'W', 'portal': 'W', 'stepsW': 'W', 'front': 'W', 'bodyS': 'S', 'porchS': 'S', 'stepsS': 'S', 'naveS': 'S', 'bodyN': 'N', 'porchN': 'N', 'stepsN': 'N', 'naveN': 'N', 'east': 'E', 'fence': 'E', 'tower': 'T', 'main': 'M', 'dSE': 'A', 'dSW': 'B', 'dNE': 'C', 'dNW': 'D'}
EIGHT = {'main', 'dSE', 'dSW', 'dNE', 'dNW'}; UPS = {'roof', 'ground', 'stepsW', 'stepsS', 'stepsN'}


def dirs(c):
    n = 8 if c in EIGHT else 4; d = [(math.cos(2 * math.pi * i / n), 0, math.sin(2 * math.pi * i / n)) for i in range(n)]; return np.array(d + ([(0, 1, 0)] if c in UPS else []))


def axes(d): return (np.array([1., 0, 0]), np.array([0., 0, -1.])) if d[1] > .9 else (np.array([d[2], 0, -d[0]]), np.array([0., 1, 0]))


class Model:
    def __init__(s, D):
        k = B.build(D); backs.settle(k); backs.turn(k); s.k = k; F = k.F; s.P = [f[0] for f in F]; s.mat = np.array([f[1] for f in F]); s.comp = [f[2] for f in F]; s.uv = [f[3] for f in F]; s.nr = [f[4] for f in F]; s.C = np.array([p.mean(0) for p in s.P])
        N = np.zeros((len(F), 3))
        for i, p in enumerate(s.P):
            for j in range(1, len(p) - 1): N[i] += np.cross(p[j] - p[0], p[j + 1] - p[0])
        l = np.linalg.norm(N, axis=1); s.area = l / 2; s.N = N / np.maximum(l, 1e-12)[:, None]; bad = l < 1e-9; s.ok = ~bad; print('D', D, 'faces', len(F), 'flat ones left out', int(bad.sum()), round(time.time() - T0, 1), 's', flush=True)
        s.tree = {}; by = collections.defaultdict(list)
        for i, c in enumerate(s.comp):
            if s.ok[i] and LAY[s.mat[i]] >= -2: by[c].append(i)
        s.by = by; s.all = s.bvh([i for v in by.values() for i in v])
    def bvh(s, I):
        V, F = [], []
        for i in I: n = len(V); V.extend(map(tuple, s.P[i])); F.append(tuple(range(n, n + len(s.P[i]))))
        return BVHTree.FromPolygons(V, F, all_triangles=False)
    def charts(s):
        """face → (component, direction) when it looks that way and is the foremost there"""
        s.key = [None] * len(s.P)
        for c, I in s.by.items():
            d = dirs(c); t = s.bvh(I)
            for i in I:
                if LAY[s.mat[i]] < 0 or LAY[s.mat[i]] == 3 or s.area[i] < .012: continue
                q = d @ s.N[i]; j = int(q.argmax())
                if q[j] < (.80 if d[j][1] > .9 else .965): continue
                if t.ray_cast(Vector(s.C[i] + s.N[i] * .004 + d[j] * .002), Vector(d[j]))[0] is not None: continue
                s.key[i] = (c, j)
    def small(s, n=20):
        """occlusion of single faces"""
        g = (1 + 5 ** .5) / 2; H = []
        for i in range(n): z = 1 - (i + .5) / n; r = math.sqrt(1 - z * z) ; H.append((r * math.cos(2 * math.pi * i / g), r * math.sin(2 * math.pi * i / g), z))
        H = np.array(H); w = H[:, 2]; s.ao = np.ones(len(s.P)); e = 1.3
        for i in range(len(s.P)):
            if s.key[i] or not s.ok[i] or LAY[s.mat[i]] < 0: continue
            nn = s.N[i]; u = np.cross(nn, (0, 1, 0) if abs(nn[1]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); v = np.cross(nn, u); D = H @ np.stack([u, v, nn]); o = Vector(s.C[i] + nn * .006); q = 0
            for j in range(n):
                h = s.all.ray_cast(o, Vector(D[j]), e)
                if h[0] is not None: q += w[j] * (1 - (h[3] / e) ** .7)
            s.ao[i] = 1 - q / w.sum()
            if s.comp[i] in EIGHT | {'tower'}: s.ao[i] = max(s.ao[i], .74)  # the fields of the kokoshniks stay as bright as on the photographs


near, mid = Model(2), Model(1); near.charts(); mid.charts(); print('charts', round(time.time() - T0, 1), 's', flush=True)
# ---- places on the picture
keys = sorted({k for m in (near, mid) for k in m.key if k}); box = {}
for k in keys:
    d = dirs(k[0])[k[1]]; ux, vy = axes(d); q = np.concatenate([m.P[i] for m in (near, mid) for i in range(len(m.P)) if m.key[i] == k]); box[k] = (float((q @ ux).min()), float((q @ vy).min()), float((q @ ux).max()), float((q @ vy).max()), float((q @ d).max()))
for k in list(keys):  # a few reveals spread over a long wall do not deserve a place of their own
    b = box[k]; ar = sum(near.area[i] for i in range(len(near.P)) if near.key[i] == k)
    if ar < .22 * (b[2] - b[0]) * (b[3] - b[1]) or ar < 1.5:
        keys.remove(k)
        for m in (near, mid): m.key = [None if q == k else q for q in m.key]
dens = lambda k: .16 if k[0] == 'ground' else .32 if k[0] == 'roof' else .7 if k[0][:5] == 'steps' or k[0] in EIGHT | {'tower', 'plinth', 'fence'} else 1
def pack(px):
    L = sorted(keys, key=lambda k: -(box[k][3] - box[k][1]) * dens(k)); x = y = h = 3; o = {}
    for k in L:
        b = box[k]; w, t = int((b[2] - b[0]) * px * dens(k)) + 6, int((b[3] - b[1]) * px * dens(k)) + 6
        if x + w > SIZE - 3: x, y, h = 3, y + h, 0
        if y + t > SIZE - 3 or w > SIZE - 6: return None
        o[k] = (x, y, w, t); h = max(h, t); x += w
    return o
px = 60.
while pack(px) is None: px *= .985
place = pack(px); print('picture', len(keys), 'walls at', round(px, 1), 'px/m', flush=True)
KI = {k: i for i, k in enumerate(keys)}; tab = []
for k in keys: b, p, q = box[k], place[k], px * dens(k); d = dirs(k[0])[k[1]]; ux, vy = axes(d); tab.append([*map(float, ux * q), (p[0] + 3 - b[0] * q), *map(float, vy * q), (p[1] + 3 - b[1] * q)])
print('largest', sorted(((round((box[k][2] - box[k][0]) * dens(k), 1), round((box[k][3] - box[k][1]) * dens(k), 1), k) for k in keys), key=lambda t: -t[0] * t[1])[:12], flush=True)
import hashlib; tag = hashlib.md5(json.dumps([[k, box[k], place[k]] for k in keys], default=float).encode() + b''.join(np.round(p, 3).astype(np.float32).tobytes() for p in near.P)).hexdigest()[:12]; cache = os.path.join(os.environ.get('CACHE', OUT), f'ao-{tag}.npy'); print('tag', tag)
# ---- occlusion through parallel cameras
def occlusion():
    ao = np.ones((SIZE, SIZE), np.float32)
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_denoising = False; S.cycles.max_bounces = 0; S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('THREADS', '3')); S.view_settings.view_transform = 'Raw'; S.render.film_transparent = True; S.cycles.use_adaptive_sampling = False; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.render.use_persistent_data = True
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences
        for t in ('OPTIX', 'CUDA'):
            pr.compute_device_type = t; pr.get_devices(); g = [d for d in pr.devices if d.type == t]
            if g: S.cycles.device = 'GPU'; [setattr(d, 'use', d.type == t) for d in pr.devices]; print('device', g[0].name); break
    except Exception as e: print('cpu', str(e)[:60])
    m = bpy.data.materials.new('ao'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); q = nt.nodes.new('ShaderNodeAmbientOcclusion'); q.samples = 8; q.inputs['Distance'].default_value = 2.6; e = nt.nodes.new('ShaderNodeEmission'); ot = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(q.outputs['AO'], e.inputs['Strength']); nt.links.new(e.outputs[0], ot.inputs[0]); obs = {}
    for c, I in near.by.items():
        V = np.concatenate([near.P[i] for i in I]); V = np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1).astype(np.float32); L = np.array([len(near.P[i]) for i in I]); me = bpy.data.meshes.new(c); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(len(V)); me.loops.foreach_set('vertex_index', np.arange(len(V), dtype=np.int32)); me.polygons.add(len(L)); me.polygons.foreach_set('loop_start', np.r_[0, np.cumsum(L)[:-1]].astype(np.int32)); me.update(calc_edges=True); me.materials.append(m); o = bpy.data.objects.new(c, me); S.collection.objects.link(o); obs[c] = o
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; co = bpy.data.objects.new('c', cd); S.collection.objects.link(co); S.camera = co; tob = lambda v: Vector((v[0], -v[2], v[1]))
    for k in keys:
        c, j = k; d = dirs(c)[j]; ux, vy = axes(d); b, p, q = box[k], place[k], px * dens(k); [setattr(o, 'visible_camera', n == c) for n, o in obs.items()]; w, h = p[2], p[3]; cu, cv = b[0] + (w / 2 - 3) / q, b[1] + (h / 2 - 3) / q
        X, Y, Z = tob(ux), tob(vy), tob(d); O = tob(ux * cu + vy * cv + d * (b[4] + .5)); co.matrix_world = Matrix(((X[0], Y[0], Z[0], O[0]), (X[1], Y[1], Z[1], O[1]), (X[2], Y[2], Z[2], O[2]), (0, 0, 0, 1))); cd.sensor_fit = 'HORIZONTAL'; cd.ortho_scale = w / q; cd.clip_start = .01; cd.clip_end = 60; S.render.resolution_x, S.render.resolution_y = w, h; f = os.path.join(OUT, 'tmp.exr'); S.render.filepath = f; bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(f, check_existing=False); im.colorspace_settings.name = 'Non-Color'; v = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(v); bpy.data.images.remove(im); v = v.reshape(h, w, 4); al = v[..., 3]; ao[p[1]:p[1] + h, p[0]:p[0] + w] = np.where(al > .3, np.clip(v[..., 0] / np.maximum(al, .3), 0, 1), 1)
    os.remove(os.path.join(OUT, 'tmp.exr')); print('occlusion', round(time.time() - T0, 1), 's, mean', round(float(ao.mean()), 3), flush=True)
    return ao


if os.path.exists(cache): ao = np.load(cache)
else: ao = occlusion(); np.save(cache, ao)
# ---- dirt and tone; it was painted a few years ago: thin streaks under ends of sills and joints of gutters, splash at the foot, more where shade keeps the wall wet
dirt = np.zeros((SIZE, SIZE), np.float32)
def noise(sx, sy):
    g = R.random((SIZE // sy + 3, SIZE // sx + 3)).astype(np.float32); y, x = np.mgrid[0:SIZE, 0:SIZE]; x = x / sx; y = y / sy; i, j = x.astype(int), y.astype(int); a, b = x - i, y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); return (g[j, i] * (1 - a) + g[j, i + 1] * a) * (1 - b) + (g[j + 1, i] * (1 - a) + g[j + 1, i + 1] * a) * b
for c, p0, p1, amp in near.k.drips:
    p0, p1 = np.array(p0), np.array(p1); s = p1 - p0; l = np.linalg.norm(s)
    if l < .3: continue
    s /= l; best = [(abs(np.dot(axes(dirs(c)[j])[0], s)), j) for j in range(8 if c in EIGHT else 4) if (c, j) in KI and np.dot(axes(dirs(c)[j])[0], s) > .97]
    if not best: continue
    k = (c, max(best)[1]); t = tab[KI[k]]; f = lambda P: (P[0] * t[0] + P[1] * t[1] + P[2] * t[2] + t[3], P[0] * t[4] + P[1] * t[5] + P[2] * t[6] + t[7]); (x0, y0), (x1, _) = f(p0), f(p1); q = px * dens(k); pl = place[k]; a0, a1 = max(pl[0], int(x0)), min(pl[0] + pl[2], int(x1) + 1); n = a1 - a0
    if n < 3: continue
    u = np.linspace(0, l, n); ends = np.exp(-(np.minimum(u, l - u) / .06) ** 2) if l < 5 else 0; st = R.random(n) ** 5 * .7 + np.convolve(R.random(n), np.ones(5) / 5, 'same') * .16; A = np.clip((st + ends * R.uniform(.2, .8)) * amp * .44, 0, .7); ln = (.25 + 1.5 * R.random(n) ** 2) * amp
    H = int(1.9 * q); top = int(y0); lo = max(pl[1], top - H); r = (top - np.arange(lo, top))[:, None] / q
    if top - lo < 2: continue
    v = np.clip(1 - r / ln[None], 0, 1) ** 1.5 * A[None]; dirt[lo:top, a0:a1] = 1 - (1 - dirt[lo:top, a0:a1]) * (1 - v)
fine = .5 * noise(9, 40) + .5 * noise(3, 14); blot = noise(60, 44)
for k in keys:
    p, q = place[k], px * dens(k); sl = (slice(p[1], p[1] + p[3]), slice(p[0], p[0] + p[2])); y = (np.arange(p[3])[:, None] - 3) / q + box[k][1]; d = dirs(k[0])[k[1]]
    if d[1] < .9 and k[0] not in EIGHT | {'tower', 'front'}: dirt[sl] = np.maximum(dirt[sl], np.clip(1 - y / 1.0, 0, 1) * (.18 + .5 * fine[sl]))
    if d[1] > .9: dirt[sl] = np.maximum(dirt[sl], np.clip(blot[sl] * 1.5 - .75, 0, 1) * (.45 if k[0] == 'roof' else .35) + np.clip(.75 - ao[sl], 0, 1) * .5)
    dirt[sl] = np.clip(dirt[sl] + np.clip(.62 - ao[sl], 0, 1) * (.35 + .25 * (d[2] < -.5)) * fine[sl], 0, 1)
tone = np.clip(.5 * noise(70, 50) + .3 * noise(17, 40) + .2 * noise(6, 70), 0, 1); rgb = np.ones((SIZE, SIZE, 4), np.float32); rgb[..., 0], rgb[..., 1], rgb[..., 2] = ao, np.clip(dirt * (.75 + .5 * fine), 0, 1), tone
o8 = bpy.data.images.new('house', SIZE, SIZE); o8.colorspace_settings.name = 'Non-Color'; o8.pixels.foreach_set(rgb.ravel()); o8.filepath_raw = os.path.join(OUT, 'house.png'); o8.file_format = 'PNG'; o8.save()
# ---- files
near.small(); mid.small(12); print('small parts', round(time.time() - T0, 1), 's', flush=True); Q = 48.
def write(name, m0, special):
    if not special or m0 is not near:
        for i in range(len(m0.P)):  # the drains lie in the slabs of src/square, 11 cm over our own ground
            if m0.comp[i] == 'ground' and NAMES[m0.mat[i]] != 'granite': m0.P[i] = np.asarray(m0.P[i]) + (0, .112, 0)
    G = collections.defaultdict(list)
    if special: G['trim'] = [i for i in range(len(near.P)) if near.ok[i] and LAY[near.mat[i]] < 0]  # gold, panes, openwork, lamps: one mesh, always in full
    for i in range(len(m0.P)):
        if not m0.ok[i] or m0.comp[i] == 'ground' and NAMES[m0.mat[i]] == 'granite' and len(m0.P[i]): continue  # src/square lays the slabs; ours only shade the foot of the walls
        if LAY[m0.mat[i]] >= 0:
            g = GROUP.get(m0.comp[i], 'common')
            if g != 'common' or special: G[g].append(i)
    head, blob = {'q': Q, 'groups': []}, []
    for g, I in sorted(G.items()):
        m = near if g == 'trim' else m0
        # large faces of one component stay together: compresses better, and the picture card likes it
        P = np.concatenate([m.P[i] for i in I]); L = np.array([len(m.P[i]) for i in I], np.uint8); rp = lambda v, t: np.repeat(np.array(v, t), L, axis=0)
        N = np.concatenate([m.nr[i] if m.nr[i] is not None else np.repeat(m.N[i][None], len(m.P[i]), 0) for i in I]); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]
        p = np.round(P / Q * 32767).astype(np.int16); n8 = np.round(N * 127).astype(np.int8); tn = 1 + R.normal(0, .022, len(I)).clip(-.05, .05); tn = np.where(np.isin(m.mat[I], [NAMES.index(x) for x in ('pw', 'pb', 'pg', 'pr')]), tn * 1.0, 1 + (tn - 1) * (1.4 if g == 'trim' else .5))
        A = {'len': L, 'mat': m.mat[I].astype(np.uint8), 'chart': np.array([KI[m.key[i]] + 1 if m.key[i] else 0 for i in I], np.uint8), 'ao': np.round(255 * m.ao[I]).astype(np.uint8), 'tone': np.round(128 * tn).astype(np.uint8), 'pos': np.diff(p, axis=0, prepend=0).astype(np.int16).T, 'nor': n8.T if any(m.nr[i] is not None for i in I) else np.round(m.N[I] * 127).astype(np.int8).T}
        J = [i for i in I if m.uv[i] is not None]
        if J: A['uv'] = np.round(np.concatenate([np.array(m.uv[i]) for i in J]) * 65535).clip(0, 65535).astype(np.uint16).T
        c = (P.min(0) + P.max(0)) / 2; H = {'name': g, 'faces': len(I), 'verts': len(P), 'tris': int((L.astype(int) - 2).sum()), 'vn': int(any(m.nr[i] is not None for i in I)), 'uvs': int(sum(len(m.P[i]) for i in J)), 'c': c.round(2).tolist(), 'r': round(float(np.linalg.norm(P - c, axis=1).max()), 2), 'min': P.min(0).round(2).tolist(), 'max': P.max(0).round(2).tolist()}
        for v in A.values():
            b = np.ascontiguousarray(v).tobytes(); blob.append(np.frombuffer(b, np.uint8).reshape(-1, v.itemsize).T.tobytes())  # bytes of one weight side by side
        head['groups'].append(H)
    if special: head['mat'] = [[MAT[n][0], MAT[n][1]] for n in NAMES]; head['charts'] = [[round(v, 4) for v in t] for t in tab]; head['size'] = SIZE
    h = json.dumps(head).encode(); h += b' ' * (-len(h) % 4); raw = len(h).to_bytes(4, 'little') + h + b''.join(blob); f = os.path.join(OUT, name); open(f, 'wb').write(gzip.compress(raw, 9, mtime=0)); print(name, os.path.getsize(f) // 1024, 'KB', len(raw) // 1024, 'KB raw,', {q['name']: q['tris'] for q in head['groups']}, flush=True)
write('near.bin', near, False); write('mid.bin', mid, True)
json.dump({'near': None}, open(os.path.join(OUT, 'ok.json'), 'w')); print('done', round(time.time() - T0, 1), 's')
