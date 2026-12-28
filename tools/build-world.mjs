// OSM + DEM -> public/world.json, public/mountains.bin
import fs from 'node:fs'; import zlib from 'node:zlib';
import pc0 from 'polygon-clipping';
// polygon-clipping is fragile on near-coincident points: snap to a grid, change the grid on failure
const snap=(m,g)=>{const isP=typeof m[0]?.[0]?.[0]==='number';return (isP?[m]:m).map(p=>p.map(r=>r.map(c=>[Math.round(c[0]/g)*g,Math.round(c[1]/g)*g])))};
const pc=Object.fromEntries(['union','difference','intersection'].map(k=>[k,(...a)=>{let err;for(const g of[.01,.013,.02,.027,.04,.051])try{return pc0[k](...a.filter(x=>x.length).map(x=>snap(x,g)))}catch(e){err=e}throw err}])); import earcut from 'earcut';
const LA=43.2588, LO=76.9532, KX=111320*Math.cos(LA*Math.PI/180), KZ=110574;
const {elements:els}=JSON.parse(fs.readFileSync('data/map.json'));
const N=new Map(),W=new Map(); for(const e of els){ if(e.type==='node')N.set(e.id,e); if(e.type==='way')W.set(e.id,e); }
const r2=v=>Math.round(v*100)/100;
const xz=n=>[r2((n.lon-LO)*KX), r2(-(n.lat-LA)*KZ)];
const pts=w=>w.nodes.map(i=>N.get(i)).filter(Boolean).map(xz);
const T=e=>e.tags||{};
const B={x0:-600,x1:730,z0:-600,z1:570}; const inB=(p,m=0)=>p[0]>B.x0-m&&p[0]<B.x1+m&&p[1]>B.z0-m&&p[1]<B.z1+m;
// everything is built MG metres past the rideable bounds, so that street ends look finished from the last reachable point
const MG=210;
const area=p=>{let a=0;for(let i=0,j=p.length-1;i<p.length;j=i++)a+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return a/2};
const pip=(q,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>q[1])!==(b[1]>q[1])&&q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
let seed=7; const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
// ---- roads
const MAJ={primary:14,secondary:14,tertiary:13,residential:7.5};
const width=t=>{ const h=t.highway; if(MAJ[h]){const l=+t.lanes; return l? (l<=2?7.5:l*3.35): (h==='residential'?7:MAJ[h]);} return {service:4.4,pedestrian:7,footway:2.6,cycleway:2.4,path:1.8,steps:2.6}[h]||0};
const ways=[...W.values()].filter(w=>T(w).highway&&T(w).tunnel!=='yes'&&T(w).indoor!=='yes'&&!T(w)['building:part']);
const box=[[[B.x0-MG,B.z0-MG],[B.x1+MG,B.z0-MG],[B.x1+MG,B.z1+MG],[B.x0-MG,B.z1+MG],[B.x0-MG,B.z0-MG]]];
// streets the extract cuts off just past the bounds go on straight
const ends=new Map();for(const w of ways)if(MAJ[T(w).highway])for(const n of[w.nodes[0],w.nodes.at(-1)])ends.set(n,(ends.get(n)||0)+1);
const _ext=new Map(),ext=w=>{if(_ext.has(w))return _ext.get(w);let P=pts(w);const go=(P,id)=>{const e=P.at(-1);if(ends.get(id)!==1||inB(e,0)||!inB(e,MG))return P;let i=P.length-2;while(i>0&&Math.hypot(P[i][0]-e[0],P[i][1]-e[1])<20)i--;const q=P[i],L=Math.hypot(e[0]-q[0],e[1]-q[1])||1;return[...P,[r2(e[0]+(e[0]-q[0])/L*320),r2(e[1]+(e[1]-q[1])/L*320)]]};
 if(MAJ[T(w).highway]&&P.length>1){P=go(P,w.nodes.at(-1));P=go([...P].reverse(),w.nodes[0]).reverse()}_ext.set(w,P);return P};
const buf=(P,h)=>{const o=[];for(let i=0;i<P.length;i++){const p=P[i];if(!inB(p,MG+340)&&!(P[i+1]&&inB(P[i+1],MG+340)))continue;const c=[];for(let k=0;k<12;k++)c.push([r2(p[0]+h*Math.cos(k*Math.PI/6+.13)),r2(p[1]+h*Math.sin(k*Math.PI/6+.13))]);c.push(c[0]);o.push([c]);
  const q=P[i+1];if(q){const dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz);if(L<.05)continue;const a=-dz/L*h,b=dx/L*h;const s=[[r2(p[0]+a),r2(p[1]+b)],[r2(q[0]+a),r2(q[1]+b)],[r2(q[0]-a),r2(q[1]-b)],[r2(p[0]-a),r2(p[1]-b)]];s.push(s[0]);o.push([s]);}}return o};
