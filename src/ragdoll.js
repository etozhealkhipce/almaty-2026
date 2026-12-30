// The poses a thrown body starts from when nobody can tell the real one (tests, or the hero is not on screen).
// The body itself is a Rapier ragdoll: src/physics.js.
import {JOINTS} from './physics-shared.js';
// [along, up, left] in the order of JOINTS: head, neck, pelvis, shoulders, elbows, hands, hips, knees, feet
const STAND=[[0,1.68,0],[0,1.5,0],[0,.98,0],[0,1.44,.19],[0,1.44,-.19],[0,1.16,.23],[0,1.16,-.23],[.03,.9,.25],[.03,.9,-.25],[0,.94,.1],[0,.94,-.1],[.03,.52,.11],[.03,.52,-.11],[0,.1,.12],[0,.1,-.12]];
const SIT=[[.78,1.68,0],[.66,1.52,0],[.36,1,0],[.64,1.46,.19],[.64,1.46,-.19],[.78,1.2,.27],[.78,1.2,-.27],[.98,1.04,.28],[.98,1.04,-.28],[.34,.98,.1],[.34,.98,-.1],[.68,.72,.14],[.68,.72,-.14],[.52,.3,.13],[.52,.3,-.13]];
/** joints of a body at (x,z), feet or wheels at height y, facing a */
export function seedPose(x,y,z,a,sitting){
 const fx=-Math.sin(a),fz=-Math.cos(a),lx=-Math.cos(a),lz=Math.sin(a),P=sitting?SIT:STAND,o={};
 JOINTS.forEach((n,i)=>{const q=P[i];o[n]=[x+fx*q[0]+lx*q[2],y+q[1],z+fz*q[0]+lz*q[2]]});return o}
