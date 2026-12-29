"""Openwork of the cathedral as one picture with holes: crestings, wrought scrolls, cut crosses. Drawn by hand after photographs, white on transparent; the colour comes from the vertices.
python3 lace.py <out.png>    CELLS = place of every pattern (u0, v0, u1, v1), v upwards"""
import math, sys
S, SH = 1024, 2560; PI = math.pi
BOX = {'crest': (0, 0, 512, 244), 'rail': (0, 256, 256, 512), 'grille': (256, 256, 512, 704), 'mesh': (520, 256, 776, 512), 'gablecrest': (520, 0, 1016, 216), 'gcross': (784, 256, 1016, 536), 'snow': (784, 544, 1016, 904), 'dormercrest': (0, 712, 360, 968), 'kcross': (368, 712, 512, 912), 'bracket': (520, 520, 776, 728), 'valance': (520, 736, 776, 806), 'fleur': (520, 816, 776, 984), 'flower': (0, 524, 116, 640), 'pboard': (124, 524, 248, 640), 'fin': (784, 912, 860, 1016),
       'crossA': (0, 1024, 512, 1760), 'crossB': (520, 1024, 900, 1790), 'chainA': (908, 1024, 964, 1960), 'chainB': (972, 1024, 1020, 1960), 'pane': (0, 1776, 256, 2040), 'pane2': (264, 1776, 520, 2040), 'solid': (528, 1810, 640, 1922), 'lattice': (528, 1930, 896, 2040), 'door': (0, 2048, 352, 2552), 'panel': (360, 2048, 680, 2368), 'text': (360, 2376, 680, 2552)}
CELLS = {n: ((a + 1) / S, 1 - (d - 1) / SH, (c - 1) / S, 1 - (b + 1) / SH) for n, (a, b, c, d) in BOX.items()}


