// The edges of the old centre, by the same table as those of the tiles (edges.js). Its ground is the meshes of world.json: the rim of the lawns is where a triangle has no neighbour.
import { runs, ruleOf, soilBits } from './edges.js';
const { hypot } = Math;
/** W: world.json as it is drawn; at(x, z): its raster. kerb: lines [ax, az, bx, bz] of garden kerbs as strip() of ground.js wants them; soil: [ax, az, bx, bz, bits, flip] for the soil near the eye. Reckoned once */
export function centreSeams(W, at) {
  if (W.seams) return W.seams; const kerb = [], soil = [], { v, i } = W.grass, n = i.length, own = W.square?.h, mine = own ? (x, z) => { const h = own(x, z); return h === h; } : () => false;
  const head = new Int32Array(v.length / 2).fill(-1), next = new Int32Array(n), twin = new Uint8Array(n); for (let k = 0; k < n; k++) { const t = k - k % 3, p = i[k], q = i[t + (k + 1) % 3], a = p < q ? p : q, b = p < q ? q : p; let e = head[a]; for (; e >= 0; e = next[e]) { const u = e - e % 3, r = i[e], w = i[u + (e + 1) % 3]; if ((r < w ? w : r) === b) { twin[e] = twin[k] = 1; break; } } next[k] = head[a]; head[a] = k; }
  for (let k = 0; k < n; k++) { if (twin[k]) continue; const t = k - k % 3, p = i[k], q = i[t + (k + 1) % 3], r = i[t + (k + 2) % 3]; let ax = v[p * 2], az = v[p * 2 + 1], bx = v[q * 2], bz = v[q * 2 + 1]; const L = hypot(bx - ax, bz - az); if (L < .04) continue;
    // the lawn lies on the right of A → B, as behind every other stone
    if ((v[r * 2] - ax) * (bz - az) - (v[r * 2 + 1] - az) * (bx - ax) < 0) { [ax, bx] = [bx, ax]; [az, bz] = [bz, az]; } const nx = -(bz - az) / L * .4, nz = (bx - ax) / L * .4;
    runs(ax, az, bx, bz, (x, z) => at(x + nx, z + nz) === 2 && !mine(x, z) ? ruleOf('paving', 0) : null, (a, b, c, d, R) => { kerb.push([a, b, c, d]); soil.push([a, b, c, d, soilBits(R.soil), false]); }); }
  for (const [L, cls, back, flip] of [[W.roadEdge, 'kerb', .17, false], [W.arykEdge, 'lip', .13, true]]) for (const r of L || []) for (let k = 0; k + 3 < r.length; k += 2) { const ax = r[k], az = r[k + 1], bx = r[k + 2], bz = r[k + 3], l = hypot(bx - ax, bz - az), g = (flip ? -1 : 1) * (.4 + back) / (l || 1), ox = (bz - az) * g, oz = -(bx - ax) * g; if (l < .04) continue;
    runs(ax, az, bx, bz, (x, z) => mine(x + ox, z + oz) ? null : ruleOf(cls, at(x + ox, z + oz)), (a, b, c, d, R) => soil.push([a, b, c, d, soilBits(R.soil), flip])); }
  return W.seams = { kerb, soil }; }
