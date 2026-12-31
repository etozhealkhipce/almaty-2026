// Kazybek bi, Kairbekov to Baribaev. KartaView 6142697 and 6193321 (2022), 7383961 (2023), Esri World Imagery, OSM.
// a east from Kairbekov, b south. The kerbs are NOT parallel to the line joining the two crossings.
import {modern,centreKit,centreWall,framedWindow,streetObjects,roadSign,streetLamp,heatPipe,tinFence} from './street-kit.js';
import {O} from './kit.js';
import {C} from './republic-parts.js';
import {laySquare} from '../../square/streets.js';

const L=Math.hypot(142,13),U=[142/L,-13/L],at=(a,b)=>[694+U[0]*a-U[1]*b,130+U[1]*a+U[0]*b];
const ab=([x,z])=>[(x-694)*U[0]+(z-130)*U[1],(z-130)*U[0]-(x-694)*U[1]];
const ring=(a,c,b,d)=>[at(a,b),at(c,b),at(c,d),at(a,d)];
const north=modern({lv:10,h:32.6,wall:'#d7d1c5',sd:.46,roof:'#898683',paved:true,shops:0});
const hall=O('#d3bc98',{lv:3,h:10.55,kind:4,roof:'#736259',blind:e=>e.N[1]<-.96,paved:true});
const park=(a,wall,sd)=>[...at(a,-31),modern({lv:11,h:35.8,wall,sd,roof:'#908b84',shops:0})];
export const houses=[park(59,'#c7bbb0',.38),park(84,'#cec4b9',.48),park(116,'#c9bab0',.59),
 // Only the upper walls and roof over the green gate are visible; no clear view of No. 4 behind its trees.
 [...at(72,23),O('#b6a086',{lv:3,h:10.5,kind:4,roof:'#847b70',shape:2})],
 [...at(117,18),O('#c5b9a2',{h:7.4,roof:'#94948b',sd:.26})]];

// The west end is in world.json. Set the same edges on either side of the x=740 cut.
const patch=(k,...r)=>({k,P:ring(...r)}),court=[19.6,44.7],kerb=a=>1.72-.00345*a;
const west=[patch('soft',10.8,49,-13.7,-11.55),{...patch('pave',10.8,49,-16.2,-13.7),open:true},
 // Clear the old doorway from the collision raster as well as removing the old frontage.
 {...patch('pave',10.9,49,1.84,9.3),open:true},patch('soft',12.1,19.5,2.1,6.85),patch('pave',12,20.8,8.6,31),
 patch('road',...court,1.2,6.85),patch('pave',44.7,49,1.84,13)];
const kerbs=[[court[0],kerb(court[0])],[court[0],6.85],[court[1],6.85],[court[1],kerb(court[1])]].flatMap(p=>at(...p));
const planted=[[13.2,-12.5,14.4],[16.4,-12.7,11.3],[21.5,-12.55,15.2],[27.2,-12.4,12.6],[31.6,-12.9,4.2],[36,-12.5,13.7],[42.8,-12.75,10.6],
 [16.4,6.6,9.5,3],[18.6,4.1,4.4,3]];
const parking=[13,2.65];
function corner(kit){
 const place=streetObjects(kit,at,U);roadSign(place(...parking),{kind:'parking'});
 // The tall panes face the parking apron; the entrance faces Kairbekov.
 const W=centreWall(kit,[739.93,135.84],[715.37,137.45]);
 for(const u of [4,12.3,20.6])framedWindow(kit,W,u,.85,9.35,4.6,{frame:C('#53483f'),glass:[.065,.145,.16],bars:3,cross:.49});
}
export function centreFix(W0){
 const W=laySquare(W0,west,[kerbs]),idx=W.buildings.findIndex(b=>b.id===20590);
 const buildings=W.buildings.map(b=>{
  const l=b.id===20590?north:b.id===49377?hall:null;if(!l)return b;
  // The drive shows a new apartment block in place of the old square two-storey office. Top and rear estimated.
  const plan=l===north?{k:'tower',P:ring(16,45.4,-35,-16).flat(),a:558.6}:{};
  return{...b,...plan,st:undefined,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:l.shape?'hipped':'flat',look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}};
 });
 const keep=p=>{const[a,b]=ab(p);return !(a>10.9&&a<49&&b>-16&&b<10||a>15.8&&a<45.6&&b>=-35&&b<=-16)};
 const shops=W.shops.filter(s=>s[5]!==idx);
 if(idx>=0)for(const a of [26,39.5])shops.push([...at(a,-16),-U[1],U[0],'_',idx]);
 return{...W,buildings,shops,fences:W.fences.filter(p=>Math.hypot(p[0]-726.21,p[1]-110.97)>.2),
  trees:W.trees.filter(keep).concat(planted.map(([a,b,h,k=0])=>[...at(a,b),h,k])),shrubs:(W.shrubs||[]).filter(keep),
  lamps:W.lamps.filter(keep).concat([streetLamp(at(19,2.4),-1.66),streetLamp(at(45.3,2.65),-1.66)]),
  // Outside the old footprint the baked centre raster still says grass.
  walls:[...(W.walls||[]),{x:at(30.7,-25.5)[0],z:at(30.7,-25.5)[1],ry:Math.atan2(-U[1],U[0]),hl:14.7,hw:9.5}],
  streetPosts:[...(W.streetPosts||[]),[...at(...parking),.09]],extra:[...(W.extra||[]),chunk=>corner(centreKit(chunk,...at(30,8),()=>true))]};
}

