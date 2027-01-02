// Gogol street, Baiseitova to Zheltoksan. a runs west along the chord; b is north of it.
// Looks: KartaView 6030217 (September 2022), 6542985 (January 2023) and 7741001/7764297 (September 2023).
// Esri World Imagery for roof outlines, ARCHCODE for Abylai Khan 74, and the 2018 Gogol walk for the shopfronts and underpass.
import {C} from './republic-parts.js';
import {bench,door,five,loggiaStack,stairCover,stalin,streetLamp,walls} from './street-kit.js';
import {renewed} from './opera-kit.js';

const L=Math.hypot(281,27),U=[-281/L,27/L],N=[-U[1],U[0]];
const at=(a,b)=>[-860+a*U[0]+b*N[0],-109+a*U[1]+b*N[1]];
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];

const H91=five('plaster',{wall:'#b7ae96',plinth:'#71685c',sd:.54,shape:0,roof:'#6d6962'});
const H95=stalin({lv:3,kind:4,wall:'#bfa17e',plinth:'#756456',sd:.35,roof:'#8e5344',balconies:false});
const H68=stalin({wall:'#c3b69a',plinth:'#6d6459',sd:.19,roof:'#727670',balconies:false});
const H71=stalin({lv:4,wall:'#d3c09d',plinth:'#73675c',sd:.37,roof:'#757570',balconies:false});
const H99=five('plaster',{lv:4,h:13.6,wall:'#a89c83',plinth:'#675e52',sd:.61,shape:0,roof:'#686966'});
const H88=stalin({lv:3,kind:4,wall:'#b2a78d',plinth:'#635c50',sd:.31,roof:'#747777',balconies:false});
// The low connector stands over the drive. Preserve its baked clearance.
const Link={...H88,lv:1,h:7.4,k:8,shape:0,pass:true};
const H72=stalin({lv:3,kind:4,h:11.2,wall:'#c9a174',plinth:'#6a5046',sd:.29,roof:'#766e61',balconies:false});
const H78=stalin({lv:3,h:10.7,wall:'#a7a5a0',plinth:'#625e58',sd:.19,roof:'#6c7270',balconies:false});
const H74=five('plaster',{lv:7,h:23.2,wall:'#c7c4ac',plinth:'#66625b',sd:.57,shape:0,roof:'#787871',balconies:false});
const service=(wall,h)=>stalin({lv:2,kind:4,h,k:8,sd:.46,wall,plinth:'#6c6459',shape:0,roof:'#73716b',balconies:false});

// Model the four existing access points, not another crossing. The baked parts are roofs only.
const Gone={gone:true,pass:true};
const stairs=[
 [125.5,16,N,13.8,4.6],[157.5,17.4,N,10.8,4.1],
 [125,-26.4,N.map(x=>-x),12.4,4.4],[156,-26,N.map(x=>-x),12.6,4.1]
].map(([a,b,d,l,w])=>stairCover(at(a,b),d,l,w,{stone:C('#a58777'),tile:C('#a59689')}));
export const houses=[
 [...at(40,24),H91],[...at(90,22),H95],[...at(110,36),H68],
 [...at(182,29),H71],[...at(214,20),H99],[...at(257,25),H88],[...at(246,16),Link],
 [...at(187,-32),H72],[...at(236,-32),H78],[...at(230,-60),service('#a9a49a',7.4)],
 [...at(52,-44),H74],[...at(75,-56),service('#a5a397',7.4)],
 ...[[125.5,16],[157.5,17.4],[125,-26.4],[156,-26]].map(p=>[...at(...p),Gone])
];

