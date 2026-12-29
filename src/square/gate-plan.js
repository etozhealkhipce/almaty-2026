// Where the things of the north entrance of the park stand (gate.js draws them): game metres. Measured from above on a picture of 5 March 2023, good to about half a metre; the railing is only seen from the road.
export const FORE = [[-25.3, -177.9], [-3.4, -179.7], [.1, -179.5], [.3, -162], [-24.9, -162]];
/** the granite wall: its axis */
export const WALL = [.1, -170.4, 10.5, -171.3];
/** planters: middle, size */
export const PLANTERS = [[-21.4, -165.8, 2.6, 2.6], [-7.6, -166.8, 2.7, 2.7], [3.6, -167.1, 5.6, 4.6]];
/** steel masts: the signal hangs on the first. Those north of the road stand right behind the kerb of the map, 1 to 2 m further out than in truth: the road of the game is that much wider */
export const MASTS = [[-27.3, -173.7], [-31.1, -196.1], [3.3, -176.5], [1.5, -199.2], [-34.7, -173.3], [-53.3, -194]];
export const TWINS = [[-29.5, -175, .08], [4.7, -177, .08]];
/** cables over the road: x, z, x, z, how far along the boards hang, which way they look (1 east, -1 west) */
export const CABLES = [[-27.3, -173.7, -31.1, -196.1, .3, -1], [3.3, -176.5, 1.5, -199.2, .6, 1]];
export const RAIL = [10.8, -172.4, 38, -174.6];
export const POSTS = [...MASTS.map(m => [m[0], m[1], .22]), ...TWINS.map(m => [m[0], m[1], .15])];
const wall = ([ax, az, bx, bz], hw) => ({ x: (ax + bx) / 2, z: (az + bz) / 2, ry: -Math.atan2(bz - az, bx - ax), hl: Math.hypot(bx - ax, bz - az) / 2, hw });
export const WALLS = [wall(WALL, .6), wall(RAIL, .08), ...PLANTERS.map(([x, z, w, d]) => ({ x, z, ry: .08, hl: w / 2, hw: d / 2 }))];
