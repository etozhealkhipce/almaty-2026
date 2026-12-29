// Every kind of bicycle as PHYSICAL numbers: the ONE table for src/bike.js (the equations), src/drive.js, src/jolt/*. How he sits on it is in src/fit.js, how it looks in src/rides.js.
// A new kind: copy a row, change what is measured on the real thing, and look at it with  node tools/people/ride-lab.mjs table <kind>
/** m: the bicycle, rider: the man with clothes, kg · cda: drag area sitting up and bent down at speed, m² (Tengattini & Bigazzi 2018, 557 city cyclists: .559 on average, .46 in the drops; time trial about .23)
 *  crr: rolling resistance on asphalt (the same study: .0077 city, .0056 racing) · eff: what the chain leaves of the power
 *  power: W — ride: with W held · start: what he adds below 25 km/h · sprint: out of the saddle (Shift) · reserve: kJ he has over `ride` · refill: W at which they come back; push: the most he presses on the road, N
 *  tyre: {R radius, k tread over it, up with the tyres of the shop, t HALF its width, m} · mu: grip of the tyre on dry clean asphalt · wb: wheelbase · com: [ahead of the rear contact, height] of him and the machine together, m
 *  back: how far he can shift that when he brakes: [back, down], m · trail: m, more = calmer, slower into a bend · bars: how far they turn, degrees · lean: the most he dares on a dry road, degrees
 *  brake: how much of what the road and the balance allow he uses in an emergency (nobody uses all) · bump: how much of a rough road reaches him, 1 = city tyre · kerb: speed at which he can still take a 15 cm kerb straight without a hop, m/s
 *  hop: take-off speed of a hop, m/s (1.9 = 18 cm) · crash: speed straight into a wall that throws him, m/s · spring: {travel m, freq Hz, z} of tyre, frame and wrists together */
export const BIKES = {
  bike: { m: 15, rider: 75, cda: [.56, .49], crr: .0077, eff: .95, power: { ride: 240, start: 230, sprint: 780, reserve: 13, refill: 220 }, push: 330,
    tyre: { R: .34, k: .002, up: .002, t: .019 }, mu: .85, wb: 1.08, com: [.48, 1.02], back: [.1, .04], trail: .06, bars: 45, lean: 40, brake: .88, bump: 1, kerb: 7.4, hop: 1.9, crash: 8.5, spring: { travel: .03, freq: 4.3, z: .6 } },
};
export const bikeOf = kind => BIKES[kind] || BIKES.bike;
/** by surface: [share of the grip of dry asphalt, rolling resistance added to that of the tyre, height of the bumps in m]. What rain, snow and ice leave of the grip comes from src/weather.js */
export const GROUND = { road: [1, 0, .0015], paving: [.92, .003, .004], grass: [.6, .035, .016], ditch: [.55, .09, .022], leaves: [.45, .006, .002] };
export const G = 9.81, RHO = 1.09;        // kg/m³: summer, 800 m over the sea
