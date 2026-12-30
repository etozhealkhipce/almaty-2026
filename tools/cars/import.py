# A ready-made model -> labelled triangles for bake.mjs. Runs inside Blender 4.5 (no window):
#   blender -b -P tools/cars/import.py -- <folder with the downloaded models> [kind ...]      writes .cache-cars/src-<kind>.bin
# What each model is, where it comes from and how its materials are read: models.json. How to get the files: docs/CARS.md.
#   1 turn it so that it looks along -z, scale it to its real length, put it on the ground     2 every triangle gets a label of labels.json (from its material, or from the colour of the texture under it)
#   3 the wheels are cut out, one of them is kept      4 what nobody outside can see is thrown away; what is only seen through the glass is marked as cabin
import bpy, sys, os, re, json, math, struct
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
here = os.path.dirname(os.path.abspath(__file__)); args = sys.argv[sys.argv.index('--') + 1:]; src = args[0]
MODELS = json.load(open(here + '/models.json')); LABELS = json.load(open(here + '/labels.json')); NAMES = list(LABELS); ID = {n: i for i, n in enumerate(NAMES)}
out = os.path.join(here, '../../.cache-cars'); os.makedirs(out, exist_ok=True)
GLASS = [ID[n] for n in ('glass', 'dark', 'lens')]
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)

def pick(col, metal, y, z, cabin):
    """colour of the texture (sRGB 0..1) -> label"""
    r, g, b = col; hi, lo = max(col), min(col); lum = .3 * r + .59 * g + .11 * b; sat = (hi - lo) / max(hi, .02)
    if cabin: return 'in4' if sat > .35 and r > b and lum > .16 else 'in0' if lum < .11 else 'in1' if lum < .24 else 'in2' if lum < .42 else 'in3'
    if sat > .5 and hi > .25 and r == hi: return 'amber' if g > .32 * r and g > b * 1.6 else 'taild'
    if metal > .55 and lum > .12: return 'dsteel' if lum < .3 else 'steel' if lum < .5 else 'satin' if lum < .7 else 'chrome'
    return 'blk' if lum < .07 else 'clad' if lum < .17 else 'clad2' if lum < .27 else 'grey' if lum < .42 else 'light' if lum < .68 else 'white'

def image(name, cache={}):
    if name not in cache:
        if name[0] == '#': tr = bpy.data.materials[name[1:]].node_tree; im = next(n for n in tr.nodes if n.type == 'TEX_IMAGE' and n.image.colorspace_settings.name == 'sRGB').image
        else: im = bpy.data.images.get(name) or bpy.data.images.load(os.path.join(src, name))
        w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); cache[name] = a.reshape(h, w, 4)
    return cache[name]

def load(K):
    """-> P (n,3,3) corners in game axes (not scaled), N (n,3,3), uv (n,3,2), material index per triangle, material names, base colours"""
    bpy.ops.wm.read_factory_settings(use_empty=True); Ps, Ns, Us, Ms, names = [], [], [], [], []
    for f in K['files']:
        f, _, at = f.partition('@'); before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(src, f)); move = np.array([float(v) for v in at.split(',')]) if at else np.zeros(3)
        for o in bpy.data.objects:
            if o in before or o.type != 'MESH' or not o.data.polygons or 'cosphere' in o.name.lower(): continue
            if K.get('skipObjects') and re.search(K['skipObjects'], o.name): continue
            if K.get('onlyObjects') and not re.search(K['onlyObjects'], o.name): continue
            me = o.data; me.calc_loop_triangles(); n = len(me.loop_triangles); lt = np.empty(n * 3, np.int32); me.loop_triangles.foreach_get('loops', lt); vt = np.empty(n * 3, np.int32); me.loop_triangles.foreach_get('vertices', vt); mi = np.empty(n, np.int32); me.loop_triangles.foreach_get('material_index', mi)
            co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); W = np.array(o.matrix_world); p = co.reshape(-1, 3) @ W[:3, :3].T + W[:3, 3] + move
            cn = np.empty(len(me.loops) * 3, np.float32); me.corner_normals.foreach_get('vector', cn); NM = np.linalg.inv(W[:3, :3]).T; nn = cn.reshape(-1, 3) @ NM.T; nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9)
            uv = np.zeros((len(me.loops), 2), np.float32)
            if me.uv_layers: u = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].uv.foreach_get('vector', u); uv = u.reshape(-1, 2)
            flip = np.linalg.det(W[:3, :3]) < 0; tri = lambda a, ix: a[ix].reshape(n, 3, -1); P, N, U = tri(p, vt), tri(nn, lt), tri(uv, lt)
            if flip: P, N, U = P[:, ::-1], N[:, ::-1], U[:, ::-1]
            slot = []
            for m in me.materials:
                nm = re.sub(r'\.\d+$', '', m.name) if m else '-'
                if K.get('fullNames') and m: nm = m.name
                full = os.path.basename(f) + '/' + nm + '/' + o.name
                if full not in names: names.append(full)
                slot.append(names.index(full))
            if not slot: names.append(os.path.basename(f) + '/-/' + o.name); slot = [len(names) - 1]
            Ps.append(P); Ns.append(N); Us.append(U); Ms.append(np.array(slot)[np.minimum(mi, len(slot) - 1)])
    P, N = np.concatenate(Ps), np.concatenate(Ns); a = math.radians(K.get('yaw', 0)); c, s = math.cos(a), math.sin(a); R = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]]) @ np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
    return P @ R.T, N @ R.T, np.concatenate(Us), np.concatenate(Ms), names

