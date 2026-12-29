"""Faces that turn their back to somebody outside: the game does not draw backs, so each of these is a hole or a wrong wall.
blender -b -P backs.py -- [detail=2]      casts rays from 40 places round the building (eye height, first floor, drone) and lists part and material of every back it hits first.
bake.py turns them with `turn(k)` before it writes the files."""
import collections, math, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
from kernel import MAT, NAMES


def look(k, nu=190, nv=150, shift=0.):
    """face -> [seen from the front, seen from the back]"""
    V, F, I = [], [], []
    for i, f in enumerate(k.F):
        if MAT[NAMES[f[1]]][0] in (-1, -4): continue  # gold and openwork are drawn from both sides
        p = np.asarray(f[0]); n = len(V); V.extend(map(tuple, p)); F.append(tuple(range(n, n + len(p)))); I.append(i)
    t = BVHTree.FromPolygons(V, F, all_triangles=False); N = []; seen = collections.defaultdict(lambda: [0, 0])
    for i in I:
        p = np.asarray(k.F[i][0]); s = np.zeros(3)
        for j in range(1, len(p) - 1): s += np.cross(p[j] - p[0], p[j + 1] - p[0])
        N.append(s)
    for h, r in ((1.7, 34), (1.7, 52), (9, 45), (24, 60), (40, 70)):
        for q in range(8):
            an = math.pi / 4 * q + (.2 if h < 5 else .5) + shift; c = np.array([-6 + r * math.cos(an) * 1.15, h, r * math.sin(an)]); f = np.array([-6., 13, 0]) - c; f /= np.linalg.norm(f); rt = np.cross(f, (0, 1, 0)); rt /= np.linalg.norm(rt); up = np.cross(rt, f); o = Vector(c)
            for v in np.linspace(-.62, .75, nv):
                for u in np.linspace(-.85, .85, nu):
                    d = f + rt * u + up * v; x = t.ray_cast(o, Vector(d))
                    if x[0] is not None: seen[I[x[2]]][int(np.dot(N[x[2]], d) > 0)] += 1
    return seen


def turn(k):
    """give a back to everything that is really seen from behind (single rays through cracks do not count)"""
    S = look(k, 300, 230); T = look(k, 300, 230, .19); b = 0; twins = set()
    for i in set(S) | set(T):
        x, y = S.get(i, [0, 0])[0] + T.get(i, [0, 0])[0], S.get(i, [0, 0])[1] + T.get(i, [0, 0])[1]
        if not y or MAT[NAMES[k.F[i][1]]][0] < 0: continue
        p, m, c, uv, nr = k.F[i]; f = (p[::-1], m, c, None if uv is None else uv[::-1], None if nr is None else -np.asarray(nr)[::-1])
        if x == 0 or y > 2 and y > .12 * x: twins |= {i, len(k.F)}; k.F.append(f); b += 1
    print('doubled', b, flush=True); return twins


if __name__ == '__main__':
    import build as B
    a = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []; k = B.build(int(a[0]) if a else 2)
    W = turn(k) if len(a) > 1 else set()
    S = look(k, shift=.05 if len(a) > 1 else 0); C = collections.Counter(); ex = {}
    for i, (x, y) in S.items():
        if y and i not in W: m = k.F[i]; key = (m[2], NAMES[m[1]], len(m[0])); C[key] += y; ex.setdefault(key, np.mean(m[0], 0).round(2).tolist())
    print('RAYS on the building', sum(sum(v) for v in S.values()), 'backs seen', sum(C.values()), 'without the doubled')
    for key, n in C.most_common(30): print('BACK', n, key, ex[key])
