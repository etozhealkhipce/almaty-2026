// How a man sits on each kind of bicycle: the ONE place where a kind says what is its own. Everything else comes from the model: ride.grips (rides.js) has the saddle, the grips and the pedals
// where they are in this frame, so the hips, the hands, the feet and the foot on the ground follow a new frame by themselves, and the lean of the trunk is whatever brings the hands to the grips.
// What the body does while he rides (effort, bends, kerbs, looking about, a stretch) is laid over this base as amounts and needs no numbers here.
/** arm: from the shoulder to the wrist when he sits easy, m (.546 is a straight arm): more = more upright, less = lower with bent elbows
 *  drop: how much less of it at speed · tuck: how much less down a long hill · hips: tilt of the pelvis in the saddle, rad, a sporting seat rolls it forward
 *  back, over: the hips behind the middle of the saddle and over its top, m (for his own body, over = seat bones in the cushion)
 *  stand: 0 … 1 how far he comes out of the saddle · rise: his hips over the lower pedal when he is up, m · ahead: how far behind the cranks they are then, m
 *  fingers, palm, elbow: how the hand lies on the grip and where the elbow points, for the RIGHT side [out, up, back]; tight: the same elbow when he is low
 *  curl: bend of thumb, index and the rest, 0 open … 1 fist (left out: a fist round a bar); tools/bikes/grip.mjs finds fingers, palm and curl for a new handlebar
 *  foot: where the ball of his left foot stands beside the frame when he stops: [out, behind the cranks] · hold: where the free hand rests while he gets on: [out, over the saddle, behind it]
 *  astride: how far the trunk bends when he stands over the frame with a foot on the ground, rad (left out: .1, upright)
 *  low: only where the bicycle has a second place for the hands (ride.grips.lowL, lowR: the drops, the extensions): the same words for that place, from: speed at which he goes there, m/s, quiet: only straight on and without the brakes,
 *       apart: one arm goes after the other, share of the way · lift: how high the hand goes over it, m · rate: how fast, 1/s; hips, back, over may differ there. A model with ride.grips.padL, padR has the elbows on its pads */
export const FIT = {
  bike: { arm: .535, drop: .05, tuck: .115, hips: .12, back: .03, over: .112, stand: 1, rise: .945, ahead: .06, fingers: [-.18, -.42, -.9], palm: [-.1, -.92, .42], elbow: [.32, -.8, .55], tight: [.55, -.75, .5], foot: [.31, -.02], hold: [.02, .07, -.145] },
  // hands on the hoods, at speed in the drops
  road: { arm: .515, drop: .0, tuck: .02, hips: .30, back: .03, over: .108, stand: 1, rise: .945, ahead: .02, fingers: [.093, -.622, -.777], palm: [-.943, -.306, .132], curl: [.60, .27, .42], elbow: [.82, -.32, .5], tight: [.7, -.55, .5], foot: [.31, -.02], hold: [.02, .07, -.12], astride: .34,
    low: { from: 7.5, quiet: false, arm: .50, fingers: [.243, -.293, -.925], palm: [-.969, -.027, -.246], curl: [.80, .61, .67], elbow: [.82, -.32, .5] } },
  // on the base bar; straight on and without the brakes the elbows lie on the pads and the hands hold the extensions
  tt: { arm: .505, drop: .0, tuck: .0, hips: .38, back: .015, over: .108, stand: 1, rise: .945, ahead: .02, fingers: [.086, -.563, -.822], palm: [-.990, -.143, -.006], curl: [.85, .34, .85], elbow: [.6, -.6, .5], tight: [.7, -.55, .5], foot: [.31, -.02], hold: [.02, .07, -.12], astride: .42,
    low: { from: 5, quiet: true, apart: .3, lift: .06, rate: 1.6, arm: .41, hips: .56, back: .012, fingers: [.109, -.107, -.988], palm: [-.985, .119, -.122], curl: [.94, .84, .92], elbow: [.2, -1, -.1] } },
};
export const fitOf = kind => FIT[kind] || FIT.bike;
