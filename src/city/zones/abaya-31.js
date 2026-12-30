// Zone mikro: Abai avenue between Vinogradova and Yassaui, 260 m, both sides, to the first line of houses and their drives.
// Outlines, addresses and storeys: OpenStreetMap (December 2026). Looks, only looked at: KartaView drive 7627673 (3 August 2023), Esri World Imagery for roofs,
// trees and the construction site (undated, newer than the drive). Written by a = metres west of Vinogradova along the avenue, b = metres north of it (b > 0 is the right side going west).
// What the photographs show: on the north side a wide concrete walk behind the kerb, a coloured construction hoarding on a concrete plinth from about a = 38 to a = 246, old trees and low houses behind it,
// then the hoarding of the construction site; on the south side a dark teal sheet fence in front of private houses, a green boulevard strip with young trees, and an aryk with saplings in the median.
// The old trees of the tile rule (rows on the median and on both walks) were wrong here: they are cleared and replaced by the trees of the pictures. The houses hidden by fences and crowns are given ordinary looks.
import {sheet} from '../plots-draw.js';import {BIT} from '../../bits.js';
const O=[-9520,4741],L=Math.hypot(250,73),U=[-250/L,73/L],N=[-U[1],U[0]];
const r2=p=>p.map(v=>+v.toFixed(2));
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const strip=(a0,a1,b0,b1)=>[at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)];
const HEAD=(u,n)=>(Math.atan2(u*U[0]+n*N[0],-u*U[1]-n*N[1])*180/Math.PI+360)%360;
const C=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);

// ---------------------------------------------------------------- the ground
/** north edge of the carriageway in metres from the axis: the road drifts north towards Yassaui */
const K=[[-15,14],[0,14],[40,15],[60,15],[90,16],[140,17],[180,18],[220,18],[240,20],[246,20.5]];
const kerb=a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
/** the line of the hoarding on the north side: wider walk before the hoarding starts, then 6.6 m from the kerb */
const fenceN=a=>kerb(a)+(a<38?6.6+.9*(1-Math.max(0,a)/38):6.6);
const SF=-26.5;
/** concrete walk from the kerb to the fence, with a metre of weeds before the fence */
const WALK=[];for(let a=-15;a<=246;a+=10)WALK.push([a,kerb(a)+.35]);
for(let a=246;a>=-15;a-=10)WALK.push([a,fenceN(a)-1.35]);
export const inlay=[[2,WALK.map(([a,b])=>at(a,b))]];const MED=(a0,a1)=>strip(a0,a1,1.8,8.8);
export const clear=[MED(-15,252),
 // the north walk and the ground behind the hoarding, where the old trees of the rule stood in the way
 [...Array.from({length:27},(_,i)=>{const a=-15+i*10;return at(a,kerb(a)+.3)}),...Array.from({length:27},(_,i)=>{const a=246-i*10;return at(a,27)})],
 strip(38,246,27,39),
 // the south boulevard and the line of its fence
 strip(-15,255,-30,-5.5)];

