// The 28 bones the game keeps of the 80 in the set, and the clips it plays. Every man of the set has the same bones to the millimetre, and every woman.
import { THREE } from './glb.mjs';
export const UP = { Pelvis: null, Spine: 'Pelvis', Spine1: 'Spine', Spine2: 'Spine1', Neck: 'Spine2', Head: 'Neck' };
for (const s of ['L', 'R']) Object.assign(UP, { [s + ' Clavicle']: 'Spine2', [s + ' UpperArm']: s + ' Clavicle', [s + ' Forearm']: s + ' UpperArm', [s + ' Hand']: s + ' Forearm', [s + ' Finger0']: s + ' Hand', [s + ' Finger2']: s + ' Hand', [s + ' Finger21']: s + ' Finger2', [s + ' Thigh']: 'Pelvis', [s + ' Calf']: s + ' Thigh', [s + ' Foot']: s + ' Calf', [s + ' Toe0']: s + ' Foot' });
export const BONES = Object.keys(UP), HALF = new THREE.Quaternion(0, 1, 0, 0);
/** which kept bone moves the skin of a bone of the set: faces go with the head, four fingers move as one */
export function keeper(n, up) { let m = /^([LR]) Finger([0-4])(\d?)$/.exec(n); if (m) return m[2] === '0' ? m[1] + ' Finger0' : m[3] ? m[1] + ' Finger21' : m[1] + ' Finger2'; while (!(n in UP)) n = up(n); return n; }
/** the bones at rest, turned to face -z: {bone: {p, q}} */
export function bindOf(a) { const o = {}; a.bones.forEach((b, i) => { const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); a.world[i].decompose(p, q, s); if (b in UP) o[b] = { p: p.applyQuaternion(HALF), q: q.premultiply(HALF) }; }); return o; }
/** gaits: one cycle; the others: [file, from, to, name] seconds, joined into a loop */
export const GAITS = { f: [['f_walk_slow_01', 'f_walk_neutral_01', 'f_walk_fast_01'], ['f_walk_stroll_01', 'f_walk_neutral_02', 'f_walk_fast_02'], ['f_run_slow_01']], m: [['m_walk_slow_01', 'm_walk_neutral_02', 'm_walk_fast_01'], ['m_walk_stroll_01', 'm_walk_neutral_01', 'm_walk_fast_02'], ['m_run_slow_01']] };
export const STANDS = { f: [['f_idle_neutral_01', 0, 99, 'idle'], ['f_idle_look_around_01', 0, 99, 'look'], ['f_gestic_talk_neutral_01', 4, 17, 'talk'], ['f_gestic_listen_neutral_01', 1, 13, 'listen'], ['f_cell_phone_textmessage', 3, 14, 'text'], ['f_cell_phone_talk_01', 5, 17, 'call'], ['f_idle_waiting_01', 0, 13.5, 'shift', 7], ['f_idle_look_around_03', 0, 99, 'look2', 8]],
  m: [['m_idle_neutral_01', 0, 99, 'idle'], ['m_idle_look_around_01', 0, 99, 'look'], ['m_gestic_talk_neutral_01', 2, 15, 'talk'], ['m_gestic_listen_neutral_01', 1, 13, 'listen'], ['m_cell_phone_textmessage', 6.5, 14, 'text'], ['m_cell_phone_talk_01', 3.5, 15.5, 'call'], ['m_gestic_listen_relaxed_01', 3.5, 23.5, 'shift', 7], ['m_idle_look_around_02', 0, 99, 'look2', 8]] };
/** the short ones, played once: [file without the sex, name, turn in degrees (left +), from, to]. They carry him: how far and round he goes is in src/crowd-moves.js, made by the bake. stopL is the mirrored stopR */
export const MOVES = [['walk_start', 'start', 0, 'stand', 'walk'], ['walk_stop', 'stopR', 0, 'walk', 'stand'], ['walk_stop', 'stopL', 0, 'walk', 'stand'], ...[60, 120, 180].flatMap(a => [['left', 'L', a], ['right', 'R', -a]].flatMap(([d, l, y]) => [[`turn_${d}_${a}`, l + a, y, 'stand', 'stand'], [`turn_${d}_${a}_to_walk`, l + a + 'w', y, 'stand', 'walk']]))];
/** who walks here: the file of the set, sex, bare skin in the body picture, share, warm = 0 summer clothes, 1 any weather, 2 only when it is cool; hair for the plain figure, tunic = the upper cloth hangs over the thighs */
export const CAST = {
  aigul: { of: 'female-adult-03', sex: 'f', bare: 'arms chest', tunic: 1, share: 5, warm: 0, hair: 'long' }, dana: { of: 'sports-female-02', sex: 'f', bare: 'arms chest', share: 5, warm: 0, hair: 'bun' },
  asel: { of: 'female-adult-08', sex: 'f', bare: 'arms chest', share: 5, warm: 0, hair: 'long' }, olga: { of: 'female-adult-17', sex: 'f', bare: 'arms chest', share: 4, warm: 0, hair: 'bun' },
  nina: { of: 'female-adult-02', sex: 'f', bare: 'legs', share: 3, warm: 1, hair: 'bun', skirt: 1, old: 1 }, saule: { of: 'female-adult-05', sex: 'f', bare: '', share: 3, warm: 2, hair: 'long' },
  timur: { of: 'male-adult-09', sex: 'm', bare: 'arms', share: 4, warm: 0, hair: 'short' }, ivan: { of: 'male-adult-01', sex: 'm', bare: 'arms legs', share: 3, warm: 0, hair: 'short', shorts: 1 },
  boris: { of: 'male-adult-14', sex: 'm', bare: '', share: 3, warm: 1, hair: 'short', old: 1 }, viktor: { of: 'business-male-07', sex: 'm', bare: '', share: 1.5, warm: 1, hair: 'short', old: 1 },
  arman: { of: 'male-adult-10', sex: 'm', bare: '', share: 4, warm: 2, hair: 'short' }, denis: { of: 'male-adult-16', sex: 'm', bare: 'arms', sewn: 1, share: 4, warm: 0, hair: 'short' }, sergey: { of: 'male-adult-11', sex: 'm', bare: 'arms', share: 4, warm: 0, hair: 'short' },
  alikhan: { of: 'male-adult-08', sex: 'm', bare: '', share: 3, warm: 1, hair: 'short' }, madina: { of: 'female-party-02', sex: 'f', bare: 'arms legs chest', tunic: 1, share: 5, warm: 0, hair: 'long', skirt: 1 },
  daniyar: { of: 'business-male-02', sex: 'm', bare: '', share: 1, warm: 1, hair: 'short', suit: 1 } };
