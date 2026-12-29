// The bicycle, built from code: one material (colour, roughness, metal, glow and wear per vertex), one mesh per moving part:
// frame, steering, two wheels, stand, cranks, pedals. update(dt, {speed, steer, brake, lights, crank}).
import * as THREE from 'three';
import { lit } from './garage/lamp.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), P = a => V(a[0], a[1], a[2]);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t;
/** true while one of the cheap models is being built: every primitive takes about a third of the triangles (12k a vehicle instead of 40k) */
let LITE = false;

/* ================= material ================= */
const ATLAS_H = 1024;
let SHARED = null;
function shared() {
  if (SHARED) return SHARED;
  const c = document.createElement('canvas'); c.width = 1024; c.height = ATLAS_H; const g = c.getContext('2d');
  const text = (s, x, y, w, size, color, weight = 900) => { g.font = `${weight} ${size}px Arial Black, Arial`; const m = g.measureText(s).width; if (m > w) g.font = `${weight} ${size * w / m}px Arial Black, Arial`; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  g.fillStyle = '#1d4d3f'; g.fillRect(0, 0, 1024, ATLAS_H); text('АЛМАТЫ', 256, 36, 460, 58, '#f3e9cf', 700);
  const atlas = new THREE.CanvasTexture(c); atlas.colorSpace = THREE.SRGBColorSpace; atlas.anisotropy = 8;

  return (SHARED = { atlas });
}
/** every model has its own lamps, dirt and chain; the program is the same one */
function makeMaterial() {
  const { atlas } = shared(), glow = { value: new THREE.Vector4(0, .2, 1, 0) }, dirt = { value: new THREE.Vector4(.1, 0, 0, 0) };   // wear, mud, chain travel, chain blur
  const m = new THREE.MeshStandardMaterial({ vertexColors: true });
  m.onBeforeCompile = sh => {
    sh.uniforms.uGlow = glow; sh.uniforms.uDirt = dirt; sh.uniforms.uAtlas = { value: atlas };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec4 uDirt; attribute vec4 aSurf; attribute vec2 aUv; varying vec4 vSurf; varying vec3 vObj; varying vec2 vAUv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurf=aSurf; vObj=position; vAUv=aUv; if(aSurf.z<0.&&uDirt.x<-aSurf.z)transformed=vec3(0.);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform vec4 uGlow; uniform vec4 uDirt; uniform sampler2D uAtlas; varying vec4 vSurf; varying vec3 vObj; varying vec2 vAUv;
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 #define H(o) fract(sin(dot(i+o,vec3(127.1,311.7,74.7)))*43758.5453)
 return mix(mix(mix(H(vec3(0,0,0)),H(vec3(1,0,0)),f.x),mix(H(vec3(0,1,0)),H(vec3(1,1,0)),f.x),f.y),mix(mix(H(vec3(0,0,1)),H(vec3(1,0,1)),f.x),mix(H(vec3(0,1,1)),H(vec3(1,1,1)),f.x),f.y),f.z);}
float sR,sM; vec3 sE;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 c=diffuseColor.rgb; sR=vSurf.x; sM=vSurf.y; sE=vec3(0.); float gl=vSurf.z, wear=min(1.1,vSurf.w*(.9+uDirt.x)+uDirt.x*.1);
 if(vAUv.y>0.){ c=texture2D(uAtlas,vAUv).rgb; }
 if(gl>.1&&gl<.4){ // chain: plates and rollers, one period is two links
  float u=fract(vAUv.x*.5+uDirt.z), k=smoothstep(.06,.12,abs(fract(u*2.)-.5)*1.05)*.8+.2; k*=u<.5?1.:.62; c*=mix(k,.6,uDirt.w); }
 if(gl<.5){
  float n=nz(vObj*23.)*.55+nz(vObj*67.)*.3+nz(vObj*190.)*.15;
  float rust=smoothstep(.72-wear*.22,.8-wear*.2,n)*step(.05,vSurf.w)*smoothstep(.04,.14,vSurf.y);
  c=mix(c,mix(vec3(.16,.055,.018),vec3(.06,.025,.012),nz(vObj*260.)),rust*min(1.,wear*1.5)); if(vSurf.y<.1)c=mix(c,c*.72+vec3(.03),smoothstep(.5,.75,n)*wear*.7); sR=mix(sR,.9,rust); sM*=1.-rust;
  float dust=smoothstep(.55,.05,vObj.y)*(.35+.65*nz(vObj*41.))*wear;
  c=mix(c,vec3(.19,.15,.105),dust*.6); sR=mix(sR,.95,dust*.6);
  float scr=smoothstep(.83,.9,nz(vec3(vObj.x*420.,vObj.y*40.,vObj.z*60.)))*wear; c=mix(c,c*1.8+vec3(.03),scr*.5);
  if(uDirt.y>.01){ float low=smoothstep(.95,.12,vObj.y), th=1.-uDirt.y*(.16+.62*low), md=smoothstep(th,th+.07,n*.45+.62*nz(vObj*vec3(47.,31.,47.)+3.));
   c=mix(c,mix(vec3(.1,.072,.045),vec3(.052,.036,.023),n),md*.94); sR=mix(sR,.96,md); sM*=1.-md; }
 } else {
  float k= gl<1.5?uGlow.x : gl<2.5?uGlow.y : gl<3.5?uGlow.z : uGlow.w;
  sE=c*k; if(vAUv.y>0.){ sE=c*.8; c*=.1; } sR=.12;
 }
 diffuseColor.rgb=c; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=sR;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=sM;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=sE;'); lit(sh);
  };
  return { material: m, glow, dirt };
}

