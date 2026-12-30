import { crossing, finish, settle, meet, nearCuts, lowered, neighbours, facets, under, lid, heightOn, tactile } from './crossings.js';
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
  tactile(W.crossings,(R,u,v)=>{
    const f=mk.p.length/3;
    for(let i=0;i<R.length;i+=2){
      const x=R[i],z=R[i+1];mk.p.push(x,lowered(nearCuts(W.cuts,x,z),x,z,.148)+.004,z);mk.n.push(1,u,v);mk.u.push(x,z);
      if(i>=4)mk.i.push(f,f+i/2-1,f+i/2);
    }
  },pavedIn(W));
}
/** may a slab of a strip lie at (x, z): paving, or a ditch under the lid of a crossing. Only the triangles near a big crossing are asked */
export function pavedIn(W) {
  const near=new Map();
  for(const m of [W.pave,W.aryk])for(let k=0;k<m.i.length;k+=3){
    const R=[];for(let e=0;e<3;e++)R.push(m.v[2*m.i[k+e]],m.v[2*m.i[k+e]+1]);
    const x0=Math.min(R[0],R[2],R[4]),x1=Math.max(R[0],R[2],R[4]),z0=Math.min(R[1],R[3],R[5]),z1=Math.max(R[1],R[3],R[5]);
    for(const q of W.crossings)if(q.main&&!q.guest&&x0<q.x+q.l+4&&x1>q.x-q.l-4&&z0<q.z+q.l+4&&z1>q.z-q.l-4){
      for(let i=Math.floor(x0/4);i<=Math.floor(x1/4);i++)for(let j=Math.floor(z0/4);j<=Math.floor(z1/4);j++){const c=i*4096+j;let l=near.get(c);if(!l)near.set(c,l=[]);l.push(R)}
      break;
    }
  }
  return (x,z)=>{
    for(const [a,b,c,d,e,f] of near.get(Math.floor(x/4)*4096+Math.floor(z/4))||[]){
      const p=(c-a)*(z-b)-(d-b)*(x-a),q=(e-c)*(z-d)-(f-d)*(x-c),r=(a-e)*(z-f)-(b-f)*(x-e);
      if(p>=-1e-6&&q>=-1e-6&&r>=-1e-6||p<=1e-6&&q<=1e-6&&r<=1e-6)return true;
    }
    return false;
  };
}

export function centreCuts(W) {
  const C = W.cuts = new Map(), Q = W.crossings = [];
  const add = (x, z, u, v, w, r, guest = false) => {
    const n = Math.hypot(u, v);
    // world.json lacks highway tags. Use only the wide streets of W.majors.
    const q = crossing(C, x, z, u / n, v / n, w, 2.08, w > 13, true); q.guest = guest; Q.push(q);
  };
  for (const [x, z, u, v, w] of W.zebra) add(x, z, u, v, w);
  neighbours(add, seams.centre, 0, 0);
  for (const r of W.roadEdge) for (let k = 0; k + 3 < r.length; k += 2) meet(C, r[k], r[k + 1], r[k + 2], r[k + 3]);
  settle(Q, seams.ends, 0, 0); finish(Q);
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