// East: a path in the lawn, the entrance to the north yard at a=95 stays asphalt.
const shift=a=>.039*(a-46)+.012*Math.max(0,a-86),strip=(a,c,b,d)=>{
 const p=(s,v)=>{const z=v+shift(s);return at(s===46?(46+U[1]*z)/U[0]:s,z)};
 return[p(a,b),p(c,b),p(c,d),p(a,d)];
};
const lay=(code,...r)=>[code,strip(...r),null,true];
export const inlay=[lay(0,46,132,-17,-10.9),lay(2,132,138,-17,-10.9),lay(2,132,139,1.1,8.9),lay(2,46,132,-16,-13.7),lay(2,46,50,-23.9,-15.9),
 lay(2,64.3,66.6,-25,-15.8),lay(2,50,123,-26.8,-24.6),lay(2,91,99,-27,-10.8),lay(2,110,114,-24.8,-13.7),
 lay(0,46,132,1.1,8.9),lay(2,46,134,4.5,7.15),lay(2,46,52,1.1,18),lay(2,80,84.6,1.1,17),lay(2,100,105,1.1,16),lay(2,114,117.9,1.1,10.8)];
export const clear=[strip(46,132,-21,9.9)],noTrees=[[740,99,825,136]];
export const trees=[
 [53.3,-12.4,14.7,'street'],[58.8,-12.67,4.1],[62,-12.35,11.6],[68.5,-12.6,16.3,'street'],[73,-12.9,4.6],[78.4,-12.45,3.8],[84.3,-12.7,5.3],[89.2,-12.25,14.7],
 [101,-12.46,13.2,'oak'],[106.8,-12.7,5.1],[115.7,-12.5,10.3],[122.4,-12.3,14.7,'street'],[127,-12.75,11.8],[130.6,-12.51,8.9],
 [54,-19,10.7],[60,-18.5,8.3],[75,-19.2,4.1],[82.4,-19,4.7],[103.2,-18.6,9.3],[118.5,-18.7,8.2],
 [54.3,3.5,15.1,'oak'],[60.1,2.9,13.8,'street'],[67.3,3.45,9.3],[73.1,3.12,12.9],[77.4,3.65,10.4],[86.6,2.76,13.3,'street'],[90.2,3.35,10.5],
 [97.8,3.15,11.7],[107.6,3.4,9.4],[111.4,3,14.3,'street'],[119.9,3.6,11.6],[125.2,2.8,14.1],[130,3.3,9.8]
].map(([a,b,h,k='elm'])=>[...at(a,b+shift(a)),h,k]);
export const lamps=[[70.3,-12.1],[94.3,2.7],[109,-12.3],[128.4,3.7]].map(([a,b])=>streetLamp(at(a,b+shift(a)),b<0?1.52:-1.62));
const bays=[[21.5,4.18,-.03],[24.4,4.1,.04],[27.1,4.24,3.1],[30.3,4.15,.06],[36,4.26,3.16],[38.8,4.12,-.03],[42.3,4.19,.02]];
export const cars=bays.map(([a,b,t])=>[...at(a,b),U[0]*Math.sin(t)-U[1]*Math.cos(t),U[1]*Math.sin(t)+U[0]*Math.cos(t)]);
// Sheet fences and an overhead yellow pipe along the private lots.
const panels=[[54,80,10.2,'#777765'],[84.6,90.2,10.2,'#34564a'],[90.2,100,10.2,'#918474'],[105,114,12.3,'#827962'],[117.9,126.6,12.3,'#687362']];
export const shut=panels.map(([a,c,b])=>ring(a,c,b-.29,b+.29));
export function draw(kit){
 const place=streetObjects(kit,at,U);
 for(const[a,c,b,color]of panels)tinFence(place,a,c,b,{color:C(color),side:-1,seed:a});
 heatPipe(kit,[[86,0],[86,3.7],[107,3.7],[107,0]].map(([a,h])=>[...at(a,9.96),h]),.065,{color:C('#cc9e42'),legs:0});
}
