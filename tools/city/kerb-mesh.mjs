// Exercise the shared height planes, including clipped vertices and the centre's actual geometry. No WebGL.
import assert from 'node:assert/strict';
import { crossing, finish, facets, lowered, heightOn, point, lid, rectangle, tactile } from '../../src/city/crossings.js';
import { dipped, centreBar, centreBars } from '../../src/city/centre-cuts.js';
import { Geo } from '../../src/util.js';
import { loadCityWorld } from '../city-world.mjs';
const C = new Map(), cuts = [crossing(C,0,0,.8,.6,12,2,true,true), crossing(C,5,4,0,1,7,1.3,false,false)];
finish(cuts);
const q=cuts[0], at=(s,t)=>lowered([q],...point(q,s,t),.165), close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} vs ${b}`);
for (const s of [-2,0,2]) for(const t of [-6,6])close(at(s,t),.02);
close(at(0,7),.02);close(at(0,7.6),.075);close(at(0,8.2),.13);close(at(2.5,6),.0925);close(at(3,6),.165);
const area = r => {let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[i]*r[j+1]-r[i+1]*r[j];return Math.abs(a/2);};
let faces=0;
for(const y of [.13,.165,.17,.19]) {
  const r=[-20,-20,20,-20,20,20,-20,20];let sum=0;
  facets(cuts,r,y,(p,h)=>{
    sum+=area(p); faces++;
    for(let i=2;i<p.length-2;i+=2){const x=(p[0]+p[i]+p[i+2])/3,z=(p[1]+p[i+1]+p[i+3])/3;close(heightOn(h,x,z),lowered(cuts,x,z,y));}
  });
  close(sum,area(r));
}
close(area(lid(q,rectangle(q,5,6,7))),4);
const {W}=await loadCityWorld(), e=new Geo(), mk=new Geo();let bars=0, panels=0, before=0,after=0;
for(const [list,base,top,w] of [[W.roadEdge,0,.165,.17],[W.arykEdge,-.42,.17,-.13]])for(const r of list)for(let k=0;k+3<r.length;k+=2){
  const [x,z,a,b]=r.slice(k,k+4), l=Math.hypot(a-x,b-z);if(l<.01)continue;
  if(centreBar(W.cuts,e,x,z,a,b,(z-b)/l,(a-x)/l,base,top,w,0))bars++;
}
centreBars(W,e,mk);tactile(W.crossings,()=>panels++);
assert.ok(bars>0&&panels>0);assert.equal(mk.i.length,6*panels);
for(const g of [e,mk]){assert.equal(g.n.length,g.p.length);assert.equal(g.u.length*3,g.p.length*2);assert.ok(g.i.every(k=>k>=0&&k*3<g.p.length));assert.ok(g.p.every(Number.isFinite));}
for(const m of [W.grass,W.pave]) {
  const g=dipped(W,m);before+=m.i.length/3;after+=g.i.length/3;
  assert.equal(g.v.length,2*g.y.length);assert.ok(g.y.every(Number.isFinite));assert.ok(g.i.every(k=>k>=0&&k<g.y.length));
  if(g.n)assert.equal(g.n.length,g.y.length*3);
}
console.log({faces,bars,panels,extraCentreTriangles:after-before+e.i.length/3-4*bars+2*panels});