// ---------------------------------------------------------------- houses: private houses with their own look, so no invented plot grows round them
const H=(lv,wall,roof,o={})=>({lv,kind:0,k:13,sd:.4,wall,shape:1,roof,h:lv===1?4.4:7.0,...o});
export const houses=[
 // north side, behind the hoarding and in the yards
 [...at(18.3,54.1),H(1,'#4f7b78','#9c9686',{shape:2,h:4.4,plinth:'#5c5750'})],        // 5, teal bungalow, pale sheet roof
 [...at(43.3,56.8),H(2,'#d6c4a2','#5d4638',{shape:1,h:6.8})],                          // 7, cream house, steep brown hip
 [...at(77.8,63.1),H(1,'#c9bda3','#77736c',{shape:2})],                                 // 127
 [...at(97.4,48.8),H(2,'#d2c2a4','#8a4a3a',{shape:1,h:7.0})],                          // unnamed, two storeys
 [...at(98.9,69.3),H(1,'#bfae94','#6f6a63',{shape:2})],                                // 9
 [...at(119.4,59.0),H(1,'#cdbfa6','#7c4a3e',{shape:1})],                               // 11А
 [...at(131.3,74.4),H(1,'#c7b79d','#77787a',{shape:2})],                               // 11
 [...at(279.3,81.7),H(1,'#cbbfa8','#7a5548',{shape:1})],                               // 132, at Yassaui
 [...at(-13.2,55),H(1,'#c9bca6','#7d4a3c',{shape:1})],[...at(-12.3,93.1),H(1,'#c4b69e','#77736c',{shape:2})],
 [...at(-0.5,86.3),H(1,'#cbbda4','#7a5145',{shape:1})],[...at(17.9,87.0),H(1,'#c6b79d','#6f6a62',{shape:2})],
 // south side, in the yards behind the teal fence
 [...at(17.7,-47.2),H(2,'#cdbfa6','#8a4a3e',{shape:1,h:7.0})],
 [...at(15.0,-83.5),H(2,'#c4b294','#6e6a62',{shape:1,h:7.0})],
 [...at(22.2,-61.9),H(1,'#bfb09a','#7a5145',{shape:2})],
 [...at(41.0,-88.2),H(1,'#c8b99e','#77736c',{shape:2})],
 [...at(74.7,-51.9),H(1,'#d4cdbc','#a56a58',{shape:1,h:4.8})],                         // 141, pale house, terracotta hip
 [...at(76.3,-70.4),H(1,'#c9bda6','#6b6258',{shape:2})],
 [...at(76.4,-87.4),H(1,'#c2b398','#7b4a3c',{shape:1})],
 [...at(101.0,-66.1),H(2,'#cfc4ae','#6f6d68',{shape:1,h:7.0})],
 [...at(105.5,-88.4),H(1,'#c6b79e','#8a5040',{shape:2})],
 [...at(110.6,-52.2),H(2,'#d0c4ad','#7a5548',{shape:1,h:7.0})],                        // 128
 [...at(127.2,-85.2),H(1,'#c8b9a0','#77736c',{shape:2})],
 [...at(140.5,-84.4),H(1,'#c2b29a','#8a4a3a',{shape:1})],
 [...at(156.7,-45.8),H(2,'#cdbfa6','#6f6a62',{shape:1,h:7.0})],                        // 9Б
 [...at(159.1,-82.9),H(2,'#c9bca4','#7d4a3c',{shape:1,h:7.0})],
 [...at(183.9,-76.1),H(1,'#cbbda2','#77736c',{shape:2})],
 [...at(202.4,-80.0),H(1,'#c4b49b','#8a5040',{shape:1})],
 [...at(216.8,-65.5),H(1,'#cdbfa6','#6f6a62',{shape:2})],
 [...at(248.0,-71.1),H(1,'#c8b9a0','#7a5145',{shape:1})]];
/** a grey shed behind the hoarding, seen above the panels on the picture of 63 m */
export const build=[{ring:strip(60,65,26.8,30.8).flat(),kind:7,lv:1,h:3.2,k:15,sd:.2,wall:'#8d9294',shape:0,roof:'#77736c'}];

// ---------------------------------------------------------------- fences: the coloured hoarding of the construction site and the teal fence of the south plots
const GATE=[[17,21.5],[39.5,43],[75,78.5],[99,102.5],[128,131.5],[156,159.5],[181,184.5],[206,209.5],[219,222.5],[244,247.5]];
const NSEG=[[-12,4,'sheet'],[4,7,'gate'],[7,18,'sheet'],[18,21.5,'gate'],[21.5,38,'sheet']];
const NSEG2=[];
function push(a0,a1,what){if(a1-a0>.2)NSEG2.push([a0,a1,what])}
{let a=-12;for(const[a0,a1]of GATE){push(a,a0,'sheet');push(a0,a1,'gate');a=a1}push(a,250,'sheet')}
const HOARD=[];
{let a=38;while(a<246){const b=Math.min(246,a+3);HOARD.push([a,b,'panel']);a=b}}
export const fences=[
 ...NSEG.filter(([, ,w])=>w==='sheet').map(([a0,a1])=>({kind:5,h:2.1,P:[at(a0,fenceN(a0)),at(a1,fenceN(a1))]})),
 ...HOARD.map(([a0,a1])=>({kind:5,h:2.25,P:[at(a0,fenceN(a0)),at(a1,fenceN(a1))]})),
 ...NSEG2.filter(([, ,w])=>w==='sheet').map(([a0,a1])=>({kind:5,h:2.0,P:[at(a0,SF),at(a1,SF)]}))];

