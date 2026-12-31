// Zone mikro: the last piece of Abai avenue, from Aitei batyr street to Aspandiyarov street, 110 m, both sides. Outlines and addresses: OpenStreetMap (December 2026). Looks, only looked at: KartaView drive 7627673 (3 August 2023, westward on the northern side road,
// then north into Aitei batyr street), the satellite picture of Esri of 20 March 2026 for kerbs, paint, walks, posts (by their shadows), roofs and yards.
// Written by a = metres west of Aitei batyr street along the avenue and b = metres north of the middle of its northern half: at(a, b). The avenue has four roads here: the southern side road (b = -29…-33), two halves of the avenue, the northern side road (17…24).
// The map has two walks and three ditches in the lawns that no picture shows, and halves that are 2 and 5 m too narrow. On no picture from the ground: the southern houses as they are now (in 2023 the glass house was a frame under a canopy), all yards. They are kept plain; the names on the boards are general words.
import {C,r2} from './republic-parts.js';
import {fence,door,bench,bin,walls,sign,showcase,streetObjects,roadPaint,prioritySign,tinFence,lowWall,heatPipe,concreteTray,shippingContainer,gasCabinet} from './street-kit.js';
const O=[-10515,5041],U=[-.90557,.42419],N=[-.42419,-.90557];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],line=(...P)=>P.map(p=>at(...p)),HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360;
const SOUTH=HEAD(0,-1);
/** the middle lines of the two halves on the map: lanes and paint follow them */
const north=a=>a<58.4?1.4+(a+63.9)*.0098:2.6-(a-58.4)*.015,south=a=>-16.1-(108.4-a)*.00836;

// ---------------------------------------------------------------- houses
// kind 5 gets a plot with guessed fences, kind 3 stands behind the fences written below
const HOME=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.5,wall,roof,shape:1,h:4.2,...o}),put=(a0,a1,b0,b1,o)=>({ring:strip(a0,a1,b0,b1).flat(),...o});
const GLASS={k:15,sd:.2,kind:4,one:'abai34',wall:'#6c6a66'};
export const houses=[
 // the villa with arched windows, the pale house whose gable looks at the avenue, the roofs behind them
 [...at(36,69),HOME('#d8caa2','#86594a',{lv:2,h:7.4,sd:.3})],[...at(33,88),HOME('#cfc6b2','#2c7a66',{lv:2,h:6.8,sd:.7})],[...at(66,87),HOME('#c4bba9','#5b707c',{lv:2,h:7,sd:.2})],[...at(121,76),HOME('#bdb3a2','#4b5561',{sd:.8})],
 ...[[14,50],[67,53],[65,68],[107,50],[106,71],[28,-71]].map(p=>[...at(...p),{gone:true}])];
export const build=[
 // Aitei batyr street: the white house under ribbed tin, the shop of two storeys with a flat roof, a green shed behind it
 put(9.4,31.6,51.4,58.6,HOME('#dedcd4','#c3c5c2',{kind:3,h:3.7,shape:2,sd:.4,entrances:[at(9.4,54.2)]})),put(8.9,19.4,60.6,72,{lv:2,kind:1,k:13,sd:.4,h:7.2,shape:0,wall:'#cdb49a',roof:'#c9c9c4',entrances:[at(8.9,70)]}),put(9.2,19.6,81,89.6,HOME('#b9ae9a','#2e6a50',{kind:3,h:3.4,sd:.6})),
 // 179 with its lower wing, the dark roof behind it, a flat shed at the fence
 put(59,72.4,46,61.4,HOME('#dfddd5','#7f9f8a',{kind:3,lv:2,h:6.9,shape:2,sd:.35,entrances:[at(59,56)]})),put(72.2,83.4,50.6,58.4,HOME('#d9d7ce','#4f7c62',{kind:3,lv:2,h:5.9,shape:2,sd:.35})),put(50.4,72.6,64.4,76.4,HOME('#b7ad9c','#484d50',{kind:3,h:4.6,sd:.55})),
 put(72.6,85,37.8,44.4,{lv:1,kind:3,k:13,sd:.7,h:3,shape:0,wall:'#a89a88',roof:'#b3a398'}),
 // south: a lone small house, a dark roof in the cleared yard, the glass house and what is built on to it
 put(55.4,64.6,-55.8,-46.8,HOME('#dcdcd8','#9fb3bb',{kind:3,h:3.6,shape:0,sd:.3,entrances:[at(60,-55.8)]})),put(22.6,34.4,-74,-64.4,HOME('#a59c8e','#4a4e50',{kind:3,h:4.4,sd:.6})),
 put(97.4,119.2,-68,-46.6,{lv:2,h:7.8,shape:0,roof:'#5d5a54',...GLASS,far:{k:5,lv:3,h:11,wall:'#6f6d69'}}),put(98.6,118,-66.6,-48,{lv:3,h:11,shape:1,roof:'#685f56',...GLASS,wall:'#77746e'}),put(119,130.4,-68,-49,{lv:2,h:6.8,shape:0,roof:'#c2c8c8',...GLASS,wall:'#b9b8b2'}),put(99,130,-78.4,-67.8,{lv:2,h:6.4,shape:0,roof:'#b9c0c0',...GLASS,wall:'#aeaca5'})];
