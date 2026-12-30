// Pure math shared by the physics world (PC) and the phone path (no physics at all).
// No Rapier here: drive.js and ragdoll.js take rotate/JOINTS from here, not from physics.js,
// so the drive chunk has no static link to the 4.7 MB base64 engine.
export const JOINTS=['head','neck','pelvis','shoulderL','shoulderR','elbowL','elbowR','handL','handR','hipL','hipR','kneeL','kneeR','footL','footR'];
/** v rotated by q, into out */
export function rotate(q,x,y,z,out){const tx=2*(q.y*z-q.z*y),ty=2*(q.z*x-q.x*z),tz=2*(q.x*y-q.y*x);out.x=x+q.w*tx+q.y*tz-q.z*ty;out.y=y+q.w*ty+q.z*tx-q.x*tz;out.z=z+q.w*tz+q.x*ty-q.y*tx;return out}
