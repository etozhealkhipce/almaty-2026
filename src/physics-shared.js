// What the ride and the picture need of the physics without its engine: src/physics.js brings Rapier with it, 4.7 MB that a phone never loads.
export const JOINTS=['head','neck','pelvis','shoulderL','shoulderR','elbowL','elbowR','handL','handR','hipL','hipR','kneeL','kneeR','footL','footR'];
/** v rotated by q, into out */
export function rotate(q,x,y,z,out){const tx=2*(q.y*z-q.z*y),ty=2*(q.z*x-q.x*z),tz=2*(q.x*y-q.y*x);out.x=x+q.w*tx+q.y*tz-q.z*ty;out.y=y+q.w*ty+q.z*tx-q.x*tz;out.z=z+q.w*tz+q.x*ty-q.y*tx;return out}