const U=a=>{ if(!a.length)return []; let l=a.map(p=>[p]); while(l.length>1){const n=[];for(let i=0;i<l.length;i+=8)n.push(pc.union(...l.slice(i,i+8)));l=n;} return l[0]};
const D=(a,...b)=>pc.difference(a,...b.filter(x=>x.length));
const maj=[],svc=[],foot=[],walk=[],ar0=[],ar1=[],gap=[];
const time=(n,f)=>{const t=Date.now();const r=f();console.log(n,Date.now()-t+'ms');return r};
for(const w of ways){const t=T(w),h=t.highway,P=ext(w);if(P.length<2)continue;const wd=width(t);if(!wd)continue;
  if(t.area==='yes'){ if(P.length>3)foot.push([P]); continue;}
  if(MAJ[h]){maj.push(...buf(P,wd/2));walk.push([P,wd/2]);}
  else if(h==='service')svc.push(...buf(P,wd/2)); else if(h!=='steps'||1){ foot.push(...buf(P,wd/2)); }
}
for(const e of els)if(e.type==='relation'&&T(e).highway==='pedestrian')for(const m of e.members)if(m.role==='outer'&&W.has(m.ref)){const p=pts(W.get(m.ref));if(p.length>3&&p[0][0]===p.at(-1)[0])foot.push([p]);}
const clip=p=>pc.intersection(p,box);
const [mMaj,mSvc,mFoot]=['maj','svc','foot'].map((n,i)=>time(n,()=>clip(U([maj,svc,foot][i]))));
const ring=(a,b)=>D(U(walk.flatMap(([P,h])=>buf(P,h+b))),U(walk.flatMap(([P,h])=>buf(P,h+a))));
const road=time('road',()=>pc.union(mMaj,mSvc));
const side=time('side',()=>clip(ring(2.6,5.2)));
const crossN=[...N.values()].filter(n=>T(n).highway==='crossing').map(xz).filter(p=>inB(p,20));
const crossB=U(crossN.flatMap(p=>buf([p],11)));
const aryk=time('aryk',()=>D(clip(ring(.75,1.35)),road,mFoot,crossB));
const pave=time('pave',()=>D(pc.union(mFoot,side,D(clip(ring(0,2.7)),mMaj).length?pc.intersection(D(clip(ring(0,2.7)),mMaj),crossB):[]),road));
const grass=time('grass',()=>D([box],road,pave,aryk));
const tri=mp=>{const v=[],ix=[];for(const poly of mp){const o=v.length/2,f=[],h=[];poly.forEach((r,i)=>{if(i)h.push(f.length/2);r.slice(0,-1).forEach(p=>f.push(p[0],p[1]))});for(const k of earcut(f,h))ix.push(k+o);for(const c of f)v.push(r2(c));}return{v,i:ix}};
const rings=mp=>mp.flatMap(p=>p.map(r=>r.flat().map(r2)));
// ---- intersections, markings, zebras
const use=new Map();for(const w of ways)if(MAJ[T(w).highway])for(const n of new Set(w.nodes)){if(!use.has(n))use.set(n,new Set());use.get(n).add(T(w)['name:ru']||T(w).name||w.id)}
const inter=[...use].filter(([,s])=>s.size>1).map(([n])=>xz(N.get(n)));
const nearI=(p,d)=>inter.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<d);
const marks=[],zebra=[],majW=ways.filter(w=>MAJ[T(w).highway]&&T(w).area!=='yes');
for(const w of majW){const P=ext(w),wd=width(T(w)),lanes=Math.round(wd/3.35),one=T(w).oneway==='yes';let run=0;
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.1)continue;const u=[(b[0]-a[0])/L,(b[1]-a[1])/L];
    for(let s=0;s<L;s+=1){const c=[a[0]+u[0]*(s+.5),a[1]+u[1]*(s+.5)];run++;if(!inB(c,MG)||nearI(c,wd/2+9))continue;
      for(let l=1;l<lanes;l++){const o=(l-lanes/2)*wd/lanes,mid=!one&&Math.abs(o)<.1;if(!mid&&run%6>2)continue;if(mid&&lanes===2&&run%6>2)continue;
        for(const k of(mid&&lanes>2?[-.14,.14]:[0]))marks.push(r2(c[0]-u[1]*(o+k)),r2(c[1]+u[0]*(o+k)),r2(u[0]),r2(u[1]));}}}}