def dirs(n=40, low=-.06):
    k = np.arange(n) + .5; y = low + (1 - low) * (k / n) ** 1.35; a = np.pi * (1 + 5 ** .5) * k; r = np.sqrt(np.maximum(0, 1 - y * y)); return np.stack([np.cos(a) * r, y, np.sin(a) * r], 1)

def tree(P): return BVHTree.FromPolygons([tuple(v) for v in P.reshape(-1, 3)], [(i * 3, i * 3 + 1, i * 3 + 2) for i in range(len(P))]) if len(P) else None

def seen(P, bvh, D, eps=.0025):
    """how many of the directions D leave the car from the front and from the back of each triangle"""
    F = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); F /= np.maximum(np.linalg.norm(F, axis=1, keepdims=True), 1e-12); C = P.mean(1); res = np.zeros((len(P), 2), np.int32); V = [Vector(d) for d in D]; dot = F @ D.T
    for i in range(len(P)):
        pts = [Vector(C[i])] + ([Vector(C[i] * .4 + P[i, k] * .6) for k in range(3)] if np.linalg.norm(P[i, 1] - P[i, 0]) + np.linalg.norm(P[i, 2] - P[i, 0]) > .12 else []); f = Vector(F[i])
        for j, d in enumerate(V):
            q = dot[i, j]
            if abs(q) < .03: continue
            p = pts[j % len(pts)] + f * (eps if q > 0 else -eps)
            if bvh is None or bvh.ray_cast(p, d, 12)[0] is None: res[i, 0 if q > 0 else 1] += 1
    return res

def pieces(P, ix, grid=.0015):
    """loose pieces of the triangles ix: [(triangles, lowest corner, highest corner)]"""
    keys = np.unique(np.round(P[ix].reshape(-1, 3) / grid).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1, 3); up = list(range(keys.max() + 1 if len(ix) else 0))
    def find(a):
        while up[a] != a: up[a] = up[up[a]]; a = up[a]
        return a
    for a, b, c in keys: a, b, c = find(a), find(b), find(c); up[b] = a; up[find(c)] = a
    root = np.array([find(k) for k in keys[:, 0]]) if len(ix) else np.zeros(0, int); return [(ls, P[ls].reshape(-1, 3).min(0), P[ls].reshape(-1, 3).max(0)) for ls in (ix[root == r] for r in np.unique(root))]

def whole(P, c, alpha):
    """a whole body on one texture -> labels: see-through = window, red and orange = lamps, light = paint, dark = plastic. Rust and dirt are drawn too, so every triangle listens to its neighbours"""
    hi, lo = c.max(1), c.min(1); lum = c @ [.3, .59, .11]; sat = (hi - lo) / np.maximum(hi, .02); red = (sat > .5) & (hi > .35) & (c[:, 0] == hi); g = np.where(lum > .4, ID['paint'], ID['clad']); g[red] = np.where(c[red, 1] > .42 * c[red, 0], ID['amber'], ID['tail']); g[alpha < .9] = ID['glass']
    area = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1); keys = np.unique(np.round(P.reshape(-1, 3) / .0015).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1, 3); edge = {}
    for t, k in enumerate(keys):
        for a, b in ((0, 1), (1, 2), (2, 0)): edge.setdefault((min(k[a], k[b]), max(k[a], k[b])), []).append(t)
    near = [[] for _ in g]
    for l in edge.values():
        for t in l: near[t] += [o for o in l if o != t]
    for _ in range(3):
        old = g.copy()
        for t in range(len(g)):
            if old[t] not in (ID['paint'], ID['clad']): continue
            v = {ID['paint']: 0, ID['clad']: 0}; v[old[t]] += area[t] * 1.2
            for o in near[t]:
                if old[o] in v: v[old[o]] += area[o]
            g[t] = max(v, key=v.get)
    print('   whole body', {NAMES[i]: int((g == i).sum()) for i in np.unique(g)}, 'brightness', np.percentile(lum, [5, 25, 50, 75, 95]).round(2), 'alpha', np.percentile(alpha, [5, 25, 50]).round(2))
    return g

