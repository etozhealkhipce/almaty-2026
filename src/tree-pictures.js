// Trees in the distance as pictures (impostors): every shape of src/trees.js is photographed once at the start, from eight sides and three heights, and from then
// on a far tree is one card that shows the picture taken from where the eye stands. The pictures keep what the light needs (colour without light, normal, shade
// inside the crown, depth), so sun, night, season and haze come out of the same shader as for the real tree beside it.
// The same pictures throw the shadows of the far cascade: seen from the sun, with their depth, one draw for all trees.
// Nothing is loaded: 1536 x 2112 texels twice, about 35 MB on the graphics card.
import * as THREE from 'three';

const SIDES = 8, W = 128, H = 192, OVER = 4; // a picture seen from the side; the ones from above are half as large
const RISE = [0, .4887, .9774], TURN = Math.PI * 2 / SIDES;
const WIDE = W * SIDES + W / 2 * SIDES;
/** where a picture lies: x, y, width, height in texels */
const cell = (id, row, k) => row ? [W * SIDES + k * W / 2, id * H + (row - 1) * H / 2, W / 2, H / 2] : [k * W, id * H, W, H];

const BAKE_V = /* glsl */`precision highp float;
  in vec3 position, normal; in vec2 uv; in vec3 LAST;
  uniform vec3 uR, uU, uF; uniform vec4 uBox; out vec2 vUv; out vec3 vN, vC; out float vD;
  void main() {
    vUv = uv; vC = LAST; vN = vec3(dot(normal, uR), dot(normal, uU), dot(normal, uF)); vD = dot(position, uF) / uBox.w;
    gl_Position = vec4(dot(position, uR) / uBox.x, (dot(position, uU) - uBox.y) / (uBox.z - uBox.y) * 2.0 - 1.0, -vD * 0.99, 1.0);
  }`;
const BAKE_F = /* glsl */`precision highp float;
  in vec2 vUv; in vec3 vN, vC; in float vD; uniform sampler2D map; uniform float uThin;
  layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
  float comb(vec2 p) { vec2 c = floor(p / vec2(1.3, 6.0)); return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec4 c = texture(map, vUv); vec3 n = normalize(vN); float shade = 0.0;
    #ifdef LEAF // the same cut-out as in leafMaterial
      vec2 px = vUv * vec2(textureSize(map, 0));
      float lod = max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
      c.a *= 1.0 + min(lod, 5.0) * 0.13;
      if (uThin < 0.3) {
        float side = fract(vUv.x * 2.0) < 0.5 ? -0.7 : 0.7, l0 = floor(lod), k = smoothstep(0.6, 2.0, lod); vec2 q = vec2(px.x + px.y * side, px.y);
        float m = mix(comb(q / exp2(l0)), comb(q / exp2(l0 + 1.0)), lod - l0); c.a += (m - 0.62) * 0.95 * k; c.rgb *= mix(1.0, 0.62 + 0.85 * m, k);
      }
      if (c.a < 0.42) discard;
      c.rgb *= 0.82 + 0.36 * fract(vC.y * 7.31); shade = vC.x;
    #else
      c.rgb *= vC;
    #endif
    oA = vec4(sqrt(min(c.rgb / 1.5, vec3(1.0))), 1.0); oB = vec4(n.xy * 0.5 + 0.5, shade, vD * 0.5 + 0.5);
  }`;
// 4 x 4 samples a texel: four taps in the middle of four texels each. Empty ones are black and clear, so the colours come out multiplied with the cover.
// What lies deeper than the leaves round it is darker: that is what keeps a crown from turning into a smooth ball when the single leaves are gone
const DOWN_F = /* glsl */`precision highp float; uniform sampler2D tA, tB; uniform vec2 uO; uniform float uDeep; layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
  void main() {
    vec2 p = (gl_FragCoord.xy - uO) * ${OVER}.0, s = vec2(textureSize(tA, 0)); oA = oB = vec4(0.0);
    for (int i = 0; i < 4; i++) { vec2 q = (p + vec2(i & 1, i >> 1) * 2.0 - 1.0) / s; oA += textureLod(tA, q, 0.0) * 0.25; oB += textureLod(tB, q, 0.0) * 0.25; }
    if (oA.a < 0.01) return; float d = oB.w / oA.a, hid = 0.0;
    for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996, r = 3.0 + float(i) * 1.7; vec2 q = (p + vec2(cos(a), sin(a)) * r) / s; float c = textureLod(tA, q, 0.0).a; if (c > 0.5) hid += smoothstep(0.1, 0.9, (textureLod(tB, q, 0.0).w - d) * uDeep) / 16.0; }
    oA.rgb *= 1.0 - 0.45 * hid; oB.z *= 1.0 - 0.5 * hid;
  }`;