// Fill gaps between the mapped shop doors without the automatic striped awnings.
export const fronts=[[10,7],[20,1],[46,0],[58,8],[66,3],[87,1]].map(([a,k])=>door(at(a,-38.8),k));
export const shut=stairs.map(s=>s.pit);
export const fences=stairs.map(s=>s.rim);
export const clear=stairs.map(s=>s.apron);
export const inlay=[
 // The approaches cross the verge but leave the carriageway, driveways and the open aryk alone.
 [2,strip(53,57,7,18.3)],[2,strip(87.5,91.3,7,13.7)],
 [2,strip(181.5,184.8,7.1,11.8)],[2,strip(198,201.6,7.1,13)],
 [2,strip(215.3,219.3,7.1,13)],[2,strip(237,241.5,7.1,13.6)],
 [2,strip(186.4,192,-26,-19.5)],[2,strip(236.4,241,-25.5,-19.5)],
 [2,strip(28.6,34,-39,-15.5)],[2,strip(74,78.5,-39,-14.5)],[2,strip(94,99,-40,-14.8)],
 ...stairs.map(s=>[null,s.pit])
];

// Broad old crowns on the north verge, with spaces at the storefronts and the two yard drives.
// Keep the southern trees and the mapped shelter on their baked points.
export const trees=[
 [17.6,11.9,15.2,'elm'],[25.5,12.7,17.8,'street'],[46.4,11.4,16.9,'elm'],
 [61.1,13.7,14.4,'street'],[77.3,9.9,17.7,'elm'],[84,10.8,12.4,'elm'],
 [96.4,9.7,18.2,'street'],[107.3,11.8,14.6,'elm'],[116,10.4,16.7,'street'],
 [173.8,9.9,15.4,'elm'],[188.7,8.9,17.8,'street'],[207.4,9.8,15.6,'elm'],
 [224.7,9.3,18.3,'street'],[233,9.6,13.8,'elm'],[256,10.5,16.4,'street']
].map(([a,b,h,k])=>[...at(a,b),h,k]);
export const lamps=[31,91,178.5,220.3,260].map(a=>streetLamp(at(a,5.6),Math.atan2(-N[1],-N[0])));
export const things=[
 bench(at(36.8,-22.9),6,'bench_slab'),bench(at(57.5,-22.1),186,'bench_slab'),
 bench(at(83.4,-20.4),6,'bench_slab')
];

// The long slab has one dark shop canopy and widely spaced glazed loggias, not a red pitched roof.
// Both walls use the tile outlines; their detail is packed into the existing wall and trim meshes.
const WALL={
 jub:[...at(52,-44),-778.8,-78.8,-973.8,-59.1],
 jubEnd:[...at(52,-44),-973.8,-59.1,-972.5,-47],
 office:[...at(187,-32),-1031.7,-67.4,-1060.8,-64.6]
};
const roofRail=C('#b5b39f'),shopEdge=C('#3e3a35'),paleStone=C('#d9ceaf');
export function draw(kit){
 for(const s of stairs)s.draw(kit);
 const {S}=kit,{wall}=walls(kit,WALL),J=wall('jub');
 if(J){
  const a=78,b=J.L-.5,m=(a+b)/2,w=b-a;
  J.B(S.trim,m,3.98,1.07,w,.23,2.18,shopEdge);
  J.B(S.met,m,3.75,2.13,w,.38,.16,shopEdge);
  J.B(S.trim,m,24.22,-.27,w,.16,.17,roofRail);
  const n=Math.ceil(w/8);for(let i=0;i<=n;i++)J.B(S.trim,a+w*i/n,23.72,-.27,.15,1.02,.16,roofRail);
  for(const u of[91.8,136.2,175.8])loggiaStack(kit,J,u,3.25,{h0:4.15,fh:3.05,floors:6,depth:.48,color:roofRail,seed:u});
  const E=wall('jubEnd');if(E)loggiaStack(kit,E,E.L*.57,3.8,{h0:4.15,fh:3.05,floors:6,depth:.53,color:roofRail});
 }
 const F=wall('office');if(F){
  renewed(kit,wall,[['office',H72.h,0,null,0,paleStone,0,0]]);
  // The shallow stone ribs pick out the historic building without encroaching on its walk.
  for(const u of[.6,3.95,7.1,10.4,13.65,17,20.2,23.4,26.75,28.5])F.B(S.trim,u,6,.065,.37,9.15,.22,paleStone);
 }
}