def glaze(P, G, sides):
    """side windows glued on from outside, as on a van made into a minibus: [side 1 right -1 left 0 both, z0, z1, y0, y1] -> panes on a black board that follow the wall"""
    bvh = tree(P[G == ID['paint']]); T, L = [], []
    for side, z0, z1, y0, y1 in sides:
        for s in (1, -1) if side == 0 else (side,):
            rows = [(y0, .07), (y0 + .02, .025), (y0 + .07, 0), ((y0 + y1) / 2, 0), (y1 - .07, 0), (y1 - .02, .025), (y1, .07)]; x = []
            for y, _ in rows: x.append(max([abs(h[0].x) for h in (bvh.ray_cast(Vector((s * 3, y, z)), Vector((-s, 0, 0)), 2.5) for z in np.linspace(z0, z1, 9)) if h[0]] or [0]))
            for off, lab in ((.004, 'blk'), (.009, 'dark')):
                q = [[((x[i] + off) * s, y, z0 + e), ((x[i] + off) * s, y, z1 - e)] for i, (y, e) in enumerate(rows)]
                for a, b in zip(q, q[1:]):
                    for t in ((a[0], b[0], b[1]), (a[0], b[1], a[1])): T.append(t if s > 0 else t[::-1]); L.append(ID[lab])
                if lab == 'blk': # its edge, down to the wall
                    ring = [r[0] for r in q] + [r[1] for r in q[::-1]]
                    for a, b in zip(ring, ring[1:] + ring[:1]):
                        c, d = ((p[0] - s * .035, p[1], p[2]) for p in (a, b))
                        for t in ((a, c, d), (a, d, b)): T.append(t if s > 0 else t[::-1]); L.append(ID[lab])
    T = np.array(T, float); F = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); F /= np.linalg.norm(F, axis=1, keepdims=True); return T, np.repeat(F[:, None], 3, 1), np.array(L)

def decal(P, N, U, corners, off=.004):
    """a transparent sticker with something small drawn on it: only what lies inside the corners (convex, in the texture, 0..1) is kept, lifted a little off the paint"""
    q = np.array(corners, float); q = q if (q[:, 0] * np.roll(q[:, 1], -1) - np.roll(q[:, 0], -1) * q[:, 1]).sum() > 0 else q[::-1]; T, M = [], []
    for p, n, u in zip(P, N, U):
        poly = [np.concatenate(v) for v in zip(p, n, u)]
        for a, b in zip(q, np.roll(q, -1, 0)):
            side = [(b[0] - a[0]) * (v[7] - a[1]) - (b[1] - a[1]) * (v[6] - a[0]) for v in poly]; cut = []
            for i, v in enumerate(poly):
                j = (i + 1) % len(poly)
                if side[i] >= 0: cut.append(v)
                if (side[i] >= 0) != (side[j] >= 0): cut.append(v + (poly[j] - v) * side[i] / (side[i] - side[j]))
            poly = cut
            if not poly: break
        for i in range(1, len(poly) - 1): t = np.array([poly[0], poly[i], poly[i + 1]]); m = t[:, 3:6] / np.linalg.norm(t[:, 3:6], axis=1, keepdims=True); T.append(t[:, :3] + m * off); M.append(m)
    return np.array(T).reshape(-1, 3, 3), np.array(M).reshape(-1, 3, 3)

def cap(P, r):
    """a plain, slightly domed hub cap of radius r over whatever is in the middle of the wheel (x points outwards)"""
    q = P.reshape(-1, 3); x = q[np.hypot(q[:, 1], q[:, 2]) < r * 1.15][:, 0].max() + .001; a = np.arange(17) * math.tau / 16; T, N = [], []; ring = lambda f, h: (np.stack([np.full(17, x + h), np.cos(a) * r * f, np.sin(a) * r * f], 1)); nor = lambda t: (lambda v: v / np.linalg.norm(v, axis=1, keepdims=True))(np.stack([np.ones(17), np.cos(a) * t, np.sin(a) * t], 1))
    L = [(ring(1, -.025), nor(9)), (ring(1, 0), nor(1)), (ring(.8, .004), nor(.25)), (ring(.02, .006), nor(0))]
    for (p, m), (q, n) in zip(L, L[1:]):
        for i in range(16): T += [(p[i], p[i + 1], q[i + 1]), (p[i], q[i + 1], q[i])]; N += [(m[i], m[i + 1], n[i + 1]), (m[i], n[i + 1], n[i])]
    T, N = np.array(T), np.array(N); F = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); f = np.einsum('nj,nj->n', F, N[:, 0]) < 0; T[f] = T[f][:, ::-1]; N[f] = N[f][:, ::-1]; return T, N, x

