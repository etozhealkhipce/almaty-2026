// Zone nomad: Kazybek bi from Urazy Isaev street west to Nurmakov street, both sides, 140 m. Outlines, addresses, entrances, drives: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drive 4980985 of 28 March 2022 (westward, then south into Nurmakov; the only one here), the satellite for roofs, the shop built on to 185, the crossing and the parked rows.
// a = metres west along the street from the crossing with Isaev street (0 to 140), c = metres north. The places of the photographs are 6 m behind their real ones, checked on the crossing. Format: README.md here.
// On no picture: the yard sides of all four houses, the ground floors of 172 and 56 behind the shrubs, what is written on the red board of the shop of 185. They are kept plain. The map gives 172 three storeys, the photographs show five.
import {C,r2} from './republic-parts.js';
import {five,door,bin,fence,streetLamp,walls,streetObjects,roadSign,roadPaint} from './street-kit.js';
import {conditioner,rnd} from './tole-bi-17.js';import {bays} from '../series.js';
const A=[-3678,537],U=[-.99497,.1002],N=[-.1002,-.99497],NORTH=354.2;
const at=(a,c)=>r2([A[0]+U[0]*a+N[0]*c,A[1]+U[1]*a+N[1]*c]),line=P=>P.map(p=>at(...p)),strip=(a0,a1,c0,c1)=>line([[a0,c0],[a1,c0],[a1,c1],[a0,c1]]);

// ---------------------------------------------------------------- houses
const end=e=>e.L<16,H4=13.7,H5=16.9;
export const houses=[
 // 185: four storeys of grey panels with pale mended joints, a gable to Isaev street; its western end has no windows
 [...at(60,18),five('panel',{lv:4,h:H4,wall:'#b1aa9a',sd:.82,shape:2,roof:'#9ba1a1',plinth:'#6c665e',blind:e=>e.L<16&&e.N[0]<-.7})],
 // 172: dark plaster, a hipped roof with a brown eave; 55 and 56 turn blank ends to the street
 [...at(70,-25),five('panel',{h:H5,wall:'#8f877b',sd:.74,shape:1,roof:'#83908c',plinth:'#5f5a53',blind:end})],
 [...at(26,-60),five('panel',{h:H5,wall:'#a8a295',sd:.86,shape:1,roof:'#6f8d90',plinth:'#69645c',blind:end})],
 [...at(115,-60),five('panel',{h:H5,wall:'#9d9384',sd:.78,shape:1,roof:'#87938f',plinth:'#655f57',blind:end})]];
/** the shop built on to the front of 185, one storey of pale tiles */
const SHOP=[59,65,8.7];
export const build=[{ring:strip(SHOP[0],SHOP[1],SHOP[2],11.8).flat(),kind:1,k:4,sd:.5,lv:1,h:3.45,wall:'#b9a88a',shape:0,roof:'#7d8587',one:'kazybek-bi-14 185'}];
export const fronts=[door(at(60.9,SHOP[2]),0),door(at(15.2,20.6),14)];

// ---------------------------------------------------------------- the ground
/** ten metres between the kerbs, the map had drawn seven and a half; round corners */
export const wide=[line([[1.7,.9],[4.4,2.6],[7,3.05],[100,3.1],[133.7,3.5],[133.7,3.1],[101,2.2],[38,.8],[1.7,.4]]),
 line([[1.8,-6.6],[4.5,-7.2],[98.8,-7],[126,-7],[130.2,-7.3],[133.2,-8.3],[135.1,-9.8],[135.8,-9.8],[135.8,-3.4],[131,-3.6],[98,-4.4],[38,-5.7],[1.8,-6.1]])];
