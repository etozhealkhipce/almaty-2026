"""rotation vector → matrix, without scipy (Blender has none)"""
import math
import numpy as np


def rotvec(v):
    v = np.array(v, float); a = np.linalg.norm(v)
    if a < 1e-9: return np.eye(3)
    x, y, z = v / a; K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K