def bridge(P, x0, x1, y0, y1):
    """a slat of the grille that stopped at an emblem goes on across the gap: its outline as seen from the front at x0 and at x1, swept from one to the other with the bend it has beside the gap"""
    bvh = tree(P); ys = np.linspace(y0, y1, max(5, round((y1 - y0) / .005) + 1)); look = lambda x: np.array([(lambda h: h.z if h else np.nan)(bvh.ray_cast(Vector((x, y, -9)), Vector((0, 0, 1)), 20)[0]) for y in ys]); a, b = look(x0), look(x1)
    if np.isnan(a).any() or np.isnan(b).any(): raise ValueError(f'no slat at {x0} or {x1}, y {y0}..{y1}')
    slope = np.nanmedian(np.concatenate([a - look(x0 - .04), b - look(x1 + .04)])) / .04; half = (x1 - x0) / 2; ts = np.linspace(-1, 1, 9); Z = np.array([a + (b - a) * (t + 1) / 2 + slope * half / 2 * (1 - t * t) for t in ts]); ys = np.concatenate([[y0], ys, [y1]]); Z = np.concatenate([Z[:, :1] + .03, Z, Z[:, -1:] + .03], 1)
    Q = np.stack([np.repeat((x0 + (ts + 1) * half)[:, None], len(ys), 1), np.repeat(ys[None], len(ts), 0), Z], -1); V = np.cross(Q[:, 1:] - Q[:, :-1], np.gradient(Q, axis=0)[:, 1:]); V /= np.maximum(np.linalg.norm(V, axis=2, keepdims=True), 1e-12); T, N = [], []
    def soft(i, j, o): # the normal of strip j, shared with its neighbour o only where the two bend less than 60 degrees
        n = V[i, j] + (V[i, o] if 0 <= o < V.shape[1] and V[i, j] @ V[i, o] > .5 else 0); return n / np.linalg.norm(n)
    for i in range(len(ts) - 1):
        for j in range(len(ys) - 1):
            for (p, q, r, s), B in (((Q[i, j], Q[i, j + 1], Q[i + 1, j + 1], Q[i + 1, j]), T), ((soft(i, j, j - 1), soft(i, j, j + 1), soft(i + 1, j, j + 1), soft(i + 1, j, j - 1)), N)): B += [(p, q, r), (p, r, s)]
    return np.array(T), np.array(N)

