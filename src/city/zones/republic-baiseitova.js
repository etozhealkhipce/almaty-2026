// Zone republic: Baiseitova street from Republic Square (z 2145) down to Abai avenue (z 1845), after the works of 2026. The stairs fall ten metres on 140.
// Outlines, storeys, pools and beds: OpenStreetMap, edited December 2025 to November 2026. Looks, only looked at: the city's pictures of 24 November 2026 (gov.kz, nur.kz), inAlmaty 3 June 2020 (cascades: 148 m, 14 steps),
// KartaView 6315993 and 6312985 (November 2022, Abai avenue). Trees inside the promenade, lamps and benches are set by eye along the photographed rows.
// The two towers 42 and 49 have a model of their own: src/landmarks/models/square.js. Written by metres down the promenade from z 2090 (s) and metres to the east of its middle (u). Format: README.md here, tools: republic-parts.js.
import {C,r2,PALE,DARK,NIGHT,tools} from './republic-parts.js';import {P} from './kit.js';import {inside} from './republic-square.js';
const K=Math.hypot(.0993,1),D=[-.0993/K,-1/K],E=[1/K,-.0993/K],O=[-643.735,2090];
/** a point of the promenade */
export const at=(s,u)=>[O[0]+D[0]*s+E[0]*u,O[1]+D[1]*s+E[1]*u];
const box=(s0,s1,u0,u1)=>[at(s0,u0),at(s0,u1),at(s1,u1),at(s1,u0)].map(r2);

// ---------------------------------------------------------------- the stairs: where a landing begins, how high (the terrain at its higher edge), steps at its lower end; a straight ramp runs through all of them on the western side
const B=[0,...Array.from({length:14},(_,i)=>+(5.1+10.1*i).toFixed(1))],Y=[67.73,67.45,66.86,66.24,65.61,64.98,64.38,63.78,63.19,62.63,62.10,61.56,61.05,60.58,60.11],HALF=5.7,RAMP=[-3.7,-1.9],TREAD=.4,RISE=.15,steps=i=>i?3:1;
/** pieces of the stairs: from s to s, height at both, 0 landing or 1 step */
const PIECES=B.slice(1).flatMap((b,i)=>{const n=steps(i),e=b-(n-1)*TREAD,o=[[B[i],e,Y[i],Y[i+1]+n*RISE,0]];for(let k=1;k<n;k++)o.push([e+(k-1)*TREAD,e+k*TREAD,Y[i+1]+(n-k)*RISE,Y[i+1]+(n-k)*RISE,1]);return o}).concat([[136.4,143,60.11,59.62,2]]);/* the last piece runs out into the ground */
const SIDE=[[-HALF,RAMP[0]],[RAMP[1],HALF]],slab=(s0,s1,u0,u1,y0,y1)=>[...r2(at(0,(u0+u1)/2)),+E[0].toFixed(5),+E[1].toFixed(5),(u1-u0)/2,-s1-.01,-s0,y1,y0];
export const slabs=[...PIECES.flatMap(([a,b,p,q,k])=>(k===2?[[-HALF,HALF]]:SIDE).map(([u,v])=>slab(a,b,u,v,p,q))),...B.slice(1).map((b,i)=>slab(B[i],b,RAMP[0],RAMP[1],Y[i],Y[i+1]))];
/** height of the landing at s; before and behind the stairs null */
const yAt=s=>{const p=PIECES.find(q=>s>=q[0]&&s<q[1]);return p?p[2]+(p[3]-p[2])*(s-p[0])/(p[1]-p[0]):null};