const segNear=(p,list,max=1e9)=>{let best=null,bd=max;for(const w of list){const P=w._p||(w._p=pts(w));for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz;if(L2<.01)continue;const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/L2)),qx=a[0]+dx*t,qz=a[1]+dz*t,d=Math.hypot(p[0]-qx,p[1]-qz);if(d<bd){bd=d;const L=Math.sqrt(L2);best={w,d,q:[qx,qz],u:[dx/L,dz/L]}}}}return best};
for(const p of crossN){const s=segNear(p,majW,1.5);if(!s||zebra.some(z=>Math.hypot(z[0]-p[0],z[1]-p[1])<5))continue;zebra.push([r2(s.q[0]),r2(s.q[1]),r2(s.u[0]),r2(s.u[1]),r2(width(T(s.w)))])}
// ---- buildings
const SKIP=new Set([50648292,1458041579,1458041582,54658163]);
let bl=[];const add=(e,P,holes=[])=>{if(P.length<4)return;P=P.slice(0,-1).filter((p,i,a)=>{const q=a[(i+1)%a.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.05});if(P.length<3)return;const c=[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length];if(!inB(c,55))return;if(area(P)<0)P.reverse();bl.push({id:e.id,t:T(e),P,holes,c,a:Math.abs(area(P))})};
for(const w of W.values()){const t=T(w);if((t.building&&t.building!=='no'||t['building:part'])&&!SKIP.has(w.id)&&!(w.id>=1456470529&&w.id<=1456470548))add(w,pts(w))}
for(const e of els)if(e.type==='relation'&&T(e).building&&!SKIP.has(e.id)){let segs=e.members.filter(m=>m.role==='outer'&&W.has(m.ref)).map(m=>pts(W.get(m.ref)));while(segs.length){let s=segs.shift(),ok=true;const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];while(ok&&!eq(s[0],s.at(-1))){ok=false;for(let i=0;i<segs.length;i++){let q=segs[i];if(eq(q.at(-1),s.at(-1)))q=[...q].reverse();if(eq(q[0],s.at(-1))){s=s.concat(q.slice(1));segs.splice(i,1);ok=true;break}}}if(eq(s[0],s.at(-1)))add(e,s,e.members.filter(m=>m.role==='inner'&&W.has(m.ref)).map(m=>pts(W.get(m.ref)).slice(0,-1)).filter(h=>h.length>2))}}
const parts=bl.filter(b=>b.t['building:part']&&!b.t.building);
bl=bl.filter(b=>{if(b.t['building:part']&&!b.t.building)return true;const q=parts.filter(p=>pip(p.c,b.P));return q.reduce((s,p)=>s+p.a,0)<b.a*.5});
const num=v=>v?parseFloat(v):0;
// facade hints: g glass, h old Verny house, m Green Bazaar hall, l its raised roof lanterns
const BAZ=pts(W.get(92646332)),OLD=new Set([50568008,50648772,50649330,27482836,1320017119,54660920,54660922,896135078]);
const hint=b=>{if(pip(b.c,BAZ)&&b.a>150)return b.a>3000?'m':b.a<260&&num(b.t.height)+num(b.t['building:levels'])*3>12?'l':'';if(b.t['building:material']==='glass')return'g';return OLD.has(b.id)||b.t.historic==='manor'?'h':''};
const PAL=['#dfd0a8','#d9c9a5','#e3d8bd','#cfc3a8','#d8b98a','#e0cdb0','#c9cbc4','#d5c1a0','#e6dfcd','#c8a98a'];
const buildings=bl.map(b=>{const t=b.t;rnd();let lv=num(t['building:levels']);if(!lv&&!num(t.height))lv=b.a<120?1:b.a<350?2:t.building==='apartments'?5:t.building==='yes'?(rnd()<.5?2:3):3;const h=num(t.height)||lv*3.15+1.1;lv=lv||Math.max(1,Math.round((h-1)/3.15));
  const small=lv<=2,shape=t['roof:shape']||(small&&b.a<500?'hipped':lv<=5&&t.building==='apartments'&&b.a<1400?'hipped':'flat');
  const kind=['garage','garages','service','roof','construction'].includes(t.building)?'plain':t.building==='retail'?'retail':lv>=8?'tower':(t.building==='apartments')?'flat':'office';
  return{P:b.P.flat(),H:b.holes.map(h=>h.flat()),h:r2(h),m:num(t.min_height)||0,lv,c:/^#[0-9a-f]{6}$/i.test(t['building:colour'])?t['building:colour']:PAL[rnd()*PAL.length|0],r:/^#[0-9a-f]{6}$/i.test(t['roof:colour'])?t['roof:colour']:(shape==='flat'?'#77756f':['#5d6b62','#7a4038','#6d7278','#4f6a5c'][rnd()*4|0]),s:shape,k:kind,a:Math.round(b.a),id:b.id%100000,st:hint(b)||undefined}});
// ---- shops → nearest wall
const shops=[];for(const e of els){const t=T(e);const k=t.shop||({cafe:1,restaurant:1,fast_food:1,pharmacy:1,bank:1,bar:1,dentist:1}[t.amenity]&&t.amenity);if(!k)continue;let p;if(e.type==='node')p=xz(e);else if(e.type==='way'){const q=pts(e);p=[q.reduce((s,a)=>s+a[0],0)/q.length,q.reduce((s,a)=>s+a[1],0)/q.length]}else continue;if(!inB(p))continue;
  let best=null,bd=25;buildings.forEach((b,bi)=>{const P=b.P,n=P.length/2;if(Math.hypot(P[0]-p[0],P[1]-p[1])>150)return;for(let i=0;i<n;i++){const a=[P[2*i],P[2*i+1]],j=(i+1)%n,c=[P[2*j],P[2*j+1]],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz);if(L<5)continue;const tt=Math.max(3/L,Math.min(1-3/L,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/L/L)),q=[a[0]+dx*tt,a[1]+dz*tt];let d=Math.hypot(p[0]-q[0],p[1]-q[1]);const s=segNear(q,majW,60);d+=s?s.d*.25:15;if(d<bd){bd=d;best=[r2(q[0]),r2(q[1]),r2(dz/L),r2(-dx/L),k,bi]}}});
  if(best&&!shops.some(s=>Math.hypot(s[0]-best[0],s[1]-best[1])<5.5))shops.push(best)}
const byName={};for(const w of majW){const n=T(w)['name:ru']||T(w).name;if(n)(byName[n.toLowerCase()]??=[]).push(w)}
const streets=Object.values(byName).map(ws=>{const segs=ws.map(w=>({P:pts(w),wd:width(T(w)),one:T(w).oneway==='yes'}));let chain=segs.shift();chain={...chain,P:[...chain.P]};let ok=true;while(ok){ok=false;for(let i=0;i<segs.length;i++){const q=segs[i].P,s=chain.P[0],e=chain.P.at(-1),d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<.5;let r=null;if(d(q[0],e))r=chain.P.concat(q.slice(1));else if(d(q.at(-1),e))r=chain.P.concat([...q].reverse().slice(1));else if(d(q.at(-1),s))r=q.concat(chain.P.slice(1));else if(d(q[0],s))r=[...q].reverse().concat(chain.P.slice(1));if(r){chain.P=r;segs.splice(i,1);ok=true;break}}}return{n:T(ws[0])['name:ru']||T(ws[0]).name,w:chain.wd,one:chain.one,P:chain.P.flat()}}).filter(s=>s.P.length>=4);
// ---- trees
const G=new Map(),cell=p=>Math.floor(p[0]/3.6)+','+Math.floor(p[1]/3.6);const trees=[];
const rast=(()=>{const R=.5,w=Math.ceil((B.x1-B.x0+2*MG)/R),h=Math.ceil((B.z1-B.z0+2*MG)/R),a=new Uint8Array(w*h);const fill=(ringsArr,v)=>{const E=[];let lo=1e9,hi=-1e9;for(const r of ringsArr)for(let i=0,j=r.length-1;i<r.length;j=i++){E.push([r[j],r[i]]);lo=Math.min(lo,r[i][1]);hi=Math.max(hi,r[i][1])}for(let y=Math.max(0,Math.floor((lo-B.z0+MG)/R));y<=Math.min(h-1,(hi-B.z0+MG)/R);y++){const z=(y+.5)*R+B.z0-MG,X=[];for(const[p,q]of E)if((p[1]>z)!==(q[1]>z))X.push(p[0]+(z-p[1])*(q[0]-p[0])/(q[1]-p[1]));X.sort((m,n)=>m-n);for(let k=0;k+1<X.length;k+=2)for(let x=Math.max(0,Math.round((X[k]-B.x0+MG)/R));x<Math.min(w,Math.round((X[k+1]-B.x0+MG)/R));x++)a[y*w+x]=v}};return{R,w,h,a,fill,at:(x,z)=>{const i=Math.floor((x-B.x0+MG)/R),j=Math.floor((z-B.z0+MG)/R);return i<0||j<0||i>=w||j>=h?9:a[j*w+i]}}})();
for(const p of pave)rast.fill(p,2);for(const p of road)rast.fill(p,1);for(const p of aryk)rast.fill(p,3);for(const b of buildings)if(!b.m)rast.fill([Array.from({length:b.P.length/2},(_,i)=>[b.P[2*i],b.P[2*i+1]])],4);
// cathedral: the inside of the model; its outline, porches and steps are stamped from the geometry below
const cath=[[-36,-3],[-34.7,12.8],[-11.1,10.7],[-10.5,17.1],[-4.4,16.6],[-4.2,19.3],[12.1,17.8],[11.9,15.2],[20.2,14.4],[19.7,9.1],[21.5,8.9],[20,-8.8],[18.2,-8.7],[17.7,-14.1],[9.4,-13.3],[9.2,-16],[-7.1,-14.6],[-6.9,-11.9],[-13,-11.4],[-12.4,-5]];
rast.fill([cath],4);
// porches, steps, shop fronts, benches: see tools/solids.mjs. W.ask keeps the answers about the ground that the layout needed
const LAY=await(async()=>{const{pieces,stamp,pip:inside}=await import('./solids.mjs'),{createBuildings}=await import('../src/buildings.js'),{createCathedral}=await import('../src/cathedral.js');
 const V={bounds:B,buildings,shops,streets,pip:inside,at:rast.at,ask:{},aprons:[]},g=createBuildings(V),G2={R:rast.R,w:rast.w,h:rast.h,a:rast.a,x:B.x0-MG,z:B.z0-MG};
 const old=rast.a.slice();for(const q of V.aprons)rast.fill([q],2);for(let i=0;i<old.length;i++)if(old[i])rast.a[i]=old[i];const was=stamp([...pieces(g),...pieces(createCathedral())],G2);console.log('solid cells added, by previous surface',was,'questions',Object.keys(V.ask).length,'aprons',V.aprons.length);return V})();
const free=(x,z,r)=>{for(let a=0;a<8;a++){const v=rast.at(x+r*Math.cos(a*.785),z+r*Math.sin(a*.785));if(v===4||(v===1&&r>1))return false}const v=rast.at(x,z);return v===0};
const park=pts(W.get(208493040));
// views that stay open: the approach to the west door of the cathedral, the axis of the memorial
const OPEN=[[-36,5,-104,-5,8.5],[150,-10,262,-20,9.5],[4,18,8,78,10.5]];const inOpen=p=>OPEN.some(([a,b,c,d,w])=>{const x=c-a,z=d-b,t=Math.max(0,Math.min(1,((p[0]-a)*x+(p[1]-b)*z)/(x*x+z*z)));return Math.hypot(p[0]-a-x*t,p[1]-b-z*t)<w});
const offPath=(x,z)=>{for(let a=0;a<8;a++)if(rast.at(x+.45*Math.cos(a*.785),z+.45*Math.sin(a*.785))===2)return false;return true};
const tree=(p,kind,h,r,m=40)=>{if(!inB(p,m)||!free(p[0],p[1],r)||inOpen(p)||!offPath(p[0],p[1]))return;const cx=Math.floor(p[0]/3.6),cz=Math.floor(p[1]/3.6);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of G.get((cx+i)+','+(cz+j))||[])if(Math.hypot(q[0]-p[0],q[1]-p[1])<3.4)return;const k=cell(p);G.has(k)||G.set(k,[]);G.get(k).push(p);trees.push([r2(p[0]),r2(p[1]),r2(h),kind])};
const pk=(p)=>{const inP=pip(p,park),q=rnd();return inP?(q<.36?2:q<.5?3:0):(q<.1?1:q<.14?3:q<.17?2:0)};const ht=k=>[13+rnd()*7,17+rnd()*7,15+rnd()*7,11+rnd()*8][k];
for(const n of N.values())if(T(n).natural==='tree'){const p=xz(n),k=T(n).leaf_type==='needleleaved'?3:pk(p);tree(p,k,ht(k),.8)}
for(const w of W.values())if(T(w).natural==='tree_row'){const P=pts(w);const needle=T(w).leaf_type==='needleleaved',k0=needle?3:rnd()<.08?1:0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<L;s+=6.2+rnd()*1.6){const p=[a[0]+(b[0]-a[0])*s/L+(rnd()-.5)*.5,a[1]+(b[1]-a[1])*s/L+(rnd()-.5)*.5];tree(p,k0,ht(k0),.8)}}}
for(const w of majW){const P=pts(w),o=width(T(w))/2+1.95;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=3;s<L;s+=7.5+rnd()*2)for(const g of[-1,1]){const p=[a[0]+(b[0]-a[0])*s/L-(b[1]-a[1])/L*o*g,a[1]+(b[1]-a[1])*s/L+(b[0]-a[0])/L*o*g];if(!nearI(p,14))tree(p,0,ht(0),.35)}}}
for(const w of W.values())if((T(w).natural==='wood'||T(w).landuse==='forest')&&w.nodes[0]===w.nodes.at(-1)){const P=pts(w),A=Math.abs(area(P));const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]);for(let k=0;k<A/38;k++){const p=[Math.min(...xs)+rnd()*(Math.max(...xs)-Math.min(...xs)),Math.min(...zs)+rnd()*(Math.max(...zs)-Math.min(...zs))];if(pip(p,P)){const q=pk(p);tree(p,q,ht(q),1.2)}}}
for(let k=0;k<2600;k++){const p=[B.x0+rnd()*(B.x1-B.x0),B.z0+rnd()*(B.z1-B.z0)];if(pip(p,park)||rnd()<.35){const q=pk(p);tree(p,q,ht(q),pip(p,park)?1.2:2.6)}}
// ---- the band beyond the bounds: houses along the continued streets, yards, trees. Own random stream: the inner city does not move
const outN=buildings.length;{let sd=4242;const q=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 const put=(x,z,ux,uz,L,D,lv)=>{const P=[[-L/2,-D/2],[L/2,-D/2],[L/2,D/2],[-L/2,D/2]].map(([a,b])=>[r2(x+ux*a-uz*b),r2(z+uz*a+ux*b)]);if(area(P)<0)P.reverse();if(P.some(p=>inB(p,42)||!inB(p,MG-3)))return false;
  for(let a=-L/2-3.5;a<=L/2+3.5;a+=2)for(let b=-D/2-3.5;b<=D/2+3.5;b+=2){const v=rast.at(x+ux*a-uz*b,z+uz*a+ux*b);if(v===4||v===1||(v&&Math.abs(a)<L/2+1&&Math.abs(b)<D/2+1))return false}
  if(bl.some(b=>pip([x,z],b.P)))return false;const low=lv<3,res=q()<.72;
  buildings.push({P:P.flat(),H:[],h:r2(lv*3.15+1.1),m:0,lv,c:PAL[q()*PAL.length|0],r:lv>5?'#77756f':['#5d6b62','#7a4038','#6d7278','#4f6a5c'][q()*4|0],s:lv>5||(!low&&q()<.35)?'flat':'hipped',k:lv>=8?'tower':res&&!low?'flat':'office',a:Math.round(L*D),id:90000+buildings.length});rast.fill([P],4);return true};
 for(const w of majW){const P=ext(w),hw=width(T(w))/2;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1)continue;const u=[(b[0]-a[0])/L,(b[1]-a[1])/L];for(const g of[-1,1])for(let s=q()*12;s<L;){const len=q()<.3?20+q()*10:32+q()*26,D=12+q()*3,o=hw+9+q()*4+D/2,lv=q()<.2?2:q()<.62?4+(q()*2|0):q()<.8?3:9,c=[a[0]+u[0]*(s+len/2)-u[1]*o*g,a[1]+u[1]*(s+len/2)+u[0]*o*g];if(put(c[0],c[1],u[0],u[1],len,D,lv))s+=len+9+q()*12;else s+=6}}}
 const A=-.088;for(let x=B.x0-MG;x<B.x1+MG;x+=34)for(let z=B.z0-MG;z<B.z1+MG;z+=34){if(inB([x,z],45))continue;const a=A+(q()<.5?Math.PI/2:0);put(x+q()*14,z+q()*14,Math.cos(a),Math.sin(a),16+q()*26,11+q()*3,q()<.5?1+(q()*2|0):3+(q()*3|0))}
 const save=seed;seed=9917;
 for(const w of majW){const P=ext(w),o=width(T(w))/2+1.95;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.1)continue;for(let s=3;s<L;s+=7.5+rnd()*2)for(const g of[-1,1]){const p=[a[0]+(b[0]-a[0])*s/L-(b[1]-a[1])/L*o*g,a[1]+(b[1]-a[1])*s/L+(b[0]-a[0])/L*o*g];if(!inB(p,40)&&!nearI(p,14))tree(p,0,ht(0),.35,MG)}}}
 for(let k=0;k<4200;k++){const p=[B.x0-MG+rnd()*(B.x1-B.x0+2*MG),B.z0-MG+rnd()*(B.z1-B.z0+2*MG)];if(!inB(p,40)&&rnd()<.62){const k=pk(p);tree(p,k,ht(k),2.6,MG)}}
 seed=save}