def run(kind):
    K = MODELS[kind]; P, N, U, M, names = load(K); keep = np.ones(len(P), bool); G = np.full(len(P), -1, np.int32); cabinHint = np.zeros(len(P), bool); rules = [[f'/{n}/', n] for n in NAMES] if K['materials'] == 'labels' else MODELS['_sets'][K['materials']] if isinstance(K['materials'], str) else K['materials']; boards, gone = [], []; todo = []; plates = np.zeros(len(P), bool)
    for i, nm in enumerate(names):
        t = M == i; hit = next((r for r in rules if re.search(r[0], nm)), None)
        if not hit: print('   no rule for', nm, int(t.sum())); keep[t] = False; continue
        if hit[1] == 'plate': plates |= t; keep[t] = False
        elif hit[1] == 'drop': keep[t] = False
        elif hit[1] in ID: G[t] = ID[hit[1]]
        else: todo.append((t, hit))
    lo, hi = P[keep].reshape(-1, 3).min(0), P[keep].reshape(-1, 3).max(0); sc = K['L'] / (hi[2] - lo[2]); S = np.array(K.get('stretch', [1, 1, 1])) * sc; P = (P - [(lo[0] + hi[0]) / 2 + K.get('shift', 0), lo[1], (lo[2] + hi[2]) / 2]) * S; print(kind, 'scale', round(float(sc), 4), 'size W H L', ((hi - lo) * S).round(3), 'triangles', len(P))
    # colours from textures
    C = P.mean(1)
    for t, hit in todo:
        d = image(hit[2]); o = image(hit[3]) if len(hit) > 3 and hit[3] else None; h, w = d.shape[:2]; ix = np.nonzero(t)[0]
        W3 = np.array([[1 / 3] * 3, [.6, .2, .2], [.2, .6, .2], [.2, .2, .6]]); q = np.einsum('kc,ncd->nkd', W3, U[ix]); smp = lambda a: a[np.floor(q[..., 1] * a.shape[0]).astype(int) % a.shape[0], np.floor(q[..., 0] * a.shape[1]).astype(int) % a.shape[1], :3].mean(1); cd = smp(d); me = smp(o)[:, 2] if o is not None else np.zeros(len(ix))
        for a, i in enumerate(ix): G[i] = -2; todo_col[(kind, int(i))] = (cd[a], me[a], hit[1])
        if hit[1] == 'whole': G[ix] = whole(P[ix], cd, d[np.floor(q[..., 1] * h).astype(int) % h, np.floor(q[..., 0] * w).astype(int) % w, 3].mean(1))
    # wheels
    C = P.mean(1); V = P[keep].reshape(-1, 3); axles = []; oval = S[2] / S[1] # a stretched model has oval wheels: they are made round again
    low = V[(V[:, 1] < .05) & (V[:, 0] > .3)]; zs = np.sort(low[:, 2]); cuts = np.nonzero(np.diff(zs) > .35)[0]; groups = np.split(zs, cuts + 1)
    for g in groups:
        zc = (g[0] + g[-1]) / 2; w = V[(np.abs(V[:, 2] - zc) < .7) & (V[:, 1] < .09) & (V[:, 1] > .025) & (V[:, 0] > .3)]; R = np.median([((w[:, 2][(np.abs(w[:, 1] - h) < .006)] - zc) ** 2).max() / (2 * h) + h / 2 for h in np.arange(.03, .085, .004) if (np.abs(w[:, 1] - h) < .006).any()] or [0]); ty = P[keep & (G == ID['tyre']) & (np.abs(C[:, 2] - zc) < .55)]
        if len(ty): R = ty[..., 1].max() / 2; zc = (ty[..., 2].min() + ty[..., 2].max()) / 2
        else: # no tyre material: the tyre is the loose piece that stands on the ground and is as long as it is high
            for ls, p0, p1 in sorted(pieces(P, np.nonzero(keep & (np.abs(C[:, 2] - zc) < .6) & (C[:, 0] > .3) & (C[:, 1] < 1))[0]), key=lambda t: -len(t[0])):
                if p0[1] < .03 and p1[1] > .5 and abs((p1[2] - p0[2]) / oval / p1[1] - 1) < .06: R = p1[1] / 2; zc = (p0[2] + p1[2]) / 2; break
        axles.append((float(zc), float(R)))
    print('   axles found', [(round(a, 3), round(b, 3)) for a, b in axles])
    if K.get('R'): axles = [(z, K['R']) for z, _ in axles]
    if K.get('axles'): axles = [(z, K['R']) for z in K['axles']]
    R = K.get('R') or float(np.mean([a[1] for a in axles])); wh = np.zeros(len(P), bool); xin = K.get('wheelIn', .56)
    one_side = np.abs(np.sign(P[..., 0]).sum(1)) == 3 # an axle from side to side is not a wheel
    for zc, _ in axles:
        r = np.hypot(P[..., 1] - R, (P[..., 2] - zc) / oval).max(1); wh |= (r < R + .015) & (np.abs(P[..., 0]).min(1) > xin) & one_side & keep & (G != ID['paint'])
    zc = axles[K.get('wheelFrom', 0)][0]; side = K.get('wheelSide', 1); one = wh & (np.hypot(P[..., 1] - R, (P[..., 2] - zc) / oval).max(1) < R + .015) & (C[:, 0] * side > 0); X = np.abs(P[one][..., 0]); wide = np.hypot(P[one][..., 1] - R, (P[one][..., 2] - zc) / oval) > R * .95; x0, x1 = X[wide].min(), X[wide].max(); wx = float((x0 + x1) / 2)
    if os.environ.get('PIECES'): # PIECES=1: only list the loose pieces round every wheel on the +x side, nothing is written
        for z, _ in axles:
            for ls, p0, p1 in sorted(pieces(P, np.nonzero(keep & (np.abs(C[:, 2] - z) < .5) & (C[:, 0] > .3) & (C[:, 1] < R * 2.6))[0]), key=lambda t: -len(t[0])):
                if len(ls) > 3: print('   piece at', round(z, 3), 'triangles', len(ls), names[M[ls[0]]].split('/')[1], 'taken', int(wh[ls].sum()), 'x', p0[0].round(3), p1[0].round(3), 'y', p0[1].round(3), p1[1].round(3), 'z', (p0[2] - z).round(3), (p1[2] - z).round(3))
        return
    # panes that belong to a lamp, by place: [label it has, label it gets, x0,x1, y0,y1, z0,z1] (x without its sign), before the light is let in
    def places(rules, on):
        for old, new, xa, xb, ya, yb, za, zb in rules:
            t = (np.abs(C[:, 0]) >= xa) & (np.abs(C[:, 0]) <= xb) & (C[:, 1] >= ya) & (C[:, 1] <= yb) & (C[:, 2] >= za) & (C[:, 2] <= zb) & on
            if old != '*': t &= np.isin(G, [ID[o] for o in old.split('|')])
            if new == 'drop': on[t] = False
            else: G[t] = ID[new]
    places(K.get('panes', []), keep)
    for x0_, x1_, y0_, y1_, z0_, z1_ in K.get('emblems', []): # every loose piece that lies wholly in the box goes, before it can hide what is behind it
        a, b = np.array([x0_, y0_, z0_]), np.array([x1_, y1_, z1_]); n = 0
        for ls, p0, p1 in pieces(P, np.nonzero(keep & (C > a - .1).all(1) & (C < b + .1).all(1))[0]):
            if (p0 >= a).all() and (p1 <= b).all(): keep[ls] = False; n += len(ls)
        print('   emblem', n, 'triangles')
    # what can be seen; lamps and panes do not hide anything
    def resolve(sel, cabin):
        for i in np.nonzero(sel & (G == -2))[0]:
            c, m, how = todo_col[(kind, int(i))]
            if how == 'wheel': G[i] = ID['tyre' if max(c) < .13 and m < .5 else 'rimk' if max(c) < .2 else 'rimd' if max(c) < .45 else 'rim'] if wh[i] else ID[pick(c, m, C[i, 1], C[i, 2], bool(cabin[i]))]
            else: G[i] = ID[pick(c, m, C[i, 1], C[i, 2], bool(cabin[i]))]
    body = keep & ~wh; isG = np.isin(G, GLASS); solid = body & ~isG; D = dirs(); allw = keep & ~isG
    full = tree(P[allw | (isG & (G != ID['lens']) & keep)]); opaque = tree(P[allw]); ix = np.nonzero(solid)[0]; a = seen(P[ix], full, D); ext = a.max(1) > 0; b = seen(P[ix[~ext]], opaque, D) if (~ext).any() else np.zeros((0, 2), int)
    cab = np.zeros(len(P), bool); cab[ix[~ext]] = True; vis = np.zeros((len(P), 2), np.int32); vis[ix[ext]] = a[ext]; vis[ix[~ext]] = b; use = np.zeros(len(P), bool); use[ix] = vis[ix].sum(1) > 0
    # panes: the outer skin of the glass only, turned outwards
    gi = np.nonzero(isG & keep & ~wh)[0]; ga = seen(P[gi], tree(P[keep & ~wh]), D, .004); use[gi] = ga.max(1) > 0; vis[gi] = ga
    if K.get('sure'): # a model made for the game: it faces the way it was made, and a triangle that is hidden goes only when nothing it touches can be seen, or else the edges of the parts that lie on others turn into saws
        t = body & keep & (G >= 0); _, v = np.unique(np.round(P.reshape(-1, 3) * 1e4).astype(np.int64), axis=0, return_inverse=True); v = v.reshape(-1, 3); shown = np.zeros(v.max() + 1, bool); shown[v[use & t]] = True; cab = t & np.array([n.startswith('in') for n in NAMES])[G]; use = t & (cab | shown[v].any(1)); vis[t] = 40, 0
    fl = use & (vis[:, 1] > vis[:, 0]) & (vis[:, 0] <= vis[:, 1] * K.get('flip', .34)); P[fl] = P[fl][:, ::-1]; N[fl] = N[fl][:, ::-1]; U[fl] = U[fl][:, ::-1]
    F = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); bad = (np.einsum('nj,nkj->nk', F, N) < 0); N[bad] *= -1
    resolve(use, cab); resolve(wh, np.zeros(len(P), bool)); inlab = np.array([n.startswith('in') for n in NAMES]); back = [ID[n] for n in ('clad', 'clad2', 'grey', 'light', 'white', 'blk', 'paint')]
    for i in np.nonzero(use & cab)[0]:
        if G[i] in back and names[M[i]].split('/')[1] not in K.get('notCabin', []): G[i] = ID['in0' if G[i] != ID['light'] else 'in2']
    # what sticks out at the sides at the height of the windows is a mirror: a knock takes it off (src/car-damage.js)
    q0 = P[use].reshape(-1, 3); hb = q0[:, 1].max(); w0 = float(np.percentile(np.abs(P[use & (G == ID['paint']) & (C[:, 1] < hb * .5)][..., 0]), 99.5)); t = use & (np.abs(P[..., 0]).min(1) > w0 - .02) & (C[:, 1] > hb * .45) & (C[:, 2] < 0)
    rear = P[use & (G == ID['paint']) & (C[:, 2] > 0)].reshape(-1, 3); wall = np.array([max([0, *np.abs(rear[np.abs(rear[:, 1] - h) < .12][:, 0])]) for h in np.arange(0, hb + .1, .05)]); t &= np.abs(P[..., 0]).min(1) > wall[np.clip((C[:, 1] / .05).round().astype(int), 0, len(wall) - 1)] + .008 # the wall of a bus is as wide up there, and it is no mirror
    G[t & (G == ID['paint'])] = ID['mirrorp']; G[t & np.isin(G, [ID[n] for n in ('clad', 'clad2', 'blk', 'grey', 'light', 'white', 'chrome', 'satin', 'dsteel', 'steel')])] = ID['mirror']
    lost = use & np.array([LABELS[NAMES[g]][0] == 'wheel' if g >= 0 else False for g in G]); G[lost] = ID['blk'] # rim colours exist only on wheels
    # badges and names of the makers: small loose pieces in the middle of the nose and the tail, and small bright ones anywhere on the tail. Loose dark boards there held the plate
    zf, zb = q0[:, 2].min(), q0[:, 2].max(); nb = K.get('badges', {})
    for ls, p0, p1 in pieces(P, np.nonzero(use & ~cab & ~np.isin(G, [ID[n] for n in ('paint', 'mirrorp', 'mirror', 'glassm', 'glass', 'dark', 'lens', 'tail', 'beam', 'amber', 'rev', 'fog', 'lamp', 'lampd')]))[0]):
        sz = p1 - p0; mid = (p0 + p1) / 2; front = mid[2] < 0; deep = p0[2] - zf if front else zb - p1[2]; metal = np.isin(G[ls], [ID[n] for n in ('chrome', 'satin', 'steel', 'white', 'light', 'dsteel')]).mean() > .5
        if mid[1] < hb * .2 or deep > (.55 if front else .5) or (front and mid[1] > hb * .66): continue
        if abs(mid[0]) < .03 and .38 < sz[0] < .66 and .08 < sz[1] < .22 and not metal: print('   plate board', 'front' if front else 'rear', 'y', round(float(mid[1]), 3), sz.round(3)); boards.append((int(front), float(mid[1]), float(p0[2] if front else p1[2]), float(sz[2]))); continue
        if front and any(a <= mid[1] <= b for a, b in K.get('names', [])) and sz[0] < .16 and sz[1] < .09: use[ls] = False; continue
        small = metal and abs(mid[0]) < .03 and sz[0] < .36 and sz[1] < .14 and front and mid[1] > hb * .35 or abs(mid[0]) < .19 and sz[0] < .3 and .02 < sz[1] < .2 and mid[1] > hb * .28 or metal and not front and abs(mid[0]) < .75 and sz[0] < .2 and sz[1] < .09 and mid[1] > hb * .38
        if small and nb is not None and not any(a <= mid[1] <= b for a, b in nb.get('keep', [])): use[ls] = False; gone.append((len(ls), [round(float(v), 2) for v in (*mid, *sz[:2])]))
    if gone: print('   badges', len(gone), gone[:8])
    places(K.get('places', []), use); glued = []
    for old, new, xa, xb, ya, yb, za, zb, corners in K.get('decals', []): # like places, but only the drawn part of the sticker stays
        c = np.abs(C); t = use & np.isin(G, [ID[o] for o in old.split('|')]) & (c[:, 0] >= xa) & (c[:, 0] <= xb) & (C[:, 1] >= ya) & (C[:, 1] <= yb) & (C[:, 2] >= za) & (C[:, 2] <= zb); use[t] = False
        p, n = decal(P[t], N[t], U[t], corners); print('   decal', new, int(t.sum()), 'triangles ->', len(p)); glued.append((p, n, np.full(len(p), ID[new]), np.full(len(p), 40)))
    wp, wn, wg = P[one].copy(), N[one].copy(), G[one].copy(); wp -= [wx * side, R, zc]; wp[..., 2] /= oval
    far_out = np.hypot(wp[..., 1], wp[..., 2]).mean(1) / R; wg[(wg == ID['rimk']) & (far_out > .77) | np.isin(wg, [ID['rim'], ID['rimd']]) & (far_out > .8)] = ID['tyre'] # this far out it is rubber, whatever the texture looks like
    if side < 0: wp[..., 0] *= -1; wn[..., 0] *= -1; wp = wp[:, ::-1]; wn = wn[:, ::-1]
    for i, g in enumerate(wg):
        if LABELS[NAMES[g]][0] != 'wheel': wg[i] = ID['tyre' if np.hypot(*wp[i].mean(0)[1:]) > R * .72 else {'chrome': 'rim', 'satin': 'rim', 'white': 'rim', 'light': 'rim', 'steel': 'rimd', 'grey': 'rimd', 'dsteel': 'rimk', 'clad2': 'rimk'}.get(NAMES[g], 'hole')]
    if K.get('rubber'): wg[(far_out > K['rubber']) & np.isin(wg, [ID['rimk'], ID['rimd']]) | (far_out > K['rubber'] + .03) & (wg == ID['rim'])] = ID['tyre'] # the wall of the tyre begins here; the texture alone gives ragged patches of rim colour
    if K.get('hubSign'): # the sign on the hub: every loose piece that lies wholly inside this part of the radius
        stay = np.ones(len(wp), bool)
        for ls, p0, p1 in pieces(wp, np.nonzero(far_out < K['hubSign'] * 1.5)[0]):
            if np.hypot(wp[ls][..., 1], wp[ls][..., 2]).max() < K['hubSign'] * R: stay[ls] = False
        print('   hub sign', int((~stay).sum()), 'triangles'); wp, wn, wg = wp[stay], wn[stay], wg[stay]
    if K.get('cap'): a, b, c = cap(wp, K['cap'][0] * R); wp, wn, wg = np.concatenate([wp, a]), np.concatenate([wn, b]), np.append(wg, [ID[K['cap'][1]]] * len(a))
    DW = dirs(60, -1); DW = DW[DW[:, 0] > -.15]; ws = seen(wp, tree(wp), DW); wf = ws[:, 1] > ws[:, 0]; wp[wf] = wp[wf][:, ::-1]; wn[wf] = wn[wf][:, ::-1]; F = np.cross(wp[:, 1] - wp[:, 0], wp[:, 2] - wp[:, 0]); bad = (np.einsum('nj,nkj->nk', F, wn) < 0); wn[bad] *= -1; wk = ws.sum(1) > 0
    seenBy = np.minimum(vis.max(1), 255); parts = {n: (P[t], N[t], G[t], seenBy[t]) for n, t in (('ext', use & ~cab), ('cabin', use & cab))}; 
    for g in glued: parts['ext'] = tuple(np.concatenate([a, b.astype(a.dtype)]) for a, b in zip(parts['ext'], g))
    if K.get('glaze'): e = parts['ext']; g = glaze(e[0], e[2], K['glaze']); parts['ext'] = tuple(np.concatenate([a, b.astype(a.dtype)]) for a, b in zip(e, (*g, np.full(len(g[2]), 40))))
    for x0_, x1_, y0_, y1_, l in K.get('bridge', []): e = parts['ext']; g = bridge(e[0][~np.isin(e[2], GLASS)], x0_, x1_, y0_, y1_); k = len(g[0]); parts['ext'] = (np.concatenate([e[0], g[0]]), np.concatenate([e[1], g[1]]), np.append(e[2], [ID[l]] * k), np.append(e[3], [40] * k))
    for x, y, z, w, h, l in K.get('fill', []): # a flat board where a badge has left a hole
        q = np.array([[x + w, y - h, z], [x - w, y - h, z], [x - w, y + h, z], [x + w, y + h, z]]); e = parts['ext']; parts['ext'] = (np.concatenate([e[0], q[[[0, 1, 2], [0, 2, 3]]]]), np.concatenate([e[1], np.tile([0., 0., -1.], (2, 3, 1))]), np.append(e[2], [ID[l]] * 2), np.append(e[3], [40] * 2))
    parts['wheel'] = (wp[wk], wn[wk], wg[wk], np.minimum(ws.max(1), 255)[wk])
    q = P[use].reshape(-1, 3); hw = np.abs(P[use & (G == ID['paint']) & (C[:, 1] < q[:, 1].max() * .5)][..., 0]); cen = lambda ls, z: (lambda t: [round(float(v), 3) for v in (np.abs(C[t][:, 0]).mean(), C[t][:, 1].mean(), P[t][..., 2].min() if z < 0 else P[t][..., 2].max())] if t.any() else None)(use & np.isin(G, [ID[l] for l in ls]) & (C[:, 2] * z > 0))
    meta = {'kind': kind, 'labels': NAMES, 'L': K['L'], 'W': round(float(np.percentile(hw, 99.5)) * 2, 3), 'H': round(float(q[:, 1].max()), 3), 'R': round(R, 4), 'wz': [round(a[0], 4) for a in axles], 'wx': round(wx, 4), 'ww': round(float(x1 - x0), 3), 'lamp': cen(['beam'], -1), 'tail': cen(['tail'], 1)}
    for front in (1, 0): # [front?, height, z, how much it leans]
        t = plates & ((C[:, 2] < 0) == bool(front)) & (np.ptp(P[..., 0], 1) > .1)
        if t.any(): v = P[t].reshape(-1, 3); y0, y1 = v[:, 1].min(), v[:, 1].max(); e = v[:, 2].min() if front else v[:, 2].max(); up, dn = v[v[:, 1] > y1 - .02][:, 2], v[v[:, 1] < y0 + .02][:, 2]; pl = [round(float((y0 + y1) / 2), 3), round(float((up.min() + dn.min()) / 2 - .004 if front else (up.max() + dn.max()) / 2 + .004), 3), round(float(np.clip(math.atan2((up.min() - dn.min()) if front else (up.max() - dn.max()), y1 - y0), -.4, .4)), 3)]
        elif any(b[0] == front for b in boards) and (K.get('plates') or [None, None])[1 - front] is None: b = next(b for b in boards if b[0] == front); pl = [round(b[1], 3), round(b[2] + (-.006 if front else .006), 3), 0]
        elif (K.get('plates') or [None, None])[1 - front] is not None:
            h = K['plates'][1 - front]; b = P[use & (np.abs(C[:, 0]) < .5)].reshape(-1, 3); g = lambda y: (lambda v: float(v.min() if front else v.max()) if len(v) else None)(b[(np.abs(b[:, 1] - y) < .05) & (np.abs(b[:, 0]) < .4)][:, 2]); z = g(h); pl = [h, round(z + (-.012 if front else .012), 3), 0]
        else: continue
        meta.setdefault('plate', []).append([front] + pl)
    from collections import Counter
    for n, p in parts.items(): print('  ', n, len(p[0]), dict(Counter(NAMES[g] for g in p[2]).most_common()))
    blob = b''; meta['parts'] = {}
    for n, (p, nn, g, v) in parts.items(): # corners, normals, label, from how many of 40 directions it is seen
        meta['parts'][n] = len(p); blob += p.astype('<f4').tobytes() + nn.astype('<f4').tobytes() + g.astype(np.uint8).tobytes() + b'\0' * (-len(g) % 4) + v.astype(np.uint8).tobytes() + b'\0' * (-len(g) % 4)
    h = json.dumps(meta).encode(); h += b' ' * (-len(h) % 4); open(f'{out}/src-{kind}.bin', 'wb').write(struct.pack('<I', len(h)) + h + blob); print('  ', {k: v for k, v in meta.items() if k not in ('labels',)})

todo_col = {}
for kind in args[1:] or [k for k in MODELS if not k.startswith('_')]: run(kind)
