// The way through the whole of Almaty: ctx.atlas = createAtlas(ctx) wants ctx.city (createCity) and ctx.still; ctx.city.graph and .districts come from loadAtlas()
// A route has three parts: from where he stands over a 1 m grid to the street graph, along the graph, and from the graph over the grid to the door.
// The grid is only ever looked at where the search comes by. A far door whose tile is not loaded is fetched (raster and fences, no picture) while the job waits.
import {gunzip,decodeGraph,decodeOverview} from '../../tools/city/decode.mjs';import {V} from './bake.js';import {small,dense} from '../small.js';import {redrawGraph} from './zones/redraw.js';
export const NEAR=6;const TILE=512,DX=[1,0,-1,0,1,-1,-1,1],DZ=[0,1,0,-1,1,1,-1,-1];
export async function loadAtlas(base='./city/',own=null){const get=typeof own==='function'?own:async n=>{if(own?.file)return gunzip(await(await own.file(base+n+V,n)).arrayBuffer());const r=await fetch(base+n+V);if(!r.ok)throw new Error(n+' '+r.status);return gunzip(await r.arrayBuffer())};const[g,o]=await Promise.all([get('graph.bin'),get('overview.bin').catch(()=>null)]);const v=o?decodeOverview(o):null;const G=redrawGraph(decodeGraph(g));if(small.on)for(const e of G.edges)e.P=e.P.slice();/* a list that grew keeps room for more */return{graph:createGraph(G),districts:v?v.districts:[],roads:v?v.roads:[]}}
// how much longer than its length a metre of each class feels on a bike: trunk … track
// the last one, trail: 23 to 100 % steep. A route uses it only when it starts or ends up there (see `wild`)
const FEEL=[1.25,1.08,1,1,1,1.12,1.1,1.18,1,1.35,3,1.4,25];
const rough=e=>e.cls===12||e.remote===true;
/** the baked graph as flat arrays, with a cell index of its segments */
export function createGraph({nodes,edges}){const n=nodes.length/2,m=edges.length,start=new Uint32Array(n+1),cost=new Float32Array(m*2);for(const e of edges){start[e.a+1]++;start[e.b+1]++}for(let i=0;i<n;i++)start[i+1]+=start[i];
 const at=start.slice(),to=new Uint32Array(m*2),via=new Uint32Array(m*2);let F=1e9;edges.forEach((e,i)=>{let L=0;for(let k=2;k<e.P.length;k+=2)L+=Math.hypot(e.P[k]-e.P[k-2],e.P[k+1]-e.P[k-1]);e.L=L;const f=(FEEL[e.cls]||1.2)*(e.flags&4?1.15:1);cost[i*2]=L*f;cost[i*2+1]=L*f*(e.flags&1&&e.cls<7?1.35:1);F=Math.min(F,f);to[at[e.a]]=e.b;via[at[e.a]++]=i*2;to[at[e.b]]=e.a;via[at[e.b]++]=i*2+1});
 const C=64;let cells=new Map();edges.forEach((e,i)=>{const P=e.P;for(let k=0;k+3<P.length;k+=2){const L=Math.hypot(P[k+2]-P[k],P[k+3]-P[k+1]),s=Math.max(1,Math.ceil(L/32));let last=null;for(let q=0;q<=s;q++){const c=Math.floor((P[k]+(P[k+2]-P[k])*q/s)/C)*65536+Math.floor((P[k+1]+(P[k+3]-P[k+1])*q/s)/C);if(c===last)continue;last=c;let l=cells.get(c);l||cells.set(c,l=[]);l.push(i,k)}}});cells=dense(cells);
 /** nearest point of the street graph within r: {edge, off, x, z, d} or null */
 const nearest=(x,z,r=60,ok=null)=>{let b=null,bd=r;const q=Math.ceil(r/C),ci=Math.floor(x/C),cj=Math.floor(z/C);for(let i=-q;i<=q;i++)for(let j=-q;j<=q;j++){const l=cells.get((ci+i)*65536+cj+j);if(l)for(let k=0;k<l.length;k+=2){const e=edges[l[k]],o=l[k+1],P=e.P,dx=P[o+2]-P[o],dz=P[o+3]-P[o+1],t=Math.max(0,Math.min(1,((x-P[o])*dx+(z-P[o+1])*dz)/(dx*dx+dz*dz||1))),px=P[o]+dx*t,pz=P[o+1]+dz*t,d=Math.hypot(x-px,z-pz);if(d<bd&&(!ok||ok(e))){bd=d;b={edge:l[k],seg:o,t,x:px,z:pz,d}}}}
  if(b){const P=edges[b.edge].P;let s=0;for(let k=0;k<b.seg;k+=2)s+=Math.hypot(P[k+2]-P[k],P[k+3]-P[k+1]);b.off=s+Math.hypot(b.x-P[b.seg],b.z-P[b.seg+1])}return b};
 /** distance to the graph, cheap, for the search on the grid */
 const point=(edge,off)=>{const P=edges[edge].P;let s=off;for(let k=0;k+3<P.length;k+=2){const L=Math.hypot(P[k+2]-P[k],P[k+3]-P[k+1]);if(s<=L||k+5>P.length){const t=L?Math.max(0,Math.min(1,s/L)):0;return[P[k]+(P[k+2]-P[k])*t,P[k+1]+(P[k+3]-P[k+1])*t]}s-=L}return[P[0],P[1]]};
 /** points of an edge between two offsets, in that direction, without the first */
 const part=(edge,a,b)=>{const P=edges[edge].P,o=[],lo=Math.min(a,b),hi=Math.max(a,b);let s=0;for(let k=0;k+3<P.length;k+=2){s+=Math.hypot(P[k+2]-P[k],P[k+3]-P[k+1]);if(s>lo+.01&&s<hi-.01)o.push([P[k+2],P[k+3]])}if(a>b)o.reverse();const r=o.flat();r.push(...point(edge,b));return r};
 /** numbers of the edges that come through the 64 m cells i0…i1, j0…j1 */
 const around=(i0,i1,j0,j1)=>{const o=new Set();for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const l=cells.get(i*65536+j);if(l)for(let k=0;k<l.length;k+=2)o.add(l[k])}return o};
 return{nodes,edges,n,start,to,via,cost,F,nearest,point,part,around}}
