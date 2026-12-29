"""Faces that lie in one plane on top of each other: they flicker in the game and are black in Cycles.
blender -b -P overlap.py -- [detail=2]      looks at several points of every face for a second one within half a millimetre"""
import collections, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import build as B
from kernel import NAMES
a = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []; k = B.build(int(a[0]) if a else 2); V, F = [], []
if len(a) > 1: import backs; backs.settle(k)
for f in k.F: p = np.asarray(f[0]); n = len(V); V.extend(map(tuple, p)); F.append(tuple(range(n, n + len(p))))
t = BVHTree.FromPolygons(V, F, all_triangles=False); N = []
for f in k.F:
    p = np.asarray(f[0]); s = sum(np.cross(p[j] - p[0], p[j + 1] - p[0]) for j in range(1, len(p) - 1)); l = np.linalg.norm(s); N.append((s / max(l, 1e-12), l / 2))
C = collections.Counter(); ex = {}; A = collections.Counter()
for i, f in enumerate(k.F):
    if N[i][1] < 2e-4: continue
    p = np.asarray(f[0]); c = p.mean(0); hit = set()
    for q in [c] + [c * .3 + v * .7 for v in p]:
        for co, no, j, d in t.find_nearest_range(Vector(q), .0005):
            if j > i and N[j][1] > 2e-4 and np.dot(N[i][0], N[j][0]) > .9995: hit.add(j)
    for j in hit: g = k.F[j]; key = (f[2], NAMES[f[1]], g[2], NAMES[g[1]]); C[key] += 1; A[key] += min(N[i][1], N[j][1]); ex.setdefault(key, c.round(2).tolist())
print('OVERLAP pairs', sum(C.values()))
for key, n in sorted(C.items(), key=lambda z: -A[z[0]])[:40]: print('OVERLAP', n, round(A[key], 2), 'm2', key, ex[key])
