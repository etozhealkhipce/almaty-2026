// Every kind of bicycle as PHYSICAL numbers: the ONE table for src/bike.js (the equations), src/drive.js, src/jolt/*. How he sits on it is in src/fit.js, how it looks in src/rides.js.
// A new kind: copy a row, change what is measured on the real thing, and look at it with  node tools/people/ride-lab.mjs table <kind>
/** m: the bicycle, rider: the man with clothes, kg · cda: drag area sitting up and bent down at speed, m² (Tengattini & Bigazzi 2018, 557 city cyclists: .559 on average, .46 in the drops; time trial about .23)
 *  crr: rolling resistance on asphalt (the same study: .0077 city, .0056 racing) · eff: what the chain leaves of the power
 *  power: W — ride: with W held (real: a fit man for an hour) · sprint: out of the saddle, Shift (real: about 20 s) · reserve: kJ he has over `ride` · refill: W at which they come back
 *         start, kick: what he adds off the mark with W, with Shift; fade: [m/s, m/s] where it dies away. Real for a strong man: 700 to 1100 W for five seconds. FOR THE GAME: he does it at every start and does not tire of it
 *         snap: kJ of that at a time, so that a hill does not get it for long · again: W at which it comes back while he rolls; what the brakes take comes back too, and standing it is all there
 *  push: the most he presses on the road, N (real: the front wheel comes up at about 415)
 *  tyre: {R radius, k tread over it, up with the tyres of the shop, t HALF its width, m} · mu: grip of the tyre on dry clean asphalt · wb: wheelbase · com: [ahead of the rear contact, height] of him and the machine together, m
 *  back: how far he can shift that when he brakes: [back, down], m · trail: m, more = calmer, slower into a bend · bars: how far they turn, degrees · lean: the most he dares on a dry road, degrees
 *  brake: how much of what the road and the balance allow he uses in an emergency (nobody uses all) · bump: how much of a rough road reaches him, 1 = city tyre · kerb: up to this speed he takes a kerb of the street (CURB, 16.5 cm) straight without a hop, a lower one faster, m/s (FOR THE GAME: really a rim is bent before that)
 *  rub: up to this speed that kerb met at a shallow angle only pushes him along, m/s, dry; a lower one lets him go faster (FOR THE GAME: really many fall at 10 km/h)
 *  hop: take-off speed of a hop, m/s (1.9 = 18 cm) · crash: speed straight into a wall that throws him, m/s · spring: {travel m, freq Hz, z} of tyre, frame and wrists together */
export const BIKES = {
  bike: { m: 15, rider: 75, cda: [.56, .49], crr: .0077, eff: .95, power: { ride: 240, start: 380, kick: 400, fade: [5.6, 8.2], snap: 3.2, again: 450, sprint: 780, reserve: 13, refill: 220 }, push: 380,
    tyre: { R: .34, k: .002, up: .002, t: .019 }, mu: .85, wb: 1.08, com: [.48, 1.02], back: [.1, .04], trail: .06, bars: 45, lean: 40, brake: .88, bump: 1, kerb: 8.95, rub: 6.1, hop: 1.9, crash: 8.5, spring: { travel: .03, freq: 4.3, z: .6 } },
  // the aero road bicycle: drag on the hoods with bent arms and in the drops (Barry et al. 2015: .295; Defraeye et al. 2010: .243 to .32), asphalt .003 to .005 in field tests, frame of the class in size M (tools/bikes/road.mjs).
  // `ride` is what 42 km/h on the flat asks for. Grip, balance, bars and bumps are our own estimates: 5 bar in 28 mm feel more of the road than a city tyre
  // (the speed for a kerb is divided by the root of `bump` in drive.js: 28 km/h are left here, 22 in the row below)
  road: { m: 9, rider: 75, cda: [.32, .275], crr: .0045, eff: .97, power: { ride: 300, start: 420, kick: 480, fade: [6.4, 9.4], snap: 3.4, again: 450, sprint: 900, reserve: 15, refill: 220 }, push: 380,
    tyre: { R: .338, k: 0, up: 0, t: .014 }, mu: .9, wb: .986, com: [.444, 1.0], back: [.1, .04], trail: .055, bars: 60, lean: 40, brake: .88, bump: 1.6, kerb: 9.8, rub: 6.1, hop: 1.9, crash: 8.5, spring: { travel: .018, freq: 5.2, z: .5 } },
  // the time trial bicycle: base bar and extensions (Defraeye et al. 2010: .23 ± .03 on average). `ride` is what 48 km/h asks for. Long, nose-heavy, bars that knees and extensions stop early: wide bends, long way to stop
  tt: { m: 10, rider: 75, cda: [.30, .225], crr: .0045, eff: .97, power: { ride: 365, start: 330, kick: 340, fade: [6.8, 9.8], snap: 3, again: 450, sprint: 700, reserve: 12, refill: 220 }, push: 350,
    tyre: { R: .338, k: 0, up: 0, t: .014 }, mu: .9, wb: 1.01, com: [.505, .98], back: [.06, .02], trail: .06, bars: 35, lean: 30, brake: .72, bump: 2, kerb: 8.7, rub: 5.7, hop: 1.3, crash: 8.5, spring: { travel: .015, freq: 5.6, z: .5 } },
};
export const bikeOf = kind => BIKES[kind] || BIKES.bike;
/** The same kinds in the arcade riding (src/bike-game.js, a choice in the menu): made for fun, not for truth, every kind with its own character.
 *  speed: km/h on the flat with W, with Shift · pull: m/s² off the mark with W, with Shift · climb: how much a slope takes: speed / (1 + climb · grade), W, Shift · roll: [m/s², per (m/s)²] what rolling costs
 *  stop: brakes on a dry road, m/s² · turn: [m, m per (m/s)²] the tightest bend = turn[0] + turn[1]·v² · quick, release: how fast a key is answered and let go of, 1/s · lean: at most, degrees
 *  hop: take-off speed of a tap, of a long press, m/s (3.15 = half a metre, 4.25 = 90 cm) · land: he lands on his wheels up to this speed downwards, m/s (9 = four metres) · crash: nearly head on into something hard above this, m/s (10.3 = 37 km/h: with W alone a classic bicycle never throws him) */
