// The three kinds of work on a tile. Pure functions from a decoded tile to typed arrays: they run in the worker and in node (tests).
//  base   what is seen from 350 m to 1.3 km: walls and roofs, a picture of the ground, trees as points. Stays while the tile is near, too
//  detail everything within reach: ground with kerbs, porches, balconies, shops, fences, raster and solids for the simulation
//  sim    raster and solids only: the far end of a route
import {raster,solidsOf,N,TILE} from './sim.js';import {buildHouses,stampSoups,packFacade,packRoof,packQuads,klass} from './houses.js';import {buildGround,buildFences,farPicture,density,Sheet} from './ground.js';import {Soup} from './soup.js';import {buildYards} from './yards.js';import {stairs,feet} from './slopes.js';import {plan} from './plots.js';import {drawPlots,buildSheds} from './plots-draw.js';import {apply,draw} from './zones/apply.js';import {foot,grates} from './paths.js';import {cycle,drawPosts} from './cycle.js';import {furnish} from './furniture.js';import {treesOf} from './treelist.js';import {cells,blocks,wallsByCell} from '../visible.js';export {treesOf,TREE} from './treelist.js';
export function base(T,env,X,Z){apply(T,X,Z);const{hg,tab}=env,pic=512,a=raster(T,pic),h=buildHouses(T,tab,hg,X,Z),parts=[];h.F=wallsByCell(h.F);
 if(h.F.length)parts.push(packFacade(h.F,h.planes));if(h.roof.q.n||h.roof.t.n)parts.push(packRoof(h.roof,h.planes));
 if(T.strips.length){const g=buildGround({surfaces:[],noKerb:new Set(),lines:T.lines,strips:T.strips,zebras:[],junctions:[]},hg,X,Z);for(const s of g.sheets){s.kind+='Far';parts.push(s)}parts.push(...packQuads(g.beam,[],'trimFar',false,1))}
 let lo=1e9,hi=-1e9;for(let j=0;j<=16;j++)for(let i=0;i<=16;i++){const y=hg.y(X+i*32,Z+j*32);lo=Math.min(lo,y);hi=Math.max(hi,y)}
 parts.forEach(cells);return{parts,blocks:blocks(h.bs,h.planes),pic:farPicture(a,pic,X,Z,T.trees),n:pic,trees:treesOf(T,hg,X,Z),y0:lo,y1:hi}}
/** the plots of the private houses: their fences become things to run into, so the plan comes before the solids */
const plots=(T,X,Z,a)=>{T.plots??=plan(T,X,Z,a);foot(T,a,X,Z);cycle(T,X,Z);furnish(T,X,Z,a);return a};
export function sim(T,env,X,Z,a=plots(T,X,Z,raster(apply(T,X,Z))),s=solidsOf(T)){
 return{raster:a,D:s.D,cells:s.cells,I:s.I,ns:s.n,lines:T.lines,strips:T.strips,zebras:T.zebras,junctions:T.junctions,stops:T.stops,gates:T.gates,lamps:T.lamps,things:T.things||[],doors:T.doors,covers:T.foot?.covers||[],holes:T.foot?.holes||[],slabs:T.slabs||null,ntree:T.trees.length,cars:(T.zones||[]).flatMap(z=>z.cars||[]).filter(c=>c[0]>=X&&c[1]>=Z&&c[0]<X+TILE&&c[1]<Z+TILE)}}
export function detail(T,env,X,Z){const{hg,tab}=env,a=plots(T,X,Z,raster(apply(T,X,Z))),h=buildHouses(T,tab,hg,X,Z,a);h.F=wallsByCell(h.F);h.old=T.models?null:{trim:new Soup(),met:new Soup(),gl:new Soup(),sign:new Soup()};/* what the ready-made models replace, drawn apart from the rest */buildYards(T,hg,X,Z,a,h);buildSheds(T,hg,X,Z,a,h);const stamped=stampSoups([h.trim,h.met,h.gl,h.frame,h.pane,h.roof,h.bits],a,h.planes,T.houses.length,hg,X,Z);stairs(T,hg,X,Z,h.trim,h.met);feet(h.feet,hg,X,Z,h.trim);
 const g=buildGround(T,hg,X,Z,a),lift=new Soup(),bars=buildFences(T,hg,X,Z,h.trim,h.met,lift),parts=g.sheets;drawPlots(T,hg,X,Z,h,bars);grates(T,hg,X,Z,h.met);T.ras=a;drawPosts(T,hg,X,Z,h.met);h.slab=new Sheet(1,1);h.pool=new Sheet();draw(T,hg,X,Z,h,bars);/* granite and level water of the zones */for(const s of[h.slab.pack('slab'),h.pool.pack('water')])if(s)parts.push(s);
 // the roof material also draws profiled sheet: porch roofs and fences of private houses go in one mesh with it
 h.roof.t.n=0;{const S=new Soup();S.q=lift.q;const Q=h.roof.q,o=S.q.need(Q.n);S.q.a.set(Q.out,o);S.q.n+=Q.n;if(S.q.n)parts.push(packRoof(S,h.planes,'sheet'))}
 {const S=h.frame.q,D=h.trim.q,o=D.need(S.n);D.a.set(S.out,o);D.n+=S.n}{const S=g.beam.q,D=h.trim.q,o=D.need(S.n);D.a.set(S.out,o);D.n+=S.n}
 parts.push(...packQuads(h.trim,h.planes,'trim'),...packQuads(h.met,h.planes,'met'),...packQuads(h.gl,h.planes,'glass',true),...packQuads(h.bits,h.planes,'bits',true),...packQuads(h.sign,h.planes,'sign',true,1),...packQuads(h.pane,h.planes,'pane',true,1),...packQuads(bars,[],'bars',true));
 if(h.old)for(const p of[...packQuads(h.old.trim,h.planes,'trim'),...packQuads(h.old.met,h.planes,'met'),...packQuads(h.old.gl,h.planes,'glass',true),...packQuads(h.old.sign,h.planes,'sign',true,1)]){p.old=true;parts.push(p)}
 let doors=null;if(h.F.length){const V=klass(h.F.length*4);doors=new Int8Array(V*4);h.F.forEach((f,i)=>{for(let k=0;k<4;k++)for(let j=0;j<4;j++)doors[(i*4+k)*4+j]=Math.max(-9,Math.min(127,f.D[j]))})}
 parts.forEach(cells);return{parts,doors,den:density(T,a,TILE),sim:sim(T,env,X,Z,a),stamped}}
export function buffers(o,L=new Set()){if(!o||typeof o!=='object')return L;if(ArrayBuffer.isView(o)){L.add(o.buffer);return L}if(o instanceof Set)return L;for(const k in o)if(typeof o[k]==='object')buffers(o[k],L);return L}
export {N};