def draw():
    from PIL import Image, ImageDraw
    k = 4; im = Image.new('L', (S * k, SH * k), 0); g = None; last = [None, None]
    def cell(n):
        nonlocal g
        if last[0]: b = tuple(v * k for v in BOX[last[0]]); im.paste(last[1].crop(b), b)
        if not n: return
        last[0], last[1] = n, Image.new('L', (S * k, SH * k), 0); g = ImageDraw.Draw(last[1])
        a, b, c, d = BOX[n]; w, h = c - a, d - b
        P = lambda x, y: ((a + x * w) * k, (d - y * h) * k)
        class C:
            W, H = w, h
            def line(s, pts, t): q = [P(*p) for p in pts]; g.line(q, 255, int(t * k), 'curve'); [g.ellipse((x - t * k / 2, y - t * k / 2, x + t * k / 2, y + t * k / 2), 255) for x, y in (q[0], q[-1])]
            def ring(s, x, y, r, t): X, Y = P(x, y); g.ellipse((X - r * k, Y - r * k, X + r * k, Y + r * k), 255); r -= t; g.ellipse((X - r * k, Y - r * k, X + r * k, Y + r * k), 0)
            def dot(s, x, y, r, v=255): X, Y = P(x, y); g.ellipse((X - r * k, Y - r * k, X + r * k, Y + r * k), v)
            def ell(s, x, y, rx, ry, v=255): X, Y = P(x, y); g.ellipse((X - rx * w * k, Y - ry * h * k, X + rx * w * k, Y + ry * h * k), v)
            def poly(s, pts, v=255): g.polygon([P(*p) for p in pts], v)
            def spiral(s, x, y, r, a0, turn, t, r1=.12): s.line([(x + r * (1 - (1 - r1) * i / 30) * math.cos(a0 + turn * i / 30) / w, y + r * (1 - (1 - r1) * i / 30) * math.sin(a0 + turn * i / 30) / h) for i in range(31)], t)
        return C()
    c = cell('crest')  # rails, posts with small crosses, two rows of rings with a dot, slanting braces (47, 48)
    for y in (.05, .15, .80): c.line([(0, y), (1, y)], 10)
    for x in (0, .5, 1): c.line([(x, 0), (x, .93)], 13); c.dot(x, .93, 10); c.line([(x - .025, .86), (x + .025, .86)], 8)
    for o in (0, .5):  # one section: wide arc, two rings high in the middle, one low at each side, small rings by the posts, rays from the middle of the foot
        c.line([(o + .25 + .235 * math.cos(PI * i / 24), .15 + .60 * math.sin(PI * i / 24)) for i in range(25)], 7); c.line([(o + .25, .15), (o + .25, .78)], 8)
        for q in (-1, 1): c.line([(o + .25, .15), (o + .25 + q * .10, .42)], 7); c.line([(o + .25, .15), (o + .25 + q * .20, .34)], 7); c.ring(o + .25 + q * .068, .57, 29, 19); c.ring(o + .25 + q * .165, .34, 29, 19); c.ring(o + .25 + q * .205, .67, 19, 8)
    c = cell('rail')
    # lyre of curls round a rod with a ring under the hand rail (2024, from the square)
    c.line([(.5, 0), (.5, .86)], 6); c.ring(.5, .93, 15, 5); c.line([(0, 0), (0, 1)], 6); c.line([(1, 0), (1, 1)], 6)
    for q in (-1, 1):
        for v in (-1, 1):
            c.line([(.5 + q * (.02 + .30 * math.sin(PI * .62 * i / 24)), .45 + v * .34 * (1 - math.cos(PI * .62 * i / 24)) / 1.37) for i in range(25)], 5)
            c.spiral(.5 + q * .19, .45 + v * .285, 26, 0 if q > 0 else PI, q * v * 7.5, 5, .2); c.spiral(.5 + q * .37, .45 + v * .13, 20, PI if q > 0 else 0, -q * v * 7, 4.5, .2); c.line([(.5 + q * .30, .45 + v * .22), (.5 + q * .40, .45 + v * .36)], 4)
        c.dot(.5 + q * .05, .45, 8)
    c = cell('grille')  # sheaves of rods with curled ends (43)
    for cx in (.02, .5, .98):
        for cy, h in ((.5, .16), (.79, .10), (.21, .10)):
            for s in (-1, 1): c.line([(cx, cy - h), (cx, cy + h)], 3.4); c.line([(cx + s * .075, cy - h), (cx + s * .025, cy), (cx + s * .075, cy + h)], 3.4); c.line([(cx + s * .04, cy - h), (cx + s * .012, cy), (cx + s * .04, cy + h)], 3); c.spiral(cx + s * .14, cy - h * .62, 14, PI if s > 0 else 0, -s * 5.5, 3.6); c.spiral(cx + s * .14, cy + h * .62, 14, PI if s > 0 else 0, s * 5.5, 3.6)
        c.line([(cx - .1, .5), (cx + .1, .5)], 7)
    c = cell('mesh')
    for i in range(-8, 9): c.line([(i / 8, 0), (i / 8 + 1, 1)], 3.2); c.line([(i / 8 + 1, 0), (i / 8, 1)], 3.2)
    c = cell('gablecrest')  # half round cut board with a wave at both ends (47)
    A = [(.5 + .36 * math.cos(t), .12 + .82 * math.sin(t)) for t in [PI * i / 40 for i in range(41)]]; c.poly(A); c.poly([(.03, .02), (.97, .02), (.97, .2), (.03, .2)]); c.dot(.045, .2, 20); c.dot(.955, .2, 20); c.dot(.045, .2, 7, 0); c.dot(.955, .2, 7, 0)
    for i in range(7):
        t = PI * (i + .5) / 7; x, y = .5 + .25 * math.cos(t), .14 + .56 * math.sin(t); c.dot(x, y, 26, 0); u, v = .5 + .13 * math.cos(t), .14 + .30 * math.sin(t); c.dot(u, v, 14, 0)
    for i in range(7): t = PI * (i + .5) / 7; c.dot(.5 + .185 * math.cos(t), .14 + .44 * math.sin(t), 8, 0); c.line([(.5, .15), (.5 + .33 * math.cos(t), .15 + .75 * math.sin(t))], 7)
    c.poly([(.44, .18), (.56, .18), (.5, .46)]); c.dot(.5, .3, 6, 0)
    c = cell('gcross')  # cut cross with trefoil ends over two curls (47, 48)
    N = lambda *q: [((x - 55) / 490, 1 - (y - 45) / 945) for x, y in q]; e = lambda x, y, rx, ry, v=0: c.ell(*N((x, y))[0], rx / 490, ry / 945, v)
    for m in (0, 1):  # both halves
        f = (lambda *q: N(*q)) if not m else (lambda *q: N(*[(588 - x, y) for x, y in q])); g2 = (lambda x: x) if not m else (lambda x: 588 - x)
        e(g2(182), 815, 66, 92, 255); e(g2(178), 818, 38, 58); e(g2(236), 238, 52, 50, 255); e(g2(232), 236, 27, 25); e(g2(236), 366, 52, 50, 255); e(g2(238), 356, 24, 20); e(g2(108), 938, 50, 48, 255)
        c.poly(f((294, 690), (294, 850), (175, 985), (120, 985), (150, 905), (225, 850), (232, 700))); c.poly(f((294, 395), (240, 400), (220, 520), (242, 650), (232, 710), (294, 710)))
        c.poly(f((73, 232), (150, 262), (215, 268), (215, 335), (150, 345), (80, 378), (104, 303))); c.poly(f((214, 65), (262, 112), (294, 45), (294, 200), (245, 200))); e(g2(108), 938, 14, 13)
    e(294, 300, 82, 78, 255); c.poly(N((294, 385), (318, 450), (270, 450)), 0); c.poly(N((294, 100), (312, 140), (294, 180), (276, 140)), 0); [c.poly(N((x - 42, 304), (x, 292), (x + 42, 304), (x, 318)), 0) for x in (150, 438)]
    c = cell('kcross')  # cross on the keel gable (48): four stars on a drilled disc, spikes between, stem of rings
    N = lambda *q: [((x - 52) / 468, 1 - (y - 35) / 645) for x, y in q]; e = lambda x, y, rx, ry, v=0: c.ell(*N((x, y))[0], rx / 468, ry / 645, v); X, Y = 286, 253
    for a, b in ((400, 148), (170, 146), (411, 360), (172, 366)): c.line(N((X, Y), (a, b)), 3.6)
    e(X, Y, 102, 102, 255)
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        e(X + dx * 70, Y + dy * 68, 44, 44, 255)
        if dy != 1: u, v = X + dx * 150, Y + dy * 142; c.poly(N((u + 82, v), (u + 22, v + 20), (u, v + 84), (u - 22, v + 20), (u - 82, v), (u - 22, v - 20), (u, v - 84), (u + 22, v - 20))); e(u, v, 30, 30, 255)
    for y in (390, 465): e(X + 4, y, 47, 46, 255)
    c.poly(N((262, 330), (312, 330), (330, 480), (342, 540), (330, 600), (344, 625), (344, 680), (252, 680), (252, 625), (266, 600), (252, 540), (262, 480)))
    slots = [(X + dx * d, Y + dy * d * .97) for d in (70, 150) for dx, dy in ((1, 0), (-1, 0), (0, -1))] + [(X, Y + 66), (X + 4, 390), (X + 4, 465)]
    for u, v in slots: h = abs(v - Y) < 5; [e(u + (0 if h else q * 11), v + (q * 11 if h else 0), 18 if h else 6, 6 if h else 18) for q in (-1, 1)]
    for i in range(4): t = PI / 4 + PI / 2 * i; e(X + 55 * math.cos(t), Y + 55 * math.sin(t), 9, 9); e(X + 14 * math.cos(t), Y + 14 * math.sin(t), 6, 6)
    c = cell('snow')  # cross like a snowflake on a cut stem (48, 45)
    for i in range(8): t = PI / 4 * i; r = .36 if i % 2 == 0 else .26; c.line([(.5, .74), (.5 + r * math.cos(t), .74 + r * .66 * math.sin(t))], 13); c.dot(.5 + r * math.cos(t), .74 + r * .66 * math.sin(t), 13); [c.line([(.5 + r * .62 * math.cos(t), .74 + r * .41 * math.sin(t)), (.5 + r * .85 * math.cos(t + q), .74 + r * .56 * math.sin(t + q))], 8) for q in (-.32, .32)]
    c.ring(.5, .74, 26, 11); c.line([(.5, 0), (.5, .55)], 16); c.ring(.36, .24, 25, 10); c.ring(.64, .24, 25, 10); c.line([(.2, .02), (.8, .02)], 12); c.line([(.25, .02), (.5, .4), (.75, .02)], 11)
    c = cell('dormercrest')  # board with three round holes, a hollow line above, a tall end with a point (45)
    c.poly([(0, .1), (1, .1), (1, .95), (.96, .62), (.6, .62), (.3, .56), (0, .56)]); [c.dot(x, .34, 46, 0) for x in (.17, .45, .73)]; [c.dot(x, y, 7, 0) for x in (.31, .59, .87) for y in (.2, .47)]; c.dot(.965, .95, 14); c.poly([(.93, 0), (1, 0), (1, .2), (.93, .2)])
    c = cell('bracket')  # lace of the canopy brackets
    c.poly([(0, 1), (1, 1), (1, .88), (.55, .74), (.24, .5), (.1, .2), (.08, 0), (0, 0)])
    for x, y, r in ((.12, .82, 17), (.32, .82, 15), (.52, .87, 11), (.7, .92, 7), (.1, .6, 12), (.24, .66, 9), (.07, .4, 8), (.05, .22, 5)): c.dot(x, y, r, 0)
    c = cell('valance'); c.poly([(0, 1), (1, 1), (1, .5), (0, .5)]); [c.poly([(i / 8, .55), ((i + 1) / 8, .55), ((i + .5) / 8, .02)]) for i in range(8)]; [c.dot((i + .5) / 8, .62, 6, 0) for i in range(8)]
    c = cell('fleur')  # leaf ornament on the canopy (03, 47)
    c.poly([(.5, 1), (.58, .8), (.54, .72), (.66, .74), (.7, .56), (.6, .52), (.72, .42), (.84, .44), (.88, .28), (.98, .22), (1, .02), (0, .02), (.02, .22), (.12, .28), (.16, .44), (.28, .42), (.4, .52), (.3, .56), (.34, .74), (.46, .72), (.42, .8)])
    for x, y, r in ((.5, .6, 10), (.38, .26, 13), (.62, .26, 13), (.2, .17, 9), (.8, .17, 9), (.5, .22, 9)): c.dot(x, y, r, 0)
    c = cell('flower')  # twelve petals with a hole each on a stem (48)
    c.line([(.5, 0), (.5, .5)], 9)
    for i in range(12): t = PI * (i + .5) / 6 - PI / 2; c.line([(.5, .53), (.5 + .33 * math.cos(t), .53 + .33 * math.sin(t))], 6); c.dot(.5 + .36 * math.cos(t), .53 + .36 * math.sin(t), 11)
    c.dot(.5, .53, 13)
    for i in range(12): t = PI * (i + .5) / 6 - PI / 2; c.dot(.5 + .37 * math.cos(t), .53 + .37 * math.sin(t), 3.4, 0)
    c.dot(.5, .53, 4, 0)
    c = cell('pboard')  # cut board with hollow flanks and drilled rows (48)
    c.poly([(.02, 0), (.98, 0), (1, .06), (.97, .13), (.90, .15), (.80, .15), (.70, .24), (.62, .40), (.60, .58), (.68, .66), (.66, .78), (.58, .80), (.56, 1), (.44, 1), (.42, .80), (.34, .78), (.32, .66), (.40, .58), (.38, .40), (.30, .24), (.20, .15), (.10, .15), (.03, .13), (0, .06)])
    for x, y, q in ((.5, .70, 4), (.42, .68, 3), (.58, .68, 3), (.43, .30, 2.6), (.57, .30, 2.6), (.38, .20, 2.6), (.62, .20, 2.6), (.33, .10, 2.6), (.67, .10, 2.6), (.5, .10, 4), (.5, .22, 3), (.5, .44, 3)): c.dot(x, y, q, 0)
    c = cell('fin')  # corner board: post with a scroll towards the middle (48)
    c.line([(.05, 0), (.05, .96)], 6); c.poly([(0, .45), (.30, .42), (.55, .48), (.95, .44), (.98, .52), (.70, .60), (.42, .66), (.26, .80), (.16, .98), (0, 1)])
    for x, y, q in ((.16, .80, 4), (.20, .68, 4), (.34, .56, 4), (.60, .53, 3)): c.dot(x, y, q, 0)
    # ---- cross of the bell tower and of the main dome: six panes of clear glass in gilded rings, drops at the ends (42)
    c = cell('crossA'); N = lambda *q: [((x - 1040) / 850, 1 - (y - 540) / 1225) for x, y in q]; z = 512 / 850; L = lambda t, *q: c.line(N(*q), t * z); Rg = lambda x, y, q, t=10: c.ring(*N((x, y))[0], (q + t / 2) * z, t * z)
    def oval(x, y, a, b): L(8, *[(x + a * math.cos(PI * i / 10), y + b * math.sin(PI * i / 10)) for i in range(21)])
    def drop(tx, ty, bx, by, w=21): d = math.hypot(bx - tx, by - ty); u = ((bx - tx) / d, (by - ty) / d); v = (-u[1] * w, u[0] * w); m = (tx + u[0] * d * .45, ty + u[1] * d * .45); L(8, (tx, ty), (m[0] + v[0], m[1] + v[1]), (bx + v[0], by + v[1]), (bx - v[0], by - v[1]), (m[0] - v[0], m[1] - v[1]), (tx, ty))
    for x, y in ((1462, 969), (1215, 968), (1709, 968), (1461, 730), (1461, 1207), (1465, 1462)): Rg(x, y, 80, 11)
    for q in ((1336, 968, 36, 21), (1586, 968, 36, 21), (1462, 850, 21, 38), (1462, 1088, 21, 38), (1464, 1334, 21, 43), (1466, 1582, 21, 33)): oval(*q)
    for q in ((1041, 969, 1122, 969), (1887, 969, 1802, 969), (1459, 546, 1459, 620), (1283, 731, 1362, 731), (1639, 731, 1560, 731), (1216, 800, 1216, 880), (1218, 1148, 1218, 1070), (1703, 800, 1703, 880), (1706, 1148, 1706, 1070), (1348, 857, 1402, 912), (1576, 857, 1522, 912), (1348, 1082, 1402, 1026), (1576, 1082, 1522, 1026), (1285, 1210, 1364, 1210), (1641, 1210, 1562, 1210), (1261, 1464, 1340, 1464), (1671, 1462, 1594, 1462)): drop(*q)
    for x, y in ((1405, 607), (1513, 607), (1346, 676), (1578, 680), (1346, 780), (1573, 779), (1160, 866), (1266, 864), (1111, 914), (1114, 1026), (1160, 1085), (1268, 1086), (1652, 862), (1753, 860), (1815, 917), (1812, 1024), (1757, 1083), (1653, 1083), (1352, 1158), (1580, 1160), (1353, 1266), (1577, 1264), (1323, 1400), (1605, 1398), (1329, 1538), (1600, 1538), (1368, 1433), (1370, 1500), (1556, 1433), (1556, 1500)): Rg(x, y, 15, 7)
    for s in (-1, 1):
        X = lambda *q: [(1462 + s * (1462 - x), y) for x, y in q]
        L(8, *X((1362, 768), (1408, 796), (1434, 846), (1424, 896), (1396, 926), (1346, 936), (1300, 924), (1276, 880))); L(8, *X((1276, 1062), (1300, 1014), (1346, 1002), (1396, 1012), (1424, 1042), (1434, 1092), (1408, 1142), (1364, 1172)))
        L(8, *X((1362, 694), (1408, 672), (1420, 624), (1462, 624))); L(8, *X((1362, 694), (1362, 768))); L(8, *X((1202, 880), (1184, 916), (1124, 934), (1124, 1004), (1184, 1026), (1202, 1070), (1290, 1070))); L(8, *X((1202, 880), (1290, 880)))
        L(8, *X((1364, 1172), (1364, 1250), (1420, 1284), (1440, 1334), (1424, 1384), (1340, 1410), (1340, 1520), (1414, 1534), (1440, 1580), (1430, 1622))); L(8, *X((1346, 796), (1280, 852))); L(8, *X((1280, 1098), (1342, 1148))); L(8, *X((1352, 1282), (1326, 1384)))
        L(8, *X((1436, 1622), (1378, 1664), (1376, 1762), (1405, 1762))); L(11, *X((1405, 1764), (1405, 1684), (1424, 1640), (1465, 1622)))
        for a, b in (((1400, 590), (1398, 541)), ((1340, 660), (1326, 596)), ((1160, 850), (1159, 790))): L(13, *X(a, b))
    L(16, (1400, 1760), (1530, 1760))
    # ---- cross of the four small domes: eight ends, boxes with a pane each, trefoils, slanting foot bar (42)
    c = cell('crossB'); N = lambda *q: [((x - 33) / 190, 1 - (y - 85) / 383) for x, y in q]; z = 2.; L = lambda t, *q: c.line(N(*q), t * z); Rg = lambda x, y, q, t=2.6: c.ring(*N((x, y))[0], (q + t / 2) * z, t * z)
    for s in (-1, 1): L(3.2, (128 + s * 9, 146), (128 + s * 9, 392)); L(3.2, (58, 214 + s * 9), (198, 214 + s * 9)); L(3.2, (78, 300 + s * 8), (178, 333 + s * 8))
    for y in (146, 165, 186, 205, 224, 245, 265, 285, 305, 326, 345, 365, 384): L(2.6, (119, y), (137, y))
    for y in (155, 175, 196, 235, 255, 275, 295, 316, 335, 355, 375): Rg(128, y, 5.6)
    for x in (58, 79, 99, 118, 138, 157, 177, 198): L(2.6, (x, 205), (x, 223))
    for x in (68, 89, 108, 148, 167, 187): Rg(x, 214, 5.6)
    for x in (78, 97, 117, 139, 159, 178): y = 300 + (x - 78) * .33; L(2.6, (x, y - 8), (x, y + 8))
    for x in (88, 107, 149, 168): Rg(x, 300 + (x - 78) * .33, 5)
    Rg(128, 214, 14, 4)
    for x, y in ((49, 205), (41, 214), (49, 223), (61, 198), (74, 198), (61, 230), (74, 230), (207, 205), (215, 214), (207, 223), (181, 198), (194, 198), (181, 230), (194, 230), (108, 147), (100, 155), (108, 163), (148, 147), (156, 155), (148, 163), (119, 136), (137, 136), (128, 127), (70, 290), (66, 300), (72, 310), (186, 326), (190, 337), (182, 345)): Rg(x, y, 4, 2.6)
    for s in (-1, 1):
        for q in (-1, 1): c.poly(N((128 + s * 32, 214 + q * 32), (128 + s * 16, 214 + q * 8), (128 + s * 8, 214 + q * 16)))
        L(3, (128 + s * 60, 194), (128 + s * 61, 168)); L(3.4, (128 + s * 12, 392), (128 + s * 12, 464)); L(3, (128 + s * 12, 418), (128 + s * 26, 418)); L(3, (128 + s * 12, 446), (128 + s * 30, 446)); Rg(128 + s * 20, 396, 6); Rg(128 + s * 22, 432, 6); Rg(128 + s * 26, 456, 5)
    L(3, (128, 122), (128, 90)); L(5, (114, 465), (142, 465))
    # ---- chains: links with gilded balls and eight-pointed stars (bell tower, main dome); links with small beads (small domes)
    c = cell('chainA'); W_, H_ = 56, 936
    for i in range(78): y = (i + .5) / 78; [c.ring(.5, y, 4.6, 2.2) if i % 2 == 0 else c.line([(.5, y - .006), (.5, y + .006)], 2.8)]
    for y in (.12, .16, .36, .57, .60, .80, .95): c.dot(.5, y, 10.5)
    for y in (.25, .28, .47, .69, .88): c.poly([(.5 + (23 if t % 2 == 0 else 11) * math.cos(PI * t / 8) / W_, y + (23 if t % 2 == 0 else 11) * math.sin(PI * t / 8) / H_) for t in range(16)])
    c = cell('chainB'); c.line([(.5, 0), (.5, 1)], 3.2)
    for i in range(19): c.dot(.5, (i + .5) / 19, 8 if i % 3 else 10)
    c = cell('solid'); c.poly([(-.01, -.01), (1.01, -.01), (1.01, 1.01), (-.01, 1.01)])
    c = cell('pane'); c.poly([(-.01, -.01), (1.01, -.01), (1.01, 1.01), (-.01, 1.01)]); c = cell('pane2'); c.poly([(-.01, -.01), (1.01, -.01), (1.01, 1.01), (-.01, 1.01)]); c = cell('door'); c.poly([(-.01, -.01), (1.01, -.01), (1.01, 1.01), (-.01, 1.01)])
    c = cell('lattice')  # valance of the east doors: crossed laths in squares, stars at the crossings (view from the south-east, 2024)
    for y in (.04, .96): c.line([(0, y), (1, y)], 9)
    for i in range(6): c.line([(i / 6, .04), ((i + 1) / 6, .96)], 6); c.line([((i + 1) / 6, .04), (i / 6, .96)], 6); c.line([(i / 6, 0), (i / 6, 1)], 7); c.line([((i + .5) / 6, .04), ((i + .5) / 6, .96)], 5); c.line([(i / 6, .5), ((i + 1) / 6, .5)], 5); c.dot((i + .5) / 6, .5, 9)
    c.line([(1, 0), (1, 1)], 7)
    c = cell('panel')  # railing: rosette of curls round a diamond, ring under the hand rail (north porch, 2026)
    c.line([(.5, 0), (.5, .86)], 7); c.ring(.5, .925, 20, 6); c.line([(0, .46), (1, .46)], 6); c.line([(0, 0), (0, 1)], 8); c.line([(1, 0), (1, 1)], 8); cx, cy = .5, .46
    for sx in (-1, 1):
        for sy in (-1, 1):
            c.spiral(cx + sx * .105, cy + sy * .285, 26, PI if sx > 0 else 0, -sx * sy * 6.2, 6.5, .25); c.spiral(cx + sx * .285, cy + sy * .105, 26, -PI / 2 * sy, sx * sy * 6.2, 6.5, .25)
            c.line([(cx + sx * .02, cy + sy * .20), (cx + sx * .10, cy + sy * .205), (cx + sx * .19, cy + sy * .25), (cx + sx * .22, cy + sy * .33), (cx + sx * .20, cy + sy * .42)], 5.5); c.line([(cx + sx * .20, cy + sy * .02), (cx + sx * .205, cy + sy * .10), (cx + sx * .25, cy + sy * .19), (cx + sx * .33, cy + sy * .22), (cx + sx * .42, cy + sy * .20)], 5.5)
            c.poly([(cx + sx * .19, cy + sy * .19), (cx + sx * .23, cy + sy * .30), (cx + sx * .34, cy + sy * .34), (cx + sx * .30, cy + sy * .23)])
    for x, y in ((0, .20), (0, -.20), (.20, 0), (-.20, 0)): c.dot(cx + x, cy + y, 11)
    c.poly([(cx, cy + .065), (cx + .065, cy), (cx, cy - .065), (cx - .065, cy)]); c.ring(cx, cy, 13, 3)
    c = cell('text'); from PIL import ImageFont
    a, b, d, e = BOX['text']
    for t, y, z_ in (('КІРУ', .60, 40), ('ВХОД', .36, 40), ('ENTRANCE', .12, 40)):
        f = ImageFont.truetype('DejaVuSans-Bold.ttf', z_ * k); w = g.textlength(t, font=f); s_ = min(1, 300 * k / w); f = ImageFont.truetype('DejaVuSans-Bold.ttf', int(z_ * k * s_)); w = g.textlength(t, font=f); g.text(((a + d) / 2 * k - w / 2, (e - (y + .23) * 176) * k), t, 255, font=f)
    c.poly([(.18, .86), (.66, .86), (.66, .82), (.84, .90), (.66, .98), (.66, .94), (.18, .94)])
    cell(None); a = im.resize((S, SH), Image.LANCZOS); out = Image.new('RGB', (S, SH), (255, 255, 255)); shades(out); out.putalpha(a); return out