// ---------------------------------------------------------------- trees: saplings in the median, big crowns behind the fences, young ones on the south strip
const MEDA=[[6,3.2],[14,4.0],[23,2.8],[31,3.8],[41,4.4],[64,3.0],[72,4.2],[85,3.4],[97,2.9],[108,4.1],[130,3.6],[142,4.3],[153,3.1],[167,3.9],[178,4.5],[196,3.0],[207,3.7],[218,4.2],[228,3.3],[241,4.0]];
const medB=a=>Math.min(7.0,3.6+.015*a);
const NBIG=[[44,4.2,11.5,'elm'],[51,5.4,9.2,'oak'],[58,2.8,12.8,'elm'],[66,4.8,13.5,'street'],[74,5.2,10.4,'elm'],[82,3.2,9.6,'oak'],[95,4.6,12.2,'elm'],[104,2.9,11.0,'elm'],[112,5.4,13.8,'street'],[121,3.4,10.2,'elm'],[131,5.0,9.4,'oak'],[141,2.8,12.5,'elm'],[151,5.2,11.6,'street'],[162,3.4,13.2,'elm'],[177,4.2,10.8,'elm'],[184,3.2,12.6,'elm'],[195,5.0,11.4,'oak'],[206,2.9,13.8,'elm'],[217,4.8,12.2,'street'],[228,3.2,11.0,'elm'],[238,5.2,12.8,'elm'],[243,3.6,9.6,'oak']];
const SBIG=[[6,4,12,'elm'],[20,7,9.5,'oak'],[33,3.5,11.2,'elm'],[47,8,13.4,'street'],[59,4.5,10.4,'elm'],[72,6,14.2,'street'],[86,3.8,9.2,'oak'],[99,7.5,12.6,'elm'],[114,4,11.4,'elm'],[127,8.5,13.8,'street'],[140,4.2,10.2,'elm'],[153,6.5,12.8,'elm'],[168,3.8,9.4,'oak'],[180,7.2,11.8,'elm'],[194,4.4,13.6,'street'],[207,6.8,10.6,'elm'],[221,4,12.4,'elm'],[234,7.5,11.2,'oak'],[247,4.5,13,'elm']];
const SSMALL=[[12,-9.7,4.2,'elm'],[28,-13.5,5.0,'elm'],[44,-19.4,3.8,'elm'],[62,-9.9,4.6,'elm'],[79,-13.5,5.4,'elm'],[93,-19.6,3.6,'elm'],[110,-9.7,4.8,'elm'],[126,-13.7,4.2,'elm'],[143,-19.4,5.2,'elm'],[160,-9.9,3.8,'elm'],[176,-13.5,4.4,'elm'],[192,-19.6,5.0,'elm'],[208,-9.7,3.6,'elm'],[224,-13.5,4.6,'elm'],[240,-19.4,4.0,'elm']];
export const trees=[
 ...MEDA.map(([a,h])=>[...at(a,medB(a)),h,'elm']),
 ...[[10,medB(10)-.8,1.5],[47,medB(47)+.8,1.3],[90,medB(90)-.7,1.6],[124,medB(124)+.7,1.2],[171,medB(171)-.8,1.5],[211,medB(211)+.7,1.4]].map(([a,b,h])=>[...at(a,b),h,4]),
 ...NBIG.map(([a,o,h,k])=>[...at(a,fenceN(a)+o),h,k]),
 ...SBIG.map(([a,o,h,k])=>[...at(a,SF-o),h,k]),
 ...SSMALL.map(([a,b,h,k])=>[...at(a,b),h,k])];

// ---------------------------------------------------------------- lamps: the poles of the map, on the median and along both kerbs
const LAMPS=[[-9,3],[12,15],[24,-8],[56,3],[76,16],[88,-7],[119,4],[140,18],[152,-6],[184,5],[187,19],[215,-6],[222,19],[235,-6],[246,25],[250,-17],[256,41],[266,-26],[266,-43],[271,34],[274,-7],[288,21]];
export const lamps=LAMPS.map(([a,b])=>{const g=b<0?1:-1;return[...at(a,b),+Math.atan2(N[1]*g,N[0]*g).toFixed(3),1]});

// ---------------------------------------------------------------- things
export const things=[[...at(255,22.5),HEAD(0,-1),'cabinet']];