const paved=P=>[2,line(P),null,true],soil=P=>[0,line(P),null,true];
export const inlay=[
 // north: the walk of asphalt, first behind a strip of bare earth, then right at the kerb; no ditch
 paved([[2.2,1.4],[4.4,2.4],[7,2.9],[7,5.9],[2.2,5.9]]),soil([[7,2.9],[10.2,2.9],[10.2,3.55],[7,3.55]]),paved([[10.2,2.9],[13.7,2.9],[13.7,3.55],[10.2,3.55]]),soil([[13.7,2.9],[45,2.9],[45,3.55],[13.7,3.55]]),paved([[7,3.55],[45,3.55],[45,5.9],[7,5.9]]),paved([[45,2.9],[100,2.95],[133.4,3.35],[133.4,6.2],[100,5.9],[45,5.9]]),
 // the lawn before 185, where the map had the walk; the way to its shop, the place before the dentist in the gable
 soil([[6.9,5.9],[58.4,5.9],[58.4,6.95],[38.4,6.5],[6.9,6.3]]),soil([[65.6,5.9],[100,5.9],[128.7,6.15],[128.6,8.65],[100.8,7.9],[65.6,7.15]]),
 paved([[58.4,5.9],[65.6,5.9],[65.6,8.75],[58.4,8.75]]),paved([[6.8,17.6],[15.3,17.6],[15.3,23.8],[6.8,23.8]]),
 // south: earth between the kerb and the walk, no ditch
 soil([[2.3,-6.9],[4.4,-6.9],[4.4,-9.15],[2.3,-9.15]]),paved([[4.4,-6.9],[7,-6.9],[7,-9.12],[4.4,-9.15]]),soil([[7,-6.9],[10.2,-6.9],[10.2,-9.1],[7,-9.12]]),paved([[10.2,-6.9],[13.7,-6.9],[13.7,-9.08],[10.2,-9.1]]),soil([[13.7,-6.9],[36.3,-6.9],[36.3,-8.95],[13.7,-9.08]]),soil([[40.7,-6.9],[98.9,-6.8],[98.9,-7.62],[40.7,-8.82]])];
/** trees and lamps of the map stand where the photographs show the walk */
export const clear=[strip(1.6,131.6,1.2,11.2),strip(1.6,129,-16.9,-4.4)];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // north, behind the walk: old elms, some in pairs, wide gaps between them
 [11.4,8,13.5,'street'],[17.6,8.3,11,'elm'],[28,8.1,14.5,'street'],[30.6,7.2,12.2,'elm'],[41.3,7.6,15.8,'street'],[46.8,8.5,9.4,'elm'],[54.1,7.2,15.2,'street'],[55.9,8,13.8,'street'],[68.4,7.5,13,'elm'],[70.6,8.6,15.6,'street'],[76,7.4,12.8,'elm'],[78.7,8.4,14.4,'street'],[82.3,7.5,13.2,'elm'],[84.9,8.8,6.6,'elm'],
 [94.8,7.7,15.4,'street'],[102.4,9.4,9.8,'elm'],[104.7,7.7,12.6,'elm'],[106.9,10.6,10.6,'elm'],[111.2,7.5,15.6,'street'],[115.3,8.4,16.4,'street'],[119,11.2,9.2,'elm'],[121,7.6,11.8,'elm'],[126.4,10.8,8.2,'elm'],
 // south, among the shrubs behind the walk
 [9.6,-13.2,14,'street'],[14.9,-15.6,11,'elm'],[23.8,-14.3,12.6,'elm'],[30.4,-13.2,13.8,'street'],[43.7,-13.4,13.6,'street'],[46.4,-15,9,'elm'],[52.4,-13.8,6.4,'oak'],[57.6,-14.5,11.4,'elm'],[64,-13,14.8,'street'],[71.8,-14.1,10.2,'elm'],[77.3,-13,12.4,'elm'],[84.6,-12.9,15.6,'street'],[93.2,-13.7,8.8,'elm'],[96,-12.8,14,'elm'],
 [106.4,-12.4,12.8,'elm'],[111,-12.2,15,'street'],[115.3,-13.6,12.4,'elm'],[118.5,-12.1,15.8,'street'],[122.3,-12.2,14.6,'elm'],[125.6,-12,13.2,'street']];