/* ================= geometry bag ================= */
// paints: colour, roughness, metalness, wear
const PAINT = {
  bike: ['#1d4d3f', .22, .25, .12], leather: ['#6b3a1c', .55, 0, .25],
  steel: ['#b9bcc0', .3, 1, .3], chrome: ['#d8dadd', .16, 1, .15], alloy: ['#8d9094', .42, 1, .4], black: ['#141416', .45, .2, .5], matte: ['#1a1a1c', .72, 0, .6],
  rubber: ['#161616', .92, 0, .35], seat: ['#121214', .5, 0, .45], yellow: ['#c99b0e', .55, 0, .4], wire: ['#0c0c0d', .5, 0, .2], red: ['#8e1612', .3, .3, .5], orange: ['#d4650f', .28, 0, .2], white: ['#d5d3cc', .45, 0, .5],
  gold: ['#b98a35', .3, .9, .35], chain: ['#6f6a60', .45, .9, .35],
 
};
class Bag {
  constructor() { this.p = []; this.n = []; this.c = []; this.s = []; this.uv = []; this.i = []; }
  add(g, paint, { glow = 0, uv = null, color = null, from = 0, chain = false } = {}) {   // from: shows only when the wear is at least this
    if (!g.attributes.normal) g.computeVertexNormals();
    const q = PAINT[paint], c = new THREE.Color(color || q[0]), o = this.p.length / 3, pos = g.attributes.position, nr = g.attributes.normal, gu = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      this.p.push(pos.getX(i), pos.getY(i), pos.getZ(i)); this.n.push(nr.getX(i), nr.getY(i), nr.getZ(i)); this.c.push(c.r, c.g, c.b); this.s.push(q[1], q[2], from ? -from : chain ? .25 : glow, q[3]);
      if (uv) this.uv.push((uv[0] + gu.getX(i) * uv[2]) / 1024, 1 - (uv[1] + (1 - gu.getY(i)) * uv[3]) / ATLAS_H); else this.uv.push(chain ? gu.getX(i) : 0, 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(o + g.index.getX(i)); else for (let i = 0; i < pos.count; i++) this.i.push(o + i);
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(), at = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    at('position', this.p, 3); at('normal', this.n, 3); at('color', this.c, 3); at('aSurf', this.s, 4); at('aUv', this.uv, 2); g.setIndex(this.i); g.computeBoundingSphere(); return g;
  }
}
const YUP = V(0, 1, 0);
/** round bar from a to b */
function rod(a, b, r, r2 = r, seg = 10, caps = true) {
  if (LITE) { if (r < .005) { seg = 3; caps = false; } else seg = seg > 16 ? 12 : seg > 11 ? 8 : r < .009 ? 4 : 6; }
  const A = P(a), B = P(b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r2, r, d.length(), seg, 1, !caps);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(YUP, d.normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return g;
}
const tube = (pts, r, seg = 40, rs = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(P), false, 'centripetal'), LITE ? Math.max(3, Math.ceil(seg * .26)) : Math.ceil(seg * .45), r, LITE ? (r < .0075 ? 3 : r < .0125 ? 4 : rs > 10 ? 8 : 6) : rs > 10 ? rs - 3 : rs > 6 ? rs - 2 : rs - 1, false);
const torus = (R, r, rs, ts) => (LITE ? new THREE.TorusGeometry(R, r, 3, Math.max(7, Math.round(ts * .45))) : new THREE.TorusGeometry(R, r, rs, ts));
/** plain box, 12 triangles */
function slab(w, h, d, at = [0, 0, 0], rx = 0, ry = 0, rz = 0) { const g = new THREE.BoxGeometry(w, h, d); g.applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(...at); return g; }
/** box with rounded edges */
function rbox(w, h, d, r, at = [0, 0, 0], rx = 0, ry = 0, rz = 0, n = Math.max(w, h, d) > .2 ? 2 : 1) {
  if (LITE) { if (Math.min(w, h, d) < .013 || Math.max(w, h, d) < .06) return slab(w, h, d, at, rx, ry, rz); n = 1; }
  const seg = 2 * n + 1, g = new THREE.BoxGeometry(w, h, d, seg, seg, seg), p = g.attributes.position, nr = g.attributes.normal, v = V(), c = V(), dims = [w, h, d];
  r = Math.min(r, w / 2, h / 2, d / 2);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // grid lines are moved into the rounded band
    for (let k = 0; k < 3; k++) { const half = dims[k] / 2, x = v.getComponent(k), j = Math.round((x / dims[k] + .5) * seg), t = j <= n ? -half + r * (j / n) : half - r * ((seg - j) / n); v.setComponent(k, t); c.setComponent(k, clamp(t, -half + r, half - r)); }
    const dv = v.clone().sub(c).normalize(); v.copy(c).addScaledVector(dv, r); p.setXYZ(i, v.x, v.y, v.z); nr.setXYZ(i, dv.x, dv.y, dv.z);
  }
  g.applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(...at); return g;
}
/** flat panel showing a part of the atlas; faces +z before the turn */
function label(w, h, at, ry = 0, rx = 0) { const g = LITE ? new THREE.PlaneGeometry(w, h) : new THREE.PlaneGeometry(w, h, 2, 2); g.rotateX(rx); g.rotateY(ry); g.translate(...at); return g; }
const DECAL = { name: [0, 0, 512, 72] };
const lathe = (pts, seg = 24) => new THREE.LatheGeometry(pts.map(a => new THREE.Vector2(a[0], a[1])), LITE ? Math.max(7, Math.round(seg * .5)) : seg);
const toX = g => g.rotateZ(-Math.PI / 2);                       // axis y → axis x
const ball = (r, at, sx = 1, sy = 1, sz = 1, w = 10, h = 7) => { if (LITE) { w = r < .02 ? 5 : 8; h = r < .02 ? 3 : 5; } const g = new THREE.SphereGeometry(r, w, h); g.scale(sx, sy, sz); g.translate(...at); return g; };

