// Valikhanov to Tulebaev. OSM footprints in the hand-built centre, keyed by world building id.
// KartaView 6543113, 6312809, 6349993, 6312985 and 7764281 (2022–23), Commons aerial from Pushkin (2023).
import { O, SHOP } from './kit.js';
import { stalin, modern, shutters, door, fence, centreKit, streetObjects, roadFrame, framePlate } from './street-kit.js';
import { layPath, stopPad } from '../../square/streets.js';

const looks=new Map([
 // The pink house and the two-storey university dormitory (university report for 2023).
 [37227,O('#e2b299',{lv:1,h:4.5,k:1,sd:.96,roof:'#754c45',windowTrim:shutters('#476a79')})],
 [98953,O('#d8bfa9',{h:8.1,k:1,sd:.96,roof:'#93999a'})],
 // The newer flats at 42 (KN, Korter) and the narrow block across the drive.
 [98956,modern({lv:8,h:26.6,wall:'#b4aaa0',roof:'#64666a',sd:.8})],
 [98957,SHOP(4,'#b9b6ab',{h:13.6,k:8,roof:'#828585'})],
 // Four-storey block, cafe annexes on the Kunaev end. Low pavilion across the road.
 [98084,stalin({wall:'#a69b88',roof:'#75665d',sd:.5})],
 [47188,SHOP(1,'#b9c9b9',{h:4.2,roof:'#635b50',shape:0})],
 [47210,SHOP(1,'#607865',{h:4.15,roof:'#505955',shape:0,paved:true,
  // The short return between the two shop windows faces west.
  blind:e=>e.N[0]<-.95&&e.L<3,
  windowTrim(e,B,T,ac){
   if(e.N[0]>-.95||e.L>=3)return;
   ac(e.L/2,2.64);
   for(const u of [.54,1.46,2.38])B(T,u,2.1,.009,.019,3.7,.018,[.066,.093,.069]);
   for(const y of [1.32,2.55,3.74])B(T,e.L/2,y,.011,e.L,.022,.022,[.064,.089,.065]);
  }})],
 [68029,SHOP(1,'#b48665',{h:4.4,roof:'#73675a'})]
]);
const fronts=[
 [98084,door([-273.6,423.47],'restaurant')],
 [47210,door([-287.8,415.24],'cafe')],
 [47210,door([-295.3,418.7],'fast_food')]
];
// Join the existing pavement, stopping short of the tree strip and the driveway.
const paths=[
 [[-282.8,424.25],[-283.6,414.2],[-263.2,412.4],[-262.3,422.3]],
 [[-299.82,419.06],[-300.25,414.7],[-290.64,413.85],[-290.42,418.31]],
 [[-290.65,415.46],[-290.78,413.85],[-285.14,413.35],[-285.01,415.01]],
 [[-181,360.95],[-176,360.43],[-174.25,379.2],[-179.25,379.65]]
];
const garden=fence([[-138,366.85],[-143.7,367.4],[-144.4,360.1]]);
const trees=[[-260.6,386.45,16.3],[-281.8,388.4,14.7],[-310.6,391.05,17.4],
 [-356.2,394.8,15.2],[-316.1,415.37,16.2],[-334.3,416.47,14.6],[-341.1,417.07,17.7]];

// Kunaev, KartaView 6312809 frames 2–5. The western carriageway is wider.
const U=[.99603,-.089],at=(a,d)=>[-243.75+U[0]*a-U[1]*d,397.09+U[1]*a+U[0]*d];
const frames=[[-20,10.75],[16,7.75]],feet=[],heads=[];
for(const [a,w] of frames)for(const g of [-1,1]){
 feet.push([...at(a,g*w),.43]);
 heads.push([...at(a+g*.46,-g*1.85),Math.atan2(g*U[0],g*U[1])]);
}
function kunaev(chunk){
 const kit=centreKit(chunk,-244,397,()=>true),place=streetObjects(kit,at,U);
 for(const [a,w] of frames){
  roadFrame(kit,at(a,-w),at(a,w),{bays:16,foot:[.21,.23,.24],legs:a<0?[.035,.16,.29]:[.32,.32,.31]});
  for(const g of [-1,1]){
   const q=place(a,-g*1.85);
   q.B(q.S.met,g*.46,0,6.53,.28,1.22,.47,[.016,.019,.02],true);
   if(a*g>0){framePlate(place(a,-g*2.85),'',{g});framePlate(place(a,-g*5),'lsr',{g})}
   else framePlate(place(a,-g*5.5),'s',{g});
  }
 }
}

export function centreFix(W){
 const buildings=W.buildings.map(b=>{
  const look=looks.get(b.id);if(!look)return b;
  const {lv,h,k,sd,wall,roof,shape}=look;
  return {...b,lv,h,c:wall,r:roof,s:shape===0?'flat':shape===1?'hipped':b.s,look,sr:{k,sd,wall,roof,known:true}};
 });
 const shops=W.shops.slice();
 for(const [id,[x,z,trade]] of fronts){
  const i=buildings.findIndex(b=>b.id===id);
  if(i>=0)shops.push([x,z,-.089,-.996,trade,i]);
 }
 for(const p of paths)W=layPath(W,p);
 // The original shelter sits on the ditch. Keep the line of travel behind its kerb clear.
 W=stopPad(W,-348.21,-348,418.65,2.25,5.75);
 const sign=[-344.9,418.1,Math.PI+.09];
 const lamps=W.lamps.map(l=>l[0]===-115.83?[-119.5,395.05,...l.slice(2)]:l[0]===-148.93?[-154.2,381.3,...l.slice(2)]:l);
 return {...W,buildings,shops,lamps,trees:W.trees.concat(trees.map(t=>[...t,0])),
  fences:W.fences.concat([garden.P.flat()]),sheets:[...W.sheets,garden.P.flat()],
  extra:[...(W.extra||[]),kunaev],overheadEW:[...(W.overheadEW||[]),...heads],
  busSigns:[...W.busSigns,sign],streetPosts:[...W.streetPosts,...feet,[sign[0],sign[1],.18]]};
}