/** shrubs nobody clips, brown and thick, with holes */
const shrubs=(a0,a1,c,step,h0,h1,wob,k)=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k),q=rnd(i,k+19),z=c+(p-.5)*wob;if(q>.14&&!TREES.some(t=>Math.hypot(t[0]-a,t[1]-z)<.9))TREES.push([+a.toFixed(2),+z.toFixed(2),+(h0+(h1-h0)*p).toFixed(1),4]);a+=step*(.7+.6*q)}};
shrubs(9,35,-12.6,2.2,1.7,3.2,.8,11);shrubs(43,97,-12.7,2.4,1.5,3,.9,23);shrubs(105.4,127,-12,2.6,1.3,2.8,.7,31);shrubs(19,57,9.6,4.8,.9,1.8,.8,43);shrubs(67.5,99,9.7,3.6,1.1,2.2,.9,53);
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
/** the rule for yards plants nothing between the houses and the road: all that is seen there is written above */
export const noTrees=[0,26,52,78,104].map(a=>{const P=strip(a,a+26,-16.6,11),x=P.map(p=>p[0]),z=P.map(p=>p[1]);return[Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)]});
/** one row of masts, on the north side, behind the walk */
export const lamps=[14.2,51.2,88.1,124.2].map(a=>streetLamp(at(a,6.75),1.47));
export const things=[bin(at(8.8,-8.2),NORTH),bin(at(126.4,-10.9),NORTH)];
export const cars=[[...at(10.9,20.7),N[0],N[1]]];
/** low fences of the front gardens */
export const fences=[fence(line([[8.4,-11.9],[17.6,-11.9]]),0,.7),fence(line([[47.2,6.5],[57.6,6.5]]),0,.55),fence(line([[66.6,6.5],[86.4,6.6]]),0,.55)];
/** no traffic light and no railing at Nurmakov street on the photographs */
export const noRails=[[-3818,528,-3786,562]];
const P=roadPaint(at);
export const marks=[
 // patches and the long joint in the middle that runs through the whole piece
 ...[[24,.6,3.2,1.6,.32],[33,-4.6,5.4,1,.36],[47,1.6,6.2,1.2,.4],[61,-3.4,2.6,1.9,.3],[73,1.8,7.4,1.1,.42],[90,-4.9,3,1.4,.34],[103,-.4,4.6,1.7,.3],[118,1.4,3.4,2,.34]].flatMap(p=>P.patch(...p)),
 ...[[[15,-1.9],[23,-1.7],[31,-2],[40,-1.8]],[[43,-1.9],[52,-1.6],[60,-1.8],[69,-1.5]],[[70.5,-1.6],[79,-1.4],[88,-1.7],[97,-1.3]],[[99,-1.4],[108,-1.1],[117,-1.3],[124,-1]],[[19,1.4],[22,.8],[26,1.2]],[[56,-5],[59,-4.4],[64,-4.8]],[[84,.6],[86.4,1.4],[91,1]]].flatMap(P.crack),
 // the crossing at Isaev street, worn
 ...Array.from({length:10},(_,i)=>P.line([10.4+rnd(i,3)*.12,-6.1+i*.94],[13.5+rnd(i,5)*.12,-6.1+i*.94],.43))];
/** there is no paint along this street on any photograph */
export const noPaint=[[-3813,530,-3680,556]];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={front:onWall([60,18],[108.1,11.6],[15.2,11.3]),east:onWall([60,18],[15.2,11.3],[15.2,24.1]),west:onWall([60,18],[108.1,24.4],[108.1,11.6]),
 shop:onWall([62,9.6],[65,8.7],[59,8.7]),side:onWall([62,9.6],[59,8.7],[59,11.4]),far:onWall([62,9.6],[65,11.4],[65,8.7]),
 h172:onWall([70,-25],[48.8,-17.2],[90.1,-17.2]),e172:onWall([70,-25],[48.8,-32.9],[48.8,-17.2]),w172:onWall([70,-25],[90.1,-17.2],[90.1,-32.8]),
 h55:onWall([26,-60],[19.3,-20.6],[32.8,-20.5]),h56:onWall([115,-60],[107.8,-17.3],[121.5,-17.2])};