class Heap{constructor(){this.i=new Int32Array(4096);this.k=new Float32Array(4096);this.n=0}
 push(c,f){if(this.n>=this.i.length){const a=new Int32Array(this.n*2),b=new Float32Array(this.n*2);a.set(this.i);b.set(this.k);this.i=a;this.k=b}let i=this.n++;const I=this.i,K=this.k;while(i>0){const p=(i-1)>>1;if(K[p]<=f)break;I[i]=I[p];K[i]=K[p];i=p}I[i]=c;K[i]=f}
 pop(){const I=this.i,K=this.k,top=I[0],n=--this.n,c=I[n],f=K[n];let i=0;for(;;){let k=i*2+1;if(k>=n)break;if(k+1<n&&K[k+1]<K[k])k++;if(K[k]>=f)break;I[i]=I[k];K[i]=K[k];i=k}I[i]=c;K[i]=f;return top}}
export function createAtlas(ctx){
 const{city}=ctx,G=city.graph,q=city.q,still=ctx.still||city.still,inC=q.inCentre;
 // ---------------------------------------------------------------- the grid: 1 m cells, asked for lazily. A cell is free when the bike fits there in any direction
 const O=1<<17,cid=(x,z)=>(Math.floor(x)+O)*262144+Math.floor(z)+O,cx=c=>Math.floor(c/262144)-O+.5,cz=c=>c%262144-O+.5,W=.36;
 const fits=(x,z)=>!still(x,z)&&!still(x+W,z)&&!still(x-W,z)&&!still(x,z+W)&&!still(x,z-W);
 let memo=new Map(),stamp=0;const free=c=>{let v=memo.get(c);if(v===undefined){const x=cx(c),z=cz(c);v=fits(x,z)?q.code(x,z)===3?3:1:0;memo.set(c,v)}return v};
 const step=(c,d)=>{const m=c+DX[d]*262144+DZ[d];if(!free(m))return -1;if(d>3&&(!free(c+DX[d]*262144)||!free(c+DZ[d])))return -1;return fits(cx(c)+DX[d]*.5,cz(c)+DZ[d]*.5)?m:-1};
 const loaded=(x,z)=>inC(x,z)||q.get(x,z)!==null;
 /** search over the grid from (x,z): goal(c) ends it. foot: the first metres to the door on foot, `foot` m at most */
 function*walk(x,z,goal,cap,aim=null){const H=new Heap(),g=new Map(),from=new Map(),shut=new Set(),xi=[];const h=c=>aim?Math.hypot(cx(c)-aim[0],cz(c)-aim[1]):0;
  // start from every free cell around: the door itself is in a wall
  const s0=cid(x,z);let any=false;for(let r=0;r<=NEAR&&!any;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const c=s0+i*262144+j,d=Math.hypot(cx(c)-x,cz(c)-z);if(d>NEAR-.3||!free(c)||!sees(x,z,cx(c),cz(c)))continue;any=true;g.set(c,d);from.set(c,-1);H.push(ix(c),d+h(c))}
  if(!any)return null;let n=0;while(H.n&&n++<cap){const c=xi[H.pop()];if(shut.has(c))continue;shut.add(c);const e=goal(c);if(e){const P=[];for(let k=c;k!==-1;k=from.get(k))P.push(k);return{end:e,c,path:P,len:g.get(c)}}
   for(let d=0;d<8;d++){const m=step(c,d);if(m<0||shut.has(m))continue;const G=g.get(c)+(d>3?1.414:1)*(free(m)===3?3:1),o=g.get(m);if(o===undefined||G<o){g.set(m,G);from.set(m,c);H.push(ix(m),G+h(m)*1.15)}}if(n%8===0)yield 80}
  return null;
  function ix(c){xi.push(c);return xi.length-1}}
 // the way on foot from the door to the bike: no wall in between, except the one the door is in
 const sees=(x,z,u,v)=>{const L=Math.hypot(u-x,v-z);for(let d=1;d<L;d+=.4)if(still(u+(x-u)*d/L,v+(z-v)*d/L)&&d<L-1.1)return false;return true};
 // drop the points a straight line can skip
 function pull(P){const o=[P[0]];let i=0;while(i<P.length-1){let k=i+1;for(let far=Math.min(P.length-1,i+50);far>k;far=far-i>5?i+((far-i)*.65|0):far-1)if(line(P[i],P[far])){k=far;break}i=k;o.push(P[i])}return o}
 const line=(a,b)=>{const x=cx(a),z=cz(a),dx=cx(b)-x,dz=cz(b)-z,m=Math.ceil(Math.hypot(dx,dz)/.45);for(let k=1;k<m;k++)if(!fits(x+dx*k/m,z+dz*k/m))return false;return true};
 // ---------------------------------------------------------------- one job at a time, as a generator that says how many steps it has taken
 const gc=new Float32Array(G.n),gf=new Int32Array(G.n),mark=new Uint32Array(G.n),done=new Uint32Array(G.n);let run=0;
 const onGraph=c=>G.nearest(cx(c),cz(c),1.3);
 function*tileFor(x,z){if(loaded(x,z))return true;const i=Math.floor(x/TILE),j=Math.floor(z/TILE);let ok=null;city.fetchSim(i,j,s=>{ok=!!s;if(s)q.addGhost(i,j,s)});while(ok===null)yield 0;return ok}
 /** from a point to the graph → {pts from the point to the graph, edge, off, len} */
 function*access(x,z,hint){if(!(yield*tileFor(x,z)))return hint?{pts:[x,z,...G.point(hint.edge,hint.off)],edge:hint.edge,off:hint.off,len:hint.path}:null;const aim=hint?G.point(hint.edge,hint.off):null;
  const r=yield*walk(x,z,c=>{const p=onGraph(c);return p&&(!hint||p.edge===hint.edge||Math.hypot(p.x-aim[0],p.z-aim[1])<25)?p:null},hint?6000:16000,aim);
  if(!r)return hint?{pts:[x,z,...aim],edge:hint.edge,off:hint.off,len:hint.path,rough:true}:null;const P=pull(r.path.reverse()),pts=[x,z];for(const c of P)pts.push(cx(c),cz(c));pts.push(r.end.x,r.end.z);return{pts,edge:r.end.edge,off:r.end.off,len:r.len,stop:[cx(P[0]),cz(P[0])]}}
 function*find(j){const[ax,az,bx,bz]=j.ask;if(memo.size>60000||++stamp%8===0)memo=new Map();
  const b=yield*access(bx,bz);if(!b)return end(j,false,'target');yield 50;const a=yield*access(ax,az);if(!a)return end(j,false,'start');yield 50;
  const ea=G.edges[a.edge],eb=G.edges[b.edge],ca=G.cost[a.edge*2]/(ea.L||1),cb=G.cost[b.edge*2]/(eb.L||1);let best=a.edge===b.edge?Math.abs(a.off-b.off)*ca:1e18,meet=-1;const gx=b.pts.at(-2),gz=b.pts.at(-1),hf=G.F*1.12;
  const H=new Heap(),h=n=>Math.hypot(G.nodes[2*n]-gx,G.nodes[2*n+1]-gz)*hf;run++;const wild=rough(ea)||rough(eb),put=(n,c,f)=>{if(done[n]===run||mark[n]===run&&gc[n]<=c)return;mark[n]=run;gc[n]=c;gf[n]=f;H.push(n,c+h(n))};put(ea.a,a.off*ca,-1);put(ea.b,(ea.L-a.off)*ca,-2);let n=0;
  while(H.n){const c=H.pop();if(done[c]===run)continue;done[c]=run;if(gc[c]+h(c)/1.12>=best)break;if(c===eb.a){const v=gc[c]+b.off*cb;if(v<best){best=v;meet=c}}if(c===eb.b){const v=gc[c]+(eb.L-b.off)*cb;if(v<best){best=v;meet=c}}
   for(let k=G.start[c];k<G.start[c+1];k++)if(wild||!rough(G.edges[G.via[k]>>1]))put(G.to[k],gc[c]+G.cost[G.via[k]],G.via[k]);if(++n%64===0)yield 64}
  if(best>=1e18)return end(j,false,'lost');const pts=a.pts.slice();if(meet<0)pts.push(...G.part(a.edge,a.off,b.off));
  else{const chain=[];let c=meet;while(gf[c]>=0){const v=gf[c],e=G.edges[v>>1];chain.push(v);c=v&1?e.b:e.a}pts.push(...G.part(a.edge,a.off,gf[c]===-1?0:ea.L));for(const v of chain.reverse()){const e=G.edges[v>>1];if(e.cls===12)j.trail+=e.L;pts.push(...G.part(v>>1,v&1?e.L:0,v&1?0:e.L))}pts.push(...G.part(b.edge,meet===eb.a&&!(eb.a===eb.b)?0:eb.L,b.off))}
  for(let k=b.pts.length-4;k>=0;k-=2)pts.push(b.pts[k],b.pts[k+1]);const o=[pts[0],pts[1]];for(let k=2;k<pts.length;k+=2)if(Math.hypot(pts[k]-o.at(-2),pts[k+1]-o.at(-1))>.05)o.push(pts[k],pts[k+1]);j.pts=o;j.stop=b.stop||[b.pts[2],b.pts[3]];j.nodes=n;j.rough=!!(a.rough||b.rough);let d=0;for(let k=2;k<o.length;k+=2)d+=Math.hypot(o[k]-o[k-2],o[k+1]-o[k-1]);j.dist=d;end(j,true)}
 const end=(j,ok,why='')=>{j.done=true;j.ok=ok;j.why=why},jobs=[];let cur=null;
 const route=(ax,az,bx,bz)=>{const j={done:false,ok:false,why:'',pts:[],dist:0,trail:0,stop:null,squeezed:false,ask:[ax,az,bx,bz]};jobs.push(j);return j};
 const cancel=j=>{const i=jobs.indexOf(j);if(i>=0)jobs.splice(i,1);if(cur&&cur.j===j)cur=null};
 /** at most `budget` steps (cells and crossings) and about `ms` milliseconds. false when there is nothing left; a job may wait a few frames for a far tile */
 const work=(budget=2500,ms=2)=>{const t0=performance.now();while(budget>0&&jobs.length&&performance.now()-t0<ms){const j=jobs[0];if(!cur)cur={j,g:find(j)};const r=cur.g.next();if(r.done){if(!j.done)end(j,false,'lost');jobs.shift();cur=null;budget-=50;continue}if(!r.value)break;budget-=r.value}return jobs.length>0};
 /** the kerb nearest to a point, on its own side of the street and facing the traffic of that side: where he stands after a ride */
 function curb(x,z,r=200){const p=G.nearest(x,z,r,e=>e.cls<=5&&!(e.flags&(4|8|16|64|128))&&e.w>=5&&!rough(e));if(!p)return null;const e=G.edges[p.edge],P=e.P,s=p.seg;let dx=P[s+2]-P[s],dz=P[s+3]-P[s+1];const l=Math.hypot(dx,dz)||1,o=e.w/2-1.3;if(!(e.flags&1)&&(x-p.x)*-dz+(z-p.z)*dx<0){dx=-dx;dz=-dz}return{x:Math.round((p.x-dz/l*o)*10)/10,z:Math.round((p.z+dx/l*o)*10)/10,a:Math.round(Math.atan2(-dx,-dz)*100)/100}}
 // ---------------------------------------------------------------- the eight districts of the town; up in the mountains and out in the steppe there is none
 const inside=(d,x,z)=>{const b=d.box??=(()=>{const r=d.rings[0],b=[1e9,1e9,-1e9,-1e9];for(let i=0;i<r.length;i+=2){b[0]=Math.min(b[0],r[i]);b[1]=Math.min(b[1],r[i+1]);b[2]=Math.max(b[2],r[i]);b[3]=Math.max(b[3],r[i+1])}return b})();if(x<b[0]||z<b[1]||x>b[2]||z>b[3])return false;let c=false;for(const P of d.rings)for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)if((P[i+1]>z)!==(P[j+1]>z)&&x<(P[j]-P[i])*(z-P[i+1])/(P[j+1]-P[i+1])+P[i])c=!c;return c};
 const district=(x,z)=>{if(!city.districts?.length)return null;for(const d of city.districts)if(inside(d,x,z))return d.name;return q.gy(x,z)>330?'Горы':'Пригород'};
 return{curb,district,route,work,cancel,nearest:G.nearest,get busy(){return jobs.length>0}}}
