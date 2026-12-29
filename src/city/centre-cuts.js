import { crossing, finish, meet, nearCuts, lowered, neighbours, facets, under, lid, heightOn, tactile } from './crossings.js';
import * as seams from './kerb-seams.js';
import { BAR } from '../kerb.js';
// Only the parts intersecting a cut need extra vertices. Keep the texture coordinates along the original bar.
export function centreBar(C, e, ax, az, bx, bz, nx, nz, base, top, w, s) {
  const R = [ax, az, bx, bz], cap = [...R, bx - nx*w, bz - nz*w, ax - nx*w, az - nz*w], L = under(C,cap);
  if (!L) return false;
  const along = (x,z) => s + (x-ax)*nz - (z-az)*nx;
  facets(L,R,top,([a,b,c,d],h)=>{
    const l=along(a,b), r=along(c,d), u=heightOn(h,a,b), v=heightOn(h,c,d);
    e.quad([a,base,b],[c,base,d],[c,v,d],[a,u,b],[nx*BAR,0,nz*BAR],[l,0,r,0,r,v-base,l,u-base]);
  });
  facets(L,cap,top,(r,h)=>{
    const f = e.p.length/3;
    for (let k=0;k<r.length;k+=2) {
      const x=r[k], z=r[k+1], v=e.p.length/3;
      e.p.push(x,heightOn(h,x,z),z); e.n.push(0,BAR,0); e.u.push(along(x,z),(ax-x)*nx+(az-z)*nz);
      if(k>=4)e.i.push(f,v-1,v);
    }
  });
  return true;
}
export function centreBars(W, e, mk) {
  const M = dipped(W,W.aryk,true);
  for (let k=0;k<M.i.length;k+=3) {
    const P = M.i.slice(k,k+3).map(i=>[M.v[2*i],M.y[i],M.v[2*i+1]]); e.tri(...P);
  }
  tactile(W.crossings,R=>{
    const pts=[];for(let i=0;i<8;i+=2){const x=R[i],z=R[i+1];pts.push([x,lowered(nearCuts(W.cuts,x,z),x,z,.148)+.004,z])}
    mk.quad(...pts,[1,0,0],R);
  });
}

export function centreCuts(W) {
  const C = W.cuts = new Map(), Q = W.crossings = [];
  const add = (x, z, u, v, w) => {
    const n = Math.hypot(u, v);
    // world.json lacks highway tags. Use only the wide streets of W.majors.
    Q.push(crossing(C, x, z, u / n, v / n, w, 2.08, w > 13, true));
  };
  for (const p of W.zebra) add(...p);
  neighbours(add, seams.centre, 0, 0);
  for (const r of W.roadEdge) for (let k = 0; k + 3 < r.length; k += 2) meet(C, r[k], r[k + 1], r[k + 2], r[k + 3]);
  finish(Q);
  const free = ([x, z]) => lowered(nearCuts(C, x, z), x, z, .14) >= .14;
  W.trees = W.trees.filter(free); W.lamps = W.lamps.filter(free); W.shrubs = W.shrubs.filter(free);
  return W;
}

// Keep the original triangles for packCentre and for the distance field of the lawns.
export function dipped(W, m, ditch = false) {
  if (!W.cuts) return m;
  const v = [...m.v], y = m.y ? [...m.y] : Array(v.length / 2).fill(.13), i = [], n = m.n && [...m.n];
  for (let k = 0; k < m.i.length; k += 3) {
    const a = m.i[k], b = m.i[k + 1], c = m.i[k + 2], R = [v[2*a], v[2*a+1], v[2*b], v[2*b+1], v[2*c], v[2*c+1]], L = under(W.cuts, R);
    if (!L || !ditch && (Math.abs(y[a] - .13) > .001 || Math.abs(y[b] - .13) > .001 || Math.abs(y[c] - .13) > .001)) { if (!ditch) i.push(a, b, c); continue; }
    const emit = (r, p) => {
      if (r === R && !ditch && p[2] === .13 && !p[0] && !p[1]) { i.push(a, b, c); return; }
      const f = y.length;
      for (let j = 0; j < r.length; j += 2) {
        const x = r[j], z = r[j + 1]; if (j >= 4) i.push(f, y.length - 1, y.length);
        v.push(x, z); y.push(heightOn(p, x, z)); if (n) n.push(-p[0], 1, -p[1]);
      }
    };
    if (ditch) { for (const q of L) { const r = lid(q, R); if (r) facets(L, r, .148, emit); } }
    else facets(L, R, .13, emit);
  }
  return { v, y, i, n };
}