// ---------------------------------------------------------------- the picture
const CONC=C('#b7b1a2'),POST=C('#6f7372'),RUST=C('#6d4636'),WHITE=C('#e6e4dc'),DARK=[.07,.075,.08];
const HPAL=['#8fb9d4','#e6d06a','#9bc97a','#e8e2cc','#b6b9b4','#8fb9d4','#e6d06a','#6f7476','#9bc97a','#e8e2cc','#8fb9d4','#b6b9b4'];
const SPAL=['#2f5751','#35605a','#2c504b','#3a645d','#2f5751','#49615c'];
export function draw(kit){
 const{S,X,Z,y,here,box:B,rod}=kit;
 /** a run of sheet panels along a line: plinth, sheet on both faces, posts, optional gates */
 const run=(a0,a1,bf,kind)=>{
  const len=Math.hypot(at(a1,bf(a1))[0]-at(a0,bf(a0))[0],at(a1,bf(a1))[1]-at(a0,bf(a0))[1]),n=Math.max(1,Math.round(len/(kind==='gate'?2.4:3.0))),d=(a1-a0)/n;
  for(let i=0;i<n;i++){
   const u=a0+d*i,v=a0+d*(i+1),p=at(u,bf(u)),q=at(v,bf(v)),mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2;if(!here(mx,mz))continue;
   const tx=q[0]-p[0],tz=q[1]-p[1],l=Math.hypot(tx,tz);
   const ex=tx/l,ez=tz/l,nx2=-ez,nz2=ex;
   const ya=y(...p),yb=y(...q),lo=Math.min(ya,yb);
   const isGate=kind==='gate';
   const H=isGate?2.1:kind==='hoard'?2.25:2.05;
   if(kind==='hoard'||kind==='north')B(S.trim,mx-X,lo+.24,mz-Z,ex,ez,l+.02,.48,.4,CONC,true);
   else if(kind==='south')B(S.trim,mx-X,lo+.17,mz-Z,ex,ez,l+.02,.34,.36,CONC,true);
   const seed=(Math.round(mx*3)+Math.round(mz*5))%97/97;
   let col;
   if(kind==='hoard'){col=C(HPAL[(Math.round((u-38)/3)*7+3)%HPAL.length]);col=col.map(v=>v*(.9+.16*seed))}
   else if(kind==='south'){col=isGate?C('#474d4c'):C(SPAL[(Math.round((u+12)/3)*5+1)%SPAL.length]);col=col.map(v=>v*(.88+.2*seed))}
   else{col=isGate?C('#5a5f5e'):C(['#8fb9d4','#dedbd0','#b6b9b4','#8fb9d4','#d9d6c8'][Math.round((u+12)/3)%5]);col=col.map(v=>v*(.9+.16*seed))}
   const bit=isGate?BIT.gate:BIT.sheet,foot=kind==='south'?.34:.46;
   sheet(S.bits,p[0]-X+nx2*.04,p[1]-Z+nz2*.04,q[0]-X+nx2*.04,q[1]-Z+nz2*.04,ya+foot,yb+foot,H-foot,[nx2,nz2],col,bit,seed);
   sheet(S.bits,p[0]-X-nx2*.04,p[1]-Z-nz2*.04,q[0]-X-nx2*.04,q[1]-Z-nz2*.04,ya+foot,yb+foot,H-foot,[-nx2,-nz2],col.map(v=>v*.82),bit,seed);
   if(!isGate){B(S.met,p[0]-X,lo+H/2,p[1]-Z,ex,ez,.11,H+.12,.12,POST,true)}
   else{B(S.met,p[0]-X,lo+1.05,p[1]-Z,ex,ez,.14,2.15,.16,C('#3a3f3e'),true)}
  }
 };
 // the north fence before the hoarding, then the coloured hoarding, then the south fence
 for(const[a0,a1,w]of NSEG)run(a0,a1,fenceN,w==='gate'?'gate':'north');
 for(const[a0,a1,w]of HOARD)run(a0,a1,fenceN,w==='gate'?'gate':'hoard');
 for(const[a0,a1,w]of NSEG2)run(a0,a1,()=>SF,w==='gate'?'gate':'south');
 // ---- the rust-brown portal frame behind the hoarding (seen at 63 m), its legs and long beam
 {const a0=70,a1=78,b=30.5,c=RUST,ya=y(...at(a0,b)),yb=y(...at(a1,b)),top=Math.max(ya,yb)+7.4;
  for(const a of[a0,a1]){const p=at(a,b);if(!here(...p))continue;rod(S.met,[p[0]-X,y(...p)-.2,p[1]-Z],[p[0]-X,top,p[1]-Z],.16,c);rod(S.met,[p[0]-X-1.1,y(...p)+3.4,p[1]-Z+.5],[p[0]-X+1.1,y(...p)+3.4,p[1]-Z-.5],.07,c)}
  const p=at(a0,b),q=at(a1,b);if(here(...p))rod(S.met,[p[0]-X,top-.15,p[1]-Z],[q[0]-X,top-.15,q[1]-Z],.17,c)}
 // ---- the white direction sign on two posts above the hoarding at about 154 m
 {const a=154,b=fenceN(a)+3.2,p=at(a,b),Y=y(...p)+4.1;if(here(...p)){
   for(const o of[-1.4,1.4]){const q=at(a+o/2.5,b);rod(S.met,[q[0]-X,y(...q)-.2,q[1]-Z],[q[0]-X,Y+2.0,q[1]-Z],.07,POST)}
   B(S.met,p[0]-X,Y+1.0,p[1]-Z,U[0],U[1],3.5,1.9,.08,WHITE,true);
   for(let i=0;i<3;i++)B(S.met,p[0]-X+.0,Y+1.45-i*.42,p[1]-Z,U[0],U[1],2.3-i*.25,.09,.03,DARK,true);
  }}
}