export const fronts=[door(at(8.9,64),0),door(at(108.4,-46.6),40)];

// ---------------------------------------------------------------- the ground
/** both halves reach the narrow middle and the lawn of the north, as wide as the satellite shows them */
export const wide=[line([-5,5.5],[2,9.1],[55,9.2],[146,9.2],[152,5]),line([-6,-13],[2,-7.1],[55,-6.3],[96,-6.3],[122,-6.5],[134,-13])];
const DRY=[139,128,82,255],DUST=[142,126,100,235],soil=P=>[0,P,DUST];
export const inlay=[
 // the lawn between the avenue and the northern side road, cut by the slip road of the map; dry grass of August on its slope
 [0,line([-5,9],[2,9.3],[55.6,9.4],[63.4,17],[-5,16.6]),DRY,true],[0,line([65.4,9.4],[146,9.4],[150,9.4],[150,16.6],[74,17]),DRY,true],
 // the middle, 3 m of weeds
 [0,line([-6,-3.4],[126,-3.5],[126,-6.6],[96,-6.5],[55,-6.5],[2,-7.3],[-6,-7.4]),DRY,true],
 // the walks: 5 m in the north, 4.4 m in the south, the narrow one along Aitei batyr street; the paved band beside the avenue
 [2,strip(6.4,86,26,31),null,true],[2,strip(95.4,150,26,30.8),null,true],[2,strip(4.5,6.6,31,80),null,true],[2,strip(13,84.6,-40.8,-36.3),null,true],[2,strip(94.6,130.4,-41,-36.2),null,true],
 [2,strip(52,98,-23.7,-22.5),null,true],
 // before the glass house, the yard of the small one with its drive, bare ground of the cleared lots
 [2,strip(97,130.4,-46.6,-41),[142,138,130,255],true],[2,line([53.4,-45.4],[68.6,-45.4],[68.6,-64],[53.4,-64]),[142,138,130,255],true],soil(line([68.6,-60],[85,-60.6],[85,-65.4],[68.6,-64.6])),
 soil(strip(13.4,44.6,-90,-47.6)),soil(line([5.4,46],[8.2,46],[8.2,59],[6.6,59],[6.6,46.6]))];
export const clear=[strip(-4,152,-23,-3.2),strip(-4,152,5.4,16.9),strip(3,150,23.9,36),strip(12,86,-41,-33.4),strip(95,131,-47,-33.4),strip(5,13,-47,-43),strip(7,33,36.4,60),strip(8,21,60,73),strip(7.4,9.4,35.6,38),strip(57,86,37,62),strip(97,115,43,60),strip(95.4,97.6,-8.2,-3.4),strip(53,69,-65,-45),strip(96,132,-80,-46)];