/** forms: [{leaf, bark: geometries, map: picture of the bark, thin}] → {a, b: textures, box: Vector4 for every form and height: half width, foot, top, depth} */
function bake(renderer, forms, atlas) {
  const target = (w, h, depthBuffer) => new THREE.WebGLRenderTarget(w, h, { count: 2, depthBuffer, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
  const fine = target(W * OVER, H * OVER, true), out = target(WIDE, H * forms.length, false), box = [];
  for (const t of out.textures) { t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.mipmapsAutoUpdate = false; }
  const raw = (vertexShader, fragmentShader, uniforms, more) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader, fragmentShader, uniforms, blending: THREE.NoBlending, side: THREE.DoubleSide, ...more });
  const view = { uR: { value: new THREE.Vector3() }, uU: { value: new THREE.Vector3() }, uF: { value: new THREE.Vector3() }, uBox: { value: null }, uThin: { value: 1 } };
  const leaf = raw(BAKE_V.replaceAll('LAST', 'aLeaf'), BAKE_F, { ...view, map: { value: atlas } }, { defines: { LEAF: 1 } });
  const bark = raw(BAKE_V.replaceAll('LAST', 'color'), BAKE_F, { ...view, map: { value: null } });
  const down = raw('in vec3 position; void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', DOWN_F, { tA: { value: fine.textures[0] }, tB: { value: fine.textures[1] }, uO: { value: new THREE.Vector2() }, uDeep: { value: 1 } }, { depthTest: false, depthWrite: false });
  const tree = new THREE.Scene(), flat = new THREE.Scene(), cam = new THREE.Camera(), crown = new THREE.Mesh(forms[0].leaf, leaf), wood = new THREE.Mesh(forms[0].bark, bark), sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), down);
  tree.add(crown, wood); flat.add(sheet); for (const m of [crown, wood, sheet]) m.frustumCulled = false;

  const was = { target: renderer.getRenderTarget(), clear: renderer.autoClear, color: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha() };
  renderer.setClearColor(0, 0); renderer.setRenderTarget(out); renderer.clear();
  const R = view.uR.value, U = view.uU.value, F = view.uF.value;
  const look = (row, k) => { const s = Math.sin(k * TURN), c = Math.cos(k * TURN), up = Math.sin(RISE[row]), on = Math.cos(RISE[row]); R.set(c, 0, -s); F.set(s * on, up, c * on); U.crossVectors(F, R); };
  forms.forEach((f, id) => {
    crown.geometry = f.leaf; wood.geometry = f.bark; bark.uniforms.map.value = f.map; view.uThin.value = f.thin;
    for (let row = 0; row < RISE.length; row++) {
      const B = new THREE.Vector4(0, 1e9, -1e9, 0); box.push(B);
      for (let k = 0; k < SIDES; k++) { look(row, k); for (const g of [f.leaf, f.bark]) { const P = g.attributes.position.array; for (let i = 0; i < P.length; i += 3) {
        const u = P[i] * U.x + P[i + 1] * U.y + P[i + 2] * U.z; B.x = Math.max(B.x, Math.abs(P[i] * R.x + P[i + 2] * R.z)); B.y = Math.min(B.y, u); B.z = Math.max(B.z, u); B.w = Math.max(B.w, Math.abs(P[i] * F.x + P[i + 1] * F.y + P[i + 2] * F.z)); } } }
      // a clear rim: small mips must not see the neighbour
      B.x *= 1.04; { const e = (B.z - B.y) * .02; B.y -= e; B.z += e; } view.uBox.value = B; down.uniforms.uDeep.value = B.w * 2;
      for (let k = 0; k < SIDES; k++) {
        const [x, y, w, h] = cell(id, row, k); look(row, k);
        fine.viewport.set(0, 0, w * OVER, h * OVER); renderer.setRenderTarget(fine); renderer.autoClear = true; renderer.render(tree, cam);
        if (id === forms.length - 1 && row === RISE.length - 1 && k === SIDES - 1) for (const t of out.textures) t.mipmapsAutoUpdate = true;
        out.viewport.set(x, y, w, h); down.uniforms.uO.value.set(x, y); renderer.setRenderTarget(out); renderer.autoClear = false; renderer.render(flat, cam);
      }
    }
  });
  renderer.setRenderTarget(was.target); renderer.autoClear = was.clear; renderer.setClearColor(was.color, was.alpha);
  fine.dispose(); sheet.geometry.dispose(); for (const m of [leaf, bark, down]) m.dispose();
  return { a: out.textures[0], b: out.textures[1], box, target: out };
}