// ---------------------------------------------------------------- the cascades on both sides, dry beds of river stones since 2026: they stop where a path crosses
const BED=[5.95,9.15],RUN=[[2,45.5],[55.6,130]],SEG=RUN.flatMap(([a,b])=>B.slice(0,-1).map((s,i)=>[Math.max(a,s),Math.min(b,B[i+1]),i]).filter(q=>q[1]-q[0]>1)),TWO=[-1,1];
export const lawn=TWO.flatMap(g=>RUN.map(([a,b])=>box(a-6,b+6,g*5.2,g*12.3)));
const lineOf=(a,b,u0,u1)=>({kind:5,h:.45,P:[at(a,u0),at(b,u1)].map(r2)});
export const fences=[...TWO.flatMap(g=>RUN.flatMap(([a,b])=>[lineOf(a,b,g*5.95,g*5.95),lineOf(a,b,g*9.3,g*9.3),lineOf(a,a,g*5.95,g*9.3),lineOf(b,b,g*5.95,g*9.3)])),
 // the fence of the works at the fountain of the library, November 2026
 {kind:0,h:1.3,P:[[-669.7,1906],[-671.9,1882],[-674.4,1855]]}];

// ---------------------------------------------------------------- houses
const CREAM='#d6c49a',TINR='#a3adb1';
export const houses=[
 [-684.5,2000,{lv:5,kind:3,k:12,sd:.4,wall:'#d3c7ad',h:16.9,shape:0}],[-618,2001,{lv:5,kind:3,k:12,sd:.4,wall:CREAM,h:16.9,shape:0}],[-610,1957,{lv:5,kind:3,k:12,sd:.4,wall:CREAM,h:16.9,shape:0}],[-624.5,1969.5,{lv:5,kind:3,k:12,sd:.4,wall:CREAM,h:16.9,shape:0,pass:true}],[-615,2070,{lv:5,kind:3,k:12,sd:.6,wall:CREAM,h:16.9,shape:0}],
 [-676,2076,{lv:4,kind:3,k:1,sd:.4,wall:'#dccf9f',h:13.7,shape:1,roof:TINR}],[-645,1885,{lv:3,kind:3,k:1,sd:.6,wall:'#cdb988',h:10.5,shape:1,roof:'#5a4239'}],[-620,1858,{lv:3,kind:3,k:1,sd:.6,wall:'#cdb988',h:10.5,shape:1,roof:'#5a4239'}],
 [-638,1931,{lv:1,kind:4,k:15,sd:.2,wall:'#6d7476',h:3.6,shape:1,roof:'#9fb7bf'}],[-676.5,1860,{lv:1,kind:5,k:15,sd:.2,wall:'#3a3f43',h:3.1,shape:0}],[-540,1865,P(3,'#d8cdb4',.5,{kind:8,h:12.5,shape:1,roof:'#8f979b'})]];

// ---------------------------------------------------------------- what grows: tall old trees in two rows on the promenade, clipped shrubs behind the stones, five young limes in frames and a blue spruce at the top
const ROW=B.slice(1).flatMap((b,i)=>i?[2.6,7.2].flatMap(o=>TWO.map(g=>[B[i]+o,g*4.75])):[]).filter(([s])=>s<131);
const TOP=[[[-655,2133],[-649.4,2127],[-651,2112.5],[-657,2113]],[[-632,2126],[-627.6,2129.6],[-629,2110.5],[-633,2110.5]]],LIME=[[-653.2,2128.6],[-654.2,2117.4],[-629.4,2126],[-630.2,2119.5],[-630.9,2113.2]],SPRUCE=[-652.6,2122.8];
const OUTER=[box(2,45.5,-13,-9.65),box(55.6,130,-11.1,-9.65),box(2,45.5,9.65,11.9),box(55.6,130,9.65,12.1)];
/** no ground under the stones, soil under the shrubs: the baked map is older than these beds and has paving there */
export const inlay=[...TWO.flatMap(g=>RUN.map(([a,b])=>[null,box(a,b,g*BED[0],g*BED[1])])),...[...TOP,...OUTER].map(q=>[11,q])];
export const trees=[...ROW.map(([s,u],i)=>[...r2(at(s,u)),+(12.4+2.6*Math.sin(i*2.7)).toFixed(1),'street']),...LIME.map((p,i)=>[...p,+(5.2+.5*Math.sin(i*3)).toFixed(1),'birch']),[...SPRUCE,4.6,3],
 ...[...TOP,...OUTER].flatMap((r,k)=>inside(r,1.75,k+40,.85).filter(p=>![...LIME,SPRUCE].some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<1.3)).map(p=>[...p,+(.75+.35*Math.abs(Math.sin(p[0]*3.1+p[1]))).toFixed(2),4]))];