// where the streets leave the built area: [x,z,ux,uz,width], for the far strips
const outRoads=[];for(const w of majW){const P=ext(w);for(let i=0;i<P.length-1;i++)for(const[a,b]of[[P[i],P[i+1]],[P[i+1],P[i]]])if(inB(a,MG)&&!inB(b,MG)){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];let t=0;while(inB([a[0]+u[0]*t,a[1]+u[1]*t],MG))t+=.5;outRoads.push([r2(a[0]+u[0]*t),r2(a[1]+u[1]*t),r2(u[0]),r2(u[1]),width(T(w))])}}
// ---- shrubs: hedges along yard drives and paths, loose bushes near yard trees
const shrubs=[];{let sd=771;const q=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};const ok=(x,z)=>{if(!inB([x,z],30)||rast.at(x,z)!==0||pip([x,z],park)||inOpen([x,z]))return false;for(let a=0;a<8;a++){const c=Math.cos(a*.785),d=Math.sin(a*.785);if([1,2].includes(rast.at(x+c*.55,z+d*.55))||rast.at(x+c*3.2,z+d*3.2)===4)return false}return true};
 for(const w of ways){const t=T(w);if(!['service','footway','residential'].includes(t.highway)||t.area==='yes')continue;const P=pts(w),o=width(t)/2+(t.highway==='residential'?6.1:1);let left=0,gap=6,g=q()<.5?1:-1,hh=.9,kind=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.5)continue;for(let s=0;s<L;s+=.95){if(left<=0){gap-=.95;if(gap<=0){left=7+q()*12;gap=55+q()*120;g=q()<.5?1:-1;hh=.8+q()*.45;kind=q()<.8?0:1}continue}left-=.95;const x=a[0]+(b[0]-a[0])*s/L-(b[1]-a[1])/L*o*g,z=a[1]+(b[1]-a[1])*s/L+(b[0]-a[0])/L*o*g;if(ok(x,z)&&!shrubs.some(p=>Math.abs(p[0]-x)<.7&&Math.abs(p[1]-z)<.7))shrubs.push([r2(x),r2(z),r2(hh*(.9+q()*.2)),kind])}}}
 for(const t of trees)if(q()<.1&&!pip(t,park))for(let k=1+q()*3|0;k--;){const a=q()*6.28,d=1.3+q()*2.4,x=t[0]+Math.cos(a)*d,z=t[1]+Math.sin(a)*d;if(ok(x,z))shrubs.push([r2(x),r2(z),r2(1.1+q()*1.1),q()<.6?0:q()<.6?1:2])}}