// ---------------------------------------------------------------- lamps with two arms, saplings, dark little spruces along the walk
const ROW=[17.5,46,74.7,104.2,133.2],both=(a,b)=>{const t=Math.atan2(N[1],N[0]);return[[...at(a,b),+t.toFixed(3),1],[...at(a,b),+(t+Math.PI).toFixed(3),1]]};
export const lamps=ROW.flatMap(a=>[...both(a,a<120?-4.9:-4.1),...both(a+.4,25.2),...(a<120?both(a+.6,-34.6):[])]);
const E='elm',B='birch',TREES=[
 // thin trees over the tray, more of them in the west
 [4.2,16.1,3.1,B],[11.6,15.9,4.2,B],[22.3,16.2,3.4,E],[27.2,15.8,4.4,B],[36.1,16.1,2.9,B],[47.4,16,3.7,B],[52.2,15.7,3.2,E],[76.4,16.1,3.9,B],[79.8,15.8,3.1,B],[84.3,16.2,4.3,B],[88.2,16,3.5,E],[93.9,15.8,4.6,B],[101.3,16.2,3.3,B],[106,16,4.1,B],[110.1,15.7,3,E],[113.6,16.1,3.8,B],[121.4,16,4.2,B],[134.8,15.8,3.4,B],
 // the middle: saplings and shrubs of all heights
 [1.6,-4.6,1.6,4],[5.7,-5.2,3,B],[9.2,-4.7,3.4,B],[13.4,-5.4,2.7,E],[22.2,-4.8,3.6,B],[24.8,-5.3,3.1,B],[29.4,-4.7,2.6,B],[33.1,-5,1.3,4],[37.2,-5.1,3.3,E],[42.3,-4.7,3.8,B],[49.6,-5.2,2.9,B],[52.9,-4.7,3.5,B],[57.3,-5,1.5,4],[63.4,-4.8,3.2,B],[67.9,-5.2,2.6,E],[78.1,-4.8,3.7,B],[81.8,-5.1,3.4,B],[86.4,-4.7,4.1,B],[91.2,-5.1,1.4,4],
 // behind the northern fences: fruit trees and an old elm; a round tree and grey shrubs outside them
 [24.4,39.2,4.6,E],[28.6,42.4,5.6,E],[33.2,39.6,4.9,B],[36.8,44.6,6.1,E],[41.4,40.2,5.3,E],[45.2,45.8,6.6,E],[54.6,40.6,4.4,B],[56.2,43.8,5.4,E],[67.6,33.7,5.3,E],[78.2,33.4,2.6,4],[80.8,33.9,3.1,4],[83.6,33.2,2.4,4],[97.4,38.8,6.8,E],[102.6,40.6,5.7,E],[109.8,38.4,7.4,E],[117.2,39.7,6.2,E],[124.6,38.9,8.1,'street'],[7.5,61.4,1.7,4]];
const SPRUCE=[11.3,15.2,20.6,27.1,30.2,33.7,37.4,40.1,43.6,49.8,53.1,56.6,60.2,63.5,70.4,77.6,81.2,96.4,100.1,107.6,114.3,120.2,127.5,137.8,144.6].map((a,i)=>[a,25.3+(i*7%5)*.08,1.3+(i*5%7)*.13,3]);
export const trees=[...TREES,...SPRUCE].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(2),k]);

// ---------------------------------------------------------------- fences and things
const box=(a0,a1,b0,b1,h)=>fence(line([a0,b0],[a1,b0],[a1,b1],[a0,b1],[a0,b0]),5,h),TIN=2;
export const fences=[
 // solid lines under what draw() shows: grey tin round the corner lot with its gate, the gas cabinet, the container, tin before the cleared lots, the kerb of the lawn
 fence(line([8.3,60.4],[8.3,36.7],[46.6,36.7]),5,TIN),box(46.8,51.4,32.4,35.8,1.2),box(9.4,21.6,37.4,39.8,2.6),fence(line([13,-44.4],[14.8,-44.5]),5,3),fence(line([14.8,-47.2],[45,-47.3]),5,2.8),fence(line([3.4,-44.4],[13,-44.4]),5,2.4),
 fence(line([51.6,36.6],[72.4,36.7]),1,1.7),fence(line([85.2,37.8],[85.2,64]),1,1.8),fence(line([8.3,73],[8.1,223.8]),0,1.8),
 fence(line([14.8,-44.5],[14.8,-90]),0,1.7),fence(line([45,-47.3],[45.4,-71.4],[78,-72.6],[78.4,-90]),4,2),
 // the lot beyond Aspandiyarov street: mesh, and inside it walls that were never finished
 fence(line([94.8,80],[94.8,35.5],[130,35.4]),0,1.6),fence(line([99,46],[113,46],[113,57.6],[99,57.6],[99,46]),1,1.9),fence(line([99,51.6],[113,51.6]),1,1.6),
 // the two guard rails of the middle begin here, the southern one beside the wider road
 fence(line([96.1,-3.9],[175,-5.3]),3,.8),fence(line([96.5,-6.1],[122,-6.3],[134,-7.2],[170.3,-7.4]),3,.8)];