export const build=[],clear=[],ground=[],lamps=[],cars=[],boards=[],masts=[];

// ---------------------------------------------------------------- the picture
const GRANITE=[.27,.255,.226],EDGE=[.2,.192,.175],CAP=C('#8f887d'),RUBBLE=C('#81776c'),STONE=[.25,.24,.22],WOOD=C('#a3623a'),IRON=[.04,.047,.045],GOLD=C('#a98a3c'),GLASS=[.035,.05,.052],BROWN=C('#8b7566'),FRAME=C('#b98a52');
const LAMP=B.slice(1,-1).map((b,i)=>[b+4.9,(i%2?1:-1)*5.25]).filter(([s])=>s<130&&(s<44||s>56)),BENCH=B.slice(1,-1).map((b,i)=>[b+4.9,(i%2?-1:1)*5.15]).filter(([s])=>s<130&&(s<44||s>57)),LOW=[[-657.9,2124,1.2],[-634.2,2118,1.35],[-656,1926,.9],[-658.7,1896,1.45]];
export function draw(kit){const{S,X,Z,here,y,box:Bx,rod,hash}=kit,{post,loc,quad,wall,ring,house}=tools(kit),W=.145;
 const p=(s,u,h)=>{const q=at(s,u);return[q[0]-X,h,q[1]-Z]},up=[0,1,0],north=[D[0],0,D[1]],east=[E[0],0,E[1]],west=[-E[0],0,-E[1]],mine=(s,u=0)=>here(...at(s,u));
 // ---- landings, steps and ramp in slabs of granite; dirt gathers at the outer edges, at the foot of the steps and round the trees
 const col=(c,s,u,a)=>{let d=.8*(1-(HALF-Math.abs(u))/.7);if(s-a<.5)d=Math.max(d,.65*(1-(s-a)/.5));for(const[x,o]of ROW){const l=Math.hypot(x-s,o-u);if(l<2.4)d=Math.max(d,.95*(1-(l-.7)/1.7))}return[c[0]*255,c[1]*255,c[2]*255,Math.max(0,Math.min(1,d))*255]};
 const lay=(s0,s1,u0,u1,h,c,a)=>S.slab.face([[s0,u0],[s0,u1],[s1,u1],[s1,u0]].map(([s,u])=>p(s,u,h(s))),up,[[s0,u0],[s0,u1],[s1,u1],[s1,u0]].map(([s,u])=>col(c,s,u,a)),[[u0+9,s0],[u1+9,s0],[u1+9,s1],[u0+9,s1]]);
 const side=(P,n,c,t0,t1)=>S.slab.face(P,n,P.map((_,i)=>[c[0]*255,c[1]*255,c[2]*255,i<2?40:150]),[[t0,.3],[t1,.3],[t1,.05],[t0,.05]]),COL=[[-HALF,-5.2,-4.3,RAMP[0]],[RAMP[1],-1.4,1.2,3.6,4.6,5.2,HALF]];
 for(const[a,b,y0,y1,k]of PIECES){if(!mine((a+b)/2))continue;const h=s=>y0+(y1-y0)*(s-a)/(b-a)+W,n=k===1?1:Math.max(2,Math.round((b-a-.9)/1.2)),ss=k===1?[a,b]:[a,a+.45,...Array.from({length:n},(_,i)=>a+.45+(b-a-.9)*(i+1)/n),b];
  for(let i=0;i+1<ss.length;i++)for(const C of k===2?[[-HALF,-5.2,-4.3,0,4.3,5.2,HALF]]:COL)for(let j=0;j+1<C.length;j++)lay(ss[i],ss[i+1],C[j],C[j+1],h,k===1||k===0&&i===ss.length-2?EDGE:GRANITE,a);
  if(k===2)continue;for(const[u0,u1]of SIDE)side([p(b,u0,h(b)),p(b,u1,h(b)),p(b,u1,h(b)-RISE-.02),p(b,u0,h(b)-RISE-.02)],north,EDGE.map(c=>c*.8),u0+9,u1+9);
  for(const[u,n3]of[[-HALF,west],[HALF,east]])side([p(a,u,h(a)),p(b,u,h(b)),p(b,u,h(b)-1),p(a,u,h(a)-1)],n3,EDGE,a,b);
  const i=Math.max(0,B.findIndex(q=>q>(a+b)/2)-1),r=s=>Y[i]+(Y[i+1]-Y[i])*(s-B[i])/(B[i+1]-B[i])+W;for(const[u,n3]of[[RAMP[0],east],[RAMP[1],west]])side([p(a,u,h(a)),p(b,u,h(b)),p(b,u,r(b)-.02),p(a,u,r(a)-.02)],n3,EDGE,a,b)}
 for(let i=0;i<B.length-1;i++){if(!mine((B[i]+B[i+1])/2,-2.8))continue;const n=Math.max(1,Math.round((B[i+1]-B[i])/1.2)),h=s=>Y[i]+(Y[i+1]-Y[i])*(s-B[i])/(B[i+1]-B[i])+W;for(let k=0;k<n;k++)lay(B[i]+(B[i+1]-B[i])*k/n,B[i]+(B[i+1]-B[i])*(k+1)/n,RAMP[0],RAMP[1],h,GRANITE,-9)}

 // ---- the cascades: a bed of gravel in every stretch, boulders along both sides and in a dam where it drops, a wall with a pale cap to the promenade and one of rubble to the shrubs
 const rock=(x,h,z,r,sd)=>{const n=5,c=.8+.5*hash(sd,3,83),col=STONE.map(v=>v*c),a0=sd*1.7,q=(k,f,g)=>{const a=a0+k*Math.PI*2/n;return[x+Math.cos(a)*r*f*1.2,h+r*g,z+Math.sin(a)*r*f]},top=[x,h+r*.7,z];for(let k=0;k<n;k++){const a=a0+(k+.5)*Math.PI*2/n,cx=Math.cos(a),cz=Math.sin(a);quad(S.trim,q(k,1,.35),q(k+1,1,.35),top,top,[cx*.5,.85,cz*.5],col);quad(S.trim,q(k,.85,-.4),q(k+1,.85,-.4),q(k+1,1,.35),q(k,1,.35),[cx,.1,cz],col.map(v=>v*.75))}};
 for(const g of TWO)for(const[a,b,i]of SEG){if(!mine((a+b)/2,g*7.5))continue;const h=Y[i]+W+.02,l=b-a,u=v=>g*v,sd=i*97+(g<0?0:5000);
  quad(S.trim,p(a,u(5.7),h),p(a,u(9.4),h),p(b,u(9.4),h),p(b,u(5.7),h),up,[.2,.185,.16]);quad(S.trim,p(b,u(5.7),h),p(b,u(9.4),h),p(b,u(9.4),h-1.1),p(b,u(5.7),h-1.1),north,[.17,.16,.145]);
  const N=Math.floor(l/.55);for(let k=0;k<N;k++)for(const e of[0,1]){const r=.2+.22*hash(sd+k,e,84),q=at(a+(k+.5)*l/N+.2*(hash(k,sd+e,85)-.5),u(e?8.85-.5*hash(k,sd,86):6.35+.5*hash(k,sd,87)));rock(q[0]-X,h+r*.3,q[1]-Z,r,sd+k*2+e)}
  for(let k=0;k<7;k++){const r=.12+.16*hash(k,sd,90),q=at(a+l*hash(sd,k,91),u(6.9+1.4*hash(k,sd,92)));rock(q[0]-X,h+r*.2,q[1]-Z,r,sd+k*3+500)}
  for(let k=0;k<13;k++){const r=.24+.24*hash(sd,k,88),q=at(b-.3-.45*(k%2)-.2*hash(k,sd,89),u(6.25+2.7*k/12));rock(q[0]-X,h+r*.35,q[1]-Z,r,sd+k*3+900)}
  const stand=(v,t,w,c0,c1)=>{const m=at((a+b)/2,u(v)),z=at(b-.3,u(v));Bx(S.trim,m[0]-X,h+t/2-.55,m[1]-Z,D[0],D[1],l,t+1.1,w,c0);Bx(S.trim,m[0]-X,h+t+.05,m[1]-Z,D[0],D[1],l,.11,w+.12,c1);Bx(S.trim,z[0]-X,h+t/2-.4,z[1]-Z,D[0],D[1],.6,t+1.05,w+.1,c0);Bx(S.trim,z[0]-X,h+t+.18,z[1]-Z,D[0],D[1],.7,.13,w+.22,c1)};stand(5.92,.42,.4,RUBBLE,CAP);stand(9.35,.55,.42,RUBBLE.map(v=>v*.85),CAP)}
 for(const g of TWO)for(const[a,b]of RUN)for(const s of[a,b]){if(!mine(s,g*7.6))continue;const m=at(s,g*7.6),i=SEG.find(q=>s>=q[0]&&s<=q[1])?.[2]??0,h=Y[i]+W;Bx(S.trim,m[0]-X,h-.1,m[1]-Z,E[0],E[1],3.9,1.1,.4,RUBBLE);Bx(S.trim,m[0]-X,h+.5,m[1]-Z,E[0],E[1],4,.12,.52,CAP)}

 // ---- edges of stone round the trees, lamps with one scroll, benches of iron and wood with their back to the stones
 for(const[s,u]of ROW){if(!mine(s,u))continue;const h=yAt(s);if(h===null)continue;for(const[ds,du,l,v]of[[-.7,0,1.5,E],[.7,0,1.5,E],[0,-.7,1.5,D],[0,.7,1.5,D]]){const q=at(s+ds,u+du);Bx(S.trim,q[0]-X,h+W+.06,q[1]-Z,v[0],v[1],l,.24,.13,EDGE)}const q=at(s,u);Bx(S.trim,q[0]-X,h+W+.02,q[1]-Z,E[0],E[1],1.3,.08,1.3,[.07,.055,.035])}
 const lamp=(x,h,z,ux,uz)=>{rod(S.met,[x,h,z],[x,h+.95,z],.15,IRON);rod(S.met,[x,h+.95,z],[x,h+4.3,z],.06,IRON);for(const v of[.95,3.05])rod(S.met,[x,h+v,z],[x,h+v+.08,z],.11,GOLD);let q=[x,h+4.3,z];for(const[f,e]of[[.12,.45],[.4,.68],[.72,.62],[.9,.35],[.9,.12]]){const n=[x+ux*f,h+4.3+e,z+uz*f];rod(S.met,q,n,.035,IRON);q=n}Bx(S.met,q[0],q[1]-.12,q[2],1,0,.42,.2,.42,IRON);Bx(S.gl,q[0],q[1]-.3,q[2],1,0,.27,.2,.27,[.8,.74,.6]);post(x,z,.18)};
 for(const[s,u]of LAMP){const h=yAt(s);if(h===null||!mine(s,u))continue;const q=at(s,u);lamp(q[0]-X,h+W,q[1]-Z,-Math.sign(u)*E[0],-Math.sign(u)*E[1])}
 for(const[s,u]of BENCH){const h=yAt(s);if(h===null||!mine(s,u))continue;const g=Math.sign(u),f=(ds,du,v)=>{const q=at(s+ds,u+du*g);return[q[0]-X,h+W+v,q[1]-Z]};for(let k=0;k<4;k++)Bx(S.trim,...f(0,-.2+k*.12,.45),D[0],D[1],1.8,.04,.09,WOOD);for(let k=0;k<3;k++)Bx(S.trim,...f(0,.27+k*.04,.6+k*.13),D[0],D[1],1.8,.09,.04,WOOD);for(const e of[-.88,.88]){rod(S.met,f(e,-.24,0),f(e,-.24,.66),.03,IRON);rod(S.met,f(e,.22,0),f(e,.36,.92),.03,IRON);rod(S.met,f(e,-.24,.66),f(e,.3,.66),.03,IRON);const q=f(e*.7,0,0);post(q[0],q[2],.3)}}
 // ---- at the top and at the foot: benches of concrete and wood, frames round the young limes
 for(const[x,z,a]of LOW){if(!here(x,z))continue;const g=loc([x,z],.14),c=Math.cos(a),s=Math.sin(a);Bx(S.trim,g[0],g[1]+.2,g[2],c,s,1.9,.4,.6,PALE);Bx(S.trim,g[0],g[1]+.44,g[2],c,s,1.85,.07,.55,FRAME);post(g[0]+c*.5,g[2]+s*.5,.32);post(g[0]-c*.5,g[2]-s*.5,.32)}
 for(const q of LIME){if(!here(...q))continue;const g=loc(q,.1),c=[0,1,2].map(k=>[g[0]+Math.cos(k*2.094+q[0])*.7,g[1],g[2]+Math.sin(k*2.094+q[0])*.7]);c.forEach((a,k)=>{const n=c[(k+1)%3];rod(S.trim,a,[a[0],a[1]+1.5,a[2]],.05,FRAME);rod(S.trim,[a[0],a[1]+1.45,a[2]],[n[0],n[1]+1.45,n[2]],.045,FRAME)})}

 // ---- house 47: glazed bays one over the other behind black railings, a ground floor of brown stone
 {const w=wall(-676,2076,-666.7,2102.8,-672,2047.5);if(w){for(let k=0;k<6;k++)for(const h of[4.15,7.25,10.35]){const u=3.6+9.5*k;w.B(S.met,u,h+1.3,.4,2.7,2.75,.85,GLASS);w.B(S.trim,u,h-.08,.45,2.9,.16,1,PALE);w.B(S.met,u,h+.55,.9,2.75,.9,.06,[.02,.02,.022]);for(const e of[-1.3,-.43,.43,1.3])w.B(S.met,u+e,h+1.35,.85,.07,2.7,.06,DARK);w.B(S.met,u,h+1.95,.85,2.7,.07,.06,DARK)}
  w.B(S.trim,(14+w.L)/2,3.35,.15,w.L-14,.8,.3,BROWN);for(let u=14;u<w.L;u+=3.9){w.B(S.trim,u+.3,1.5,.14,.6,3.1,.28,BROWN);if(u+3.6<w.L)w.G(u+.7,u+3.7,.35,2.9,NIGHT,.1)}}}
 // ---- house 45: a dark front and a white portal with a pointed head at its northern end, brown brick between the windows above
 {const w=wall(-695,1965,-682.3,1957.7,-734.7,1962);if(w){w.B(S.met,7.2,5.1,.25,13.6,1.5,.5,[.04,.075,.07]);w.B(S.met,13.4,4.2,.6,2.6,1.2,.15,[.02,.09,.28]);for(const[u,ww,hh]of[[10,2.7,4.6],[6.4,2,2.6]]){for(const e of[-1,1])w.B(S.trim,u+e*(ww/2-.2),hh/2,.75,.4,hh,.5,PALE);for(const e of[-1,1]){const o=1.02,A=w.pt(u+e*ww/2,hh,o),T=w.pt(u,hh+ww*.62,o),I=w.pt(u+e*(ww/2-.45),hh,o),J=w.pt(u,hh+ww*.62-.65,o);quad(S.trim,A,T,J,I,w.n,PALE)}w.G(u-ww/2+.4,u+ww/2-.4,0,hh,NIGHT,.3)}for(const h of[7.4,10.5])for(const u of[1.6,5.4,9.2])w.B(S.trim,u,h+1,.05,1.5,1.5,.08,C('#7d5344'))}}
}