// ---- lamps, benches, streets, fences
const lamps=[];for(const w of ways){const t=T(w),P=pts(w);const isP=t.highway==='footway'||t.highway==='pedestrian',M=MAJ[t.highway];if(!isP&&!M)continue;const o=M?width(t)/2+.45:width(t)/2+.5,step=M?32:24;let acc=step/2,g=1;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);while(acc<L){const p=[a[0]+(b[0]-a[0])*acc/L-(b[1]-a[1])/L*o*g,a[1]+(b[1]-a[1])*acc/L+(b[0]-a[0])/L*o*g];g=-g;acc+=step;const v=rast.at(...p);if(!inB(p,20)||v===1||v===4||v===2)continue;if(isP&&!pip(p,park))continue;if(lamps.some(l=>Math.hypot(l[0]-p[0],l[1]-p[1])<13))continue;lamps.push([r2(p[0]),r2(p[1]),r2(Math.atan2(b[0]-a[0],b[1]-a[1])+(g>0?Math.PI:0)),M?1:0])}acc-=L}}
const fences=[];for(const w of W.values())if(T(w).barrier==='fence'){const P=pts(w);if(P.some(p=>inB(p)))fences.push(P.flat())}
const signals=[...N.values()].filter(n=>T(n).highway==='traffic_signals').map(xz).filter(p=>inB(p));
const pt=id=>xz(N.get(id));const poly=id=>pts(W.get(id)).flat();
// ---- DEM
const Z=11,TX=1459,TY=749,dem=new Float32Array(1280*1280);
const png=f=>{const b=fs.readFileSync(f);let o=8,id=[],w,h,ct;while(o<b.length){const l=b.readUInt32BE(o),t=b.toString('latin1',o+4,o+8),d=b.subarray(o+8,o+8+l);if(t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);ct=d[9]}if(t==='IDAT')id.push(d);o+=12+l}const bpp=ct===6?4:3,r=zlib.inflateSync(Buffer.concat(id)),s=w*bpp,out=Buffer.alloc(s*h);for(let y=0;y<h;y++){const f=r[y*(s+1)];for(let x=0;x<s;x++){const a=x>=bpp?out[y*s+x-bpp]:0,u=y?out[(y-1)*s+x]:0,c=x>=bpp&&y?out[(y-1)*s+x-bpp]:0;let p=0;if(f===1)p=a;else if(f===2)p=u;else if(f===3)p=(a+u)>>1;else if(f===4){const q=a+u-c,A=Math.abs(q-a),U=Math.abs(q-u),C=Math.abs(q-c);p=A<=U&&A<=C?a:U<=C?u:c}out[y*s+x]=r[y*(s+1)+1+x]+p}}return{w,h,bpp,out}};
for(let tx=0;tx<5;tx++)for(let ty=0;ty<5;ty++){const p=png(`data/terr/11_${TX+tx}_${TY+ty}.png`);for(let y=0;y<256;y++)for(let x=0;x<256;x++){const i=(y*256+x)*p.bpp;dem[(ty*256+y)*1280+tx*256+x]=p.out[i]*256+p.out[i+1]+p.out[i+2]/256-32768}}
// drop corrupt DEM samples: anything far from the median of its neighbourhood
for(let pass=0;pass<2;pass++){const src=dem.slice();let n=0;for(let y=4;y<1276;y++)for(let x=4;x<1276;x++){const v=[];for(let j=-4;j<=4;j+=2)for(let i=-4;i<=4;i+=2)v.push(src[(y+j)*1280+x+i]);v.sort((a,b)=>a-b);if(Math.abs(src[y*1280+x]-v[12])>420){dem[y*1280+x]=v[12];n++}}console.log('dem fixed',n)}
const elev=(x,z)=>{const lon=LO+x/KX,lat=(LA-z/KZ)*Math.PI/180,n=2**Z;const u=((lon+180)/360*n-TX)*256-.5,v=((1-Math.asinh(Math.tan(lat))/Math.PI)/2*n-TY)*256-.5;const i=Math.max(0,Math.min(1278,Math.floor(u))),j=Math.max(0,Math.min(1278,Math.floor(v))),f=u-i,g=v-j;const a=dem[j*1280+i],b=dem[j*1280+i+1],c=dem[(j+1)*1280+i],d=dem[(j+1)*1280+i+1];return(a*(1-f)+b*f)*(1-g)+(c*(1-f)+d*f)*g};
let S=[0,0,0,0,0,0,0,0];for(let x=-900;x<=900;x+=60)for(let z=-900;z<=900;z+=60){const e=elev(x,z);S[0]++;S[1]+=e;S[2]+=x*e;S[3]+=z*e;S[4]+=x*x;S[5]+=z*z}
const base=S[1]/S[0],sx=S[2]/S[4],sz=S[3]/S[5];console.log('base',base,'slope x,z',sx,sz);
const NA=900,NR=150,R0=900,R1=33000,m=new Int16Array(NA*NR);let hi=0;for(let r=0;r<NR;r++){const d=R0*(R1/R0)**(r/(NR-1));for(let a=0;a<NA;a++){const t=a/NA*Math.PI*2,e=elev(Math.sin(t)*d,Math.cos(t)*d)-base-d*d/2/6371000/1.15;m[r*NA+a]=Math.round(e);hi=Math.max(hi,e)}}console.log('peak above city',hi);
// the northern steppe is flat; the DEM is noisy there beyond ~23 km
for(let r=135;r<NR;r++)for(let a=0;a<NA;a++)if(Math.cos(a/NA*Math.PI*2)<-.1)m[r*NA+a]=m[134*NA+a];
// public/mountains.bin is made by tools/mountains.py; here the heights are only needed for the plane of the centre
// the game gets the raster with its old 60 m margin
const cw=Math.ceil((B.x1-B.x0+120)/rast.R),chh=Math.ceil((B.z1-B.z0+120)/rast.R),co=(MG-60)/rast.R,crop=new Uint8Array(cw*chh);for(let y=0;y<chh;y++)crop.set(rast.a.subarray((y+co)*rast.w+co,(y+co)*rast.w+co+cw),y*cw);
fs.writeFileSync('public/surface.bin',zlib.gzipSync(Buffer.from(crop.buffer)));
// ---- bus stops (shelter between kerb and pavement) and all major road centrelines
const busStops=[];for(const n of N.values())if(T(n).highway==='bus_stop'){const p=xz(n);if(!inB(p,-6))continue;const s=segNear(p,majW,16);if(!s||width(T(s.w))<9)continue;const cr=(p[0]-s.q[0])*-s.u[1]+(p[1]-s.q[1])*s.u[0],g=cr<0?-1:1,hw=width(T(s.w))/2;if(nearI(s.q,hw+13)||zebra.some(z=>Math.hypot(z[0]-s.q[0],z[1]-s.q[1])<7))continue;const o=hw+1.55,x=s.q[0]-s.u[1]*o*g,z=s.q[1]+s.u[0]*o*g;if(busStops.some(b=>Math.hypot(b[0]-x,b[1]-z)<14)||[-1.9,0,1.9].some(k=>[1,4].includes(rast.at(x+s.u[0]*k,z+s.u[1]*k))))continue;busStops.push([r2(x),r2(z),r2(s.u[0]*g),r2(s.u[1]*g)])}
for(const L of[trees,lamps])for(let i=L.length-1;i>=0;i--)if(busStops.some(b=>Math.hypot(b[0]-L[i][0],b[1]-L[i][1])<3))L.splice(i,1);
const majors=majW.map(w=>({w:width(T(w)),P:pts(w).flat()}));
const w={busStops,majors,bounds:B,slope:[sx,sz],base,mt:{NA,NR,R0,R1},margin:MG,outRoads,shrubs,rast:{R:rast.R,w:cw,h:chh,x:B.x0-60,z:B.z0-60},road:tri(road),pave:tri(pave),grass:tri(grass),aryk:tri(aryk),roadEdge:rings(road),arykEdge:rings(aryk),marks,zebra,buildings,shops,ask:LAY.ask,trees,lamps,streets,fences,signals,inter,park:park.flat(),flame:pt(9812256546),glory:poly(1458041579),gloryArea:poly(54658163),panfilov:pt(3506402837)};
fs.writeFileSync('public/world.json',JSON.stringify(w));
console.log('json',fs.statSync('public/world.json').size,Object.fromEntries(['buildings','outRoads','shrubs','shops','trees','lamps','streets','fences','signals','inter','zebra'].map(k=>[k,w[k].length])),'marks',marks.length/4,'tris',['road','pave','grass','aryk'].map(k=>w[k].i.length/3));
console.log('streets',streets.map(s=>s.n+':'+s.P.length/2).join(', '));
console.log('kinds',buildings.reduce((o,b)=>(o[b.k+'/'+b.s]=(o[b.k+'/'+b.s]||0)+1,o),{}),'treeKinds',trees.reduce((o,t)=>(o[t[3]]=(o[t[3]]||0)+1,o),{}));
console.log('flame',w.flame,'glory',w.glory,'park',park);