export const PLAY = {
  bike: { speed: [36.5, 55.5], pull: [4.45, 4.25], climb: [5.6, 7.2], roll: [.15, .00195], stop: 9.4, turn: [1, .058], quick: 16.5, release: 9.5, lean: 47, hop: [3.15, 4.25], land: 9, crash: 10.3 },
  road: { speed: [48.5, 65.5], pull: [5.1, 5], climb: [6.5, 7.6], roll: [.1, .0014], stop: 9.6, turn: [1.1, .056], quick: 17, release: 10, lean: 49, hop: [3, 4], land: 9, crash: 10.3 },
  tt: { speed: [55.5, 75.5], pull: [4.7, 4.6], climb: [8.5, 9.5], roll: [.09, .0011], stop: 9, turn: [1.45, .074], quick: 12.5, release: 8, lean: 43, hop: [2.7, 3.6], land: 8.8, crash: 10.3 },
};
/** Tricks (src/tricks.js), true numbers for the real riding; the arcade one takes GAME_TRICKS of them.
 *  up: the push of the legs in a bunny hop, m/s (2.33 measured on a skilled rider over 33 cm; 2.6 clears a bench of 45 cm; the plain hop is `hop` in BIKES, PLAY) · tuck: how far he draws the bicycle up to himself, plain hop and bunny hop, m
 *  turn: hips and shoulders against the tyres, N·m · I: turning inertia of both about the vertical, stretched out and drawn together, kg·m² (two wheels .54 m from the middle 1.1, the rest of the bicycle 1, he 4 to 2)
 *  high: angle of the frame before the rear wheel is scooped up, rad · pull, hips: how hard he gets the front wheel up and how well he keeps it there, rad/s² · land: he saves a landing that is turned by the first, falls over the second, degrees */
export const TRICKS = {
  bike: { up: 2.6, tuck: [.07, .2], turn: 240, I: [6.2, 4.2], high: .64, pull: 17, hips: 4.2, land: [22, 50] },
  // light, but stiff, with narrow tyres, a high saddle and shoes that clip in: easy off the ground, not high, and little room to draw it up
  road: { up: 2.1, tuck: [.05, .14], turn: 205, I: [5.6, 4], high: .5, pull: 15, hips: 3.4, land: [17, 40] },
  // the hands far ahead and low, long and heavy in front
  tt: { up: 1.75, tuck: [.03, .09], turn: 165, I: [5.9, 4.2], high: .36, pull: 13.5, hips: 2.8, land: [15, 36] },
};
export const GAME_TRICKS = { up: 1.47, tuck: 1.25, turn: 1.25, hips: 2, land: 1.5 };
const eased = Object.fromEntries(Object.entries(TRICKS).map(([k, q]) => [k, { ...q, up: q.up * GAME_TRICKS.up, tuck: q.tuck.map(v => v * GAME_TRICKS.tuck), turn: q.turn * GAME_TRICKS.turn, hips: q.hips * GAME_TRICKS.hips, land: q.land.map(v => v * GAME_TRICKS.land) }]));
export const tricksOf = (kind, game) => (game ? eased : TRICKS)[kind] || (game ? eased : TRICKS).bike;
const both = new Map();
/** a row of BIKES with its row of PLAY as .play */
export const playOf = kind => { let r = both.get(kind); if (!r) both.set(kind, r = { ...bikeOf(kind), play: PLAY[kind] || PLAY.bike }); return r; };
/** by surface: [share of the grip of dry asphalt, rolling resistance added to that of the tyre, height of the bumps in m]. What rain, snow and ice leave of the grip comes from src/weather.js */
export const GROUND = { road: [1, 0, .0015], paving: [.92, .003, .004], grass: [.6, .035, .016], ditch: [.55, .09, .022], leaves: [.45, .006, .002] };
export const CURB = .165;                  // a kerb of the streets here, m; those of the lawns on the cathedral square have 11 cm
export const G = 9.81, RHO = 1.09;        // kg/m³: summer, 800 m over the sea
