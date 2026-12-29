"""The Ascension Cathedral, outside, from measured sizes (README.md, table). build(D) with D = 2 near or 1 middle gives a K full of faces.
Heights are over the ground at the west plinth; the church floor lies at 1.56. South and north side share one plan, seen from outside."""
import math, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kernel import K, PI, MID, MAT, NAMES
from lace import CELLS

FL = 1.56; OV = .667
SX, SZ, G0 = .003574845145407524, .03175190167763893, .031
A0 = math.radians(4.976)


def gnd(x, z):
    X = 2.594 + x * math.cos(A0) + z * math.sin(A0); Z = 1.607 - x * math.sin(A0) + z * math.cos(A0); return X * SX + Z * SZ - G0


def lace(k, cell, x0, y0, x1, y1, z=0, mat='lacew'):
    u0, v0, u1, v1 = CELLS[cell]; k.rect(mat, x0, y0, x1, y1, z, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


def run(k, cell, l, y, h, step, mat='lacew', z=0):
    n = max(1, round(l / step)); w = l / n
    for i in range(n): lace(k, cell, -l / 2 + i * w, y, -l / 2 + (i + 1) * w, y + h, z, mat)


def along(k, pts, cell, h, step, mat='lacew'):
    """openwork along points (x, y, z) in the world"""
    for a, b in zip(pts, pts[1:]):
        a, b = np.array(a, float), np.array(b, float); n = max(1, round(np.linalg.norm(b - a) / step)); u0, v0, u1, v1 = CELLS[cell]
        for i in range(n): p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n; k.quad(mat, p, q, q + (0, h, 0), p + (0, h, 0), [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


# ---------------------------------------------------------------- mouldings
CP = [(0, 0), (.07, 0), (.07, .36), (.10, .36), (.10, .59), (.21, .59), (.23, .63), (.40, .63), (.40, .70), (.53, .755), (.53, .79), (.535, .80), (.55, .88), (.58, .97), (.63, 1.02), (.667, 1.03), (.667, 1.09), (0, 1.13)]
CM = ['white', 'white', 'gap', 'gap', 'white', 'white', 'white', 'red', 'blue', 'blue', 'white', 'white', 'white', 'white', 'G', 'G', 'G']


def cornice(k, path, top, su=1, so=1, closed=False, plan=True, z=0, cap='green', frieze=1, step=.18, ends=False, blue=False):
    """white frieze, teeth, red and thin blue shelf, white crown, sheet metal edge; `top` = upper edge of the gutter"""
    y0 = (top - 1.09 * su) if plan else top; f = .36 * (1 - frieze)
    prof = [(o * so, (max(u, f) if u <= .36 else u) * su) for o, u in CP]; mats = [cap if m == 'G' else m for m in CM]; mats[9] = 'blue' if blue else 'white'
    if k.D < 2: keep = [0, 1, 2, 4, 5, 7, 8, 10, 11, 13, 15, 16, 17]; mats = ['white', 'white', 'gap', 'gap', 'white', 'red', 'blue', 'white', 'white', 'white', cap, cap]; prof = [prof[i] for i in keep]
    if not plan: prof = [(.021, -.06 * su), (.021, f * su)] + prof; mats = ['yellow', 'white'] + mats
    if plan: k.sweep(path, prof, mats, closed, True, z=y0); k.teeth(path, .10 * so, .19 * so, .385 * su, .58 * su, step, step * .76, closed=closed, plan=True, z=y0)
    else: k.sweep(path, prof, mats, closed, False, z=z, caps=ends); k.teeth(path, .10 * so, .19 * so, .385 * su, .58 * su, step, step * .76, z=z)
    if plan and top > 3:
        P = path + [path[0]] if closed else path
        for a, b in zip(P, P[1:]): k.drips.append((k.comp, (a[0], y0, a[1]), (b[0], y0, b[1]), 1.0))


def plinth(k, path):
    k.sweep(path, [(.16, -1.7), (.16, .76), (.22, .76), (.22, .97), (.17, .97), (.17, 1.10), (.24, 1.10), (.26, 1.27), (.32, 1.28), (.32, 1.32), (.02, 1.45), (0, 1.45)], ['plinth', 'white', 'white', 'plinth', 'plinth', 'white', 'white', 'teal', 'teal', 'teal', 'teal'], False, True)


def frame(k, x0, y0, x1, y1, z, t=.07, d=.04, mat='white'):
    for a, b, c, e in ((x0, y0, x1, y0 + t), (x0, y1 - t, x1, y1), (x0, y0 + t, x0 + t, y1 - t), (x1 - t, y0 + t, x1, y1 - t)): k.box(mat, a, b, z, c, e, z + d, 'b' if k.D > 1 else 'btdlr')


def band(k, path, w, z0, z1, mat='white', closed=False):
    """raised band with mitred corners in the wall plane; the path is its lower edge from left to right"""
    k.sweep(path, [(z0, 0), (z1, 0), (z1, w), (z0, w)], [mat] * 3, closed, False, caps=False)


def loop(k, P, w, z0, z1, mat='white'):
    """closed frame of a polygon given against the clock, the band lies inside"""
    band(k, P, w, z0, z1, mat, True)


def prism(k, mat, P, z0, z1):
    """block with an outline in the wall plane, against the clock"""
    n = len(P); k.poly(mat, P, z1); k.add([(x, y, z) for z in (z1, z0) for x, y in P], [((i + 1) % n, i, i + n, (i + 1) % n + n) for i in range(n)], mat)


def pil(k, x, w, y0, y1, low=True, d=.16, neck=True, drain=0, foot='white', head='shade'):
    """pilaster: yellow foot block with a frame (lower storey) or white block, green ledge, shaft, neck block with a frame, capital with a green top"""
    a, b = x - w / 2, x + w / 2; e = .06
    if low:
        k.box('yellow', a - e, y0 - .1, 0, b + e, y0 + .62, d + .07); frame(k, a + .06, y0 + .09, b - .06, y0 + .53, d + .07, .08); frame(k, a + .16, y0 + .19, b - .16, y0 + .43, d + .07, .03, .025); y = y0 + .62
    else: k.box(foot, a - e, y0 - 1.0, 0, b + e, y0 + .55, d + .08); y = y0 + .55
    k.sweep([(a - e, 0), (a - e, d + .07), (b + e, d + .07), (b + e, 0)], [(0, 0), (.06, 0), (.06, .05), (-.05, .10)], ['green'] * 3, False, True, False, y)
    if low:
        for i, h in enumerate((.12, .12)): k.box('white', a - .05 + i * .025, y + .05 + i * .12, 0, b + .05 - i * .025, y + .05 + (i + 1) * .12, d + .05 - i * .025, 'bd')
    t = y1 - .30; n = t - .62 if neck else t; k.box('white', a, y + .05, 0, b, n, d, 'btd')
    if neck:
        k.box('white', a - .03, n - .09, 0, b + .03, n, d + .03); k.box('yellow', a - .02, n, 0, b + .02, t, d + .02, 'btd'); m = min(.09, w * .13); frame(k, a + m, n + .08, b - m, t - .08, d + .02, .07)
    k.sweep([(a, 0), (a, d), (b, d), (b, 0)], [(.02, 0), (.05, 0), (.05, .1), (.12, .16), (.12, .27), (.16, .27), (.16, .30), (0, .33)], ['white', 'white', 'white', 'white', head, head, head], False, True, False, t)
    if drain: pipe(k, x + drain, d + .12, y0 - (1.3 if low else .5), y1 + .3, low)


def pipe(k, x, z, y0, y1, foot=True):
    k.rod('pipe', (x, y0 + .2, z), (x, y1 - .35, z), .055, 6); k.rod('pipe', (x, y1 - .35, z), (x, y1 + .05, z + .32), .055, 6)
    if k.D < 2: return
    k.box('white', x - .11, y1 - .02, z + .2, x + .11, y1 + .16, z + .42, '')
    if foot: k.rod('pipe', (x, y0 + .22, z), (x, y0 + .04, z + .22), .055, 6)
    for y in np.arange(y0 + .8, y1 - .5, 1.6): k.box('white', x - .07, y, z - .14, x + .07, y + .035, z + .065, '')


def grid(k, w, h, cols, rows, ops={}, t=.05, z=-.13, d=.07, fil=.035, glass='glass', gz=-.2, edge=.06, cut=True, skip=(), xt=None):
    """sashes: bars between columns and rows (shares, rows from the top), small cut corners in every pane, ops {(column, row): 'X' '/' '\\' 'O'}; origin = middle of the foot"""
    X = [-w / 2 + edge / 2] ; Y = [h - edge / 2]; W, H = w - edge, h - edge
    for c in cols: X.append(X[-1] + W * c / sum(cols))
    for r in rows: Y.append(Y[-1] - H * r / sum(rows))
    e = k.R.normal(0, .006, 2); k.quad(glass, (-w / 2, 0, gz + e[0]), (w / 2, 0, gz + e[1]), (w / 2, h, gz - e[0]), (-w / 2, h, gz - e[1])); near = k.D > 1; z += k.R.uniform(-.012, .012); s = 'b' if near else 'btdlr'
    for i, x in enumerate(X): q = edge if i in (0, len(X) - 1) else t; k.box('white', x - q / 2, 0, z, x + q / 2, (Y[1] if (i, 0) in skip else h), z + d, s if not near else 'btd')
    for i, y in enumerate(Y): q = edge if i in (0, len(Y) - 1) else t; k.box('white', -w / 2, y - q / 2, z, w / 2, y + q / 2, z + d - .004, s if not near else 'blr')
    for c in range(len(cols)):
        for r in range(len(rows)):
            if (c, r) in skip or (c + 1, r) in skip: continue
            a, b, y1, y0 = X[c] + t / 2, X[c + 1] - t / 2, Y[r] - t / 2, Y[r + 1] + t / 2; op = ops.get((c, r), ''); m = z + d - .02
            if 'X' in op or '/' in op: k.bar('white', (a, y0), (b, y1), xt or t * .8, z, m)
            if 'X' in op or '\\' in op: k.bar('white', (a, y1), (b, y0), xt or t * .8, z, m - .003)
            f = min(b - a, y1 - y0) * .3 if 'O' in op else fil
            if (near and cut) or 'O' in op:
                for (x, sx) in ((a, 1), (b, -1)):
                    for (y, sy) in ((y0, 1), (y1, -1)):
                        P = [(x, y, m), (x + sx * f, y, m), (x, y + sy * f, m)]; k.add(P, [(0, 1, 2) if sx * sy > 0 else (0, 2, 1)], 'white')


def reveal(k, w, h, d=.2, mat='white'):
    a, b = -w / 2, w / 2; k.add([(a, 0, 0), (b, 0, 0), (b, h, 0), (a, h, 0), (a, 0, -d), (b, 0, -d), (b, h, -d), (a, h, -d)], [(0, 4, 7, 3), (5, 1, 2, 6), (0, 1, 5, 4), (7, 6, 2, 3)], mat)


def fluted(k, x, w, h, z=.09, cap=True, n=3):
    with k.shy(x): _fluted(k, 0, w, h, z, cap, n)


def _fluted(k, x, w, h, z, cap, n):
    """narrow pilaster beside a window: capital with ochre leaves, two ochre lines, flutes, a small ochre square at the foot"""
    a, b = x - w / 2, x + w / 2; k.box('white', a, 0, 0, b, h, z, 'bd')
    if k.D < 2: k.rect('cap', a, h - .38, b, h, z + .004, UVC); return
    c = min(.40, w * 1.15); k.box('ochre', a, h - .06, z, b, h - .01, z + .025); k.rect('cap', a + .01, h - .06 - c, b - .01, h - .06, z + .012, UVC); y1 = h - .1 - c
    for y in (y1 - .02, y1 - .15): k.box('ochre', a, y, z, b, y + .025, z + .02)
    y1 -= .2; y0 = .36; k.box('ochre', a, y0 - .02, z, b, y0 + .015, z + .02); frame(k, a + .05, .06, b - .05, .06 + min(.24, w - .1), z, .03, .018, 'ochre'); s = (w - .06) / (n + .5)
    for i in range(n + 1): q = a + .03 + i * s; k.box('white', q, y0 + .04, z, q + s * .5, y1, z + .028, 'bd')


UVC = [(.76, .51), (.99, .51), (.99, .99), (.76, .99)]


def hood(k, W, h, p=0, a=.4, f=.2, s=1.0):
    with k.shy(a=1.3): _hood(k, W, h, p, a, f, s)


def _hood(k, W, h, p, a, f, s):
    """window head: board, teeth, crown; p = height of the point in the middle"""
    P = [(-W / 2, 0), (W / 2, 0)] if not p else [(-W / 2, 0), (-a, 0), (0, p), (a, 0), (W / 2, 0)]
    with k.move(0, h + f):
        b = W / 2 - .03; k.poly('white', [(-b, -f), (b, -f), (b, .02)] + [(x, y + .02) for x, y in P[-2:0:-1]] + [(-b, .02)], .11); k.box('white', -b, -f, 0, b, 0, .11, 'bft')
        k.sweep(P, [(.11, 0), (.15, 0), (.15, .03 * s), (.13, .03 * s), (.13, .19 * s), (.20, .19 * s), (.21, .26 * s), (.25, .29 * s), (.30, .38 * s), (.30, .45 * s), (0, .48 * s)], ['white', 'white', 'gap', 'gap', 'white', 'white', 'white', 'white', 'white', 'grey'])
        k.teeth(P, .13, .185, .04 * s, .18 * s, .125, .096)
        if p and k.D > 1:
            for u in (.62, .3): k.bar('shade', (-a * u * 1.3, -f * .55), (0, p * u * .9 - f * .55), .02, .1, .118); k.bar('shade', (0, p * u * .9 - f * .55), (a * u * 1.3, -f * .55), .02, .1, .118)
    k.drips.append((k.comp, k.W([(-W / 2, h, .1)])[0], k.W([(W / 2, h, .1)])[0], .5))


def sill(k, W, n=2, br=True, h=.42, mat='teal', xs=None):
    with k.shy(a=1.3): _sill(k, W, n, br, h, mat, xs)


def _sill(k, W, n, br, h, mat, xs):
    k.sweep([(-W / 2, 0), (W / 2, 0)], [(0, -h), (.10, -h), (.13, -h * .66), (.17, -h * .6), (.20, -h * .2), (.26, -h * .16), (.26, -.02), (.04, .03), (0, .03)], ['white'] * 5 + [mat] * 3)
    if br:
        for x in (xs or [-W / 2 + .3, W / 2 - .3]):
            k.box('white', x - .21, -h - .44, 0, x + .21, -h, .11, 'bt')
            if k.D > 1: k.add([(x - .14, -h - .37, .11), (x + .14, -h - .37, .11), (x + .14, -h - .07, .11), (x - .14, -h - .07, .11), (x, -h - .22, .17)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], 'white')
    k.drips.append((k.comp, k.W([(-W / 2, -h, .1)])[0], k.W([(W / 2, -h, .1)])[0], .8))


R7 = [.10, .19, .10, .19, .10, .19, .10]


def low_window(k, w=1.33, h=2.28, dbl=False, wo=1.02, grille=True):
    """lower storey (photographs 03, 43): panes with cut corners, wrought scrolls behind the glass bars, fluted pilasters, straight head, three brackets"""
    if dbl:
        m = .33; c = (wo + m) / 2
        for s in (-1, 1):
            with k.move(s * c): grid(k, wo, h, [.23, .46, .23], R7); reveal(k, wo, h); (lace(k, 'grille', -wo / 2, 0, wo / 2, h, -.16, 'laces') if grille and k.D > 1 else None)
        k.box('white', -m / 2, -.02, -.02, m / 2, h + .02, .03, 'btd'); fluted(k, 0, m * .8, h, n=2); w = 2 * wo + m
    else: grid(k, w, h, [.22, .46, .46, .22], R7); reveal(k, w, h); k.box('white', -.05, 0, -.13, .05, h, -.03, 'btd'); [lace(k, 'grille', x, 0, x + w / 2, h, -.16, 'laces') for x in (-w / 2, 0) if grille and k.D > 1]
    f = .40; k.box('white', -w / 2 - f - .05, 0, 0, -w / 2, h, .05, 'bd'); k.box('white', w / 2, 0, 0, w / 2 + f + .05, h, .05, 'bd')
    for s in (-1, 1): fluted(k, s * (w / 2 + f / 2 + .02), f - .05, h)
    W = w + 2 * f + .16; hood(k, W, h, f=.18); sill(k, W + .1, xs=[-w / 2 - f / 2, w / 2 + f / 2] + ([0] if dbl else []))


OPS_UP = {(1, 1): '/', (2, 1): '\\', (1, 3): '\\', (2, 3): '/'}
OPS_OCT = {(1, 1): 'O', (1, 3): 'O'}
OPS_MID = {(2, 0): 'X', (1, 2): 'X', (3, 2): 'X', (1, 4): 'X', (3, 4): 'X'}


def up_window(k, w=1.05, h=1.98, kind='diag', wide=False):
    w = 1.2 if kind == 'diag' and not wide else w
    """upper storey (47): pointed head; `wide` = the one in the middle"""
    if wide: w, h = 2.14, 2.73; grid(k, w, h, [.13, .19, .42, .19, .13], [.27, .09, .16, .28, .16, .10], OPS_MID, .06)
    elif kind == 'diag': grid(k, w, h, [.16, .3, .3, .16], [.13, .32, .13, .32, .10], OPS_UP)
    else: grid(k, w, h, [.24, .5, .24], [.09, .36, .09, .36, .09], OPS_OCT)
    reveal(k, w, h); f = .36
    k.box('white', -w / 2 - f, 0, 0, -w / 2, h, .05, 'bd'); k.box('white', w / 2, 0, 0, w / 2 + f, h, .05, 'bd')
    for s in (-1, 1): fluted(k, s * (w / 2 + f / 2), f - .06, h)
    W = w + 2 * f + (.34 if wide else .44); hood(k, W, h, .42 if wide else .50, .78 if wide else .66, .46 if wide else .29); sill(k, W - .1, br=False, h=.42, mat='grey')


# ---------------------------------------------------------------- kokoshniks, domes, heads
def flood(k, x, y, z):
    if k.D < 2: return
    k.box('grey', x - .095, y + .07, z, x + .095, y + .21, z + .09, ''); k.rect('lamp', x - .075, y + .09, x + .075, y + .19, z + .093); k.box('grey', x - .015, y, z + .03, x + .015, y + .07, z + .06, '')


def rays(k, r, deep, kind, D):
    n = 20 if D > 1 else 12; dots = D > 1
    if kind == 'ray':  # drums: blue field with white dots, red rays with a white border, white ring, fan window (main) or red half disc
        big = r > 2; q = 10 if big else 9; e = r * (.85 if big else .80)
        k.annulus('white', r * (.945 if big else .875), r, -.05, .16, n, outer='none'); k.annulus('white', r * .94, r, .1, .21, n, outer='none') if D > 1 else None; k.annulus('cream', r * (.89 if big else .79), r * (.945 if big else .875), -.05, .11, n, inner=True, outer='none'); (k.annulus('white', r * .84, r * .89, -.05, .09, n, outer='none'), [k.bar('shade', (r * .845 * math.cos(a), r * .845 * math.sin(a)), (r * .89 * math.cos(a), r * .89 * math.sin(a)), .02, .08, .094) for a in np.linspace(0, PI, 38)[1:-1]] if D > 1 else None) if big else None; k.disc('blue', e, .02, n)
        ri, ro = (r * .48, r * .79) if big else (r * .40, r * .735); wa = PI / q
        for i in range(q):
            a = PI * (i + .5) / q; u, v = (math.cos(a), math.sin(a)), (-math.sin(a), math.cos(a)); pt = lambda rad, t: (u[0] * rad + v[0] * t, u[1] * rad + v[1] * t); tn = math.tan(wa / 2)
            def tongue(g, z, m):
                c = ro - (ro * tn) + 0; hw = ro * tn * 1.0 - g; P = [pt(ri, -(ri * tn - g * .6)), pt(c, -hw)] + [pt(c + hw * math.sin(t), -hw * math.cos(t)) for t in np.linspace(.35, PI - .35, 6 if D > 1 else 2)] + [pt(c, hw), pt(ri, ri * tn - g * .6)]
                k.ring3(m, [(p[0], p[1], z) for p in P])
            tongue(-.004 * r, .05 + .004 * (i % 2), 'white'); tongue(.033 * r, .075, 'red')
            if dots: b = PI * i / q; [k.disc('white', .017 * r, .035, 6, PI, -PI, r * (.79 if big else .735) * math.cos(b), r * (.79 if big else .735) * math.sin(b))] if i else None
        if D > 1: k.teeth([(e * math.cos(a), e * math.sin(a)) for a in np.linspace(PI, 0, 25)], .02, .07, -.05 * r, 0, .12 * r, .035 * r)
        k.annulus('white', ri * (.74 if big else .82), ri * 1.0, .02, .12, n)
        if big: k.disc('dark', ri * .74, .03, n); [k.bar('white', (0, 0), (ri * .74 * math.cos(a), ri * .74 * math.sin(a)), .035, .03, .08) for a in np.linspace(0, PI, 9)[1:-1]]; k.annulus('white', ri * .40, ri * .46, .03, .085, 10); [k.bar('white', (ri * .43 * math.cos(a), ri * .43 * math.sin(a)), (ri * .74 * math.cos(b), ri * .74 * math.sin(b)), .03, .03, .07) for i in range(8) for a, b in ((PI * i / 8, PI * (i + 1) / 8), (PI * (i + 1) / 8, PI * i / 8))] if D > 1 else None; k.box('white', -ri * .85, 0, .02, ri * .85, .06, .1)
        else: k.annulus('blue', ri * .62, ri * .82, .02, .06, n); k.disc('red', ri * .62, .07, n)
    else:  # bell tower: yellow band, white teeth on grey, blue field, white ring, red half disc
        k.annulus('white', r * .82, r, -.05, .16, n, outer='none')
        if D > 1: k.annulus('white', r * .88, r, .1, .19, n, outer='none'); k.annulus('white', r * .94, r, .1, .22, n, outer='none')
        k.annulus('yellow', r * .67, r * .82, -.05, .10, n, outer='none'); k.annulus('shade', r * .545, r * .67, 0, .05, n, outer='none'); q = 21
        if D > 1:
            for i in range(q): a = PI * (i + .5) / q; b = PI / q * .30; k.add([(R * math.cos(a + t), R * math.sin(a + t), .09) for R, t in ((r * .545, b), (r * .67, b), (r * .67, -b), (r * .545, -b))], [(3, 2, 1, 0)], 'white')
        k.disc('blue', r * .545, .03, n); k.annulus('white', r * .245, r * .315, .03, .08, n); k.disc('red', r * .245, .06, n)


def kokoshnik(k, r, deep, kind, D):
    rays(k, r, deep, kind, D); n = 20 if D > 1 else 12; m = 'lime'
    k.annulus('white', r * .985, r * 1.0, .16, .21, n, outer='none') if D > 1 else None
    A = [PI - PI * i / n for i in range(n + 1)]; R = r * 1.012; P = [(R * math.cos(a), R * math.sin(a), z) for z in (.22, -deep) for a in A]; k.add(P, [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)], m); k.annulus(m, r, R, .16, .22, n, outer='none')
    if D > 1:  # rows of tiles
        for z in np.arange(.22 - .42, -deep, -.42): q = R + .006; k.add([(q * math.cos(a), q * math.sin(a), z + e) for e in (.011, -.011) for a in A], [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)], 'lap')


def spline(P, m):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.linspace(0, d[-1], m); out = []
    T = np.gradient(P, d, axis=0)
    for v in t: i = min(len(d) - 2, np.searchsorted(d, v, 'right') - 1); h = d[i + 1] - d[i]; u = (v - d[i]) / h; out.append((2 * u ** 3 - 3 * u ** 2 + 1) * P[i] + (u ** 3 - 2 * u ** 2 + u) * h * T[i] + (-2 * u ** 3 + 3 * u ** 2) * P[i + 1] + (u ** 3 - u ** 2) * h * T[i + 1])
    return [tuple(p) for p in out]


CU = {'w': ('pw', 0, 0, .5), 'b': ('pb', .5, 0, .5), 'g': ('pg', 0, .5, .5), 'r': ('pr', .5, .5, .25)}  # cells of the sheet with the plates
PUV = lambda c, a, b: (CU[c][1] + CU[c][3] * (.015 + .97 * a), CU[c][2] + CU[c][3] * (.015 + .97 * b))


def plates(k, prof, n, w0, ex, per, cols, rot=0, tip=0, ph=0):
    """rhombs on a faceted body: white ones with a golden ornament between coloured rows (cols from the foot), cut off at the ribs; prof = (distance to the flat side, y)"""
    P = np.array(prof, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; S = d[-1]; N = round(S / per); per = S / N; tn = math.tan(PI / n)
    R = lambda s: np.interp(s, d, P[:, 0]); Y = lambda s: np.interp(s, d, P[:, 1]); wd = lambda s: w0 * (R(s) / P[0, 0]) ** ex
    
    for f in range(n):
        a = rot + 2 * PI * f / n; ov = np.array([math.cos(a), 0, math.sin(a)]); rt = np.array([ov[2], 0, -ov[0]]); at = lambda u, s: ov * R(s) + rt * u + np.array([0, Y(s), 0])
        for b in range(-2 if ph > 0 else 0, 2 * N + 1):
            c = cols[(b // 2) % len(cols)] if b % 2 == 0 else 'w'; s0 = per * b / 2 + ph; q = R(max(0, min(S, s0 - per / 2))) * tn / wd(min(S, max(0, s0))); m = int(math.ceil(q)) + 1
            for j in range(-m, m + 1):
                h = 2 * j + (b % 2)
                for up in (1, -1):
                    s1 = s0 + up * per / 2; lo, hi = (s0, s1) if up > 0 else (s1, s0)
                    if hi <= 1e-6 or lo >= S - 1e-6: continue
                    T = [((h - 1) / 2, s0, 0, .5), ((h + 1) / 2, s0, 1, .5), (h / 2, s1, .5, .5 + up * .5)]
                    if up < 0: T = [T[0], T[2], T[1]]
                    Q = [(v[0] * wd(min(S, max(0, v[1]))), *v[1:]) for v in T]
                    for fn in (lambda v: v[1], lambda v: S - v[1], lambda v: R(min(S, max(0, v[1]))) * tn - v[0], lambda v: R(min(S, max(0, v[1]))) * tn + v[0]):
                        O = []
                        for i in range(len(Q)):
                            A, B = Q[i - 1], Q[i]; fa, fb = fn(A), fn(B)
                            if fa * fb < -1e-12: t = fa / (fa - fb); O.append(tuple(A[z] + (B[z] - A[z]) * t for z in range(4)))
                            if fb >= -1e-9: O.append(B)
                        Q = O
                        if len(Q) < 3: break
                    if len(Q) < 3: continue
                    k.add([at(v[0], v[1]) for v in Q], [tuple(range(len(Q)))], CU[c][0], [PUV(c, v[2], v[3]) for v in Q])


def cross(k, h, w, cell):
    """openwork cross in two leaves with a narrow third one across, so that it does not vanish from the side (42, 73)"""
    for z in (-.022, .022): lace(k, cell, -w / 2, 0, w / 2, h, z, 'lacegold')
    u0, v0, u1, v1 = CELLS[cell]; m = (u0 + u1) / 2; e = (u1 - u0) * .05; k.quad('lacegold', (0, 0, .07), (0, 0, -.07), (0, h * .985, -.045), (0, h * .985, .045), [(m - e, v0), (m + e, v0), (m + e, v1), (m - e, v1)])


def chain(k, p, q, cell, w):
    """two crossed strips between two points"""
    p, q = np.array(p, float), np.array(q, float); d = q - p; d /= np.linalg.norm(d); a = np.cross(d, (1, 0, 0) if abs(d[0]) < .5 else (0, 0, 1)); a /= np.linalg.norm(a); b = np.cross(d, a); u0, v0, u1, v1 = CELLS[cell]
    for u in (a, b): u = u * w / 2; k.quad('lacegold', q - u, q + u, p + u, p - u, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


HEAD = [(.80, 0), (.90, .035), (.97, .10), (1, .20), (.985, .30), (.90, .41), (.72, .53), (.50, .65), (.36, .75), (.30, .84)]


def gilt(k, P, rot, rows, n=8):
    """gilded sheets: two to a side and row, every one a little out of line and a little bulged, dark seams between (42, 48, 73)"""
    P = np.array(P, float); T = np.gradient(P, axis=0); Nr = np.stack([T[:, 1], -T[:, 0]], 1); Nr /= np.linalg.norm(Nr, axis=1)[:, None]; tn = math.tan(PI / n)
    for f in range(n):
        a = rot + 2 * PI * f / n; o, s = np.array([math.cos(a), 0, math.sin(a)]), np.array([math.sin(a), 0, -math.cos(a)]); at = lambda i, u: o * P[i, 0] + s * u * P[i, 0] * tn + np.array([0, P[i, 1], 0])
        for i0, i1 in zip(rows, rows[1:]):
            for c in (-1, 0):
                e = k.R.normal(0, .017, 2).clip(-.035, .035); m = ('gold', 'gold2', 'gold', 'gold3')[k.R.integers(4)]
                def nn(i, u): x = u + .5 if c else u - .5; v = o * Nr[i, 0] + np.array([0, Nr[i, 1], 0]) + s * (x * .13 + e[0]) + np.array([0, 1, 0]) * (e[1] + .05 * ((i - i0) / max(1, i1 - i0) - .5)); return v / np.linalg.norm(v)
                for i in range(i0, i1): Q = [(i, c), (i, c + 1), (i + 1, c + 1), (i + 1, c)]; k.add([at(*q) for q in Q], [(0, 1, 2, 3)], m, nrm=[nn(*q) for q in Q])
        for i in rows[1:-1]: v = np.array([0, .007, 0]); x = o * .003; k.add([at(i, -1) - v + x, at(i, 1) - v + x, at(i, 1) + v + x, at(i, -1) + v + x], [(0, 1, 2, 3)], 'seam')


def head(k, y, r, h, rot=0, big=False, ch=0, cw=0, ballr=0, low=None):
    """gilded head of eight sides from its foot at y up to the ball; then the cross with its chains; low = (radius, height) where the outer chains end"""
    P = [(a * r, y + b * h) for a, b in HEAD]; gilt(k, P, rot, [0, 3, 5, 7, 9]); k.revolve('gold2', [(.92 * r, y - .02), (.98 * r, y + .02), (.80 * r, y + .05)], 8, rot, False); k.ribs('gold', P, 8, .035 * r + .015, .012 * r + .006, rot, .02)
    t = y + .84 * h; k.revolve('gold2', [(.30 * r, t), (.40 * r, t), (.40 * r, t + .03 * h), (.30 * r, t + .05 * h), (.27 * r, t + .10 * h), (.34 * r, t + .10 * h), (.34 * r, t + .13 * h), (.2 * r, t + .16 * h)], 8, rot, False); b = t + .16 * h + ballr * .8; k.ball('gold', 0, b, 0, ballr, 14, 9)
    if ch:
        f = b + ballr * .92; H = ch - f; low = low or (r * .97, y + .40 * h)
        with k.move(0, f, 0, ry=PI / 2): cross(k, H, cw, 'crossA' if big else 'crossB')
        for s in (-1, 1):
            for g in (-1, 1):
                if big: chain(k, (0, f + H * .59, s * cw * .43), (g * low[0] * .45, low[1], s * low[0] * .9), 'chainA', .24); chain(k, (0, f + H * .56, s * cw * .36), (g * .5 * r, y + .52 * h, s * .55 * r), 'chainB', .13)
                else: chain(k, (0, f + H * .62, s * cw * .34), (g * low[0] * .55, low[1], s * low[0] * .83), 'chainB', .13); chain(k, (0, f + H * .40, s * cw * .24), (g * .45 * r, y + .62 * h, s * .40 * r), 'chainB', .11)
    return b


def ngon(r, n=8, rot=0):
    """corners, wound with the outside on the left hand of the path (x, z); r = distance to the side"""
    R = r / math.cos(PI / n); return [(R * math.cos(rot + PI / n - 2 * PI * i / n), R * math.sin(rot + PI / n - 2 * PI * i / n)) for i in range(n)][::1]


def neck(k, y0, y1, r, rt, n=8):
    """red and white lantern under a head, wider at the top; green ledges below"""
    h = y1 - y0
    for a in range(n):
        c = 2 * PI * a / n; w0, w1 = r * math.tan(PI / n), rt * math.tan(PI / n); lean = math.atan2(rt - r, h)
        with k.side(math.degrees(c), 0): k.quad('red', (-w0, y0, r), (w0, y0, r), (w1, y1, rt), (-w1, y1, rt))
        with k.side(math.degrees(c), r, y0), k.move(rx=lean): frame(k, -w0 * .93, h * .10, w0 * .93, h * .93, 0, w0 * .30, .03); k.D > 1 and frame(k, -w0 * .42, h * .22, w0 * .42, h * .82, .0, .02, .015)
    P = ngon(rt); k.sweep(P, [(0, -.02), (.05, 0), (.05, .10), (.09, .10), (.09, .16), (.15, .16), (.18, .30), (.24, .30), (.24, .36), (0, .38)], ['white', 'white', 'shade', 'red', 'red', 'red', 'red', 'red', 'red'], True, True, z=y1); k.teeth(P, .05, .10, .02, .09, .12, .06, 'red', True, True, y1)


def small_drum(k, name, x, z, D):
    k.comp = name; f = 3.35
    with k.move(x, 0, z):
        P = ngon(f); cornice(k, P, 19.74, .74, .72, True, cap='lime', frieze=.15, step=.16, blue=True)
        k.sweep(P, [(.03, 13.95), (.12, 14.08), (.12, 14.14), (0, 14.22)], ['green'] * 3, True, True)
        k.sweep(P, [(0, 15.0), (.05, 15.0), (.05, 15.16), (.13, 15.18), (.13, 15.30), (.17, 15.30), (.17, 15.40), (.20, 15.42), (.20, 15.5), (0, 15.62)], ['shade', 'shade', 'white', 'red', 'red', 'blue', 'blue', 'lime', 'lime'], True, True); k.teeth(P, .05, .11, 15.03, 15.15, .16, .118, closed=True, plan=True)
        k.sweep(P, [(-.16, 19.70), (-.16, 20.2)], ['lime'], True, True)
        for a in range(8):
            with k.side(45 * a, f):
                w = f * math.tan(PI / 8); k.wall('yellow', -w, w, 12.6, 19.3, [(-.575, 15.86, .575, 18.2)]); frame(k, -w + .13, 14.28, w - .13, 14.95, 0, .13, .04)
                with k.move(0, 15.86):
                    grid(k, 1.15, 2.34, [.2, .56, .2], [.17, .13, .33, .13, .20], {(0, 1): 'X', (2, 1): 'X', (0, 3): 'X', (2, 3): 'X'}, fil=.03); reveal(k, 1.15, 2.34); f2 = .38
                    k.box('white', -.575 - f2, -.2, 0, -.575, 2.34, .05, 'bd'); k.box('white', .575, -.2, 0, .575 + f2, 2.34, .05, 'bd')
                    for s in (-1, 1): fluted(k, s * (.575 + f2 / 2), f2 - .06, 2.34)
                    hood(k, 2.1, 2.34, .22, .5, .22, .75)
                with k.move(0, 19.76, -.05): kokoshnik(k, 1.38, 1.5, 'ray', D)
                if D > 1: k.box('grey', -.8, 19.8, .42, .8, 19.85, .48, ''); flood(k, w, 15.58, .1)
        pr = spline([(3.25, 20.0), (3.02, 21.6), (2.55, 22.65), (1.85, 23.7), (1.2, 24.4), (.90, 24.72)], 14 if D > 1 else 8); plates(k, pr, 8, 1.04, .55, .92, 'bgbgb'); k.ribs('ribgold', pr, 8, .19, .05)
        L = ngon(.84); k.sweep(L, [(0, 24.66), (.08, 24.70), (.10, 24.95), (.16, 24.98), (.16, 25.02), (.0, 25.20), (-.12, 25.22), (-.12, 25.42), (-.02, 25.44), (-.02, 25.48), (-.18, 25.60), (-.3, 25.6)], ['ribgold', 'red', 'red', 'lime', 'lime', 'lime', 'white', 'lime', 'lime', 'lime', 'red'], True, True)
        if D > 1:
            for a in range(8):
                with k.side(45 * a, .84 + .10, 24.83):
                    for u in (-.2, .2): k.bar('gold', (u - .05, 0), (u + .05, 0), .03, 0, .02); k.bar('gold', (u, -.05), (u, .05), .03, 0, .02)
                with k.side(45 * a, .72, 25.22): frame(k, -.27, .03, .27, .19, 0, .035, .02, 'red')
        neck(k, 25.6, 26.62, .53, .66); head(k, 27.02, 1.045, 2.86, ch=33.37, cw=1.60, ballr=.22)


def main_drum(k, D):
    k.comp = 'main'; f = 7.0; P = ngon(f); cornice(k, P, 24.2, 1.06, .95, True, cap='lime', frieze=.2, step=.2, blue=True)
    k.sweep(P, [(.05, 15.9), (.05, 16.32), (.17, 16.35), (.17, 16.42), (.02, 16.5)], ['yellow', 'green', 'green', 'green'], True, True)
    k.sweep(P, [(0, 16.82), (.06, 16.82), (.06, 16.98), (.14, 17.0), (.14, 17.12), (.17, 17.12), (.17, 17.18), (.20, 17.18), (.20, 17.28), (.24, 17.3), (.24, 17.36), (0, 17.45)], ['shade', 'shade', 'white', 'red', 'red', 'white', 'white', 'blue', 'blue', 'lime', 'lime'], True, True); k.teeth(P, .06, .12, 16.85, 16.96, .17, .125, closed=True, plan=True)
    k.sweep(P, [(-.16, 24.15), (-.16, 25.2)], ['lime'], True, True); k.sweep(P, [(.02, 23.02), (.07, 23.03), (.07, 23.09), (.055, 23.10), (.055, 23.37), (.02, 23.38)], ['lime', 'blue', 'blue', 'white', 'white'], True, True)
    for a in range(8):
        with k.side(45 * a, f):
            w = f * math.tan(PI / 8); wn = 1.1; hh = 3.28; y = 17.49; k.wall('yellow', -w, w, 14.0, 23.45, [(-1.3, y, -.2, y + hh), (.2, y, 1.3, y + hh)])
            with k.move(0, y):
                for s in (-1, 1):
                    with k.move(s * .75): grid(k, wn, hh, [.2, .56, .2], [.07, .17, .07, .32, .07, .17, .07], {(1, 1): 'O', (1, 3): 'O', (1, 5): 'O'}); reveal(k, wn, hh)
                    k.box('white', min(s * 1.3, s * 1.72), 0, 0, max(s * 1.3, s * 1.72), hh, .05, 'bd'); fluted(k, s * 1.51, .36, hh)
                k.box('white', -.2, 0, 0, .2, hh, .05, 'bd'); fluted(k, 0, .30, hh, n=2); hood(k, 3.56, hh, .62, .86, .30, 1.1)
            for s in (-1, 1):  # corner pilasters: two shafts with a slot, blocks above and below
                a0, a1 = (w - .98, w + .03) if s > 0 else (-w - .03, -w + .98); k.box('white', a0, 16.4, 0, a1, 17.05, .16); k.sweep([(a0, .16), (a1, .16)], [(0, 17.0), (.05, 17.0), (.05, 17.12), (.09, 17.12), (.09, 17.28), (.13, 17.3), (.13, 17.36), (0, 17.42)], ['white', 'red', 'white', 'blue', 'blue', 'lime', 'lime'], False, True)
                k.box('yellow', a0, 17.42, 0, a1, 18.2, .16, 'b'); frame(k, a0 + .12, 17.54, a1 - .12, 18.08, .16, .09); k.box('white', a0 - .04, 18.2, 0, a1 + .02, 18.32, .2); t = (a1 - a0) / 2
                k.box('yellow', a0, 18.32, 0, a1, 21.9, .13, 'btd')
                for i in (0, 1): k.box('white', a0 + i * (t + .05), 18.32, .1, a0 + i * (t + .05) + t - .05, 21.9, .2, 'btd')
                for yy in (18.32, 19.9, 21.72): k.box('white', a0, yy, .1, a1, yy + .16, .195, 'b')
                k.box('yellow', a0 - .02, 21.9, 0, a1 + .02, 22.86, .19, 'b'); frame(k, a0 + .12, 22.02, a1 - .12, 22.72, .19, .09); k.box('red', a0 - .06, 22.86, 0, a1 + .06, 22.97, .25); k.box('lime', a0 - .08, 22.97, 0, a1 + .08, 23.03, .28)
            for s in (-1, 1):  # slanting frames over the window head
                Q = [(s * 1.86, 21.72), (s * .95, 21.72 + .25), (s * .28, 22.52), (s * 1.86, 22.52)]
                loop(k, Q[::-1] if s < 0 else Q, .09, 0, .05) if s > 0 else loop(k, [(-x, y) for x, y in [(-a, b) for a, b in Q]][::-1], .09, 0, .05)
            with k.move(0, 24.22, -.05): kokoshnik(k, 2.73, 2.6, 'ray', D)
            if D > 1: k.box('grey', -1.7, 24.27, .5, 1.7, 24.32, .56, ''); flood(k, w - .3, 17.44, .1)
    q = spline([(6.98, 24.35), (6.70, 25.9), (5.88, 27.7), (5.06, 28.66), (4.23, 29.38), (2.62, 30.66), (2.0, 31.1)], 18 if D > 1 else 10); plates(k, q, 8, 1.0, 0, 1.0, 'bgrbgrbgr', ph=.45); k.ribs('ribgold', q, 8, .22, .07)
    L = ngon(1.98); k.sweep(L, [(0, 31.05), (.10, 31.12), (.16, 31.5), (.12, 31.5), (.12, 31.6), (.2, 31.62), (.2, 31.72), (.24, 31.72), (.26, 32.04), (.22, 32.08), (-1.2, 32.12)], ['ribgold', 'red', 'red', 'white', 'white', 'blue', 'blue', 'white', 'white', 'grey'], True, True)
    for i in range(8):
        with k.side(45 * i, 2.0):
            run(k, 'rail', 2 * 2.05 * math.tan(PI / 8), 32.12, 1.12, .85, 'laceg'); w = 2.02 * math.tan(PI / 8); k.rod('gold', (-w, 32.1, 0), (-w, 33.3, 0), .03, 5); k.rod('gold', (-w, 33.22, 0), (w, 33.22, 0), .03, 5); k.ball('gold', -w, 33.36, 0, .06, 6, 3)
            if D > 1:
                for u in (-.6, -.2, .2, .6): rosette(k, u, 31.32, .13, .07, 'grey')
            if i % 2: flood(k, 0, 33.2, .05)
    neck(k, 32.12, 33.72, .98, 1.05); head(k, 34.12, 1.32, 3.32, big=True, ch=41.09, cw=2.35, ballr=.33)


# ---------------------------------------------------------------- bell tower
def belfry(k, D):
    k.comp = 'tower'; h = 3.56; X = -21.285
    with k.move(X, 0, 0):
        P = [(-h, h), (h, h), (h, -h), (-h, -h)]; k.sweep(P, [(0, 16.02), (.05, 16.02), (.05, 16.12), (.08, 16.12), (.08, 16.30), (.16, 16.30), (.2, 16.45), (.26, 16.48), (.26, 16.54), (0, 16.62)], ['white', 'white', 'gap', 'white', 'white', 'white', 'green', 'green', 'green'], True, True); k.teeth(P, .08, .15, 16.13, 16.28, .24, .165, closed=True, plan=True)
        k.ring3('granite', [(p[0], 16.6, p[1]) for p in ((-h, h), (h, h), (h, -h), (-h, -h))]); k.ring3('dark', [(p[0], 20.6, p[1]) for p in ((-h, -h), (h, -h), (h, h), (-h, h))])
        k.sweep(P, [(.02, 20.42), (.07, 20.42), (.07, 20.70), (0, 20.72)], ['white'] * 3, True, True)
        k.sweep(P, [(0, 20.78), (.05, 20.78), (.05, 20.86), (.08, 20.86), (.08, 21.04), (.18, 21.04), (.24, 21.12), (.28, 21.12), (.28, 21.17), (0, 21.25)], ['white', 'white', 'gap', 'white', 'white', 'white', 'lime', 'lime', 'lime'], True, True); k.teeth(P, .08, .17, 20.87, 21.02, .24, .165, closed=True, plan=True)
        cornice(k, P, 23.87, .9, .5, True, cap='lime', frieze=.05, step=.24, blue=True); k.drips.append((k.comp, (-h, 22.85, h), (h, 22.85, h), 1.2)); k.drips.append((k.comp, (-h, 22.85, -h), (-h, 22.85, h), 1.2))
        for a in range(4):
            with k.side(90 * a, h):
                k.wall('yellow', -h, h, 13.0, 16.1); k.wall('yellow', -h, h, 20.7, 23.35)
                for x0, x1 in ((-3.60, -2.36), (2.36, 3.60)):  # boxes at the corners of the foot, sloping top
                    k.box('yellow', x0, 13.0, 0, x1, 16.02, .34, 't')
                for x0, x1 in ((-h, -2.5), (-1.92, -.84), (.84, 1.92), (2.5, h)):
                    d = .75; k.box('yellow', x0, 16.6, -d, x1, 20.45, 0, 't' + ('l' if x0 < -3 else '') + ('r' if x1 > 3 else '')); k.box('yellow', x0 - (.05 if x0 > -3 else 0), 16.6, 0, x1 + (.05 if x1 < 3 else 0), 17.62, .06, 'bd'); m = .16
                    frame(k, x0 + m, 16.72, x1 - m, 17.42, .06, .07); frame(k, x0 + m, 17.78, x1 - m, 19.5, 0, .08); frame(k, x0 + m, 19.66, x1 - m, 20.26, 0, .08); k.box('white', x0 - .02, 20.3, -.02, x1 + .02, 20.45, .06, '')
                for x0, x1 in ((-2.5, -1.92), (-.84, .84), (1.92, 2.5)):
                    k.box('white', x0, 16.62, -.36, x1, 16.76, -.12, ''); k.box('white', x0, 17.94, -.38, x1, 18.07, -.1, ''); n = max(2, round((x1 - x0) / .21)); lace(k, 'mesh', x0, 18.07, x1, 20.45, -.4, 'lacem')
                    for i in range(n):
                        with k.move(x0 + (i + .5) * (x1 - x0) / n, 16.76, -.24): k.revolve('white', [(.06, 0), (.06, .1), (.035, .14), (.075, .42), (.03, .66), (.03, .8), (.055, .84), (.055, 1.0), (.03, 1.04), (.06, 1.08), (.06, 1.18)] if D > 1 else [(.055, 0), (.055, 1.18)], 6 if D > 1 else 4, 0, True, False)
                for x in (-2.4, 0, 2.4):
                    with k.move(x, 21.22, 0): kokoshnik(k, 1.24, .15, 'bell', D)
                for x in (-2.15, 0, 2.15):
                    with k.move(x, 23.95, -.35): kokoshnik(k, 1.09, .9, 'bell', D)
                    if D > 1: k.box('grey', x - .6, 21.27, .4, x + .6, 21.32, .46, ''); k.box('grey', x - .6, 23.97, .35, x + .6, 24.02, .41, '')
                for s in (-1, 1): flood(k, s * 3.5, 23.92, .3)
        # bells: a large one and four smaller, only their outline is seen through the openings
        for x, z, r in ((0, 0, .8), (1.7, 1.7, .4), (-1.7, 1.7, .4), (1.7, -1.7, .4), (-1.7, -1.7, .4)):
            with k.move(x, 20.5 - r * 2, z): k.revolve('brass', [(r, 0), (.9 * r, .15 * r), (.68 * r, .5 * r), (.58 * r, 1.0 * r), (.45 * r, 1.4 * r), (.1 * r, 1.55 * r)], 12, 0, True, False)
        # tent
        t0, t1 = 23.95, 33.39; pr = [(2.92, t0), (2.62, 25.2), (2.39, 26.35), (1.7, 29.8), (1.0, t1)]; hq = lambda y: float(np.interp(y, [p[1] for p in pr], [p[0] for p in pr])); plates(k, [(2.92, t0), (2.62, 25.2), (hq(26.8), 26.8)], 4, .93, 0, .96, 'rbgr'); plates(k, [(hq(26.98), 26.98), (1.7, 29.8), (1.0, t1)], 4, .93, 0, .93, 'grbgrgbr'); k.ribs('ribgold', pr, 4, .30, .05); hw = lambda y: np.interp(y, [p[1] for p in pr], [p[0] for p in pr])
        k.sweep([(-hw(26.9), hw(26.9)), (hw(26.9), hw(26.9)), (hw(26.9), -hw(26.9)), (-hw(26.9), -hw(26.9))], [(-.05, 26.72), (.10, 26.74), (.10, 26.98), (-.05, 27.02)], ['white'] * 3, True, True)
        for a in range(4):
            with k.side(90 * a, 2.36): dormer(k, D, hw)
        L = [(-1, 1), (1, 1), (1, -1), (-1, -1)]
        k.sweep(L, [(.02, 33.36), (.12, 33.40), (.12, 33.68), (.18, 33.70), (.18, 33.76), (-.06, 34.05), (-.10, 34.05)], ['red', 'red', 'red', 'green', 'green', 'green'], True, True)
        r = .90; Q = [(-r, r), (r, r), (r, -r), (-r, -r)]; k.sweep(Q, [(0, 34.0), (0, 35.75), (.06, 35.75), (.06, 35.92), (.16, 35.94), (.22, 36.12), (.28, 36.14), (.28, 36.3), (0, 36.34)], ['white', 'red', 'red', 'white', 'white', 'red', 'red', 'red'], True, True); k.teeth(Q, .06, .13, 35.77, 35.90, .16, .105, closed=True, plan=True)
        for a in range(4):
            with k.side(90 * a, r):
                k.rect('red', -.55, 34.42, .55, 35.55, .01); frame(k, -.52, 34.45, .52, 35.52, .01, .06, .035)
                for u in (-.24, .24): k.box('white', u - .025, 34.5, .01, u + .025, 35.48, .035); k.box('white', -.48, 34.985 + u - .025, .01, .48, 34.985 + u + .025, .035)
                if D > 1:
                    for u in (-.6, -.2, .2, .6):
                        with k.move(u, 33.53, .24): k.disc('gold', .075, 0, 8, PI, -PI)
        q = [(1.62 * a, 36.32 + b * 2.95) for a, b in ((.80, 0), (.90, .05), (.99, .2), (1, .34), (.95, .46), (.80, .60), (.60, .72), (.42, .82), (.33, .90), (.30, 1.0))]; gilt(k, q, 0, [0, 2, 4, 6, 9]); e = [(1.31 * math.cos(PI / 8 + PI / 4 * i) , 1.31 * math.sin(PI / 8 + PI / 4 * i)) for i in range(8)]; w = 1.36; o = [(max(-w, min(w, x * 9)) if abs(x) > abs(z) else x * w / abs(z), max(-w, min(w, z * 9)) if abs(z) > abs(x) else z * w / abs(x)) for x, z in e]; [k.quad('gold2', (o[i][0], 36.21, o[i][1]), (o[j][0], 36.21, o[j][1]), (e[j][0] * 1.03, 36.45, e[j][1] * 1.03), (e[i][0] * 1.03, 36.45, e[i][1] * 1.03)) for i in range(8) for j in [(i + 1) % 8]]; [k.add([(a * w, 36.21, b * w), (o[i][0], 36.21, o[i][1]), (e[i][0] * 1.03, 36.45, e[i][1] * 1.03), (e[(i + 1) % 8][0] * 1.03, 36.45, e[(i + 1) % 8][1] * 1.03), (o[(i + 1) % 8][0], 36.21, o[(i + 1) % 8][1])], [(0, 1, 2), (0, 2, 3), (0, 3, 4)], 'gold2') for i, (a, b) in zip((0, 2, 4, 6), ((1, 1), (-1, 1), (-1, -1), (1, -1)))]; k.ribs('gold', q[:8], 8, .07, .02, 0, .02)
        k.revolve('gold', [(.52, 39.2), (.55, 39.24), (.55, 39.36), (.48, 39.4), (.48, 39.62), (.53, 39.66), (.53, 39.8), (.42, 39.86)], 8, 0, False); neck(k, 39.84, 40.42, .40, .47); head(k, 40.74, .81, 2.42, big=True, ch=46.57, cw=2.22, ballr=.32, low=(1.20, 38.35))


def dormer(k, D, hw):
    """window of the tent with its crested roof (45): arch with ochre beads, fluted pilasters, red rosettes on the gable, tiled roof running into the tent"""
    y0, w, e, ap = 27.35, .92, 30.62, 32.75; back = lambda y: hw(min(y, 33.3)) - 2.36
    k.box('yellow', -1.13, 26.98, -.8, 1.13, 27.3, .12, 'b'); frame(k, -1.05, 27.02, 1.05, 27.26, .12, .035, .02); k.sweep([(-1.15, 0), (1.15, 0)], [(.10, 27.28), (.22, 27.30), (.22, 27.36), (0, 27.5)], ['green'] * 3)
    r, ay = .36, 29.75; A = [(r * math.cos(t), ay + r * math.sin(t)) for t in np.linspace(PI, 0, 11)]
    k.poly('yellow', [(-w, y0), (-r - .16, y0)] + [((r + .16) * math.cos(t), ay + (r + .16) * math.sin(t)) for t in np.linspace(PI, 0, 11)] + [(r + .16, y0), (w, y0), (w, e), (0, ap - .1), (-w, e)], .0)
    P = [(-r, 27.55)] + A + [(r, 27.55)]
    if D > 1: k.sweep(P, [(-.12, 0), (.05, 0), (.05, .13), (.10, .13), (.10, .17), (0, .18)], ['white', 'white', 'white', 'green', 'green'], caps=False); [k.ball('ochre', x * (1.17 if y > ay else 1.18), y + (.065 * (y - ay) / r if y > ay else 0), .055, .026, 5, 2) for x, y in [(-r, v) for v in np.arange(27.62, ay, .13)] + [(r, v) for v in np.arange(27.62, ay, .13)] + A]
    else: k.sweep(P, [(-.1, 0), (.06, 0), (.06, .16), (0, .17)], ['white', 'white', 'white'], caps=False)
    k.rect('stain', -r, 27.55, r, ay, -.12); k.disc('stain', r, -.12, 10, cy=ay); k.box('white', -r, 28.2, -.12, r, 28.27, -.05); k.box('white', -r, ay - .09, -.12, r, ay - .02, -.05); k.box('white', -.03, 27.55, -.12, .03, 28.2, -.05); k.box('white', -r, 27.9, -.12, r, 27.94, -.05)
    if D > 1:
        for t in (PI * .28, PI * .5, PI * .72): k.bar('white', (0, ay), (r * math.cos(t), ay + r * math.sin(t)), .035, -.12, -.06)
        n = 7
        for i in range(-2, n + 1):
            for s in (-1, 1):
                a, b = (-r * s, 28.27 + i * .2), (r * s, 28.27 + i * .2 + 2 * r); lo, hi = 28.27, ay - .09; f = lambda y: a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); p, q = max(lo, a[1]), min(hi, b[1])
                if q > p: k.bar('white', (f(p), p), (f(q), q), .03, -.12, -.07)
    for s in (-1, 1):
        with k.move(s * .78, y0, .02): fluted(k, 0, .26, e - y0 - .05, .1)
        zi = back(e) - .3; x = s * (w + .02); Q = [(x, y0 - .4, 0), (x, y0 - .4, back(y0)), (x, e, zi), (x, e, 0)]; k.ring3('white', Q if s < 0 else Q[::-1]) if s > 0 else k.ring3('white', Q[::-1])
        # tiled slope: rhombs from the eaves to the ridge, green edges
        o = .30; E, T = (s * (w + .14), e - .02), (0, ap + .06); n = 2; U = 2
        for i in range(-1, 2 * U + 1):
            for j in range(-1, 2 * n + 1):
                if (i + j) % 2: continue
                c = 'w' if j % 2 == 0 else ('r' if j < 2 else 'b'); V = []
                for du, dv in ((-1, 0), (0, -1), (1, 0), (0, 1)): V.append((i + 1 + du, j + 1 + dv, du * .5 + .5, dv * .5 + .5))
                for ax, lim, sg in ((0, 0, 1), (0, 2 * U, -1), (1, 0, 1), (1, 2 * n, -1)):
                    O = []
                    for m in range(len(V)):
                        A_, B_ = V[m - 1], V[m]; fa, fb = sg * (A_[ax] - lim), sg * (B_[ax] - lim)
                        if fa * fb < 0: t = fa / (fa - fb); O.append(tuple(A_[z] + (B_[z] - A_[z]) * t for z in range(4)))
                        if fb >= 0: O.append(B_)
                    V = O
                    if len(V) < 3: break
                if len(V) < 3: continue
                pt = lambda v: (E[0] + (T[0] - E[0]) * v[1] / (2 * n), E[1] + (T[1] - E[1]) * v[1] / (2 * n), o - (o + 1.75) * v[0] / (2 * U)); G = [pt(v) for v in V]; uv = [PUV(c, v[2], v[3]) for v in V]; k.add(G, [tuple(range(len(G)))[::(-1 if s < 0 else 1)]], CU[c][0], uv)
        k.rod('green', (E[0], E[1], o + .02), (E[0], E[1], -1.2), .04, 4); lace(k, 'dormercrest', 0, 0, 0, 0, 0) if False else None
    g = [(-1.25, e - .30), (-.95, e - .22), (0, ap), (.95, e - .22), (1.25, e - .30)]; k.sweep(g, [(-.9, 0), (.30, 0), (.30, .02), (.34, .02), (.34, .09), (.26, .10)], ['white', 'white', 'white', 'green', 'green'])
    k.poly('white', [(-1.22, e - .62), (-.86, e - .62), (0, ap - .75), (.86, e - .62), (1.22, e - .62), (1.22, e - .30), (.93, e - .2), (0, ap + .01), (-.93, e - .2), (-1.22, e - .30)], .30)
    k.sweep([(-1.22, e - .62), (-.86, e - .62), (0, ap - .75), (.86, e - .62), (1.22, e - .62)], [(0, 0), (.30, 0)], ['white'], caps=False)
    if D > 1:
        frame(k, 0, 0, 0, 0, 0) if False else None
        for u, v in ((-.30, 30.62), (0, 31.55)), ((0, 31.55), (.30, 30.62)), ((.30, 30.62), (-.30, 30.62)): k.bar('white', u, v, .04, 0, .03)
        for t in np.linspace(.08, .92, 7):
            for s in (-1, 1): q = (s * (.95 * (1 - t) + .02), (e - .40) * (1 - t) + (ap - .28) * t); rosette(k, q[0], q[1], .31, .085)
        for s in (-1, 1): rosette(k, s * 1.08, e - .46, .31, .085); [rosette_side(k, s * (w + .02), e - .42, z) for z in (-.1, -.35, -.6)]
    lace(k, 'snow', -.42, ap + .02, .42, ap + 1.35, .32)
    with k.move(0, ap + .12, .3, ry=PI / 2): lace(k, 'dormercrest', 0, 0, 1.55, .8, 0)


def rosette(k, x, y, z, r, m='rosette'):
    P = [(x + r * math.cos(PI / 4 * i + PI / 4 * 0) * (1 if i % 2 == 0 else .8), y + r * math.sin(PI / 4 * i) * (1 if i % 2 == 0 else .8), z) for i in range(8)] + [(x, y, z + .06)]; k.add(P, [(i, (i + 1) % 8, 8) for i in range(8)], m)


def rosette_side(k, x, y, z):
    s = 1 if x > 0 else -1; r = .075; P = [(x + s * .015, y + r * math.sin(PI / 2 * i), z - s * r * math.cos(PI / 2 * i)) for i in range(4)] + [(x + s * .06, y, z)]; k.add(P, [(i, (i + 1) % 4, 4) for i in range(4)], 'rosette')


# ---------------------------------------------------------------- walls
def raised(k, c, D):
    """flat topped raised piece of the upper cornice over the middle window with two rings below it (47)"""
    k.poly('yellow', [(c - 2.6, 12.0), (c + 2.6, 12.0), (c + 2.6, 12.2), (c + 1.08, 13.72), (c - 1.08, 13.72), (c - 2.6, 12.2)], .02); cy = 12.1
    cornice(k, [(c - 2.95, cy), (c - 2.4, cy), (c - 1.03, cy + 1.36), (c + 1.03, cy + 1.36), (c + 2.4, cy), (c + 2.95, cy)], 0, 1, 1, plan=False, frieze=.12)
    for s in (-1, 1):
        k.annulus('white', .20, .39, .02, .09, 18, PI, -PI, c + s * .52, 13.2, outer='white')
        if D > 1: k.annulus('white', .27, .33, .02, .12, 18, PI, -PI, c + s * .52, 13.2); T = [(c + s * .78, 12.54), (c + s * 1.80, 12.54), (c + s * 1.24, 13.16)]; T = T if s > 0 else [T[1], T[0], T[2]]; loop(k, T, .055, .02, .07); loop(k, [(x + (c + s * 1.27 - x) * .24, y + (12.75 - y) * .24) for x, y in T], .03, .02, .05)
    P = [(-2.88, 13.2), (-1.49, 14.57), (1.49, 14.57), (2.88, 13.2)]
    for (x0, a), (x1, b) in zip(P, P[1:]): k.roof([(c + x0, a, OV + .01), (c + x1, b, OV + .01), (c + x1, b, OV - max(0, (b - 13.19) / .39) - .1), (c + x0, a, OV - max(0, (a - 13.19) / .39) - .1)], 'green', step=9)
    lace(k, 'gablecrest', c - 1.05, 14.58, c + 1.05, 15.42, .3); lace(k, 'snow', c - .36, 15.36, c + .36, 16.1, .3)
    for a, b in ((-8.7, -2.6), (2.6, 8.7)):
        with k.move(c + (a + b) / 2, 13.42, .1): run(k, 'crest', b - a, 0, .62, 1.3)


def pointed(k, c, D, w=1.0, e=6.77):
    """stepped and pointed gable in the lower cornice (03, 47): up at the sides, a short shoulder, a point with a cut cross"""
    y0 = e - 1.09 * .62; a, b, ys, ya = 1.27 * w, .94 * w, 6.85, 7.92 + (w - 1) * .9
    k.poly('yellow', [(c - a - .1, y0 - .2), (c + a + .1, y0 - .2), (c + a + .1, ys + .05), (c + b, ys + .05), (c, ya + .06), (c - b, ys + .05), (c - a - .1, ys + .05)], .03)
    cornice(k, [(c - 2.85, y0), (c - a, y0), (c - a, ys), (c - b, ys), (c, ya), (c + b, ys), (c + a, ys), (c + a, y0), (c + 2.85, y0)], 0, .62, 1, plan=False, frieze=.1, step=.13)
    for q, y, rr in ((0, 7.32, .33), (-.6 * w, 6.93, .2), (.6 * w, 6.93, .2)): k.annulus('white', rr * .72, rr, .03, .10, 18, PI, -PI, c + q, y); D > 1 and k.annulus('white', rr * .85, rr * .93, .03, .12, 18, PI, -PI, c + q, y)
    o, i, t = a + .69, b + .42, ya + 1.0; P = [(-o, 7.54), (-i, 7.56), (0, t), (i, 7.56), (o, 7.54)]
    for p, q in zip(P, P[1:]): k.roof([(c + p[0], p[1], OV + .03), (c + q[0], q[1], OV + .03), (c + q[0], q[1], OV - (q[1] - e) / .385 - .05), (c + p[0], p[1], OV - (p[1] - e) / .385 - .05)], 'green')
    for s in (-1, 1): Q = [(c + s * o, e - .02, OV), (c + s * o, 7.54, OV), (c + s * o, 7.54, OV - 2.05)]; k.ring3('green', Q if s < 0 else Q[::-1]); flood(k, c + s * (o - .2), 7.56, .5)
    lace(k, 'gcross', c - .55, t - .22, c + .55, t + 1.92, .72); return o


def notch(k, W, E, e, Z, zi, q, s, xa, xb, g):
    """eaves roof with a gap where a gable stands in front of it"""
    y = e + s * q; yn = e + s * (Z - zi)
    k.roof([(W, e, g * Z), (xa, e, g * Z), (xa, y, g * (Z - q)), (W + q, y, g * (Z - q))]); k.roof([(xb, e, g * Z), (E, e, g * Z), (E - q, y, g * (Z - q)), (xb, y, g * (Z - q))]); k.roof([(xa, yn, g * zi), (xb, yn, g * zi), (xb, y, g * (Z - q)), (xa, y, g * (Z - q))])


def side(k, sg, D):
    """south (sg = 1) and north side of the middle body with its porch; x runs in the frame of the wall"""
    n = 'S' if sg > 0 else 'N'; c = -.13 * sg; W, E = (-13.25, 13.05) if sg > 0 else (-13.05, 13.25); LX = (E if sg > 0 else -W)
    k.comp = 'body' + n
    with k.side(90 * sg, 13.214):
        ups = [(-9.47, 'oct'), (-4.42, 'diag'), (4.42, 'diag'), (9.47, 'oct')]; H = [(c + x - (.6 if q == 'diag' else .525), 8.68, c + x + (.6 if q == 'diag' else .525), 10.66) for x, q in ups] + [(c - 1.07, 8.65, c + 1.07, 11.38)]
        lo = [(c + s * 9.5 - 1.185, 2.64, c + s * 9.5 + 1.185, 4.99) for s in (-1, 1)]; k.wall('yellow', W, E, 1.4, 6.3, [(a, b, a + 1.02, d) for a, b, e, d in lo] + [(e - 1.02, b, e, d) for a, b, e, d in lo]); k.wall('yellow', W, E, 6.3, 12.5, H)
        for s in (-1, 1):
            with k.move(c + s * 9.5, 2.64): low_window(k, dbl=True, h=2.35)
        for x, t in ups:
            with k.move(c + x, 8.68): up_window(k, kind=t)
        with k.move(c, 8.65): up_window(k, wide=True)
        for a, b in ((W + 1.0, c - 9.47 - .95), (c - 9.47 + .95, c - 6.7), (c - 6, c - 5.4), (c - 3.45, c - 2.95), (c + 2.95, c + 3.45), (c + 5.4, c + 6), (c + 6.7, c + 8.52), (c + 10.42, E - 1.0)):
            if b > a: k.sweep([(a, 0), (b, 0)], [(0, 8.24), (.05, 8.24), (.05, 8.56), (.09, 8.58), (.09, 8.64), (0, 8.67)], ['white'] * 5)
        for s in (-1, 1):
            x = (W + .47) if s < 0 else (E - .47); pil(k, x, .97, 1.5, 6.03, True); pil(k, x, .97, 7.5, 12.42, False, drain=-s * .7); pil(k, c + s * 6.45, .72, 7.5, 12.42, False, drain=s * .1); pil(k, c + s * 2.65, .72, 7.5, 12.42, False)
        raised(k, c, D)
    # ---- porch
    k.comp = 'porch' + n; z = 16.43; c = -.28 * sg
    with k.side(90 * sg, z):
        w = 6.75; dc = c + .07 * sg; win = [(c + s * 4.55 - .665, 2.71, c + s * 4.55 + .665, 4.99) for s in (-1, 1)]; k.wall('yellow', c - w, c + w, 1.2, 6.9, win + [(dc - 1.06, FL, dc + 1.06, 4.66)])
        for s in (-1, 1):
            with k.move(c + s * 4.55, 2.71): low_window(k)
            pil(k, c + s * (w - .47), .87, 1.5, 6.03); pil(k, c + s * 2.72, .8, 1.5, 6.03); pipe(k, c + s * 2.12, .14, 1.3, 6.3)
            lamp(k, c + s * 2.72, 4.2, .17, D)
        door(k, dc, D); y = 6.1
        pointed(k, dc, D); [flood(k, c + s * 7.2, 6.78, .4) for s in (-1, 1)]
        canopy(k, dc, D)
    for s in (-1, 1):
        with k.side(0 if s > 0 else 180, (6.47 if s > 0 else 7.03)):
            q = -s * sg * 1; m = -15.0 * s * sg if False else 0
        with k.side(0 if s > 0 else 180, (6.47 if s > 0 else 7.03)):
            zz = sg * 14.82 * (-1 if s > 0 else 1); k.wall('yellow', zz - 1.61, zz + 1.61, 1.2, 6.9); pil(k, zz + (.98 if zz * s < 0 else -.98) * (1 if True else 1), .87, 1.5, 6.03)


def lamp(k, x, y, z, D):
    """lantern on the wall with its board (03)"""
    B = [(-.15, .12), (-.12, .06), (-.05, .05), (0, 0), (.05, .05), (.12, .06), (.15, .12), (.15, .66), (.12, .72), (.05, .73), (0, .78), (-.05, .73), (-.12, .72), (-.15, .66)]
    with k.move(x, y - .42, z):
        prism(k, 'sand', B, 0, .03)
        if D > 1: loop(k, [(a * .88, .39 + (b - .39) * .94) for a, b in B], .012, .03, .036, 'sand')
        k.box('iron', -.05, .20, .03, .05, .56, .06); k.rod('iron', (0, .24, .06), (0, .22, .20), .018, 6); k.rod('iron', (0, .22, .20), (0, .30, .32), .018, 6); k.rod('iron', (0, .30, .32), (0, .60, .34), .022, 6); D > 1 and k.rod('iron', (0, .50, .06), (0, .40, .29), .012, 5)
    with k.move(x, y + .28, z + .34, k=1.12):
        n = 8; k.revolve('lamp', [(.115, .06), (.185, .40)], n, 0, False); k.revolve('iron', [(.02, -.12), (.04, -.10), (.05, -.02), (.125, .03), (.125, .06), (.11, .06)], n, 0, False); k.revolve('iron', [(.19, .39), (.215, .40), (.225, .47), (.20, .49), (.17, .55), (.11, .60), (.055, .63), (.05, .68), (.07, .70), (.065, .72), (0, .72)], n, 0, False)
        if D > 1:
            k.ribs('iron', [(.115, .06), (.188, .40)], n, .016, .008, 0, .01)
            for i in range(16): t = PI * i / 8; k.add([(.222 * math.cos(t + d), .47 + h, .222 * math.sin(t + d)) for d, h in ((-.17, 0), (0, .055), (.17, 0))], [(0, 1, 2), (2, 1, 0)], 'iron')
            for i in range(8): t = PI * i / 4; k.add([(.068 * math.cos(t + d), .71 + h, .068 * math.sin(t + d)) for d, h in ((-.3, 0), (0, .06), (.3, 0))], [(0, 1, 2), (2, 1, 0)], 'iron')
            for i in range(4): t = PI * i / 2 + PI / 4; k.rod('iron', (.02 * math.cos(t), -.10, .02 * math.sin(t)), (.12 * math.cos(t), .05, .12 * math.sin(t)), .009, 4)


def door(k, c, D):
    """south and north door: black steel with stamped panels, brass studs, foot and handles (03, 47)"""
    y, w, h = FL, 1.06, 3.1; k.rect('door', c - w, y, c + w, y + h, -.18); k.add([(c - w, y, 0), (c + w, y, 0), (c + w, y + h, 0), (c - w, y + h, 0), (c - w, y, -.18), (c + w, y, -.18), (c + w, y + h, -.18), (c - w, y + h, -.18)], [(0, 4, 7, 3), (5, 1, 2, 6), (7, 6, 2, 3), (0, 1, 5, 4)], ['white', 'white', 'white', 'granite'])
    u0, v0, u1, v1 = CELLS['door']; k.rect('relief', c - w + .02, y + .01, c + w - .02, y + h - .02, -.14, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    for s in (-1, 1):
        a, b = sorted((c + s * .02, c + s * (w - .06))); k.box('brass', a, y + .02, -.14, b, y + .21, -.125)
        for i in range(3): q = a + .15 + i * (b - a - .3) / 2; k.add([(q - .065, y + .02, -.125), (q + .065, y + .02, -.125), (q + .065, y + .14, -.125), (q - .065, y + .14, -.125), (q, y + .08, -.085)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], 'brass')
        if D > 1:
            for q in np.arange(y + .16, y + h - .02, .194): x = c + s * (w - .03); k.add([(x - .018, q - .018, -.13), (x + .018, q - .018, -.13), (x + .018, q + .018, -.13), (x - .018, q + .018, -.13), (x, q, -.112)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], 'brass')
            for i in range(5): x = c + s * (.1 + .19 * i); q = y + h - .035; k.add([(x - .018, q - .018, -.13), (x + .018, q - .018, -.13), (x + .018, q + .018, -.13), (x - .018, q + .018, -.13), (x, q, -.112)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], 'brass')
            x = c + s * .11; k.rod('brass', (x, y + 1.02, -.07), (x, y + 1.40, -.07), .015, 6); [(k.rod('brass', (x, y + q, -.14), (x, y + q, -.07), .011, 5), k.ball('brass', x, y + q, -.07, .024, 6, 3), k.box('brass', x - .025, y + q - .025, -.14, x + .025, y + q + .025, -.13)) for q in (1.05, 1.37)]
            for q in (.6, 1.95): k.rod('door', (c + s * (w - .03), y + q, -.12), (c + s * (w - .03), y + q + .15, -.12), .018, 5)
    if D > 1: k.disc('brass', .03, -.132, 8, PI, -PI, c + .11, y + .92)
    x0, x1, y0, y1 = c + 1.62, c + 2.02, 3.27, 3.57; k.box('sign', x0, y0, 0, x1, y1, .02); lace(k, 'text', x0 + .01, y0 + .01, x1 - .01, y1 - .01, .026); D > 1 and k.box('white', x0 + .03, y0 - .14, 0, x0 + .10, y0 - .07, .03)
    for s in (-1, 1):
        with k.move(c + s * (w + .24), y): k.box('white', -.24, 0, 0, .24, h + .05, .05, 'bd'); fluted(k, 0, .40, h, .1, n=4)
    with k.move(c, y): hood(k, 2 * w + 1.19, h + .02, f=.44, s=1.1)


def canopy(k, c, D):
    """flat arch of sheet metal on a green frame, valance with holes and teeth, lace brackets; height and width measured on the north side (2026)"""
    hw, sg, ye, d = 2.2, .64, 5.80, 2.22; R = (hw * hw + sg * sg) / (2 * sg); a = math.asin(hw / R); cy = ye + sg - R; n = 14 if D > 1 else 8; T = np.linspace(PI / 2 + a, PI / 2 - a, n + 1); P = [(c + R * math.cos(t), cy + R * math.sin(t)) for t in T]; up = lambda x: cy + math.sqrt(R * R - (x - c) ** 2)
    for (x0, y0), (x1, y1) in zip(P, P[1:]): k.quad('teal', (x0, y0, d), (x1, y1, d), (x1, y1, 0), (x0, y0, 0)); k.quad('under', (x1, y1 - .02, d), (x0, y0 - .02, d), (x0, y0 - .02, 0), (x1, y1 - .02, 0))
    k.sweep(P, [(d - .06, -.05), (d + .03, -.05), (d + .035, .05), (d - .06, .06)], ['white'] * 3); u0, v0, u1, v1 = CELLS['valance']; m = 10; Tm = np.linspace(PI / 2 + a, PI / 2 - a, m + 1)
    for i in range(m):
        f = lambda t, q: (c + (R - q) * math.cos(t), cy + (R - q) * math.sin(t), d + .02); h0, h1 = (u0, (u0 + u1) / 2) if i % 2 == 0 else ((u0 + u1) / 2, u1); k.quad('lacew', f(Tm[i], .24), f(Tm[i + 1], .24), f(Tm[i + 1], .03), f(Tm[i], .03), [(h0, v0), (h1, v0), (h1, v1), (h0, v1)])
    lace(k, 'fleur', c - .60, ye + sg + .02, c + .60, ye + sg + .82, d)
    if D > 1:
        for z in (d - .08, d * .52, .10): k.rod('under', (c - hw, ye - .02, z), (c + hw, ye - .02, z), .02, 4); [k.rod('under', (c + x, ye - .02, z), (c + x, up(c + x) - .03, z), .015, 4) for x in (-.95, 0, .95)]
        for x in (-1.75, -1.3, -.85, -.42, 0, .42, .85, 1.3, 1.75): k.rod('under', (c + x, up(c + x) - .04, d - .04), (c + x, up(c + x) - .04, 0), .014, 4)
    for s in (-1, 1):
        x = c + s * (hw - .06); k.rod('white', (x, ye - .05, d - .05), (x, ye - .05, 0), .035, 5); k.rod('white', (x, ye - .06, d * .62), (c + s * 1.55, 5.05, .02), .014, 4) if D > 1 else None
        with k.move(x, 3.95, 0, ry=-PI / 2): lace(k, 'bracket', 0, 0, 2.0, 1.85, 0)


def nave_side(k, sg, D):
    k.comp = 'nave' + ('S' if sg > 0 else 'N'); X = lambda x: x * sg
    with k.side(90 * sg, 6.92):
        lo = [(-25.3, 1.33, 2.3), (-20.3, 1.33, 2.3)]; H = [(X(x) - w / 2, 2.71, X(x) + w / 2, 2.71 + h) for x, w, h in lo] + [(X(-15.3) - .665, 2.71, X(-15.3) + .665, 4.99)]; a, b = sorted((X(-28.63), X(-13.25)))
        up = [(-25.45, .0), (-20.6, 0), (-15.55, 0)]; k.wall('yellow', a, b, 1.4, 6.2, H); k.wall('yellow', a, b, 6.2, 12.4, [(X(x) - .525, 8.68, X(x) + .525, 10.66) for x, _ in up])
        for x in (-25.3, -20.3, -15.3):
            with k.move(X(x), 2.71): low_window(k)
        for x, _ in up:
            with k.move(X(x), 8.68): up_window(k, kind='oct')
        for x in (-28.12, -23.35, -18.3): pil(k, X(x), .85 if x < -28 else .72, 1.5, 6.03); pil(k, X(x), .85 if x < -28 else .72, 7.5, 12.2, False)
        for u, v in ((-27.6, -26.4), (-24.5, -23.8), (-22.9, -21.55), (-19.65, -18.75), (-17.85, -16.5), (-14.6, -13.4)): p, q = sorted((X(u), X(v))); k.sweep([(p, 0), (q, 0)], [(0, 8.24), (.05, 8.24), (.05, 8.56), (.09, 8.58), (.09, 8.64), (0, 8.67)], ['white'] * 5)
        pipe(k, X(-28.75), .1, 7.0, 12.4, False); pipe(k, X(-28.75), .1, .3, 6.2)
        with k.move(X(-21.4), 13.2, .08): run(k, 'crest', 14.6, 0, .62, 1.3)


def capital(k, x, w):
    """pilaster of the nave front: green foot block, white shaft, wider yellow neck with two square frames, small cap"""
    a, b = x - w / 2, x + w / 2; d = .16
    k.box('green', a - .05, 6.9, 0, b + .05, 8.42, d + .08); k.sweep([(a - .05, 0), (a - .05, d + .08), (b + .05, d + .08), (b + .05, 0)], [(0, 0), (.05, 0), (.05, .04), (-.05, .08)], ['green'] * 3, False, True, False, 8.42)
    with k.shy(x):
        k.box('white', -w / 2, 8.45, 0, w / 2, 10.93, d, 'btd'); k.box('yellow', -w / 2 - .05, 10.92, 0, w / 2 + .05, 11.62, d + .03, 'b'); frame(k, -w / 2 + .03, 10.98, w / 2 - .03, 11.55, d + .03, .08, .05); frame(k, -w / 2 + .15, 11.10, w / 2 - .15, 11.43, d + .03, .05, .03)
        k.box('white', -w / 2 - .09, 11.62, 0, w / 2 + .09, 11.71, d + .07, 'b')


def front(k, D):
    """west front of the nave above the narthex: six pilasters, three windows, triangular light, pediment, keel gable"""
    k.comp = 'front'
    with k.side(180, 28.63):
        wins = [(-5.71, 8.17, -4.13, 10.22), (4.13, 8.17, 5.71, 10.22)]; k.wall('yellow', -6.92, 6.92, 6.0, 12.35, wins + [(-2.29, 8.40, 2.29, 10.33)])
        for s in (-1, 1):
            with k.move(s * 4.92, 8.17): grid(k, 1.58, 2.05, [.13, .2, .36, .2, .13], [.15, .19, .28, .19, .15], {(1, 0): '\\', (3, 0): '/', (0, 1): '\\', (4, 1): '/', (1, 1): '/', (3, 1): '\\', (1, 3): '\\', (3, 3): '/', (0, 3): '/', (4, 3): '\\', (1, 4): '/', (3, 4): '\\'}); reveal(k, 1.58, 2.05); frame(k, -.16 - .7, -.1, .86, 2.15, 0, .08, .05); D > 1 and frame(k, -.17, .84, .17, 1.2, -.08, .05, .03)
            q = s * 4.92; k.sweep([(q - 1.05, 0), (q + 1.05, 0)], [(0, 10.48), (.08, 10.48), (.11, 10.58), (.11, 10.64), (0, 10.68)], ['white'] * 4)
            loop(k, [(q - .97, 10.70), (q + .97, 10.70), (q, 11.90)], .11, 0, .07); loop(k, [(q - .60, 10.86), (q + .60, 10.86), (q, 11.58)], .08, 0, .05)
            pil(k, s * 6.28, .8, 7.0, 12.1, False, foot='green'); X = sorted((s * 3.71, s * 2.80))
            for x in X: capital(k, x, .62)
            k.sweep([(X[0] - .42, 0), (X[0] - .42, .20), (X[1] + .42, .20), (X[1] + .42, 0)], [(0, 11.70), (.04, 11.70), (.06, 11.78), (.06, 11.92), (.09, 11.93), (.09, 12.0), (0, 12.03)], ['white', 'white', 'white', 'green', 'green', 'green'], False, True, False)
        with k.move(0, 8.40):
            for s in (-1, 1):
                with k.move(s * 1.93): grid(k, .72, 1.93, [1, 1], [1] * 5, {(i, j): 'X' for i in range(2) for j in range(5)}, .045, cut=False); reveal(k, .72, 1.93)
                k.box('white', min(s * 1.57, s * 1.22), 0, 0, max(s * 1.57, s * 1.22), 1.93, .05, 'bd')
            grid(k, 2.44, 1.93, [.2, .2, .28, .2, .2], [.18, .2, .24, .2, .18], {(1, 0): 'X', (3, 0): 'X', (0, 1): 'X', (4, 1): 'X', (1, 2): 'X', (3, 2): 'X', (0, 3): 'X', (4, 3): 'X', (2, 1): 'O', (2, 3): 'O', (1, 4): 'X', (3, 4): 'X'}, .05); reveal(k, 2.44, 1.93); frame(k, -2.4, -.1, 2.4, 2.03, 0, .1, .06)
        # triangular light: thick frame, bars, a diamond in the middle pane; above it a moulding and a framed chevron
        k.sweep([(-2.5, 0), (2.5, 0)], [(0, 10.55), (.08, 10.55), (.10, 10.66), (.14, 10.70), (.14, 10.76), (0, 10.80)], ['white'] * 5); gl = [(-2.02, 10.83), (2.02, 10.83), (0, 11.49)]; k.ring3('glass', [(x, y, .012) for x, y in gl]); k.poly('white', [(-2.44, 10.80), (2.44, 10.80), (0, 11.70)], .006)
        k.sweep([(-2.06, 10.81), (0, 11.49), (2.06, 10.81)], [(0, 0), (.09, 0), (.09, .07), (.12, .09), (.12, .18), (.05, .21), (0, .21)], ['white'] * 6, caps=False); gy = lambda x: 11.49 - abs(x) * .327
        for x in (.25, .72, 1.22, 1.62):
            for q in (-x, x): k.box('white', q - .03, 10.83, .012, q + .03, gy(q) + .02, .075, 'btd')
        for y in (11.04, 11.27): w = (11.49 - y) / .327; k.box('white', -w, y - .025, .012, w, y + .025, .07, 'blr')
        for a in (-1, 1):
            for b in (0, 1): k.bar('white', *sorted(((a * .23, 11.05 if b == 0 else 11.03 - .02), (a * .05, 11.25 if b == 0 else 10.85))), .035, .012, .066)
        k.sweep([(-2.47, 10.86), (0, 11.86), (2.47, 10.86)], [(0, 0), (.05, 0), (.05, .06), (.09, .08), (.12, .17), (.12, .21), (0, .22)], ['white'] * 6, caps=False)
        loop(k, [(-2.27, 11.13), (0, 12.25), (2.27, 11.13), (2.27, 11.68), (0, 12.75), (-2.27, 11.68)], .085, 0, .055)
        # lower pediment
        P = [(-7.587, 11.74), (-2.35, 11.74), (0, 12.86), (2.35, 11.74), (7.587, 11.74)]; cornice(k, P, 0, 1.08, 1, plan=False, frieze=.25, ends=True); k.poly('yellow', [(-2.4, 12.3), (2.4, 12.3), (0, 13.45)], .03)
        Q = [(-7.0, 12.92), (-2.2, 12.93), (0, 14.06), (2.2, 12.93), (7.0, 12.92)]
        for a, b in zip(Q, Q[1:]): k.roof([(a[0], a[1], OV), (b[0], b[1], OV), (b[0], b[1] + .25, -.12), (a[0], a[1] + .25, -.12)], 'green')
        # upper gable: slope, step, ear and horseshoe arch run in one cornice (48); keel of roof metal over it
        R, C, su, so = 1.46, 14.84, .84, .92; m = 21 if D > 1 else 13; su = 1.15; US = lambda u: max(0, u - .33)
        def path(u):
            q = math.asin(max(-.95, min(.95, (14.19 + u - C) / (R + u)))); A = np.linspace(PI - q, q, m); L = [(-7.6 - u * .1, 12.22 + u * 1.03), (-2.23 - u, 13.49 + u * .80), (-2.23 - u, 14.19 + u)]
            return L + [((R + u) * math.cos(t), C + (R + u) * math.sin(t)) for t in A] + [(-x, y) for x, y in L[::-1]]
        prof = [(-.10, -.35), (.0, 0)] + [(o * so - .1, US(u) * su) for o, u in CP[1:]]; mats = [None] + list(CM); mats[10] = 'blue'; mats = ['green' if v == 'G' else v for v in mats]
        if D < 2: keep = [1, 2, 3, 5, 6, 8, 9, 11, 12, 14, 16, 17, 18]; prof = [prof[i] for i in keep]; mats = ['white', 'white', 'gap', 'gap', 'white', 'red', 'blue', 'white', 'white', 'white', 'green', 'green']
        cols = [[(x, y, z) for x, y in path(u)] for z, u in prof]; n = len(cols[0]); V = [p for c in cols for p in c]
        for i in range(len(prof) - 1):
            if mats[i]: k.add(V, [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for j in range(n - 1)], mats[i])
        k.teeth(path(.06), .0, .09, 0, .22, .17, .128); F_ = lambda *q: k.ring3('yellow', [(x, y, -.1) for x, y in q]); F_((-7.6, 12.0), (7.6, 12.0), (7.6, 12.25), (-7.6, 12.25)); F_((-7.6, 12.25), (7.6, 12.25), (2.25, 13.52), (-2.25, 13.52)); F_((-2.25, 13.52), (2.25, 13.52), (2.25, 14.22), (-2.25, 14.22))
        Y_ = [C + 1.49 * math.sin(t) for t in np.linspace(math.asin((14.20 - C) / 1.49), PI / 2, 14)]; W_ = lambda y: math.sqrt(max(0, 1.49 ** 2 - (y - C) ** 2)); [F_((-W_(a), a), (W_(a), a), (W_(b), b), (-W_(b), b)) for a, b in zip(Y_, Y_[1:])]
        with k.move(0, 15.0, -.1):
            k.annulus('white', .63, .85, 0, .10, 24, PI, -PI); k.annulus('white', .68, .80, 0, .14, 24, PI, -PI); k.annulus('cream', .56, .63, 0, .05, 24, PI, -PI); k.disc('white', .56, .08, 24, PI, -PI); D > 1 and k.annulus('white', .50, .545, .08, .10, 24, PI, -PI)
        keel = [(-3.06, 15.13), (-2.42, 15.14), (-2.27, 15.24), (-2.21, 15.55), (-1.98, 16.10), (-1.66, 16.59), (-1.24, 17.01), (-.80, 17.33), (-.42, 17.66), (-.18, 17.95), (0, 18.13)]; keel += [(-x, y) for x, y in keel[-2::-1]]; T = [p for p in keel if abs(p[0]) < 2.3]
        k.poly('white', T[::-1][:0] + [(x, y + .02) for x, y in T[::-1]] + [((R + .6) * math.cos(t), C + (R + .6) * math.sin(t)) for t in np.linspace(PI * .93, PI * .07, 17)], .34)
        loop(k, [(-.62, 17.20), (0, 17.28), (.62, 17.20), (.24, 17.52), (0, 17.80), (-.24, 17.52)], .05, .34, .37) if D > 1 else None
        k.sweep(keel, [(.30, -.10), (.44, -.10), (.46, -.02), (.46, .04), (-.6, .05)], ['green'] * 4, caps=False); k.poly('green', [(-x, y) for x, y in keel], 0) if False else k.add([(x, y, -.6) for x, y in keel], [t[::-1] for t in __import__('kernel').ear(keel[::-1])] if False else [], 'green'); lace(k, 'kcross', -.55, 18.02, .55, 19.55, .3)
    # pylons beside the tower: zinc pipe, scalloped slab, hollow pyramid with a cut board on each side, fins at the corners, flower of twelve petals (48)
    for s in (-1, 1):
        with k.move(-17.85, 13.5, s * 5.66):
            k.revolve('grey', [(.23, -.2), (.23, .52), (.27, .54), (.27, .60), (.23, .62), (.23, .78)], 12, 0, False); k.box('teal', -.55, .82, -.55, .55, .90, .55, ''); k.box('white', -.56, .74, -.56, .56, .83, .56, '')
            k.revolve('teal', [(.50, .90), (.36, 1.02), (.26, 1.20), (.19, 1.42), (.15, 1.50)], 4, 0, False); k.revolve('white', [(.15, 1.46), (.17, 1.52), (.11, 1.58), (.17, 1.68), (.18, 1.78), (.10, 1.86), (.05, 1.92)], 8, 0, True); k.rod('white', (0, 1.9, 0), (0, 2.50, 0), .012, 4)
            for a in range(4):
                with k.side(90 * a, .57, .70): lace(k, 'valance', -.56, -.06, .56, .13, 0)
                with k.side(90 * a, .47, .90): lace(k, 'pboard', -.46, 0, .46, .80, 0) if a % 2 == 0 or D > 1 else None
                with k.side(90 * a + 45, .70, .82): lace(k, 'fin', -.02, 0, .34, 1.18, 0) if False else None
            for a in (45, 135, 225, 315):
                c, q = math.cos(math.radians(a)), math.sin(math.radians(a)); u = [(.77, .88), (.36, .88), (.36, 1.95), (.77, 1.95)]; u0, v0, u1, v1 = CELLS['fin']; k.add([(d * c, y, d * q) for d, y in u], [(0, 1, 2, 3)], 'lacew', [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
            with k.move(0, 1.88, 0, ry=-PI / 2 if s else 0): lace(k, 'flower', -.27, 0, .27, .56, 0)


def narthex(k, D):
    k.comp = 'west'; w = 6.863
    with k.side(180, 35.77):
        H = [(s * 4.87 - .77, 2.45, s * 4.87 + .77, 4.87) for s in (-1, 1)]; k.wall('yellow', -w, w, 1.2, 6.1, H)
        for s in (-1, 1):
            with k.move(s * 4.87, 2.45):
                C_, R_ = [.19, .115, .28, .115, .19], [.150, .065, .265, .065, .27, .065]
                grid(k, 1.54, 2.42, C_, R_, {(0, 2): 'X', (4, 2): 'X', (0, 4): 'X', (4, 4): 'X', (2, 2): 'O'}, .046, skip={(2, 0), (3, 0)})
                yt, yb = 2.36, 2.06; [k.bar('white', (a, yb if e else yt), (a + .30, yt if e else yb), .036, -.13, -.075 - e * .003) for a in (-.45, .15) for e in (0, 1)]
                frame(k, -.225, .42, .225, 1.0, -.09, .055, .05); k.disc('white', .04, -.09, 10, PI, -PI, 0, 1.36); reveal(k, 1.54, 2.42); D > 1 and lace(k, 'grille', -.72, .05, .72, 2.37, -.17, 'laces'); frame(k, -.87, -.1, .87, 2.52, 0, .1, .06)
                k.sweep([(-.98, 0), (.98, 0)], [(0, 2.52), (.08, 2.52), (.08, 2.80), (.14, 2.84), (.14, 2.92), (0, 2.95)], ['white'] * 5); k.sweep([(-1.0, 0), (1.0, 0)], [(0, -.42), (.06, -.42), (.12, -.2), (.2, -.16), (.2, -.1), (0, -.02)], ['white', 'white', 'white', 'green', 'green']); k.box('white', -.95, -.95, 0, .95, -.62, .04)
            for x, wd in ((6.24, 1.0), (3.52, .95)):
                pil(k, s * x, wd, 1.5, 5.75, head='white'); k.rect('yellow', s * x - .1, 2.62, s * x + .1, 4.62, .165)
    portal(k, D)
    for sg in (1, -1):
        k.comp = 'west'
        with k.side(90 * sg, w):
            c = -32.2 * sg; k.wall('yellow', c - 3.6, c + 3.6, 1.2, 6.1, [(c + s * 1.62 - .6, 2.45, c + s * 1.62 + .6, 4.87) for s in (-1, 1)])
            for s in (-1, 1):
                with k.move(c + s * 1.62, 2.45): grid(k, 1.2, 2.42, [.16, .3, .3, .16], [.11, .2, .22, .22, .16, .11], {(0, 0): 'X', (3, 0): 'X', (0, 4): 'X', (3, 4): 'X', (1, 2): '/', (2, 2): '\\', (1, 3): '\\', (2, 3): '/'}); reveal(k, 1.2, 2.42); frame(k, -.7, -.1, .7, 2.52, 0, .1, .06); sill(k, 1.6, br=False)
            for x in (-3.1, 0, 3.1): pil(k, c + x, .85, 1.35, 5.75)


def leaf(k, D):
    """leaf of the west door (48): crossed panes, nine panes, a solid field, steel foot; origin at the hinge foot, 1.18 wide"""
    w, h = 1.17, 3.0; k.box('white', 0, 0, -.05, w, h, 0, ''); z = 0
    pane = lambda a, b, c, d: (k.rect('glass', a, b, c, d, .006), frame(k, a - .02, b - .02, c + .02, d + .02, .0, .03, .02))
    for a in (.15, .64): pane(a, 2.78, a + .38, 2.88); pane(a, 2.2, a + .38, 2.68); k.bar('white', (a, 2.2), (a + .38, 2.68), .04, .006, .017); k.bar('white', (a, 2.68), (a + .38, 2.2), .04, .006, .016); pane(a, 2.0, a + .38, 2.1)
    for i, (a, b) in enumerate(((.15, .30), (.36, .81), (.87, 1.02))):
        for c, d in ((1.72, 1.86), (1.28, 1.66), (1.08, 1.22)): pane(a, c, b, d)
    frame(k, .12, .28, 1.05, .98, 0, .035, .02); k.box('steel', .01, .015, 0, w - .01, .25, .012); x = w - .075
    P = [(x - .032, .84), (x + .032, .84), (x + .037, .87), (x + .037, 1.31), (x + .02, 1.36), (x - .02, 1.36), (x - .037, 1.31), (x - .037, .87)]; prism(k, 'steel', P, 0, .012)
    if k.D > 1: k.rod('steel', (x - .012, 1.05, .055), (x - .012, 1.27, .055), .011, 6); [k.rod('steel', (x - .012, y, .01), (x - .012, y, .058), .009, 5) for y in (1.06, 1.26)]; [k.disc('dark', .006, .0125, 6, PI, -PI, x + a, b) for a in (-.018, .018) for b in (.86, .90, 1.31, 1.34)]; k.disc('dark', .012, .0126, 8, PI, -PI, x, .95)
    for y in (.42, 2.12, 2.56): k.rod('steel', (-.012, y, .012), (-.012, y + .16, .012), .012, 6) if k.D > 1 else k.box('steel', -.02, y, 0, .01, y + .16, .02)


def portal(k, D):
    k.comp = 'portal'; cy = 5.48; z = 0; hw = 2.95
    with k.side(180, 36.3):
        A = np.linspace(PI, 0, 25); R = 2.4; k.poly('yellow', [(-hw, 1.0), (-R, 1.0), (-R, cy)] + [(R * math.cos(t), cy + R * math.sin(t)) for t in A[1:-1]] + [(R, cy), (R, 1.0), (hw, 1.0), (hw, 7.9), (2.0, 7.9), (0, 9.65), (-2.0, 7.9), (-hw, 7.9)], 0)
        for s in (-1, 1): Q = [(s * hw, 1.0, 0), (s * hw, 7.9, 0), (s * hw, 7.9, -3.0), (s * hw, 1.0, -3.0)]; k.ring3('yellow', Q[::-1] if s > 0 else Q)
        with k.move(0, cy):
            k.annulus('white', 2.02, 2.4, -.05, .10, 24); k.annulus('white', 2.10, 2.32, 0, .16, 24); k.annulus('white', 2.36, 2.44, 0, .2, 24); k.annulus('white', 2.66, 2.83, 0, .05, 26); k.annulus('white', 2.70, 2.79, 0, .075, 26)
            k.disc('white', 2.02, -.10, 24); k.annulus('white', 1.12, 1.46, -.05, .08, 20); k.annulus('white', 1.40, 1.5, 0, .13, 20); k.annulus('white', 1.10, 1.2, 0, .12, 20)
            q = lambda r, t: (r * math.cos(t), r * math.sin(t)); dg = math.pi / 180
            for a0, a1 in ((2, 30.5), (46, 82.5), (97.5, 134), (149.5, 178)):  # lattice in the ring: blue and ochre panes
                a0, a1 = a0 * dg, a1 * dg; r0, r1 = 1.53, 1.98; m = 3; T = np.linspace(a1, a0, m + 1); w = lambda r, t, z: (*q(r, t), z)
                for i in range(m):
                    t0, t1 = T[i], T[i + 1]; c = ((r0 + r1) / 2, (t0 + t1) / 2)
                    for n, (u, v) in enumerate((((r0, t1), (r0, t0)), ((r0, t0), (r1, t0)), ((r1, t0), (r1, t1)), ((r1, t1), (r0, t1)))): k.add([w(*c, -.09), w(*v, -.09), w(*u, -.09)], [(0, 1, 2)] if n % 2 else [(0, 1, 2)], 'stainb' if n % 2 == i % 2 else 'staint')
                    k.bar('white', q(r0, t0), q(r1, t1), .045, -.09, -.02); k.bar('white', q(r1, t0), q(r0, t1), .045, -.09, -.025)
                k.annulus('white', r0 - .03, r0 + .03, -.1, -.01, 6, a1, a0); k.annulus('white', r1 - .03, r1 + .03, -.1, -.01, 6, a1, a0); [k.bar('white', q(r0, t), q(r1, t), .06, -.1, -.01) for t in (a0, a1)]
            for t in (38.2, 90, 141.8):  # panelled piers
                with k.move(1.755 * math.cos(t * dg), 1.755 * math.sin(t * dg), -.04, rz=(t - 90) * dg): k.box('white', -.13, -.25, 0, .13, .25, .10, 'b'); frame(k, -.10, -.21, .10, .21, .10, .035, .02); D > 1 and frame(k, -.05, -.16, .05, .16, .10, .02, .012)
            R1, R2 = .64, 1.11; N = [(90 + 30 * j) * dg for j in range(3, -4, -1)]
            for a, b in zip(N, N[1:]):  # outer fan: an ochre wedge between two purple ones
                o = (a + b) / 2; k.add([(*p, -.08) for p in (q(R1, a), q(R1, b), q(R2, b), q(R2, o), q(R2, a))], [(0, 1, 3)], 'staint'); k.add([(*p, -.08) for p in (q(R1, a), q(R2, o), q(R2, (a + o) / 2), q(R2, a))], [(0, 1, 2, 3)], 'stainp'); k.add([(*p, -.08) for p in (q(R1, b), q(R2, b), q(R2, (b + o) / 2), q(R2, o))], [(0, 1, 2, 3)], 'stainp')
                k.bar('white', q(R1, a), q(R2, o), .04, -.08, 0); k.bar('white', q(R2, o), q(R1, b), .04, -.08, -.004)
            for a in N: k.bar('white', q(R1, a), q(R2, a), .04, -.08, .004)
            I = [180 * dg, 164 * dg, 132 * dg, 90 * dg, 48 * dg, 16 * dg, 0]
            for i, (a, b) in enumerate(zip(I, I[1:])): T = np.linspace(a, b, 4); k.add([(0, 0, -.08)] + [(*q(R1, t), -.08) for t in T], [(0, j + 2, j + 1) for j in range(3)], 'stainb' if i in (1, 4) else 'staint')
            for a in I[1:-1]: k.bar('white', q(.18, a), q(R1, a), .04, -.08, 0)
            k.annulus('white', R1 - .03, R1 + .03, -.08, .012, 18); k.annulus('white', .0, .20, -.08, .03, 12); k.box('ochre', -.02, -.05, .03, .02, 0, .06)
            k.sweep([(-2.4, 0), (2.4, 0)], [(0, -.30), (.08, -.30), (.12, -.22), (.12, -.06), (.17, -.04), (.17, .02), (0, .03)], ['white'] * 6)
        [k.box('white', *sorted((s * 2.38, s * 2.955))[:1], 4.95, 0, sorted((s * 2.38, s * 2.955))[1], cy + .03, .035, 'bd') for s in (-1, 1)]; [k.box('white', min(s * 2.38, s * 2.955), 4.93, 0, max(s * 2.38, s * 2.955), 4.99, .055, 'b') for s in (-1, 1)]
        H = [(s * 1.78 - .21, 2.72, s * 1.78 + .21, 4.94) for s in (-1, 1)] + [(-1.2, FL, 1.2, 4.61), (-1.15, 4.77, 1.15, 5.07)]; k.wall('white', -R, R, 1.0, cy, H, .02)
        for s in (-1, 1):
            with k.move(s * 1.78, 2.72): n = 6; grid(k, .42, 2.22, [1], [1] * n, {(0, j): 'X' for j in range(n)}, .002, cut=False, glass='staint', xt=.036); [k.bar('white', (-.19, y), (.19, y), .001, -.1, -.09) for y in ()]; k.disc('white', .04, -.05, 8, PI, -PI, 0, 1.11); [k.bar('white', (0, 1.11 - .33), (0, 1.11 + .33), .014, -.12, -.10), k.bar('white', (-.18, 1.11), (.18, 1.11), .014, -.12, -.10)] if D > 1 else None; reveal(k, .42, 2.22); frame(k, -.29, -.08, .29, 2.30, .02, .08, .05); k.sweep([(-.36, 0), (.36, 0)], [(0, -.2), (.1, -.18), (.16, -.14), (.16, -.09), (0, -.06)], ['lime'] * 4)
            k.rect('yellow', s * 1.78 - .27, 2.0, s * 1.78 + .27, 2.18, .03); k.box('white', s * 1.25 - .06, FL, .02, s * 1.25 + .06, 5.1, .1)
            with k.move(s * 2.66, 0): lamp(k, 0, 4.05, .02, D)
        with k.move(0, 4.77): grid(k, 2.3, .30, [1] * 7, [1], {(i, 0): 'X' for i in range(7)}, .001, cut=False, glass='stainb', xt=.030); reveal(k, 2.3, .3)
        k.box('white', -1.3, 5.08, .02, 1.3, 5.17, .11); k.box('white', -1.3, 4.62, .02, 1.3, 4.76, .07); k.add([(-1.2, FL, 0), (1.2, FL, 0), (1.2, 4.61, 0), (-1.2, 4.61, 0), (-1.2, FL, -.16), (1.2, FL, -.16), (1.2, 4.61, -.16), (-1.2, 4.61, -.16)], [(0, 4, 7, 3), (5, 1, 2, 6), (7, 6, 2, 3)], 'white')
        with k.move(-1.19, FL + .02, -.10): leaf(k, D)
        with k.move(1.19, FL + .02, -.10):
            m = np.diag([-1., 1, 1, 1]); a = len(k.F); k.push(m); leaf(k, D); k.pop(); k.F[a:] = [(P[::-1], M, C, None if u is None else u[::-1], None if n is None else n[::-1]) for P, M, C, u, n in k.F[a:]]
        # gable
        G = [(-3.0, 7.46), (-1.87, 7.46), (0, 9.12), (1.87, 7.46), (3.0, 7.46)]; cornice(k, G, 0, 1.05, 1, plan=False, frieze=.3, step=.17); wc = 3.60
        cornice(k, [(3.0, 0), (wc, 0), (wc, -2.75)], 7.46 + 1.09 * 1.05, 1.05, 1, frieze=.6, step=.17); cornice(k, [(-wc, -2.75), (-wc, 0), (-3.0, 0)], 7.46 + 1.09 * 1.05, 1.05, 1, frieze=.6, step=.17)
        for s in (-1, 1): Q = [(s * 2.9, 7.47, 0), (s * (wc + .02), 7.47, 0), (s * (wc + .02), 7.47, -2.75), (s * 2.9, 7.47, -2.75)]; k.ring3('white', Q[::-1] if s > 0 else Q)
        # tympanum: white field with a hollow foot; triangles in the corners; white caps under the ends of the cornice (48)
        A = np.linspace(.62, PI - .62, 9); k.poly('white', [(1.14, 8.30)] + [(.0 + 2.05 * math.cos(t) * .55, 6.55 + 1.97 * math.sin(t) + .0) for t in A] + [(-1.14, 8.30), (0, 9.38)], .025) if False else prism(k, 'white', [(-1.14, 8.32), (-.55, 8.47), (0, 8.52), (.55, 8.47), (1.14, 8.32), (0, 9.38)], 0, .03)
        for s in (-1, 1):
            T = [(-2.80, 7.56), (-2.80, 6.90), (-2.32, 7.56)]; loop(k, T if s < 0 else [(-x, y) for x, y in T[::-1]], .045, 0, .035)
            B = [(2.72, 7.16), (3.02, 7.16), (3.06, 7.36), (3.16, 7.44), (3.16, 7.60), (2.72, 7.60)]; prism(k, 'white', B if s > 0 else [(-x, y) for x, y in B[::-1]], -1.0, .10); a, b = sorted((s * 2.70, s * 3.92)); k.box('white', a, 7.60, -1.2, b, 7.80, .16, ''); k.box('white', a, 7.80, -1.2, b, 7.86, .12, ''); a, b = sorted((s * 2.72, s * wc)); k.box('white', a, 7.42, -.3, b, 7.60, .035, '')
        P = [(-4.28, 8.56), (-2.30, 8.57), (0, 10.62), (2.30, 8.57), (4.28, 8.56)]; q = OV + .04; tp = [8.62, 8.62, 11.02, 8.62, 8.62]
        for i, (a, b) in enumerate(zip(P, P[1:])):  # edge of sheet metal in front, then the roof behind it
            k.quad('green', (a[0], a[1] - .06, q), (b[0], b[1] - .06, q), (b[0], b[1] + .10, q), (a[0], a[1] + .10, q)); k.quad('green', (b[0], b[1] - .06, q), (a[0], a[1] - .06, q), (a[0], a[1] - .02, q - .12), (b[0], b[1] - .02, q - .12))
        for s in (-1, 1):
            k.roof([(s * 2.30, 8.67, q), (0, 10.72, q), (0, 10.72, -2.9), (s * 2.30, 8.67, -2.9)], step=.7)
            f = lambda *V: k.roof([(s * x, y, z) for x, y, z in V], step=.70); f((2.30, 8.66, q), (4.28, 8.66, q), (3.55, 8.80, -1.05), (2.30, 8.80, -1.05)); f((2.30, 8.66, -2.8), (4.28, 8.66, -2.8), (3.55, 8.80, -1.05), (2.30, 8.80, -1.05)); k.quad('green', *[(s * 4.29, 8.50, q), (s * 4.29, 8.50, -2.8), (s * 4.29, 8.67, -2.8), (s * 4.29, 8.67, q)][::s]); f((4.28, 8.66, q), (4.28, 8.66, -2.8), (3.55, 8.80, -1.05))
            for (x, z0), (y, z1), t in (((4.12, -2.8), (2.2, -2.8), 1),): Q = [(s * x, 6.9 if t else 7.9, z0), (s * y, 6.9 if t else 7.9, z1), (s * y, 8.67, z1), (s * x, 8.67, z0)]; k.quad('green' if t else 'white', *(Q if (s > 0) else Q[::-1]))
            flood(k, s * 3.25, 8.78, -1.0)
        k.add([(-2.30, 8.67, -2.9), (2.30, 8.67, -2.9), (0, 10.72, -2.9)], [(1, 0, 2)], 'green')
        lace(k, 'gcross', -.65, 10.35, .65, 12.85, OV + .06)
    # ---- steps, cheek walls, railings
    k.comp = 'stepsW'; r = FL / 9
    with k.side(180, 0):
        def slab(x0, x1, z0, z1, y): tread(k, x0, x1, z0, z1, y, D)
        slab(-1.8, 1.8, 35.7, 38.2, FL)
        for i in range(1, 6): slab(-1.8, 1.8, 38.0, 38.2 + .33 * i, FL - r * i)
        for i, (w, q) in enumerate(((3.3, 40.25), (4.03, 40.92), (4.8, 41.6))): slab(-w, w, 38.5 + i * .3, q, r * (3 - i))
        for s in (-1, 1):
            a, b = sorted((s * 1.8, s * 2.72)); k.box('granite', a, -1, 36.0, b, 1.9, 39.42, 'b'); k.box('granite', a - .04, 1.9, 35.95, b + .04, 2.0, 39.5, 'b'); frame(k, a + .15, .5, b - .15, 1.7, 39.42, .07, .03, 'granite')
            rail(k, [(s * 1.7, 2.0 + .0 - .44, 36.9), (s * 1.7, FL, 38.15), (s * 1.74, r * 3, 39.86)], D); rail(k, [(s * 1.74, r * 3, 39.86), (s * 3.12, r * 3, 39.86), (s * 4.5, r * 1, 39.86)], D)
            for q in (4.55, 5.85): planter(k, s * q, 37.75, D)


def tread(k, x0, x1, z0, z1, y, D):
    """granite step: slabs with joints, nosing, trodden hollow in the middle, edges knocked a little"""
    n = max(4, round((x1 - x0) / .3)) if D > 1 else 3; X = np.linspace(x0, x1, n + 1); c, w = (x0 + x1) / 2, (x1 - x0) / 2; e = k.R.normal(0, 1, (n + 1, 2)).clip(-2, 2); y0 = -1.0
    f = [(x, y - .009 * math.exp(-((x - c) / (.45 * w)) ** 2) - abs(e[i][0]) * .0018, z1 + .025 + e[i][1] * .0022) for i, x in enumerate(X)]; q = [(x, y, z0) for x in X]; b = .008; P = q + [(a, h, z - b) for a, h, z in f] + [(a, h - b, z) for a, h, z in f] + [(a, y - .04, z1 + .02) for a, h, z in f] + [(a, y - .04, z1) for a, _, _ in f] + [(a, y0, z1) for a, _, _ in f]; m = n + 1
    k.add(P, [((r + 1) * m + i, (r + 1) * m + i + 1, r * m + i + 1, r * m + i) for r in range(5) for i in range(n)], 'granite')
    for x, s in ((x0, -1), (x1, 1)): Q = [(x, y0, z0), (x, y0, z1), (x, y, z1 + .02), (x, y, z0)]; k.ring3('granite', Q if s < 0 else Q[::-1])


def chips(k, x0, x1, n, z, y0=.02, y1=.54):
    """scraped paint and knocked edges of the red plinth (48)"""
    if k.D < 2: return
    for _ in range(n):
        x, y = k.R.uniform(x0, x1), y1 - abs(k.R.normal(0, .16)); y = max(y0, y); r = k.R.uniform(.012, .05); m = 7; k.ring3('shade' if k.R.random() < .6 else 'grey', [(x + r * k.R.uniform(.5, 1.6) * math.cos(2 * PI * i / m), min(y1, y + r * k.R.uniform(.4, .9) * math.sin(2 * PI * i / m)), z) for i in range(m)])


def rail(k, P, D, h=.95):
    """wrought railing: iron posts, two pipes, scrolls between"""
    for p in P:
        with k.move(*p):
            k.box('iron', -.045, -.3, -.045, .045, h + .04, .045, 'd')
            if D > 1: k.revolve('iron', [(.085, -.02), (.085, .05), (.06, .09), (.045, .10)], 4, PI / 4 * 0, False); k.revolve('iron', [(.05, h + .03), (.075, h + .05), (.075, h + .07), (.03, h + .09), (.02, h + .11)], 4, 0, False); k.ball('iron', 0, h + .155, 0, .055, 8, 4)
            else: k.box('iron', -.05, h + .05, -.05, .05, h + .19, .05)
    for a, b in zip(P, P[1:]):
        a, b = np.array(a, float), np.array(b, float)
        for q in (h, h - .12, .12): k.rod('iron', a + (0, q, 0), b + (0, q, 0), .026 if q == h else .014, 5)
        n = max(1, round(np.linalg.norm(b - a) / .68)); u0, v0, u1, v1 = CELLS['panel']
        for i in range(n): p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n; k.quad('lacei', p + (0, .13, 0), q + (0, .13, 0), q + (0, h - .12, 0), p + (0, h - .12, 0), [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


def planter(k, x, z, D):
    g = gnd(-z, x) + .03; k.box('granite', x - .42, g, z - .22, x + .42, g + .08, z + .22, ''); k.add([(x + sx * (.40 + t * .07), g + .08 + t * .40, z + sz * (.20 + t * .06)) for t in (0, 1) for sx, sz in ((-1, 1), (1, 1), (1, -1), (-1, -1))], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], 'granite'); k.box('granite', x - .5, g + .48, z - .29, x + .5, g + .55, z + .29, 't'); k.add([(x - .43, g + .5, z + .22), (x + .43, g + .5, z + .22), (x + .43, g + .5, z - .22), (x - .43, g + .5, z - .22)], [(0, 1, 2, 3)], 'dark'); 
    for s in (-1, 1): k.add([(x - .5, g + .55, z + s * .29), (x + .5, g + .55, z + s * .29), (x + .5, g + .55, z + s * .22), (x - .5, g + .55, z + s * .22)], [(0, 1, 2, 3)[::s]], 'granite')
    if D > 1:
        for i in range(9): q = x - .36 + i * .09; k.box('granite', q - .02, g + .12, z + .2, q + .02, g + .42, z + .275)


def round_steps(k, sg, D):
    """half round flight before the side doors: 8 risers in the south, 14 in the north where the ground lies lower"""
    k.comp = 'stepsS' if sg > 0 else 'stepsN'; c = -.28; z0 = 16.1 if sg > 0 else 16.3; n, R = (8, 4.97) if sg > 0 else (14, 6.62); y0 = gnd(c, sg * (z0 + R)); TP = FL - .13; r = (TP - y0) / n; tr = (R - 2.62) / (n - 1); m = 28 if D > 1 else 14
    with k.side(90 * sg, 0):
        cc = c * sg
        for i in range(n):
            q = 2.62 + tr * i; y = TP - r * i; T = [PI * (1 - j / m) for j in range(m + 1)]; P = [(cc + q * math.cos(t), z0 + q * math.sin(t)) for t in T]; low = y - r - .06 if i < n - 1 else y0 - .8
            k.sweep(P, [(0, low), (0, y - .035), (.025, y - .035), (.025, y), (-tr - .03 if i else -.02, y)], ['granite'] * 4, False, True, False); 
            if not i: k.add([(cc, y, z0 - .2)] + [(p[0], y, p[1]) for p in P], [(0, j + 1, j + 2) for j in range(m)], 'granite')
        k.box('granite', cc - 2.62, -1, z0 - .4, cc + 2.62, TP, z0 + .02, 'bd'); k.box('granite', cc - 1.45, TP - .1, z0 - .4, cc + 1.55, FL, z0 + .42, 'bd')
        for s in (-1, 1):
            q = R + .12; yb = gnd(c + s * sg * q, sg * (z0 + 1.3)); rail(k, [(cc + s * 1.72, TP, z0 + .45), (cc + s * 1.72, TP, z0 + 1.35)], D); rail(k, [(cc + s * 1.72, TP, z0 + 1.35), (cc + s * (1.72 + (q - 1.72) * .5), (TP + yb) / 2 + .05, z0 + 1.5), (cc + s * q, yb, z0 + 1.6)], D)


def extras(k, D):
    """small things on single photographs: stair lift (47, 03), cable with clips beside a window (43, 47), plaque on the bell tower (48, 44)"""
    k.comp = 'stepsS'; g = gnd(-6, 17.6) + .03; k.box('door', -6.5, g + .1, 17.25, -5.5, g + .95, 17.42, ''); k.box('door', -6.5, g + .1, 17.42, -5.5, g + .16, 18.05, '')
    if D > 1:
        for y in (.3, .5, .7): k.box('grey', -6.45, g + y, 17.42, -5.55, g + y + .03, 17.44, 'b')
    for h in (.42, .92): k.rod('door', (-5.45, g + h, 17.5), (-2.15, FL + h, 17.42), .035, 6)
    for t in (.05, .5, .97): x = -5.45 + 3.3 * t; y = g + (FL - g) * t; k.rod('door', (x, y - .15, 17.5 - .08 * t), (x, y + .92, 17.5 - .08 * t), .03, 5)
    k.comp = 'bodyS'
    with k.side(90, 13.214):
        if D > 1:
            k.rod('grey', (11.75, 1.6, .02), (11.75, 6.0, .02), .011, 4); [k.box('grey', 11.73, y, 0, 11.77, y + .03, .035, 'b') for y in np.arange(1.9, 6, .62)]; k.rod('grey', (11.75, 7.2, .02), (11.75, 12.1, .02), .011, 4); [k.box('grey', 11.73, y, 0, 11.77, y + .03, .035, 'b') for y in np.arange(7.4, 12, .62)]
    k.comp = 'tower'
    with k.side(180, 21.285 + 3.56):
        k.box('dark', -3.42, 19.64, .0, -2.66, 20.28, .09)
        if D > 1: [k.box('grey', -3.32 + .05 * (i % 2), 20.16 - i * .1, .09, -2.76 - .06 * ((i * 7) % 3), 20.185 - i * .1, .093, 'btdlr') for i in range(5)]


def side_door(k, sg, c, D):
    """small door of the altar side under a flat canopy; the stairs run along the wall. Leaf and stairs below the railing are hidden by trees: plain"""
    k.rect('door', c - .55, FL, c + .55, 3.81, -.16); reveal_at(k, c, FL, 1.1, 3.81 - FL); k.box('door', c - .012, FL, -.16, c + .012, 3.81, -.14)
    for s in (-1, 1):
        with k.move(c + s * .74, FL): fluted(k, 0, .32, 3.81 - FL)
    with k.move(c, FL): hood(k, 2.4, 3.81 - FL, f=.12, s=.9)
    a, b = sorted((-6.79 * sg, -11.05 * sg)); xo = -11.05 * sg; d = 2.19; e = 1 if xo == a else -1; hx = lambda q: xo + e * q  # roof with a hip at the outer end
    V = [(xo, 5.12, d), (-6.79 * sg, 5.12, d), (-6.79 * sg, 5.74, .05), (hx(1.35), 5.74, .05)]; k.roof(V, 'green', step=.62); k.roof([(xo, 5.12, d), (hx(1.35), 5.74, .05), (xo, 5.12, 0)], 'green', step=.62)
    k.box('white', a, 4.62, d - .06, b, 5.12, d, ''); q0, q1 = sorted((xo, hx(.06))); k.box('white', q0, 4.62, 0, q1, 5.12, d, ''); k.quad('white', (a, 4.66, 0), (b, 4.66, 0), (b, 4.66, d), (a, 4.66, d)); k.rod('pipe', (a, 5.10, d + .05), (b, 5.10, d + .05), .055, 5)
    run_at(k, 'lattice', a, b, 4.10, .50, 1.42, d - .03); u0, v0, u1, v1 = CELLS['lattice']; k.quad('lacew', (xo, 4.10, 0), (xo, 4.10, d), (xo, 4.60, d), (xo, 4.60, 0), [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    k.comp = 'fence'; g = gnd(17.4, 12.4 * sg) + .03; n = max(3, round((FL - g) / .17)); h = (FL - g) / n; q = 2.8 / (n - 1)
    k.push(np.linalg.inv(k.M[-1]))
    with k.side(90 * sg, 0):
        x0, x1 = sorted((16.56 * sg, 18.22 * sg)); tread(k, x0, x1, 6.8, 9.6, FL, D); [tread(k, x0, x1, 9.55 + q * (i - 1), 9.6 + q * i, FL - h * i, D) for i in range(1, n)]
    x = 18.12; rail(k, [(x, FL, sg * 7.1), (x, FL, sg * 9.5), (x, g, sg * 12.35)], D); k.pop(); k.comp = 'east'


def reveal_at(k, x, y, w, h):
    with k.move(x, y): reveal(k, w, h)


def run_at(k, cell, x0, x1, y, h, step, z):
    n = max(1, round((x1 - x0) / step)); w = (x1 - x0) / n
    for i in range(n): lace(k, cell, x0 + i * w, y, x0 + (i + 1) * w, y + h, z)


def east(k, D):
    k.comp = 'east'
    with k.side(0, 13.05):  # body, upper storey beside the sanctuary, and the ends of the lower storey
        k.wall('yellow', -13.214, 13.214, 1.4, 12.5, [(s * 8.75 - .525, 8.9, s * 8.75 + .525, 10.88) for s in (-1, 1)])
        for s in (-1, 1):
            with k.move(s * 8.75, 8.9): up_window(k, kind='oct')
            pil(k, s * 12.73, .97, 7.5, 12.42, False); a, b = sorted((s * 9.75, s * 12.2)); k.sweep([(a, 0), (b, 0)], [(0, 8.46), (.05, 8.46), (.05, 8.78), (.09, 8.8), (.09, 8.86), (0, 8.89)], ['white'] * 5)
    with k.side(0, 15.03):
        k.wall('yellow', -6.8, 6.8, 6.8, 12.5, [(s * 4.0 - .525, 8.9, s * 4.0 + .525, 10.88) for s in (-1, 1)] + [(-1.07, 8.9, 1.07, 11.63)])
        for s in (-1, 1):
            with k.move(s * 4.0, 8.9): up_window(k, kind='oct')
            pil(k, s * 6.38, .82, 7.9, 12.42, False); pil(k, s * 2.65, .72, 8.0, 12.42, False)
        with k.move(0, 8.9): up_window(k, wide=True)
        raised(k, 0, D)
    for sg in (-1, 1):
        with k.side(90 * sg, 6.8): a, b = sorted((13.0 * sg, 15.03 * sg)); k.wall('yellow', a, b, 6.8, 12.5); pil(k, sg * 14.6, .82, 7.9, 12.42, False)
        with k.side(90 * sg, 11.88):
            a, b = sorted((13.0 * sg, 16.56 * sg)); q = 14.35 * sg; k.wall('yellow', a, b, 1.4, 6.3, [(q - .51, 2.64, q + .51, 4.99)])
            with k.move(q, 2.64): grid(k, 1.02, 2.35, [.23, .46, .23], R7); reveal(k, 1.02, 2.35); D > 1 and lace(k, 'grille', -.5, 0, .5, 2.35, -.16); [fluted(k, s * .72, .34, 2.35) for s in (-1, 1)]; hood(k, 1.95, 2.35, f=.18); sill(k, 1.95)
            pil(k, 16.1 * sg, .9, 1.5, 6.03)
        with k.side(0, 16.56): zc = -8.4 * sg; k.wall('yellow', *sorted((-6.7 * sg, -11.88 * sg)), 1.4, 6.3, [(zc - .55, FL, zc + .55, 3.81)]); side_door(k, sg, zc, D); pil(k, -11.42 * sg, .9, 1.5, 6.03); k.push(np.eye(4)); (lambda: None)(); k.pop()
        with k.side(90 * sg, 6.79): k.wall('yellow', *sorted((16.5 * sg, 18.09 * sg)), 1.4, 6.3); pil(k, 17.62 * sg, .8, 1.5, 6.03)
    with k.side(0, 18.09):
        k.wall('yellow', -6.79, 6.79, 1.4, 6.9, [(s * 4.55 - .665, 2.6, s * 4.55 + .665, 4.88) for s in (-1, 1)] + [(-1.185, 2.6, -.165, 4.95), (.165, 2.6, 1.185, 4.95)])
        for s in (-1, 1):
            with k.move(s * 4.55, 2.6): low_window(k)
            pil(k, s * 6.33, .85, 1.5, 6.03); pil(k, s * 2.65, .75, 1.5, 6.03)
        with k.move(0, 2.6): low_window(k, dbl=True, h=2.35)
        pointed(k, 0, D, 1.2, 6.74)
    # fence of the east court with its gates, corner posts (47, 73)
    k.comp = 'fence'; E = 20.9
    pts = [(16.7, 15.35), (E, 15.35)] + [(E, z) for z in np.linspace(15.35, -15.2, 12)[1:]] + [(16.7, -15.2)]; rail(k, [(x, gnd(x, z) + .03, z) for x, z in pts], D, 1.25)
    for sg in (1, -1): z = 13.1 * sg; rail(k, [(16.75, gnd(16.7, sg * 15.3) + .03, sg * 15.3), (16.75, gnd(16.7, sg * 12.3) + .03, sg * 12.3)], D, 1.25)
    # cage of the air conditioners on the south side (47)
    Q = [(6.75, 13.5), (6.75, 14.75), (9.7, 14.75), (9.7, 13.5)]; rail(k, [(x, gnd(x, z) + .03, z) for x, z in Q], D, 1.45)
    for x in (7.5, 8.9): g = gnd(x, 14) + .1; k.box('white', x - .45, g, 13.65, x + .45, g + .85, 14.05, 'd'); 


# ---------------------------------------------------------------- roofs, cornices round the plan, ground
def roofs(k, D):
    k.comp = 'roof'; s = .39; e = 13.19; W, E, Z = -13.917, 13.717, 13.881; c = (W + E) / 2; h = (E - W) / 2; q = 7.0
    for g in (1, -1): notch(k, W, E, e, Z, 13.2, q, s, -.13 - 2.86, -.13 + 2.86, g)
    for P in ([(E, e, Z), (E, e, -Z), (E - q, e + s * q, -Z + q), (E - q, e + s * q, Z - q)], [(W, e, -Z), (W, e, Z), (W + q, e + s * q, Z - q), (W + q, e + s * q, -Z + q)]): k.roof(P)
    k.roof([(W + q, e + s * q, Z - q), (E - q, e + s * q, Z - q), (E - q, e + s * q, -Z + q), (W + q, e + s * q, -Z + q)], step=99)
    a, b, z, y = -29.22, -6.5, 7.587, 12.96; r = y + .28 * z
    for g in (1, -1): k.roof([(a, y, g * z), (b, y, g * z), (b, r, 0), (-28.42, r, 0), (-28.42, y + .28 * (z - 3.06), g * 3.06), (a, y + .28 * (z - 3.06), g * 3.06)], step=.30)
    x = 15.697; z = 7.467; r = e + s * z
    for g in (1, -1): k.roof([(6, e, g * z), (x, e, g * z), (x - z, r, 0), (6, r, 0)])
    n = 2.86; yi = e + s * .68
    for g in (1, -1): k.roof([(x, e, g * z), (x, e, g * n), (x - z + n, r - s * n, g * n)])
    k.roof([(x - .68, yi, n), (x - .68, yi, -n), (x - z + n, r - s * n, -n), (x - z, r, 0), (x - z + n, r - s * n, n)])
    # narthex: hipped, ridge along the nave
    a, z, y = -36.437, 7.53, 6.33; m = .36; r = y + m * z; b = -28.63; t = .288; n = 2.94
    for g in (1, -1):
        k.roof([(a, y, g * z), (b, y, g * z), (b, r, 0), (a + t * z, r, 0)], step=.42); k.roof([(a, y, g * z), (a, y, g * n), (a + t * (z - n), y + m * (z - n), g * n)], step=.68); k.rod('green', (a, y + .02, g * z), (a + t * (z - n), y + m * (z - n) + .02, g * n), .03, 4)
        k.quad('green', *[(b + .04, y, g * z), (b + .04, r, 0), (b + .04, r + .12, 0), (b + .04, y + .12, g * z)][::g])
    # porches: lean-to with hips
    for g in (1, -1):
        x0, x1, z0, z1, y = -7.697, 7.137, 17.097, 13.21, 6.77; d = z0 - z1; t = y + .385 * d; o = 1.95; c = -.21; notch(k, x0, x1, y, z0, 16.42, d, .385, c - o, c + o, g); k.roof([(x1, y, g * z0), (x1, y, g * z1), (x1 - d, t, g * z1)]); k.roof([(x0, y, g * z1), (x0, y, g * z0), (x0 + d, t, g * z1)])
    # low east: main part, corners
    y = 6.74; x0, z = 18.757, 7.457; d = x0 - 15.03; o = 2.2
    for g in (1, -1): k.roof([(x0, y, g * z), (x0, y, g * o), (15.03, y + s * d, g * o), (15.03, y + s * d, g * (z - d))])
    k.roof([(18.08, y + s * .68, o), (18.08, y + s * .68, -o), (15.03, y + s * d, -o), (15.03, y + s * d, o)]) 
    for g in (1, -1):
        k.roof([(x0, y, g * z), (15.03, y, g * z), (15.03, y + s * d, g * (z - d))]); X, Zc = 17.227, 12.547; k.roof([(X, y, g * Zc), (X, y, g * 6.8), (13.05, y + s * (X - 13.05), g * 6.8), (13.05, y + s * (X - 13.05), g * (Zc - X + 13.05))]); k.roof([(X, y, g * Zc), (13.05, y, g * Zc), (13.05, y + s * (X - 13.05), g * (Zc - X + 13.05))])
        # narrow roofs over the lower cornice
        for P in ([(-13.917, y, g * 13.881), (-7.4, y, g * 13.881), (-7.4, 7.1, g * 13.21), (-13.25, 7.1, g * 13.21)], [(6.9, y, g * 13.881), (13.717, y, g * 13.881), (13.05, 7.1, g * 13.21), (6.9, 7.1, g * 13.21)], [(-13.917, y, g * 13.881), (-13.917, y, g * 7.4), (-13.25, 7.1, g * 7.4), (-13.25, 7.1, g * 13.21)], [(-28.7, y, g * 7.587), (-13.25, y, g * 7.587), (-13.25, 7.1, g * 6.92), (-28.7, 7.1, g * 6.92)], [(13.717, y, g * 13.881), (13.717, y, g * 11.9), (13.05, 7.1, g * 11.9), (13.05, 7.1, g * 13.21)]): k.roof(P, step=.9)
    # west side of the body between nave and corner
    for g in (1, -1):
        k.comp = 'body' + ('S' if g > 0 else 'N')
        with k.side(180, 13.25):
            zc = 9.95 * g; k.wall('yellow', *sorted((6.8 * g, 13.214 * g)), 1.4, 6.3, [(zc - 1.185, 2.64, zc - .165, 4.99), (zc + .165, 2.64, zc + 1.185, 4.99)]); k.wall('yellow', *sorted((6.8 * g, 13.214 * g)), 6.3, 12.5, [(zc - .525, 8.68, zc + .525, 10.66)])
            with k.move(zc, 2.64): low_window(k, dbl=True, h=2.35)
            with k.move(zc, 8.68): up_window(k, kind='oct')
            pil(k, 12.73 * g, .97, 1.5, 6.03); pil(k, 12.73 * g, .97, 7.5, 12.42, False)
    # cresting on the flanks of the corners (47, 73)
    k.comp = 'roof'
    for x, g in ((-13.4, -1), (13.2, 1)):
        for z in (1, -1): along(k, [(x, 13.42, z * 13.2), (x, 13.42, z * 8.2)], 'crest', .62, 1.3)
    for z in (1, -1): along(k, [(13.4, 13.42, z * 6.98), (14.84, 13.42, z * 6.98), (14.84, 13.42, z * 2.1)], 'crest', .62, 1.3)
    for z in (1, -1): along(k, [(-34.6, 6.62, z * 6.83), (-28.9, 6.62, z * 6.83)], 'crest', .68, 1.14); D > 1 and [(k.rod('white', (-34.7, 7.05, z * 6.2), (-28.9, 7.05, z * 6.2), .022, 4), [k.rod('white', (x, 6.62, z * 6.83), (x, 7.05, z * 6.2), .018, 4) for x in np.arange(-34.6, -28.9, 1.13)])]
    for z in (1, -1): along(k, [(-29.0, 13.36, z * 6.5), (-29.0, 14.31, z * 3.13)], 'crest', .60, 1.12)
    for z in (1, -1): along(k, [(-13.0, 13.5, z * 13.3), (-9.2, 13.5, z * 13.3)], 'crest', .62, 1.3); along(k, [(9.0, 13.5, z * 13.3), (12.8, 13.5, z * 13.3)], 'crest', .62, 1.3)


def cornices(k, D):
    k.comp = 'eaves'; c = -.13
    for g in (1, -1):
        f = (lambda P: P) if g > 0 else (lambda P: [(x, -z) for x, z in P[::-1]]); n = 'S' if g > 0 else 'N'
        k.comp = 'body' + n
        cornice(k, f([(-13.25, 7.0), (-13.25, 13.214), (c - 2.95, 13.214)]), 13.19, frieze=1); cornice(k, f([(c + 2.95, 13.214), (13.05, 13.214), (13.05, 6.8), (15.03, 6.8), (15.03, 2.95)]), 13.19, frieze=1)
        cornice(k, f([(-13.25, 6.92), (-13.25, 13.214), (-7.03, 13.214)]), 6.74, .62, frieze=.6, step=.16); cornice(k, f([(6.47, 13.214), (13.05, 13.214), (13.05, 11.88), (16.56, 11.88), (16.56, 6.79), (18.09, 6.79), (18.09, 2.85)]), 6.74, .62, frieze=.6, step=.16)
        k.comp = 'nave' + n; cornice(k, f([(-29.2, 6.92), (-13.25, 6.92)]), 12.96, frieze=1); cornice(k, f([(-28.7, 6.92), (-13.25, 6.92)]), 6.74, .62, frieze=.6, step=.16)
        k.comp = 'porch' + n; cornice(k, f([(-7.03, 13.2), (-7.03, 16.43), (-.21 - 2.85, 16.43)]), 6.77, .62, frieze=.6, step=.16); cornice(k, f([(-.21 + 2.85, 16.43), (6.47, 16.43), (6.47, 13.2)]), 6.77, .62, frieze=.6, step=.16)
        k.comp = 'west'; cornice(k, f([(-35.77, 2.9), (-35.77, 6.863), (-28.63, 6.863)]), 6.33, .56, frieze=.3, step=.16)
        k.comp = 'plinth'; plinth(k, f([(-35.77, 2.4), (-35.77, 6.863), (-28.63, 6.9), (-13.25, 6.9), (-13.25, 13.214), (-7.03, 13.214), (-7.03, 16.43), (-2.0, 16.43)])); plinth(k, f([(1.55, 16.43), (6.47, 16.43), (6.47, 13.214), (13.05, 13.214), (13.05, 11.88), (16.56, 11.88), (16.56, 6.79), (18.09, 6.79), (18.09, 0)]))
        if D > 1:
            for a, z, x0, x1, n in ((180, 35.77, 3.0 * g, 6.8 * g, 9), (90 * g, 13.214, -13 * g, -7.4 * g, 8), (90 * g, 16.43, 2.2 * g, 6.3 * g, 7), (90 * g, 6.9, -28 * g, -14 * g, 12)):
                with k.side(a, z): chips(k, *sorted((x0, x1)), n, .163)
        if D > 1:  # vents of the cellar in the red band
            for x, z in ((-11.5, 13.214), (-24, 6.9), (-17, 6.9), (11.2, 13.214)):
                with k.side(90 * g, z): k.box('dark', x * g - .2, .22, .1, x * g + .2, .42, .172)


def ground(k, D):
    k.comp = 'ground'; import json; E = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'edge.json'))); P = [(x, z) for x, z in E['polygon_local']]; h = lambda x, z: gnd(x, z) + .03
    T = ear_plan(P); k.add([(x, h(x, z), z) for x, z in P], [t[::-1] if up(P, t) else t for t in T], 'granite')
    for a, b in zip(P, P[1:] + P[:1]): k.quad('granite', (b[0], h(*b), b[1]), (a[0], h(*a), a[1]), (a[0], h(*a) - .4, a[1]), (b[0], h(*b) - .4, b[1]))
    def drain(a, b, w=.075):
        a, b = np.array(a, float), np.array(b, float); d = (b - a) / np.linalg.norm(b - a); n = np.array([-d[1], d[0]]) * w; q = [a - n, b - n, b + n, a + n]; Q = [(p[0], h(*p) + .006, p[1]) for p in q]; s = np.cross(np.subtract(Q[1], Q[0]), np.subtract(Q[2], Q[0]))[1]; k.ring3('dark', Q if s > 0 else Q[::-1])
    for L in ([(-39.4, -8), (-39.4, -4.75)], [(-39.4, 4.75), (-39.4, 8)], [(-41.5, -4.7), (-41.5, 4.7)], [(-41.5, -4.7), (-39.4, -4.7)], [(-41.5, 4.7), (-39.4, 4.7)], [(16.7, -14.3), (16.7, 14.3)], [(-8.1, 14.4), (-8.1, 18)], [(7.7, 14.4), (7.7, 18)]): drain(*L)


def ear_plan(P):
    from kernel import ear
    return ear(P)


def up(P, t):
    a, b, c = (P[i] for i in t); return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0


def trim_uv(k):
    """gold and lamps lie on a plain field, panes on one of two pictures, left or right way round, so that no two windows look alike"""
    S = CELLS['solid']; m = ((S[0] + S[2]) / 2, (S[1] + S[3]) / 2); R = np.random.default_rng(43); neg = {i: n for i, n in enumerate(NAMES) if MAT[n][0] < 0}
    for i, (P, mt, c, uv, nr) in enumerate(k.F):
        if mt not in neg or uv is not None: continue
        P = np.asarray(P); q = [m] * len(P)
        if neg[mt] == 'glass':
            n = np.cross(P[1] - P[0], P[2] - P[0]); h = np.array([n[2], 0, -n[0]]); l = np.linalg.norm(h); a = P @ (h / l) if l > 1e-9 else P[:, 0]; b = P[:, 1]; f = R.random() < .5; u0, v0, u1, v1 = CELLS['pane2' if R.random() < .22 else 'pane']; s = (a - a.min()) / max(1e-6, np.ptp(a)); t = (b - b.min()) / max(1e-6, np.ptp(b)); s = 1 - s if f else s; q = [(u0 + (u1 - u0) * x, v0 + (v1 - v0) * y) for x, y in zip(s, t)]
        k.F[i] = (P, mt, c, q, nr)


def build(D=2):
    k = K(D)
    for g in (1, -1): side(k, g, D); nave_side(k, g, D); round_steps(k, g, D)
    front(k, D); narthex(k, D); east(k, D); roofs(k, D); cornices(k, D); ground(k, D); main_drum(k, D); belfry(k, D)
    extras(k, D)
    for n, x, z in (('dSE', 9.36, 9.33), ('dSW', -9.62, 9.33), ('dNE', 9.36, -9.33), ('dNW', -9.62, -9.33)): small_drum(k, n, x, z, D)
    trim_uv(k); return k


if __name__ == '__main__':
    import collections, time
    for D in (2, 1):
        t = time.time(); k = build(D); c = collections.Counter(); m = collections.Counter()
        from kernel import NAMES
        for P, mt, comp, *_ in k.F: c[comp] += len(P) - 2; m[NAMES[mt]] += len(P) - 2
        print('D', D, 'faces', len(k.F), 'triangles', sum(c.values()), 's', round(time.time() - t, 1)); print('  ', c.most_common()); print('  ', m.most_common())
