// Zone centre, Baishev street 28 (Oscar): three towers of 12 storeys round a yard, white with yellow and grey panels between the windows and grey loggias over a dark row of shops. Outlines and storeys: OpenStreetMap; looks from KartaView of 26 August 2022 (drive 5986601/106-115)
// for the street side and from two photographs of the yard on korter.kz (no date, the houses were finished in 2021), all only looked at. Counted: 11 rows of loggias over the shops, a blind storey on top. The narrow ends stand on no picture near by: plain, with one column of windows. Tools: tall-kit.js.
import {C,frame,rect,plain,vol,pen,OUT} from './tall-kit.js';
const WHITE='#e6e5e1',YELLOW='#ecc42f',GREY='#666a72',LOG='#9b9da2',DARK='#3b4049',H=37,T=38.9;
/** a side as columns from left to right: Y yellow, G grey, B balconies that stand out, L loggias, . a white pier; the numbers are metres and are stretched to the length of the side */
const STREET=[['.',1.4],['Y',1.6],['.',.9],['B',2.9],['.',.9],['G',1.6],['.',1.1],['Y',1.6],['.',1.1],['G',1.6],['.',.9],['B',2.9],['.',.9],['Y',1.6],['.',1.4]],YARD=[['.',1.5],['Y',1.7],['.',.8],['L',2.9],['.',1.6],['Y',1.7],['.',1.2],['L',3.1],['L',3.1],['.',1.2],['Y',1.7],['.',1.6],['L',2.9],['.',.8],['Y',1.7],['.',1.5]],END=[['.',4],['Y',1.6],['.',5.4],['G',1.6],['.',4]];
const lay=(P,L)=>{const k=L/P.reduce((a,q)=>a+q[1],0),o=[];let u=-L/2;for(const[t,l]of P){if(t!=='.')o.push([t,u,u+l*k]);u+=l*k}return o};
/** front = the street; [frame, sides front, right, back, left] */
const D=[[frame([379.5,-1046.1],[382.45,-1008.6],17),[[...STREET,...STREET],END,[...YARD,...YARD.slice(0,8)],END]],[frame([376.8,-1076.15],[379.35,-1048.4],17.3),[STREET,END,YARD,END]]];
const COL={Y:YELLOW,G:GREY},far=(w,i)=>i%2?w.A:w.B,on=(w,i,u0,u1,o)=>{const d=far(w,i);return[rect(u0,u1,d-1,d+o),rect(d-1,d+o,-u1,-u0),rect(-u1,-u0,-d-o,1-d),rect(-d-o,1-d,u0,u1)][i]};
export const houses=[[389.58,-1027.9,{gone:true}],[386.65,-1063.05,{gone:true}],// the two houses of the yard behind, as the yard picture shows them: the general look of a new house with the same colours
 [433.45,-1026.88,{lv:12,kind:3,k:11,sd:.2,wall:'#f0efeb',h:38.9,shape:0}],[437,-1066,{lv:12,kind:3,k:11,sd:.2,wall:'#f0efeb',h:38.9,shape:0}]];
export const build=D.flatMap(([w,S])=>[vol(w,plain(-w.A,w.A,-w.B,w.B),T,12,4,WHITE,{far:{k:0,lv:12,h:39,wall:'#d6d2ba'}}),vol(w,rect(-w.A-.3,w.A+.3,-w.B-.3,w.B+.3),3.8,1,3,DARK,{sd:.4}),
 ...S.flatMap((P,i)=>lay(P,2*far(w,(i+1)%2)).filter(q=>q[0]!=='B').map(([t,u0,u1])=>t==='L'?vol(w,on(w,i,u0,u1,OUT),H,12,12,LOG,{sd:.3}):vol(w,on(w,i,(u0+u1)/2-1.35,(u0+u1)/2+1.35,OUT),H,12,0,COL[t])))]);
const PALE=C(WHITE).map(v=>v*.97),IRON=[.05,.052,.058],DEEP=C('#54575e'),SLAB=C('#b9bbbe'),ROOM=[.06,.068,.075];
export function draw(kit){for(const[w,P]of D){const K=pen(kit,w);if(!K)continue;const{S}=K,fh=(H-1)/12,fl=l=>.7+l*fh;
 P.forEach((Q,i)=>{const F=K.side(i,far(w,i)),L=lay(Q,2*far(w,(i+1)%2));for(const[t,u0,u1]of L){const m=(u0+u1)/2,W=(u1-u0)/2;
  if(COL[t]){for(const g of[-1,1])F.R(S.trim,Math.min(m+g*W,m+g*1.37),Math.max(m+g*W,m+g*1.37),3.8,H+.1,.2,PALE);F.R(S.trim,m-1.37,m+1.37,H-.75,T,.21,PALE)}
  else if(t==='L'){/* a deep loggia: dark back wall, slab, railing */F.R(S.trim,u0,u1,H-.7,T-.2,.2,DEEP);for(let l=1;l<12;l++){F.B(S.trim,u0,u1,fl(l)-.2,fl(l)-.02,.5,SLAB,false,false);F.rail(u0,u1,fl(l),.48,IRON,false)}}
  else/* a balcony that stands out, two flats deep in the wall behind it */for(let l=1;l<12;l++){const y=fl(l);F.G(u0+.25,u0+1.2,y+.05,y+2.3,.05,ROOM);F.G(u0+1.2,u1-.3,y+.85,y+2.3,.05,ROOM);F.B(S.trim,u0,u1,y-.2,y-.02,1.15,SLAB,false);F.rail(u0,u1,y,1.12,IRON)}}
  // the shops: glass between dark piers, a plain band over them
  const A=far(w,(i+1)%2);if(i===0)for(let k=0,n=Math.round(2*A/4.2);k<n;k++){const u=-A+(k+.5)*2*A/n;F.G(u-1.45,u,.35,2.75,.36,ROOM);F.G(u,u+1.45,.35,2.75,.36,ROOM)}});
 // the dark edge round the roof and the head of the lifts
 for(let i=0;i<4;i++){const A=far(w,(i+1)%2);K.side(i,far(w,i)).B(S.met,-A-.1,A+.1,T-.05,T+.3,.12,[.1,.105,.115],false)}K.box(S.trim,0,0,6,4.4,T,T+2.6,DEEP)}}