/* ---------- wheel: tyre with tread, rim, hub, spokes; spins about x, centred at the origin ---------- */
function wheel(bag, { R, tyre, rimW, motor = 0, spokes = 0, cast = 0, disc = true, tread = 56, wear = 'steel', discR = .095, sprocket = 0, knob = .0055, drilled = false }) {
  const rt = tyre / 2, Ri = R - tyre * .86;
  { // tyre cross-section swept round, tread blocks raised in the surface itself
    const NA = tread * 4, NC = 12, pos = [], idx = [];
    for (let i = 0; i <= NA; i++) {
      const a = i / NA * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      for (let j = 0; j <= NC; j++) {
        const t = (j / NC * 2 - 1) * 2.55, x = Math.sin(t) * rt, crown = Math.cos(t);
        let r = R - rt * .9 + crown * rt * .9;
        const block = (Math.floor(i / 2) + (Math.abs(t) < .5 ? 0 : 1) + (t > 0 ? 1 : 0)) % 2;
        if (Math.abs(t) < 1.45 && Math.abs(Math.abs(t) - .5) > .09) r += block ? knob : -.001;
        pos.push(x, ca * r, sa * r);
      }
    }
    for (let i = 0; i < NA; i++) for (let j = 0; j < NC; j++) { const a = i * (NC + 1) + j, b = a + NC + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); bag.add(g, 'rubber');
  }
  for (const s of [-1, 1]) bag.add(torus(R - rt * .9, .004, 4, 48).rotateY(Math.PI / 2).translate(s * rt * .93, 0, 0), 'matte', { color: '#2a2925' });
  bag.add(toX(lathe([[Ri - .022, -rimW * .36], [Ri, -rimW / 2], [Ri + .012, -rimW / 2], [Ri + .012, -rimW * .34], [Ri - .002, 0], [Ri + .012, rimW * .34], [Ri + .012, rimW / 2], [Ri, rimW / 2], [Ri - .022, rimW * .36], [Ri - .022, -rimW * .36]], 32)), cast ? 'alloy' : 'black');
  const hubR = motor || .028;
  bag.add(toX(lathe([[0, -.052], [hubR * .35, -.052], [hubR * .55, -.042], [hubR * .96, -.036], [hubR, -.026], [hubR, .026], [hubR * .96, .036], [hubR * .55, .042], [hubR * .35, .052], [0, .052]], 28)), motor ? 'matte' : 'alloy');
  if (motor) for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bag.add(ball(.0055, [s * .041, Math.cos(a) * motor * .66, Math.sin(a) * motor * .66], .7), 'steel'); }
  for (let i = 0; i < spokes; i++) {
    const a = i / spokes * Math.PI * 2, s = i % 2 ? 1 : -1, off = (i % 4 < 2 ? 1 : -1) * .55;
    bag.add(rod([s * .03, Math.cos(a + off) * hubR * .85, Math.sin(a + off) * hubR * .85], [s * .006, Math.cos(a) * (Ri - .016), Math.sin(a) * (Ri - .016)], .0021, .0021, 5, false), wear);
  }
  for (let i = 0; i < cast; i++) { const a = i / cast * Math.PI * 2; for (const d of [-.13, .13]) bag.add(rod([0, Math.cos(a) * hubR, Math.sin(a) * hubR], [0, Math.cos(a + d) * (Ri - .016), Math.sin(a + d) * (Ri - .016)], .014, .009, 8), 'alloy'); }
  if (disc) {
    const d = Math.min(Ri - .045, discR);
    bag.add(new THREE.RingGeometry(d * .72, d, 40).rotateY(Math.PI / 2).translate(-.058, 0, 0), 'steel'); bag.add(new THREE.RingGeometry(d * .72, d, 40).rotateY(-Math.PI / 2).translate(-.056, 0, 0), 'steel');
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; bag.add(rod([-.057, Math.cos(a) * .02, Math.sin(a) * .02], [-.057, Math.cos(a + .5) * d * .75, Math.sin(a + .5) * d * .75], .005, .004, 5), 'steel'); }
  }
  if (drilled) for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, d = Math.min(Ri - .045, discR) * (i % 2 ? .8 : .92); for (const x of [-.0588, -.0552]) bag.add(new THREE.CircleGeometry(.0052, 6).rotateY(x < -.057 ? -Math.PI / 2 : Math.PI / 2).translate(x, Math.cos(a) * d, Math.sin(a) * d), 'matte'); }
  if (sprocket) {
    bag.add(torus(sprocket - .006, .005, 4, 32).rotateY(Math.PI / 2).translate(.066, 0, 0), 'steel');
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; bag.add(rod([.062, Math.cos(a) * .02, Math.sin(a) * .02], [.066, Math.cos(a) * (sprocket - .006), Math.sin(a) * (sprocket - .006)], .005, .004, 5), 'steel'); }
  }
  bag.add(rod([0, Ri - .02, 0], [.002, Ri - .055, 0], .004, .004, 6), 'chrome');
  // a reflector between the spokes
  bag.add(rbox(.006, .022, .06, .002, [.022, Ri * .6, .02]), 'orange');
}

/** mudguard: a curved strip over the wheel from angle a0 to a1 (0 = up, + = backwards) */
function guard(bag, paint, cy, cz, r, w, a0, a1, drop = .018) {
  const N = LITE ? 11 : 30, M = LITE ? 4 : 8, pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const a = lerp(a0, a1, i / N);
    for (let j = 0; j <= M; j++) { const u = j / M * 2 - 1, rr = r - u * u * drop; pos.push(u * w / 2, cy + Math.cos(a) * rr, cz + Math.sin(a) * rr); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); bag.add(g, paint);
  const inner = g.clone(); inner.index.array.reverse(); const n = inner.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); bag.add(inner, 'matte');
  for (const s of [-1, 1]) bag.add(tube(Array.from({ length: 9 }, (_, i) => { const a = lerp(a0, a1, i / 8), rr = r - drop; return [s * w / 2, cy + Math.cos(a) * rr, cz + Math.sin(a) * rr]; }), .0045, 30, 6), paint);
}