// aT foot and height, aC tint and number of the shape + a random share, aP width, turn, lean of a metre of trunk to x and z
const CARD = n => /* glsl */`
  attribute vec4 aT, aC, aP; uniform vec4 uBox[${n * RISE.length}]; varying vec3 vPic; flat varying vec4 vCell, vSide, vPart; flat varying vec3 vTo;
  /** the corner of the card for a tree that is seen from the direction \`to\`; near = 1: one picture, not two that melt into each other */
  vec3 picture(vec3 to, float time, float one) {
    float flat_ = max(length(to.xz), 1e-4), el = atan(to.y, flat_), row = el < ${(RISE[1] / 2).toFixed(4)} ? 0.0 : el < ${((RISE[1] + RISE[2]) / 2).toFixed(4)} ? 1.0 : 2.0, fe = row * ${RISE[1]}, id = floor(aC.w); vec2 h = to.xz / flat_;
    vec4 B = uBox[int(id * 3.0 + row + 0.5)]; float a = (atan(h.x, h.y) - aP.y) / ${TURN.toFixed(7)}, k = floor(a + one * 0.5), mixed = one > 0.5 ? 0.0 : smoothstep(0.3, 0.7, a - k);
    vec2 sides = mod(vec2(k, k + 1.0), ${SIDES}.0), size = row < 0.5 ? vec2(${W}.0, ${H}.0) : vec2(${W / 2}.0, ${H / 2}.0), at = row < 0.5 ? vec2(0.0, id * ${H}.0) : vec2(${W * SIDES}.0, id * ${H}.0 + (row - 1.0) * ${H / 2}.0);
    vCell = vec4(at.x + sides.x * size.x, at.y, at.x + sides.y * size.x, size.x); vec2 w = vec2(k, k + 1.0) * ${TURN.toFixed(7)} + aP.y; vSide = vec4(sin(w.x), cos(w.x), sin(w.y), cos(w.y));
    float c = mix(B.y, B.z, position.y), y = c / cos(fe), tall = row < 0.5 ? 1.0 : clamp(cos(el) / cos(fe), 0.5, 1.3), ph = fract(aC.w) * 6.283;
    vPic = vec3(position.x * 0.5 + 0.5, position.y, y * aT.w); vPart = vec4(mixed, fe, B.w * aT.w, step(0.4, fract(fract(aC.w) * 13.7)) * step(aT.y, 260.0)); vTo = row < 0.5 ? vec3(h.x, 0.0, h.y) : normalize(to);
    vec3 up = row < 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(-sin(el) * h.x, cos(el), -sin(el) * h.y), p = aT.xyz + vec3(h.y, 0.0, -h.x) * (position.x * B.x * aP.x) + up * (c * tall * aT.w);
    // the sway of treeWind(), at the foot and at the top
    float g = y * y * 0.00085 * (0.6 + 0.4 * sin(time * 0.37 + ph)) * aP.x; vec2 s = g * vec2(sin(time * 1.1 + ph) + 0.45 * sin(time * 2.7 + ph * 2.0), cos(time * 0.9 + ph * 1.7) * 0.8);
    p.xz += aP.zw * y + vec2(s.x * cos(aP.y) + s.y * sin(aP.y), s.y * cos(aP.y) - s.x * sin(aP.y)); return p;
  }`;
const READ = n => /* glsl */`
  uniform sampler2D tPicA, tPicB; varying vec3 vPic; flat varying vec4 vCell, vSide, vPart; flat varying vec3 vTo; const vec2 PICS = vec2(${WIDE}.0, ${n * H}.0);`;