def shades(out):
    """grey pictures that multiply the colour of the vertices: panes with a dim sky and the inner sash, panes with a pale curtain, relief of the porch doors"""
    import numpy as np
    from PIL import Image, ImageDraw, ImageFilter
    R = np.random.default_rng(7); w, h = 256, 264; y, x = np.mgrid[0:h, 0:w]; x = x / w; y = y / h; n = np.asarray(Image.fromarray((R.random((14, 14)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), float) / 255
    sky = .80 - .42 * np.clip((y - .1) / .55, 0, 1) - .22 * np.clip((y + (n - .5) * .5 - .62) / .10, 0, 1) + (n - .5) * .05
    P = sky.copy()
    for a, b, v in ((.0, .07, 1), (.93, 1, 1), (.47, .53, 1)): P = np.where((x > a) & (x < b), P * .45 + .30, P)
    P = np.where((np.abs(y - .33) < .018) | (y < .05), P * .45 + .30, P); a, b, c, d = BOX['pane']; out.paste(Image.fromarray((np.clip(P, .06, 1) * 255).astype(np.uint8)).convert('RGB'), (a, b))
    u = np.abs(x - .5) * 2; gap = .10 + .32 * np.clip(y - .35, 0, 1); f = .80 + .10 * np.sin(x * 74 + np.sin(y * 5) * .8) + .05 * np.sin(x * 31 + 1) - .12 * y; P = np.where(u > gap, f, sky * .8); a, b, c, d = BOX['pane2']; out.paste(Image.fromarray((np.clip(P, .06, 1) * 255).astype(np.uint8)).convert('RGB'), (a, b))
    k = 3; a, b, c, d = BOX['door']; w, h = c - a, d - b; hi = Image.new('L', (w * k, h * k), 120); g = ImageDraw.Draw(hi); X = lambda px, py: ((px - 155) / 558 * w * k, (py - 160) / 820 * h * k); box = lambda x0, y0, x1, y1, v, t: g.rectangle((*X(x0, y0), *X(x1, y1)), outline=v, width=int(t * k))
    for i in range(52):
        t0 = 2 * PI * i / 52; q = []
        for t, r_ in ((t0 - .032, 100), (t0 - .032, 420), (t0 + .032, 420), (t0 + .032, 100)): q.append(X(435 + r_ * math.cos(t), 280 + r_ * math.sin(t)))
        g.polygon(q, fill=165)
    g.rectangle((*X(150, 396), *X(720, 985)), fill=120); m = X(435, 280); q = 92 / 558 * w * k; g.ellipse((m[0] - q, m[1] - q, m[0] + q, m[1] + q), fill=100, outline=190, width=2 * k); s = lambda x0, y0, x1, y1: g.rectangle((*X(x0, y0), *X(x1, y1)), fill=195); s(429, 215, 441, 340); s(405, 238, 465, 249); s(418, 222, 452, 229); s(395, 335, 475, 346); s(410, 324, 460, 336); g.line((*X(415, 292), *X(455, 306)), 195, 3 * k)
    g.line((*X(155, 400), *X(713, 400)), 40, 3 * k); g.line((*X(435, 400), *X(435, 985)), 20, 3 * k)
    for x0, x1 in ((218, 390), (485, 655)):
        for y0, y1 in ((430, 592), (598, 750), (757, 915)):
            box(x0, y0, x1, y1, 200, 2.2); box(x0 + 9, y0 + 9, x1 - 9, y1 - 9, 70, 1.6); box(x0 + 17, y0 + 17, x1 - 17, y1 - 17, 185, 1.6); box(x0 + 30, y0 + 28, x1 - 30, y1 - 28, 80, 1.4); m = X((x0 + x1) / 2, (y0 + y1) / 2)
            for q, v in ((44, 190), (37, 80)): q = q / 558 * w * k; g.ellipse((m[0] - q, m[1] - q, m[0] + q, m[1] + q), outline=v, width=int(1.8 * k))
            q = 28 / 558 * w * k; e = 7 / 558 * w * k; g.rectangle((m[0] - q, m[1] - e, m[0] + q, m[1] + e), fill=190); g.rectangle((m[0] - e, m[1] - q, m[0] + e, m[1] + q), fill=190)
            for sx in (-1, 1):
                for sy in (-1, 1): p = X((x0 + x1) / 2 + sx * 50, (y0 + y1) / 2 + sy * 46); t = 5 * k; g.ellipse((p[0] - t, p[1] - t, p[0] + t, p[1] + t), outline=180, width=2 * k)
    z = np.asarray(hi.filter(ImageFilter.GaussianBlur(1.2 * k)).resize((w, h), Image.LANCZOS), float) / 255; gy = np.roll(z, -1, 0) - np.roll(z, 1, 0); gx = np.roll(z, -1, 1) - np.roll(z, 1, 1); V = .74 + 1.5 * gy + .7 * gx + .10 * (z - .47); out.paste(Image.fromarray((np.clip(V, .3, 1) * 255).astype(np.uint8)).convert('RGB'), (a, b))


if __name__ == '__main__': draw().save(sys.argv[1])
