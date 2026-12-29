// What bake.mjs adds to the models. tris, cabin = triangles of the near level; driver: [x, height of the chest, z, size]; info goes to src/cars.js: livery, boards [[y, half width, half height, back?]]
export const KINDS = {
  sedan: { driver: [-.37, .72, .12] }, prius: { driver: [-.36, .78, .1] }, tesla: { driver: [-.37, .72, .1] },
  tucson: { driver: [-.37, .92, .05] }, duster: { driver: [-.36, .92, .05] }, q7: { driver: [-.39, .95, 0] }, patrol: { driver: [-.4, 1.08, 0], rough: .008 },
  gazelle: { driver: [-.5, 1.3, -1.35], werr: .05, wtris: 600, rim: 900, rough: .008 },
  sprinter: { driver: [-.5, 1.3, -1.2], rough: .008 }, micra: { driver: [-.33, .8, .05] },
  bus: { driver: [-.7, 1.6, -5], werr: .015, cabin: 3000, paint: 7000, info: { livery: 3, boards: [[2.77, .5, .1]] } },
  vaz: { driver: [-.33, .74, .1], mid: 2400 }, ducato: { driver: [-.5, 1.28, -1.05] },
  rosa: { driver: [-.55, 1.45, -2.9], cabin: 2600, paint: 11000, rough: .009, info: { livery: 3, boards: [[2.62, .62, .1]] } },
  santafe: { driver: [-.38, .95, .05], cabin: 1900, paint: 7000, trim: 11000, rough: .0025, bright: ['satin', 'steel', 'tail', 'taild', 'rev', 'drl', 'lamp', 'beam', 'mirrorp', 'mirror'], gloss: 7500, arches: true, rim: 1800, wtris: 500 }
};
