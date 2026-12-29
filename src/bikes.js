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
  // the aero road bicycle: drag on the hoods with bent arms and in the drops (Barry et al. 2015: .295; Defraeye et al. 2010: .243 to .32), asphalt .003 to .005 in field tests, frame of the class in size M (tools/bikes/road.mjs).
  // `ride` is what 42 km/h on the flat asks for. Grip, balance, bars and bumps are our own estimates: 5 bar in 28 mm feel more of the road than a city tyre
  road: { m: 9, rider: 75, cda: [.32, .275], crr: .0045, eff: .97, power: { ride: 300, start: 230, sprint: 900, reserve: 15, refill: 220 }, push: 350,
    tyre: { R: .338, k: 0, up: 0, t: .014 }, mu: .9, wb: .986, com: [.444, 1.0], back: [.1, .04], trail: .055, bars: 60, lean: 40, brake: .88, bump: 1.6, kerb: 6.6, hop: 1.9, crash: 8.5, spring: { travel: .018, freq: 5.2, z: .5 } },
  // the time trial bicycle: base bar and extensions (Defraeye et al. 2010: .23 ± .03 on average). `ride` is what 48 km/h asks for. Long, nose-heavy, bars that knees and extensions stop early: wide bends, long way to stop
  tt: { m: 10, rider: 75, cda: [.30, .225], crr: .0045, eff: .97, power: { ride: 365, start: 200, sprint: 700, reserve: 12, refill: 220 }, push: 320,
    tyre: { R: .338, k: 0, up: 0, t: .014 }, mu: .9, wb: 1.01, com: [.505, .98], back: [.06, .02], trail: .06, bars: 35, lean: 30, brake: .72, bump: 2, kerb: 5.4, hop: 1.3, crash: 8.5, spring: { travel: .015, freq: 5.6, z: .5 } },
};
export const bikeOf = kind => BIKES[kind] || BIKES.bike;
/** by surface: [share of the grip of dry asphalt, rolling resistance added to that of the tyre, height of the bumps in m]. What rain, snow and ice leave of the grip comes from src/weather.js */
export const GROUND = { road: [1, 0, .0015], paving: [.92, .003, .004], grass: [.6, .035, .016], ditch: [.55, .09, .022], leaves: [.45, .006, .002] };
export const G = 9.81, RHO = 1.09;        // kg/m³: summer, 800 m over the sea