export const things=[bench(at(62.4,32.1),SOUTH,'bench_slab'),bin(at(64.4,32.1),SOUTH),[...at(131.4,-43.6),SOUTH,'container']];
const turn=(a,b,u,n)=>[...at(a,b),+(u*U[0]+n*N[0]).toFixed(3),+(u*U[1]+n*N[1]).toFixed(3)];
export const cars=[turn(66.8,-51.2,.05,1),turn(59.4,-60,1,.04),turn(104.6,-43.6,.1,-1),turn(112.8,-43.8,-.06,-1)];
const ink=roadPaint(at),run=(a0,a1,f,step=12)=>{const o=[];for(let a=a0;a<a1;a+=step){const e=Math.min(a1,a+step);o.push(ink.line([a,f(a)],[e,f(e)],.16))}return o};
export const marks=[...[[24,.4,5.4,1.6,.3],[71,-1.2,4.2,1.2,.34],[118,2.2,6,1.4,.28],[39,-13.6,5.8,1.7,.32],[83,-17.4,4.4,1.3,.3],[31,20.8,3.6,2,.34],[79,-31,5,1.6,.3]].flatMap(p=>ink.patch(...p)),
 ...[[[12,-2.8],[12.6,1.2],[11.9,4.6],[12.8,8.6]],[[62,-7],[62.8,-11.4],[62.1,-15.8],[63,-21]],[[43,17.6],[43.5,20.4],[42.8,23.6]]].flatMap(ink.crack),
 // the lane of the buses in the north, its beginning in the south, the fourth lane of the south
 ...run(0,146,a=>north(a)+1.75),...run(0,20,a=>south(a)-1.75),...[34,84,133].flatMap(a=>ink.letter(a,north(a)+4.4,-1)),...[4.6,17.4].flatMap(a=>ink.letter(a,south(a)-3.5,1)),...Array.from({length:15},(_,i)=>4+i*8).map(a=>ink.line([a,south(a)+5.35],[a+2.6,south(a+2.6)+5.35],.15))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** walls that carry something, from left to right as seen from outside */
export const WALL={shopE:onWall([14,66],[8.9,60.6],[8.9,72]),shopS:onWall([14,66],[19.4,60.6],[8.9,60.6]),pale:onWall([66,53],[72.4,46],[59,46]),
 glass:onWall([108,-55],[97.4,-46.6],[119.2,-46.6]),glassE:onWall([108,-55],[97.4,-68],[97.4,-46.6]),annex:onWall([125,-55],[119.2,-49],[130.4,-49])};
const TINC=C('#8d949a'),GATE=C('#6d747b'),PIPE=C('#6b4a34'),YELLOW=C('#d6a624'),LIME=C('#8fc03a'),BROWN=C('#43342f'),DARKG=C('#33363a'),SHEETW=C('#c3c5c2');
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),up=streetObjects(kit,(t,c)=>at(c,t),N),P=L=>L.map(([a,b,h])=>[...at(a,b),h]);
 // ---- water: one tray at the foot of the northern slope, one beside the southern half
 concreteTray(place,-4,58.6,14);concreteTray(place,71.4,149,14.1);concreteTray(place,-4,51,-24.6);
 // ---- the corner lot: grey tin, a double gate on the side street, a container behind it
 tinFence(place,8.3,46.6,36.7,{h:TIN,color:TINC,side:-1});tinFence(up,36.7,49.4,8.3,{h:TIN,color:TINC,side:-1,seed:3});tinFence(up,53.4,60.4,8.3,{h:TIN,color:TINC,side:-1,seed:5});
 for(const b of[50.4,52.4]){const q=up(b,8.3);if(q){q.B(M.met,0,0,1.02,1.94,2.05,.07,GATE);for(const h of[.35,1.7])q.B(M.met,0,-.05,h,1.8,.07,.05,GATE.map(v=>v*.7),true)}}
 shippingContainer(place(15.5,38.6));
 // ---- the shop: a dark band under the flat roof, a green board round the corner
 for(const[k,u,w]of[['shopE',3.3,6],['shopS',7.2,6]]){const W=wall(k);if(!W)continue;W.B(M.met,W.L/2,6.75,.09,W.L+.36,1.25,.2,BROWN);W.B(M.met,u,6.75,.24,w,1.05,.12,LIME);sign(kit,W,u,w*.72,6.75,{text:'Дүкен 24/7',color:LIME,height:.78,offset:.33,depth:.05})}
 // ---- 179: a dark ledge between the wall and the boards of the gable
 {const W=wall('pale');if(W)W.B(M.trim,W.L/2,6.75,.1,W.L+.5,.2,.24,DARKG)}
 // ---- gas: the yellow cabinet and its pipe over Aspandiyarov street, the old brown pipe over Aitei batyr street
 gasCabinet(place(49.1,34.1));
 heatPipe(kit,P([[51.6,35.9,1.1],[52.4,35.9,2.35],[84.6,35.8,2.35]]),.055,{color:YELLOW,legs:3});heatPipe(kit,P([[84.6,35.8,2.35],[84.6,35.8,5.2],[95.8,35.7,5.2],[95.8,35.7,.1]]),.055,{color:YELLOW,legs:0});
 heatPipe(kit,P([[-4.4,50,.1],[-4.4,50,5],[7.5,50,5],[7.5,50,2.3]]),.07,{color:PIPE,legs:0});heatPipe(kit,P([[7.5,50,2.3],[7.5,60.4,2.3]]),.07,{color:PIPE,legs:3});
 for(const[a,b,h,c]of[[84.6,35.8,2.4,YELLOW],[7.5,50,2.4,PIPE]]){const q=place(a,b);if(q){q.rod(M.met,[0,0,-.2],[0,0,h],.055,c);q.post(0,0,.1)}}for(const[a,b]of[[95.8,35.7],[-4.4,50]])place(a,b)?.post(0,0,.1);
 // ---- south: tin before the cleared lots with a gate at the drive of the map, the low kerb of the lawn
 tinFence(place,3.4,5.4,-44.4,{h:3,color:SHEETW});tinFence(place,5.4,13,-44.4,{h:2.4,color:GATE,sheet:3.8,seed:2});tinFence(place,13,14.8,-44.45,{h:3,color:SHEETW,seed:1});tinFence(place,14.8,45,-47.25,{h:2.8,color:C('#5d6266'),seed:4});
 lowWall(place,35,84,-42.6,{h:.24,w:.2});
 // ---- the glass house: piers and dark panes, a ledge at each floor; the pale part beside it
 for(const k of['glass','glassE']){const W=wall(k);if(!W)continue;const n=Math.round(W.L/3.6),d=W.L/n;for(let i=0;i<n;i++){if(k==='glass'&&i===Math.floor(n/2))continue;showcase(kit,W,(i+.5)*d,d-.7,{bottom:.35,top:3.3,depth:.1,color:[.055,.07,.08]})}
  for(let i=0;i<=n;i++)W.B(M.trim,Math.min(W.L-.25,Math.max(.25,i*d)),3.8,.12,.5,7.7,.26,C('#8b8780'));for(const h of[3.85,7.7])W.B(M.trim,W.L/2,h,.2,W.L+.4,.34,.44,DARKG)}
 {const W=wall('annex');if(W)for(const u of[2.8,8.2])showcase(kit,W,u,4.2,{bottom:.5,top:3,color:[.07,.085,.095]})}
 // ---- the sign of the main road at the corner of Aitei batyr street
 prioritySign(place(8.4,25),{g:-1});
}