/** light = leafMaterial of trees.js with nothing in it yet, u = {uTime, uEye}. Returns the two materials and put() for the lists */
export function createPictures({ renderer, forms, atlas, light, uTime }) {
  const P = bake(renderer, forms, atlas), n = forms.length, uni = { uBox: { value: P.box }, tPicA: { value: P.a }, tPicB: { value: P.b } };
  const swap = (s, list) => { for (const [a, b] of list) { const r = s.replaceAll(a, b); if (r === s) console.warn('tree pictures: the shader has changed:', String(a).slice(0, 60)); s = r; } return s; };
  const wash = forms.map(f => f.wash.toFixed(1)).join(', '), thin = forms.map(f => f.thin.toFixed(2)).join(', '), turn = forms.map(f => f.turn.toFixed(1)).join(', ');
  const on = light.onBeforeCompile;
  light.alphaTest = 0; light.side = THREE.DoubleSide; light.defines.SCATTER = '0.0'; // the pictures are light enough: small leaves have already mixed with the gaps between them
  light.onBeforeCompile = s => {
    on(s); Object.assign(s.uniforms, uni);
    s.vertexShader = swap(s.vertexShader, [
      ['attribute vec4 iTint;', 'vec4 iTint;'], ['attribute vec3 aLeaf;', 'vec3 aLeaf = vec3(0.7, 0.7524, 0.0);' + CARD(n) + 'flat varying float vThin;'], ['varying float vShade, vLamp;', 'varying float vLamp; float vShade;'], ['uniform float uTurn;', 'float uTurn;'],
      ['#include <beginnormal_vertex>', `iTint = vec4(aC.rgb, fract(aC.w)); { int id = int(aC.w); uTurn = float[${n}](${turn})[id]; vThin = float[${n}](${thin})[id]; } vec3 pic = picture(cameraPosition - aT.xyz - vec3(0.0, 6.0, 0.0), uTime, 0.0), objectNormal = vTo; vPart.w *= float[${n}](${wash})[int(aC.w)];`],
      ['treeWind(position, aLeaf.z, aLeaf.y)', 'pic'], ['modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)', 'modelMatrix * vec4(aT.xyz, 1.0)'], ['modelMatrix * instanceMatrix', 'modelMatrix'],
    ]);
    s.fragmentShader = swap(s.fragmentShader, [
      ['uniform float uThin;', 'flat varying float vThin; varying float vLamp; float vShade = 0.0, picLeaf = 1.0; vec3 picN, picTo;\n#define uThin (vThin * picLeaf)\n' + READ(n) + /* glsl */`
        vec4 picSum, picMore; // colour and cover; normal and shade
        float picDeep;
        void picRead(vec2 at, vec2 side, float share, vec2 dx, vec2 dy) {
          vec2 size = vec2(vCell.w, vCell.w * ${H / W}), uv = (at + clamp(vPic.xy, 0.0, 1.0) * size) / PICS; dx *= size / PICS * 0.6; dy *= size / PICS * 0.6;
          vec4 a = textureGrad(tPicA, uv, dx, dy) * share, b = textureGrad(tPicB, uv, dx, dy) * share; if (a.a < 1e-3) return;
          vec3 q = vec3(b.xy / a.a * 2.0 - 1.0, 0.0); q.z = sqrt(max(0.0, 1.0 - dot(q.xy, q.xy))); float ce = cos(vPart.y), se = sin(vPart.y);
          vec3 R = vec3(side.y, 0.0, -side.x), F = vec3(side.x * ce, se, side.y * ce); picSum += a; picMore += vec4((R * q.x + cross(F, R) * q.y + F * q.z) * a.a, b.z); picDeep += b.w;
        }`],
      ['varying vec3 vTint; varying float vShade, vLamp;', 'varying vec3 vTint;'],
      [/float fade = lodFade\(\);[\s\S]*?\/\/ the dust of a dry August/g, /* glsl */`{
        vec2 dx = dFdx(vPic.xy), dy = dFdy(vPic.xy); picSum = picMore = vec4(0.0); picDeep = 0.0;
        if (vPart.x < 1.0) picRead(vCell.xy, vSide.xy, 1.0 - vPart.x, dx, dy); if (vPart.x > 0.0) picRead(vCell.zy, vSide.zw, vPart.x, dx, dy);
        diffuseColor.a = smoothstep(0.38, 0.85, picSum.a) * lodFade(); if (diffuseColor.a < 0.03) discard;
        vec3 c = picSum.rgb / picSum.a; c *= c * 1.5; picMore /= picSum.a; picN = normalize(picMore.xyz); picTo = vTo * ((picDeep / picSum.a * 2.0 - 1.0) * vPart.z - 0.5);
        picLeaf = smoothstep(0.05, 0.28, picMore.w); vShade = mix(0.6, picMore.w, picLeaf);
        vec3 leaf = c * vTint * mix(0.74, 1.06, vShade); leaf = mix(leaf, vec3(dot(leaf, vec3(0.3, 0.55, 0.15))), 0.24);
        c = mix(c, vec3(0.62, 0.62, 0.59) * mix(1.0, 0.6, uWx[2].w) * (0.6 + 1.6 * dot(c, vec3(0.33))), smoothstep(1.18, 1.04, vPic.z) * vPart.w * 0.85); // the whitewash of barkMaterial
        diffuseColor.rgb = mix(c, leaf, picLeaf); }`],
      ['#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize((viewMatrix * vec4(picN, 0.0)).xyz);'],
      // what the light does in leaves it does not do on the trunk
      ['mix(vec3(0.86, 1.02, 1.0), vec3(1.0), uWx[7].w)', 'mix(vec3(0.86, 1.02, 1.0), vec3(1.0), max(uWx[7].w, 1.0 - picLeaf))'], ['max(wrap, 0.0) * 0.55', 'max(wrap, 0.0) * 0.55 * picLeaf'],
      ['reflectedLight.indirectDiffuse *= (0.95 + 0.5 * vShade) * vec3(1.04, 1.06, 0.84);', 'reflectedLight.indirectDiffuse *= mix(vec3(1.0), (0.95 + 0.5 * vShade) * vec3(1.04, 1.06, 0.84), picLeaf);'],
      // the shade falls on the crown itself, not on the flat card
      ['#include <shadowmap_pars_fragment>', THREE.ShaderChunk.shadowmap_pars_fragment.replaceAll('vSunShadowWorldPosition.xyz +', 'vSunShadowWorldPosition.xyz + picTo +')],
    ]);
  };
  light.customProgramCacheKey = () => 'tree-picture' + n;

  const cast = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  cast.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni, { uTime });
    s.vertexShader = swap(s.vertexShader, [['#include <common>', '#include <common>\nuniform float uTime; flat varying float vDeep;' + CARD(n)],
      ['#include <begin_vertex>', 'vec3 transformed = picture(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]), uTime, 1.0); vDeep = projectionMatrix[2][2] * 0.5 * vPart.z;']]);
    s.fragmentShader = swap(s.fragmentShader, [['#include <common>', '#include <common>\nflat varying float vDeep;' + READ(n)],
      ['#include <map_fragment>', `vec2 uv = (vCell.xy + clamp(vPic.xy, 0.0, 1.0) * vec2(vCell.w, vCell.w * ${H / W})) / PICS; float cover = texture2D(tPicA, uv).a; if (cover < 0.4) discard;
        gl_FragDepth = clamp(gl_FragCoord.z + (texture2D(tPicB, uv).a / cover * 2.0 - 1.0) * vDeep, 0.0, 1.0);`]]);
  };
  cast.customProgramCacheKey = () => 'tree-picture-depth' + n;

  /** a list of trees that is one draw */
  function list(shadow) {
    const g = new THREE.InstancedBufferGeometry(), m = new THREE.Mesh(g, light), o = { m, n: 0, cap: 0, near: 0, T: null, C: null, P: null };
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0;
    m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = shadow ? 'tree-picture-shadows' : 'tree-pictures'; m.visible = false; m.receiveShadow = !shadow; m.castShadow = shadow; if (shadow) m.customDepthMaterial = cast;
    const room = cap => { const old = [o.T, o.C, o.P]; if (o.cap) g.dispose(); [o.T, o.C, o.P] = ['aT', 'aC', 'aP'].map((k, i) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage); if (old[i]) a.array.set(old[i].array); g.setAttribute(k, a); return a; }); g._maxInstanceCount = undefined; o.cap = cap; };
    room(1024);
    /** t = 12 numbers of a tree from `from` on, in the order of the attributes */
    o.put = (t, from) => { if (o.n >= o.cap) room(Math.ceil(o.cap * 1.6)); const k = o.n++ * 4, T = o.T.array, C = o.C.array, Q = o.P.array; for (let i = 0; i < 4; i++) { T[k + i] = t[from + i]; C[k + i] = t[from + 4 + i]; Q[k + i] = t[from + 8 + i]; } };
    o.send = () => { m.visible = o.n > 0; g.instanceCount = shadow ? 0 : o.n; if (o.n) for (const a of [o.T, o.C, o.P]) { a.clearUpdateRanges(); a.addUpdateRange(0, o.n * 4); a.needsUpdate = true; } };
    return o;
  }
  return { list, target: P.target, box: P.box };
}
