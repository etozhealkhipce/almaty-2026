// Zone republic: Dostyk avenue, piece 9 of 12, from Kazhymukana street (z 3562) to Kamenistaya street (z 3860), 310 m, both sides to the first line of houses and their yard gates.
// Sources, looked at only: KartaView drive 5986601 (26 August 2022), frames along the piece; OpenStreetMap 2026; pages about Dostyk 105 (Premier Alatau hotel, 1974, nine storeys and a three-storey pavilion), 107 (five-storey house of the seventies), 232 (business centre, three storeys), 240 (Dostar, five storeys).
// What the drive does not show: upper floors and courtyards behind the old elm and oak belt; colours and material of the low corner house at Kamenistaya and the small house 232; the rear of 107 and of 240.
// The base look of the stretch is in republic-dostyk.js; this file corrects what the pictures show and adds what was missing. Format: README.md here.
import {C,tools} from './republic-parts.js';
import {streetObjects,roadSign,noStopSign} from './street-kit.js';

// along the avenue: a metres from (674,3562) to (758,3860), e metres east of the middle
const L=Math.hypot(84,298),UX=84/L,UZ=298/L,P=(a,e)=>[674+a*UX+e*UZ,3562+a*UZ-e*UX];
const P5=wall=>({lv:5,kind:3,k:0,sd:.5,wall,h:17,shape:1,roof:'#7d5a4c',plinth:'#7b6c5d'});

export const houses=[
 // 232: the old one-storey house in the yard line east of the avenue, pale plaster under a gable tin roof (seen only through the trees: modest and usual)
 [759.6,3773.6,{lv:1,kind:5,k:13,sd:.42,wall:'#d9d1bf',h:4.2,shape:2,roof:'#6c635a',plinth:'#7d7468',shops:0}],
 // the long brown five-storey house of 107: darker plinth under the shops, as on the frames of 2022
 [704,3799,{lv:5,kind:3,k:0,sd:.8,wall:'#a68f7b',h:17,shape:0,shops:1,plinth:'#6d625a'}],
 // 240, Dostar: five storeys of beige plaster under a brown hipped roof, dark plinth
 [786,3812,P5('#cfbf9f')],
 // the low one-storey office at the corner of Kamenistaya: pale walls, shallow tin roof (no clear frame; usual for the quarter)
 [722.1,3859.9,{lv:1,kind:4,k:4,sd:.5,wall:'#d6cebd',h:4.2,shape:1,roof:'#6f665d',plinth:'#7c7469'}]
];

const BANNERS=[[251.8,-11.6],[256.2,-11.5]];
export function draw(kit){
 const{S,X,Z,here,y,box:B}=kit,{post}=tools(kit);
 // ---- two white vertical banners on slim poles by the parking before 107, as on the frames of August 2022; abstract dark red strokes, no letters
 for(const[a,e]of BANNERS){
  const[wx,wz]=P(a,e);if(!here(wx,wz))continue;const x=wx-X,z=wz-Z,Y=y(wx,wz),NX=UZ,NZ=-UX;
  B(S.met,x,Y+2.3,z,1,0,.085,4.6,.085,C('#9a9d9c'),false);post(x,z,.09);
  B(S.trim,x,Y+2.86,z,NX,NZ,.74,2.62,.035,C('#eeede6'),true);
  const red=C('#8f2f2f'),dark=C('#6f2525');
  for(const g of[-1,1])for(const[dy,wd,col]of[[-1.02,.3,red],[-.7,.38,dark],[-.28,.48,red],[.12,.34,dark],[.52,.52,red],[.94,.42,dark]]){
   const o=g*.024;
   B(S.met,x+UX*o,Y+2.86+dy,z+UZ*o,NX,NZ,wd,.16,.012,col,true);
  }
  B(S.trim,x,Y+4.2,z,NX,NZ,.8,.06,.09,C('#c9c9c4'),true);
 }
 // ---- signs of the crossing at Kamenistaya and the no-stopping sign before it (frames along the drive)
 const place=streetObjects(kit,(t,c)=>P(t,c),[UX,UZ]);
 const put=(a,e,fn,o)=>{const q=place(a,e);if(q)fn(q,o)};
 put(303.2,-7.4,roadSign,{kind:'cross',g:-1});
 put(303.2,7.4,roadSign,{kind:'cross',g:-1});
 put(292.5,-7.2,noStopSign,{g:-1});
}