/* ---------- shared small gear ---------- */
/** grips, brake levers, throttle, cables' tops: ends are the grip centres */
/** bar mitts: quilted muffs that swallow the grips and the hands */
function lamp(bag, x, y, z, w, h, square = true) {
  if (square) { bag.add(rbox(w, h, .075, .018, [x, y, z]), 'matte'); bag.add(rbox(w - .024, h - .024, .012, .005, [x, y, z - .037]), 'chrome'); for (let i = -1; i <= 1; i++) for (let j = 0; j < 2; j++) bag.add(ball(.0135, [x + i * (w - .05) / 2.3, y + (j - .5) * (h - .05) * .8, z - .042], 1, 1, .4), 'white', { glow: 1, color: '#fff3d0' }); }
  else { bag.add(lathe([[0, -.045], [w * .28, -.04], [w * .48, -.018], [w / 2, .02], [w * .46, .028]], 24).rotateX(-Math.PI / 2).translate(x, y, z), 'black'); bag.add(ball(w * .45, [x, y, z - .016], 1, 1, .3), 'white', { glow: 1, color: '#fff3d0' }); }
}
function tailLamp(bag, x, y, z, w = .09) { bag.add(rbox(w + .014, .05, .026, .008, [x, y, z - .006]), 'matte'); bag.add(rbox(w, .036, .016, .007, [x, y, z + .008]), 'red', { glow: 2, color: '#ff1508' }); }
function rack(bag, y, z0, z1, hw, stays) {
  for (const s of [-1, 1]) { bag.add(tube([[s * hw, y, z0], [s * hw, y, z1 - .03], [s * hw * .8, y, z1], [0, y, z1]], .009, 30, 8), 'black'); for (const [a, b] of stays) bag.add(rod([s * a[0], a[1], a[2]], [s * b[0], b[1], b[2]], .008), 'black'); }
  for (let i = 0; i < 5; i++) { const z = lerp(z0, z1 - .04, i / 4); bag.add(rod([-hw, y, z], [hw, y, z], .0065, .0065, 8), 'black'); }
}
/** a long saddle lofted along z: [z, half width, top y, thickness] */
function saddle(bag, rows, paint = 'seat') {
  const N = LITE ? 14 : 20, pos = [], idx = [];
  for (const [z, w, top, th] of rows) for (let j = 0; j <= N; j++) {
    const a = j / N * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), f = v => Math.sign(v) * Math.abs(v) ** .6;
    pos.push(f(s) * w, top - th / 2 + f(c) * th / 2 - (c > 0 ? Math.abs(s) ** 4 * .008 : 0), z);
  }
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  for (const [i, dir] of [[0, 1], [rows.length - 1, -1]]) { const r = rows[i], c = pos.length / 3; pos.push(0, r[2] - r[3] / 2, r[0]); for (let j = 0; j < N; j++) { const a = i * (N + 1) + j; if (dir > 0) idx.push(c, a + 1, a); else idx.push(c, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  // rows may run either way along z; the outside has to look out
  if (rows[rows.length - 1][0] > rows[0][0]) g.index.array.reverse();
  g.computeVertexNormals(); bag.add(g, paint);
  for (const s of [-1, 1]) bag.add(tube(rows.map(([z, w, top, th]) => [s * w * .93, top - th * .2, z]), .0035, 40, 5), paint, { color: '#35353a' });
}
function springShock(bag, a, b, r = .022, paint = 'yellow') {
  const A = P(a), B = P(b), d = B.clone().sub(A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(YUP, d.clone().normalize());
  bag.add(rod(a, b, .009), 'chrome'); const pts = [];
  const n = LITE ? 30 : 64, turns = LITE ? 5 : 8; for (let i = 0; i <= n; i++) { const t = i / n, an = t * Math.PI * 2 * turns, v = V(Math.cos(an) * r, len * lerp(.14, .86, t), Math.sin(an) * r).applyQuaternion(q).add(A); pts.push([v.x, v.y, v.z]); }
  bag.add(tube(pts, .0048, LITE ? 116 : 190, 5), paint);
  for (const t of [.12, .88]) { const v = A.clone().lerp(B, t); bag.add(rod([v.x - d.x * .03, v.y - d.y * .03, v.z - d.z * .03], [v.x + d.x * .03, v.y + d.y * .03, v.z + d.z * .03], r * 1.15), 'black'); }
}
const cable = (bag, pts, r = .0036) => bag.add(tube(pts, r, 48, 5), 'wire');
/** the chain: a loop round two sprockets in the plane x; A in front, B behind, as [y, z] */
function chainLoop(bag, x, A, ra, B, rb, sag = .008) {
  const dy = B[0] - A[0], dz = B[1] - A[1], D = Math.hypot(dy, dz), uy = dy / D, uz = dz / D, ny = uz > 0 ? uz : -uz, nz = uz > 0 ? -uy : uy, sn = (ra - rb) / D, cs = Math.sqrt(1 - sn * sn);
  const base = Math.atan2(cs, sn), at = (C, r, a) => [C[0] + r * (Math.cos(a) * uy + Math.sin(a) * ny), C[1] + r * (Math.cos(a) * uz + Math.sin(a) * nz)], path = [];
  for (let i = 0; i <= 8; i++) path.push(at(B, rb, lerp(base, -base, i / 8)));
  const p0 = at(B, rb, -base), p1 = at(A, ra, -base); for (let i = 1; i < 8; i++) path.push([lerp(p0[0], p1[0], i / 8) - sag * Math.sin(Math.PI * i / 8), lerp(p0[1], p1[1], i / 8)]);
  for (let i = 0; i <= 14; i++) path.push(at(A, ra, lerp(-base, base - Math.PI * 2, i / 14))); path.push(path[0]);
  const pos = [], idx = [], uv = [], n = path.length; let len = 0;
  for (let i = 0; i < n; i++) {
    const p = path[i], q = path[(i + 1) % n], o = path[i ? i - 1 : n - 2], ty = q[0] - o[0], tz = q[1] - o[1], l = Math.hypot(ty, tz) || 1, hy = tz / l * .0058, hz = -ty / l * .0058;
    if (i) len += Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]);
    for (const [k, w] of [[-1, -1], [-1, 1], [1, 1], [1, -1]]) { pos.push(x + w * .0045, p[0] + k * hy, p[1] + k * hz); uv.push(len / .0127, 0); }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; idx.push(a, a + 4, b, b, a + 4, b + 4, a, b, a + 4, b, b + 4, a + 4); }   // both ways round: thin and always half hidden
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const nr = pos.slice(); for (let i = 0; i < nr.length; i += 3) { nr[i] = (pos[i] - x) / .0045; nr[i + 1] = nr[i + 2] = 0; } g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); bag.add(g, 'chain', { chain: true });
}
/** what he carries: pizza boxes, a paper bag, a bill, two bungee cords; (x, y, z) is the middle of the surface it stands on */

