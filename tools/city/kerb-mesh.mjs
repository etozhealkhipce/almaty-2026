// Exercise the shared height planes, including clipped vertices and the centre's actual geometry. No WebGL.
import assert from 'node:assert/strict';
import { crossing, finish, meet, facets, lowered, heightOn, point, lid, rectangle, tactile } from '../../src/city/crossings.js';
import { dipped, centreBar, centreBars, pavedIn } from '../../src/city/centre-cuts.js';
import { Geo } from '../../src/util.js';
import { loadCityWorld } from '../city-world.mjs';
const C = new Map(), cuts = [crossing(C,0,0,.8,.6,12,2,true,true), crossing(C,5,4,0,1,7,1.3,false,false)];
finish(cuts);
const q=cuts[0], at=(s,t)=>lowered([q],...point(q,s,t),.165), close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} vs ${b}`);
for (const s of [-2,0,2]) for(const t of [-6,6])close(at(s,t),.02);
close(at(0,7),.02);close(at(0,7.6),.075);close(at(0,8.2),.13);close(at(2.5,6),.0925);close(at(3,6),.165);
const union=L=>{let n=0;const has=(P,x,z)=>{let a=0,b=0;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const s=(P[i]-P[j])*(z-P[j+1])-(P[i+1]-P[j+1])*(x-P[j]);if(s>0)a++;else b++;}return !a||!b;};for(let x=-5;x<5;x+=.02)for(let z=-5;z<5;z+=.02)if(L.some(P=>has(P,x+.003,z+.007)))n++;return n*.0004;};
const area = r => {let a=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)a+=r[i]*r[j+1]-r[i+1]*r[j];return Math.abs(a/2);};
let faces=0;
// Two crossings of one round corner: the strips stay off the stone and meet without lying over each other.
{
  const D=new Map(),Q=[crossing(D,-8,0,1,0,8,2,true,true),crossing(D,0,8,0,1,8,2,true,true)],kerb=[[-30,4],[-7,4]],cut=(P,a,b,c)=>{let lo=1e9;for(let i=0;i<P.length;i+=2)lo=Math.min(lo,P[i]*a+P[i+1]*b-c);return lo;};
  for(let i=1;i<=8;i++){const a=i*Math.PI/16;kerb.push([-7+Math.sin(a)*3,7-Math.cos(a)*3]);} kerb.push([-4,30]);
  kerb.slice(1).forEach((p,i)=>meet(D,...kerb[i],...p)); finish(Q);
  const L=[];tactile(Q,P=>L.push(P));assert.ok(L.length>0);
  for(const P of L)for(let i=0;i<P.length;i+=2)for(let k=1;k<kerb.length;k++){
    const [x,z]=kerb[k-1],dx=kerb[k][0]-x,dz=kerb[k][1]-z,t=Math.max(0,Math.min(1,((P[i]-x)*dx+(P[i+1]-z)*dz)/(dx*dx+dz*dz)));
    assert.ok(Math.hypot(P[i]-x-dx*t,P[i+1]-z-dz*t)>.36,'strip on the kerb');
  }
  const S=[[0,0,1,0],[1,-1,0,1]].map(([x,z,u,v])=>({x,z,u,v,main:true,left:false,right:true,strips:[0,[-1.9,.6,1.9,.6]]})),M=[];tactile(S,P=>M.push(P));
  assert.equal(M.length,2);assert.ok(Math.abs(M.reduce((a,P)=>{let s=0;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)s+=P[i]*P[j+1]-P[i+1]*P[j];return a+Math.abs(s/2);},0)-union(M))<.03,'strips lie over each other');
}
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
centreBars(W,e,mk);let corners=0;tactile(W.crossings,P=>{panels++;corners+=P.length/2-2},pavedIn(W));
assert.ok(bars>0&&panels>0);assert.equal(mk.i.length,3*corners);
for(const g of [e,mk]){assert.equal(g.n.length,g.p.length);assert.equal(g.u.length*3,g.p.length*2);assert.ok(g.i.every(k=>k>=0&&k*3<g.p.length));assert.ok(g.p.every(Number.isFinite));}
for(const m of [W.grass,W.pave]) {
  const g=dipped(W,m);before+=m.i.length/3;after+=g.i.length/3;
  assert.equal(g.v.length,2*g.y.length);assert.ok(g.y.every(Number.isFinite));assert.ok(g.i.every(k=>k>=0&&k<g.y.length));
  if(g.n)assert.equal(g.n.length,g.y.length*3);
}
console.log({faces,bars,panels,extraCentreTriangles:after-before+e.i.length/3-4*bars+2*panels});