const JOINT=C('#cbc7ba'),DULL=C('#87817a'),EAVE=C('#4a3a33'),TILES=C('#c9b892'),RED=C('#a32622'),GREY=C('#8b8d8b'),BLACK=[.035,.036,.04];
/** a flat strip on a wall, u0 to u1 and h0 to h1 */
const band=(S,W,u0,u1,h0,h1,c,o=.025)=>S.trim.quad(W.at(u0,h0,o),W.at(u1,h0,o),W.at(u1,h1,o),W.at(u0,h1,o),[W.nx,0,W.nz],null,c);
/** joints between the panels, mended by hand: no two of one width, some missing, drips under them; they lie where the shader has its floors and the piers between the windows. some 0…1 = how many */
function joints(S,W,lv,h,c,some,k){const[n,bw]=bays(0,W.L),fh=(h-1)/lv,top=.7+lv*fh;
 for(let l=0;l<lv;l++){const y=.7+l*fh;
  for(let i=0;i<n;i++){const r=rnd(i+l*41,k),q=rnd(i+l*41,k+7);if(r<some){const w=.035+q*.05,g=c.map(v=>v*(.82+.3*q));band(S,W,.45+i*bw,.45+(i+1)*bw,y-w,y+w,g)}}
  for(let i=0;i<=n;i++){const r=rnd(i+l*41,k+13),q=rnd(i+l*41,k+17);if(r<some){const w=.03+q*.05,u=Math.max(.1,Math.min(W.L-.1,.45+i*bw)),g=c.map(v=>v*(.8+.3*q));band(S,W,u-w,u+w,y+.06,Math.min(top,y+fh*(q>.8?.55:1)),g);
    if(q>.45&&l){const d=.16+.2*rnd(i,k+l);band(S,W,u+d,u+d+.05,y-.35-q*.6,y-.02,g)}}}}}
/** a round hole under the ridge: eight corners in three flat pieces */
const hole=({S},W,u,h,r)=>{const p=k=>W.at(u+Math.cos((k+.5)*Math.PI/4)*r,h+Math.sin((k+.5)*Math.PI/4)*r,.03),n=[W.nx,0,W.nz];for(const q of[[4,7,0,3],[4,5,6,7],[3,0,1,2]])S.trim.quad(...q.map(p),n,null,BLACK)};
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 185: pale joints on the front and on both ends, the holes of the loft, the eave
 {const F=wall('front'),E=wall('east'),V=wall('west');if(F){joints(S,F,4,H4,JOINT,.84,3);F.B(S.met,F.L/2,H4-.06,.3,F.L+.5,.14,.6,DULL)}
  for(const[W,k]of[[E,5],[V,9]])if(W){joints(S,W,4,H4,JOINT,k===9?.9:.6,k);for(const g of[-1,1])for(const[d,h,r]of[[.95,15.2,.2],[1.6,15.3,.12],[1.55,14.55,.21],[.9,14.5,.12]])hole(kit,W,W.L/2+g*d,h,r)}
  if(E){conditioner(S,E,6.3,7.2);conditioner(S,E,12.2,2.3)}}
 // ---- the shop of 185: tiled piers, a red board over its western half, a lamp, the unit of the conditioner on the side
 {const W=wall('shop');if(W){W.B(S.met,1.9,3.1,.1,3.5,.5,.16,RED);for(const u of[.18,3.62,5.82])W.B(S.trim,u,1.6,.09,.36,3.2,.18,TILES);W.B(S.met,W.L/2,3.5,.2,W.L+.5,.12,.9,GREY);W.B(S.met,3.62,2.6,.3,.34,.12,.3,[.8,.78,.7])}
  const E=wall('side');if(E){conditioner(S,E,1.3,2.3);E.B(S.met,E.L/2,3.5,.12,E.L,.12,.4,GREY)}const V=wall('far');if(V)V.B(S.met,V.L/2,3.5,.12,V.L,.12,.4,GREY)}
 // ---- 172, 55 and 56: brown eaves, dull joints on the blank ends
 for(const[n,k]of[['h172',0],['e172',21],['w172',23],['h55',27],['h56',29]]){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,H5-.05,.32,W.L+.6,.2,.64,EAVE);if(k)joints(S,W,5,H5,n==='h55'?C('#8f897d'):n==='h56'?C('#8a8174'):C('#7b7369'),.62,k)}
 // ---- the signs of the crossing, seen from both ways
 for(const[a,c]of[[14.1,3.32],[9.8,-7.75]]){const q=place(a,c);roadSign(q,{h:2.5,w:.72,g:-1});roadSign(q,{h:2.5,w:.72,g:1,post:false})}
}