const SPEC = {
  // a city bicycle as it has been built for a hundred years: diamond frame, 28 inch wheels, mudguards, a leather saddle, a bell
  bike: {
    R: .34, wb: 1.08, rake: .297, pivot: [0, .71, -.92], seat: [0, .915, -.225], bar: [1.045, -.80, .285], peg: [.13, .28, -.43], bb: [0, .28, -.43], crank: .168, pedals: true, standAt: [-.05, .275, -.36], lean: .1,
    sus: { f: [.004, .006], r: [.004, .006] },
    wheelR: { tyre: .038, rimW: .026, spokes: 36, disc: false, knob: .002, tread: 90 }, wheelF: { tyre: .038, rimW: .026, spokes: 32, disc: false, knob: .002, tread: 90 },
    build({ body, steer, stand, crank }) {
      const F = 'bike', bb = [0, .28, -.43], top = [0, .81, -.268];
      // the diamond, with lugs where the tubes meet
      body.add(rod([0, .715, -.919], [0, .875, -.870], .0185, .0185, 18), F);
      body.add(rod([0, .745, -.908], bb, .0145, .0145, 16), F); body.add(rod([0, .842, -.878], [0, .795, -.273], .0135, .0135, 16), F); body.add(rod(bb, top, .0145, .0145, 16), F);
      for (const [a, b, r] of [[[0, .722, -.917], [0, .733, -.9135], .0215], [[0, .858, -.8755], [0, .868, -.872], .0215], [[0, .775, -.279], [0, .812, -.267], .0175]]) body.add(rod(a, b, r, r, 18), 'chrome');
      body.add(rod([-.036, .28, -.43], [.036, .28, -.43], .021, .021, 18), F);
      for (const s of [-1, 1]) {
        body.add(tube([[s * .014, .28, -.415], [s * .032, .287, -.34], [s * .05, .315, -.16], [s * .058, .34, 0]], .0085, 26, 9), F);
        body.add(tube([[s * .012, .795, -.27], [s * .028, .73, -.235], [s * .046, .56, -.13], [s * .058, .34, 0]], .0072, 26, 9), F);
        body.add(rbox(.007, .034, .03, .003, [s * .06, .342, 0]), 'chrome'); body.add(rod([s * .05, .34, 0], [s * .078, .34, 0], .0085, .0085, 10), 'steel');
        // calliper of the back brake
        body.add(tube([[0, .727, -.215], [s * .03, .715, -.205], [s * .034, .672, -.175]], .005, 14, 7), 'alloy'); body.add(rbox(.012, .012, .042, .003, [s * .021, .667, -.172], -.45), 'rubber');
      }
      body.add(label(.2, .028, [.0152, .515, -.668], Math.PI / 2, 0).applyMatrix4(new THREE.Matrix4().makeTranslation(0, -.515, .668)).rotateX(.727).translate(0, .515, -.694), 'white', { uv: DECAL.name });
      body.add(label(.2, .028, [-.0152, .515, -.668], -Math.PI / 2, 0).applyMatrix4(new THREE.Matrix4().makeTranslation(0, -.515, .668)).rotateX(.727).translate(0, .515, -.694), 'white', { uv: DECAL.name });
      // seat post and a sprung leather saddle
      body.add(rod([0, .80, -.271], [0, .875, -.248], .0128, .0128, 14), 'chrome'); body.add(rod([.008, .805, -.262], [.03, .805, -.258], .006), 'steel');
      for (const s of [-1, 1]) { body.add(tube([[s * .012, .872, -.35], [s * .02, .868, -.25], [s * .05, .87, -.135]], .0038, 16, 6), 'chrome'); body.add(rod([s * .052, .855, -.135], [s * .055, .893, -.13], .013, .013, 12), 'steel'); }
      saddle(body, [[-.105, .062, .918, .03], [-.135, .083, .925, .04], [-.19, .072, .921, .042], [-.25, .04, .914, .042], [-.32, .022, .911, .038], [-.375, .016, .908, .03]], 'leather');
      for (const [z, r] of [[-.13, .045], [-.355, .01]]) for (const s of [-1, 1]) body.add(ball(.004, [s * r, z < -.3 ? .9085 : .9245, z], 1, .5, 1), 'gold');
      // chain, chain ring side guard, mudguards with their stays
      chainLoop(body, .047, [.28, -.43], .088, [.34, 0], .034, .006);
      guard(body, F, .34, 0, .372, .052, -1.25, 2.05, .012);
      for (const s of [-1, 1]) body.add(rod([s * .06, .34, .0], [s * .026, .215, .345], .0026, .0026, 6), 'chrome');
      // a slim rack over the back wheel
      rack(body, .735, -.18, .22, .055, [[[.055, .735, .1], [.062, .345, .01]]]);
      tailLamp(body, 0, .60, .262, .04);
      cable(body, [[.0, .868, -.80], [.018, .853, -.70], [.018, .825, -.42], [.012, .80, -.29], [0, .745, -.22]], .0028);
      // cranks, chain ring and its arms; the pedals hang on their own pins (createRideModel)
      crank.add(rod([-.06, 0, 0], [.06, 0, 0], .011, .011, 14), 'steel');
      crank.add(torus(.083, .0032, 6, 60).rotateY(Math.PI / 2).translate(.047, 0, 0), 'chrome'); crank.add(torus(.058, .0024, 5, 44).rotateY(Math.PI / 2).translate(.047, 0, 0), 'chrome');
      for (let i = 0; i < 42; i++) { const a = i / 42 * Math.PI * 2; crank.add(rbox(.0024, .0075, .0055, .0008, [.047, Math.cos(a) * .088, Math.sin(a) * .088], a, 0, 0, 1), 'chrome'); }
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .3; crank.add(rod([.05, 0, 0], [.047, Math.cos(a) * .083, Math.sin(a) * .083], .0075, .0045, 9), 'chrome'); }
      for (const s of [-1, 1]) { crank.add(rod([s * .058, 0, 0], [s * .078, -s * .168, 0], .0105, .008, 12), 'chrome'); crank.add(rod([s * .05, 0, 0], [s * .068, 0, 0], .015, .015, 14), 'chrome'); crank.add(rod([s * .072, -s * .168, 0], [s * .185, -s * .168, 0], .0045), 'steel'); }
      stand.add(rod([-.05, .275, -.36], [-.165, .014, -.30], .0075), 'alloy'); stand.add(rbox(.03, .01, .045, .003, [-.168, .009, -.298]), 'rubber');
      // the front: fork with a chromed crown, quill stem, swept-back bars with leather grips
      steer.add(rbox(.088, .026, .034, .009, [0, .712, -.921], -.297), 'chrome');
      for (const s of [-1, 1]) {
        steer.add(tube([[s * .034, .71, -.921], [s * .036, .60, -.955], [s * .042, .46, -.999], [s * .048, .385, -1.03], [s * .05, .34, -1.08]], .0095, 34, 10), F);
        steer.add(rod([s * .044, .34, -1.08], [s * .07, .34, -1.08], .008, .008, 10), 'steel');
        steer.add(tube([[0, .735, -.955], [s * .03, .722, -.965], [s * .034, .672, -.985]], .005, 14, 7), 'alloy'); steer.add(rbox(.012, .012, .042, .003, [s * .021, .667, -.988], .3), 'rubber');
        steer.add(rod([s * .055, .34, -1.08], [s * .026, .30, -.71], .0026, .0026, 6), 'chrome');
      }
      guard(steer, F, .34, -1.08, .372, .052, -.62, 1.75, .012);
      steer.add(rod([0, .866, -.873], [0, .888, -.866], .017, .015, 16), 'chrome'); steer.add(rod([0, .88, -.869], [0, 1.0, -.832], .0112, .0112, 14), 'chrome'); steer.add(rod([0, .992, -.83], [0, 1.012, -.905], .0115, .0125, 14), 'chrome'); steer.add(rod([-.022, 1.013, -.908], [.022, 1.013, -.908], .0165, .0165, 16), 'chrome');
      for (const s of [-1, 1]) {
        steer.add(tube([[0, 1.013, -.908], [s * .06, 1.015, -.912], [s * .15, 1.035, -.915], [s * .225, 1.05, -.885], [s * .272, 1.049, -.835], [s * .298, 1.043, -.755]], .0112, 54, 11), 'chrome');
        steer.add(rod([s * .272, 1.049, -.838], [s * .3, 1.0425, -.748], .0158, .0165, 16), 'leather'); steer.add(rod([s * .299, 1.0428, -.75], [s * .3005, 1.0424, -.745], .0175, .0175, 16), 'gold');
        steer.add(rod([s * .238, 1.05, -.874], [s * .25, 1.05, -.862], .0165, .0165, 14), 'alloy'); steer.add(tube([[s * .245, 1.04, -.878], [s * .285, 1.03, -.868], [s * .315, 1.022, -.80], [s * .33, 1.018, -.765]], .0045, 22, 8), 'chrome');
      }
      // bell, lamp, cables
      steer.add(lathe([[0, .026], [.012, .0245], [.023, .015], [.027, 0], [.0245, -.003], [0, -.003]], 26).translate(-.115, 1.045, -.905), 'chrome'); steer.add(rbox(.024, .005, .009, .002, [-.092, 1.05, -.89]), 'steel');
      steer.add(rod([0, .80, -.93], [0, .80, -.975], .006), 'chrome'); lamp(steer, 0, .80, -.99, .074, .074, false);
      cable(steer, [[.26, 1.043, -.872], [.16, 1.07, -.985], [.04, .95, -1.0], [.01, .74, -.963]], .0028); cable(steer, [[-.26, 1.043, -.872], [-.15, 1.075, -.98], [-.03, .97, -.96], [0, .868, -.80]], .0028);
    },
  },
};
/** one pedal about its own pin: it stays level while the crank goes round */
function pedal(bag) {
  for (const k of [-1, 1]) { bag.add(rbox(.082, .018, .016, .005, [0, 0, k * .03]), 'rubber'); bag.add(rbox(.02, .008, .003, .001, [0, 0, k * .0395]), 'orange'); }
  for (const x of [-.04, .04]) bag.add(rbox(.004, .016, .074, .0015, [x, 0, 0]), 'chrome'); bag.add(rod([-.042, 0, 0], [.042, 0, 0], .0075), 'steel');
}

/** pack: a bicycle that came as a file (src/garage): {spec, geo, make}; upgrades.paint = which of its paints. Without a pack the classic one is built here */
export function createRideModel(kind = 'bike', upgrades = {}, pack = null) {
  if (!pack && !Object.hasOwn(SPEC, kind)) kind = 'bike';
  const S = pack ? { pedals: true, wheelR: { sprocket: .0344 }, ...pack.spec } : SPEC[kind], { material, glow, dirt, paint } = pack ? pack.make() : makeMaterial();
  const group = new THREE.Group(); group.name = 'ride-' + kind;
  const tilt = new THREE.Group(), body = new THREE.Group(), pivot = new THREE.Group(), turn = new THREE.Group(), back = new THREE.Group();
  const mesh = parent => { const m = new THREE.Mesh(new THREE.BufferGeometry(), material); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  group.add(tilt);
  const wheelR = mesh(tilt); wheelR.position.set(0, S.R, 0);
  tilt.add(body);
  const axis = V(0, Math.cos(S.rake), Math.sin(S.rake)), P0 = P(S.pivot), qa = new THREE.Quaternion().setFromUnitVectors(YUP, axis);
  pivot.position.copy(P0); pivot.quaternion.copy(qa); back.quaternion.copy(qa).invert(); back.position.copy(P0).negate().applyQuaternion(back.quaternion);
  body.add(pivot); pivot.add(turn); turn.add(back);
  const legs = S.sus.f[1] > .02, frameM = mesh(body), standM = mesh(body), steerM = mesh(back), wheelF = mesh(back), forkM = legs ? mesh(back) : null; wheelF.position.set(0, S.R, -S.wb);
  const crankM = S.crank ? mesh(body) : null; crankM?.position.fromArray(S.bb); const pedM = S.pedals ? [mesh(body), mesh(body)] : [];
  const armM = S.swing ? mesh(body) : null, shockM = S.shock ? mesh(body) : null, loadM = mesh(body), perchM = S.perch ? mesh(body) : null, swayM = S.sway ? mesh(S.sway.steer ? back : body) : null, armP = S.swing ? V(0, S.swing[0], S.swing[1]) : null;
  const shockLen = S.shock ? Math.hypot(S.shock.b[0] - S.shock.a[0], S.shock.b[1] - S.shock.a[1]) : 1;
  loadM.visible = false; if (swayM) { swayM.visible = false; swayM.position.fromArray(S.sway.at); }
  let built = '', packed = null;            // the load is only built when he first carries something
  function set(up = {}) {
    up ??= {}; if (pack) { paint(up.paint | 0); if (!built) { built = kind; const g = pack.geo; for (const [m, n] of [[frameM, 'frame'], [steerM, 'steer'], [standM, 'stand'], [wheelR, 'wr'], [wheelF, 'wf'], [crankM, 'crank'], [pedM[0], 'pedal'], [pedM[1], 'pedal']]) { m.geometry.dispose(); m.geometry = g[n]; } } return; } const key = JSON.stringify(up); if (key === built) return; built = key;
    const horns = { bell: 0 }, u = { ...up, horn: typeof up.horn === 'string' ? horns[up.horn] ?? 0 : Math.min(3, up.horn | 0) };
    const bags = { body: new Bag(), steer: new Bag(), stand: new Bag(), crank: new Bag(), wr: new Bag(), wf: new Bag(), fork: new Bag(), swing: new Bag(), shock: new Bag(), load: new Bag(), perch: new Bag(), sway: new Bag(), pedal: new Bag() };
    LITE = !!S.lite; try { fill(bags, u); } finally { LITE = false; }
  }
  function fill(bags, u) {
    S.build(bags, u); if (bags.pedal) pedal(bags.pedal);
    if (S.shock) for (const x of S.shock.x) springShock(bags.shock, [x, 0, 0], [x, shockLen, 0], S.shock.r, S.shock.paint);
    // the angry tyres: wider, with real knobs
    const grow = u.tyres ? { fat: 1.08, knob: { knob: .006 } } : { fat: 1, knob: {} };
    const wheel_ = wheel;
    wheel_(bags.wr, { R: S.R, ...S.wheelR, tyre: S.wheelR.tyre * grow.fat, ...grow.knob, drilled: S.wheelR.drilled || !!u.brakes }); wheel_(bags.wf, { R: S.R, ...S.wheelF, tyre: S.wheelF.tyre * grow.fat, ...grow.knob, drilled: S.wheelF.drilled || !!u.brakes });
    if (u.tyres) for (const [b, w] of [[bags.wr, S.wheelR], [bags.wf, S.wheelF]]) for (const s of [-1, 1]) b.add(torus(S.R - w.tyre * .42, .0035, 4, 48).rotateY(Math.PI / 2).translate(s * w.tyre * .535, 0, 0), 'orange');
    for (const [m, b] of [[frameM, bags.body], [steerM, bags.steer], [standM, bags.stand], [wheelR, bags.wr], [wheelF, bags.wf], [crankM, bags.crank], [forkM, bags.fork], [armM, bags.swing], [shockM, bags.shock], [perchM, bags.perch], [bags.sway.i.length ? swayM : null, bags.sway]]) if (m) { m.geometry.dispose(); m.geometry = b.geo(); }
    if (pedM.length) { pedM[0].geometry.dispose(); pedM[0].geometry = pedM[1].geometry = bags.pedal.geo(); }
    if (swayM) swayM.visible = !!bags.sway.i.length;
    packed = bags.load; if (loadM.visible) unpack();
  }
  function unpack() { if (packed) { loadM.geometry.dispose(); loadM.geometry = packed.geo(); packed = null; } }
  set(upgrades);

  const grips = { seat: [...S.seat], barL: [0, 0, 0], barR: [0, 0, 0], pegL: [-S.peg[0], S.peg[1], S.peg[2]], pegR: [...S.peg] }, footL = S.pegL || [-S.peg[0], S.peg[1], S.peg[2]]; grips.pegL[0] = footL[0]; if (S.low) { grips.lowL = [0, 0, 0]; grips.lowR = [0, 0, 0]; } if (S.pad) { grips.padL = [0, 0, 0]; grips.padR = [0, 0, 0]; }
  // the stand's foot swings about its mounting
  const standAt = P(S.standAt);
  let spin = 0, steerNow = 0, T = 0, parked = 0, park = false, lastSpeed = 0, crankA = 0, lastCrank = null, long = 0, mudNow = 0, links = 0;
  const q = new THREE.Quaternion(), p = V(), XAXIS = V(1, 0, 0);
  // the two ends of the suspension: x is the compression in metres, 0 = the drawing; yf and yr watch the ground lift the wheels
  const ends = [{ x: 0, v: 0, y: 0, vy: 0, g: 0, t: S.sus.f }, { x: 0, v: 0, y: 0, vy: 0, g: 0, t: S.sus.r }];
  const lift = [0, 0];
  let seen = false, pitch = 0;
  // things on a spring: fore = about x, side = about z, down = the post gives way; vf, vs, vd their speeds
  const perch = { fore: 0, side: 0, down: 0, vf: 0, vs: 0, vd: 0 }, bag = { fore: 0, side: 0, vf: 0, vs: 0 }; let roll = 0, rollV = 0;
  function dangle(dt, v, acc) {
    const e = group.matrixWorld.elements, r = Math.asin(clamp(e[1], -1, 1)), h = Math.min(dt, .033), rv = seen && h ? clamp((r - roll) / h, -6, 6) : 0, ra = h ? clamp((rv - rollV) / h, -60, 60) : 0; roll = r; rollV = rv;
    const a = clamp(acc, -9, 9), jolt = clamp(ends[1].v, -1.5, 1.5);
    if (S.sway) {
      // a bag on a hook hangs down when he stands and pulls to the outside of nothing when he leans into a turn: only the changes swing it
      bag.vf += ((-a * .06 - bag.fore) * 42 - bag.vf * 1.7 + jolt * 3) * h; bag.fore = clamp(bag.fore + bag.vf * h, -.8, .8);
      bag.vs += ((-r * (1 - Math.min(1, v / 3)) - bag.side) * 42 - bag.vs * 1.7 - ra * .5) * h; bag.side = clamp(bag.side + bag.vs * h, -.6, .6); swayM.rotation.set(bag.fore, 0, bag.side);
    }
    if (S.perch) {
      const n = Math.min(1, v / 7), k = S.perch.gain;
      perch.vf += ((a * .007 + .011 * n * Math.sin(T * 23)) * k - perch.fore) * 420 * h - perch.vf * 9 * h; perch.fore = clamp(perch.fore + perch.vf * h, -.09, .09);
      perch.vs += ((steerNow * n * .10 + .016 * n * Math.sin(T * 10.3) + .009 * n * Math.sin(T * 27)) * k - perch.side) * 420 * h - perch.vs * 8 * h - ra * .02 * h; perch.side = clamp(perch.side + perch.vs * h, -.09, .09);
      perch.vd += ((.006 * n * Math.sin(T * 31) - perch.down) * 700 - perch.vd * 16 + jolt * 14) * h; perch.down = clamp(perch.down + perch.vd * h, -.02, .055);
      perchM.rotation.set(perch.fore, 0, perch.side); const s = 1 - perch.down / (S.seat[1] - S.perch.at[0]); perchM.scale.y = s; perchM.position.set(0, S.perch.at[0] * 1, S.perch.at[1]).sub(p.set(0, S.perch.at[0] * s, S.perch.at[1]).applyQuaternion(perchM.quaternion));
    }
  }
  /** a point of the frame, in the group's space */
  const frameTo = (out, y0, z0) => { const c = Math.cos(pitch), s = Math.sin(pitch); out[1] = y0 * c - z0 * s + body.position.y; out[2] = y0 * s + z0 * c; };
  const place = (out, x, y, z) => { p.set(x, y, z).sub(P0).applyQuaternion(q).add(P0); out[0] = p.x; frameTo(out, p.y, p.z); };
  function refresh() {
    q.setFromAxisAngle(axis, steerNow);
    place(grips.barL, -S.bar[2], S.bar[0], S.bar[1]); place(grips.barR, S.bar[2], S.bar[0], S.bar[1]); if (S.low) { place(grips.lowL, -S.low[2], S.low[0], S.low[1]); place(grips.lowR, S.low[2], S.low[0], S.low[1]); } if (S.pad) { place(grips.padL, -S.pad[2], S.pad[0], S.pad[1]); place(grips.padR, S.pad[2], S.pad[0], S.pad[1]); }
    if (S.perch) { p.set(0, S.seat[1] * perchM.scale.y, S.seat[2]).applyQuaternion(perchM.quaternion).add(perchM.position); grips.seat[0] = p.x; frameTo(grips.seat, p.y, p.z); } else frameTo(grips.seat, S.seat[1], S.seat[2]);
    if (S.pedals) { const dy = S.crank * Math.cos(crankA), dz = -S.crank * Math.sin(crankA)/* forwards */; frameTo(grips.pegL, S.bb[1] + dy + .012, S.bb[2] + dz); frameTo(grips.pegR, S.bb[1] - dy + .012, S.bb[2] - dz); }
    else { frameTo(grips.pegL, footL[1], footL[2]); frameTo(grips.pegR, S.peg[1], S.peg[2]); }
  }
  function suspend(dt, v, acc, state) {
    group.updateWorldMatrix(true, false);
    const e = group.matrixWorld.elements, h = Math.min(dt, .033); long += (clamp(-acc, -7, 9) - long) * (1 - Math.exp(-14 * dt));
    lift[0] = state.wheelie || 0; lift[1] = state.stoppie || 0;
    for (let i = 0; i < 2; i++) {
      const w = ends[i], y = i ? e[13] : e[13] - e[9] * S.wb, vy = dt ? (y - w.y) / dt : 0, jump = !seen || Math.abs(y - w.y) > .6;
      // how heavy the bike is on this wheel: 0 at rest, -1 in free fall, + on a kerb or a landing
      const g = jump || !dt ? 0 : clamp((vy - w.vy) / dt / 9.8, -1, 4); w.y = y; w.vy = jump ? 0 : vy; w.g += (g - w.g) * (1 - Math.exp(-40 * dt));
      const road = Math.min(1, v / 8) * (Math.sin(T * 37 + i * 1.7) * .06 + Math.sin(T * 23.7 + i * 2.6) * .05);
      const n = clamp(w.g * 1.1 + (i ? -.05 : .075) * long - (Math.abs(lift[i]) > .04 ? 1 : 0) + (Math.abs(lift[1 - i]) > .04 ? .55 : 0) + road, -1, 2.6), to = n < 0 ? n * w.t[0] : n * w.t[1];
      w.v += ((to - w.x) * 520 - w.v * 24) * h; w.x += w.v * h;
      if (w.x > w.t[1]) { w.x = w.t[1]; w.v = Math.min(0, w.v); } else if (w.x < -w.t[0]) { w.x = -w.t[0]; w.v = Math.max(0, w.v); }
    }
    seen = dt > 0;
  }
  const NONE = {};
  function update(dt, state = NONE) {
    const { speed = 0, steer = 0, brake = 0, lights = false, crank } = state || NONE;
    dt = Math.min(dt || 0, .1); T += dt;
    const v = Math.abs(speed), acc = dt ? (v - lastSpeed) / dt : 0; lastSpeed = v;
    spin = (spin - speed * dt / S.R) % (Math.PI * 2); wheelR.rotation.x = wheelF.rotation.x = spin;
    steerNow += (clamp(steer, -.7, .7) - steerNow) * (1 - Math.exp(-30 * dt));
    if (S.play) steerNow += S.play * dt * 24 * Math.sin(T * 24) * Math.min(1, v / 6);      // a stem that was never tight
    turn.rotation.y = steerNow + (parked > .5 ? .22 : 0);
    // suspension: the frame goes down on each end, the wheels stay on the ground
    suspend(dt, v, acc, state || NONE); if (S.perch || S.sway) dangle(dt, v, acc);
    const cf = ends[0].x, cr = ends[1].x, along = cf / axis.y;
    pitch = (cr - cf) / S.wb; body.position.y = -cr; body.rotation.x = pitch;
    wheelF.position.set(0, S.R + along * axis.y, -S.wb + along * axis.z); if (forkM) forkM.position.set(0, along * axis.y, along * axis.z);
    if (armM) { // the arm turns about its pivot, the shock is stretched between two points
      const a = -cr / -armP.z, c = Math.cos(a), s = Math.sin(a); armM.rotation.x = a; armM.position.set(0, armP.y - (armP.y * c - armP.z * s), armP.z - (armP.y * s + armP.z * c));
      const ry = S.shock.a[0] - armP.y, rz = S.shock.a[1] - armP.z, ay = armP.y + ry * c - rz * s, az = armP.z + ry * s + rz * c, dy = S.shock.b[0] - ay, dz = S.shock.b[1] - az;
      shockM.position.set(0, ay, az); shockM.rotation.x = Math.atan2(dz, dy); shockM.scale.y = Math.hypot(dy, dz) / shockLen;
    }
    if (crank !== undefined && crank !== lastCrank) { if (lastCrank !== null) crankA = crank; lastCrank = crank; }
    if (crankM) crankM.rotation.x = -crankA;
    if (pedM.length) for (const s of [-1, 1]) pedM[s < 0 ? 0 : 1].position.set(s * S.peg[0], S.bb[1] - s * S.crank * Math.cos(crankA), S.bb[2] + s * S.crank * Math.sin(crankA));
    parked += ((park && v < .05 ? 1 : 0) - parked) * (1 - Math.exp(-9 * dt));
    if (pack) standM.visible = parked > .02;
    tilt.rotation.z = (S.lean ?? .085) * parked;                                   // leans on its stand
    // the stand folds back and up along the frame
    standM.quaternion.setFromAxisAngle(XAXIS, -(1 - parked) * 1.4); standM.position.copy(standAt).applyQuaternion(standM.quaternion).negate().add(standAt);
    // lamps
    glow.value.set(lights ? 5 : .5, brake ? 6 : lights ? 1.6 : .3, .9, lights ? 3 : .25);
    // dirt, tape, chain, load
    mudNow = clamp(mudNow + v * dt * (state?.offroad ? 1 / 350 : 1 / 9000), 0, state?.offroad ? 1 : Math.max(mudNow, .45));
    links = (links + speed * dt / S.R * (S.wheelR.sprocket || 0) / .0127 * .5) % 1;
    dirt.value.set(clamp(state?.wear ?? .12, 0, 1), clamp(state?.mud ?? mudNow, 0, 1), links, sat01((v - 4) / 6));
    loadM.visible = +(state?.load ?? 0) > 0; if (loadM.visible && packed) unpack();
    refresh();
  }
  update(0, NONE);
  return {
    group, kind, set, update, grips, wheelbase: S.wb, /** he puts his feet on a floor (hero.js: the step-through pose) */ deck: !!S.deck, pedals: !!S.pedals, park(on) { park = !!on; },
    /** a car wash, or a puddle: 0..1 */
    get mud() { return mudNow; }, set mud(v) { mudNow = clamp(+v || 0, 0, 1); },
    /** compression of the ends in metres, for the sounds: [front, rear] */
    get travel() { return [ends[0].x, ends[1].x]; },
    stats: () => { let t = 0, d = 0; group.traverse(m => { if (m.isMesh && m.visible) { t += m.geometry.index.count / 3; d++; } }); return { tris: t, draws: d }; },
  };
}
const sat01 = v => clamp(v, 0, 1);
export const RIDE_KINDS = Object.keys(SPEC);
