// Zone almaly, Kozhamkulov street 165 at Kazybek bi: a tower of orange brick with white bent loggias on its corners. Outline and 12 storeys: OpenStreetMap; looks from KartaView of 24 and 28 March 2022 (drives 4904953/40-42, 4980969/9-10), only looked at.
// Counted: 12 rows of loggias, a storey without windows over them. Seen: the east side and the two corners beside it. The west side and its corners stand on no picture: they repeat the seen ones. Tools: tall-kit.js.
import {C,frame,rect,vol,pen,r2} from './tall-kit.js';
const W=frame([-3040.05,452.35],[-3020.85,449.55],20.6),BRICK='#b98a61',WHITE='#dcdcda',{A,B}=W,LEG=4.6,H=37;
const four=P=>[...P,...P.map(([a,b])=>[a,-b]).reverse(),...P.map(([a,b])=>[-a,-b]),...P.map(([a,b])=>[-a,b]).reverse()];
/** the front of a loggia in the south-east corner from the east side to the south one: s 0…1 along the cut corner; first hollow, then a belly */
const bend=s=>{const o=.35+1.05*Math.max(0,Math.sin((s-.3)*Math.PI/.7))-.25*Math.max(0,Math.sin(s*Math.PI/.3));return[A-LEG*s+o*.7,B-LEG*(1-s)+o*.7]};
const back=([a,b],q=.3)=>[a-q,b-q],BAY=[[A-.9,B-LEG-.5],back(bend(0),.05),back(bend(.35),.35),back(bend(.7)),back(bend(1),.05),[A-LEG-.5,B-.9]],turn=(P,i,j)=>P.map(([a,b])=>[a*i,b*j]);
export const houses=[[-3031.95,440.75,{gone:true}]];
export const build=[// the brick body: on the long sides a middle part that stands out with two windows a storey, a narrow window on each side of it
 vol(W,four([[A,3.6],[A,B-LEG],[A-LEG,B],[3.55,B]]),H,12,0,BRICK,{sd:.2,far:{k:0,lv:12,h:39,wall:BRICK}}),
 vol(W,rect(-A-.4,A+.4,-3.6,3.6),H,12,0,BRICK,{sd:.2}),vol(W,rect(-A-.22,A+.22,-3.42,3.42),H+3.2,12,4,BRICK),vol(W,rect(-A+.1,A-.1,-B+LEG,B-LEG),H+2.3,12,4,BRICK),
 ...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([i,j])=>vol(W,turn(BAY,i,j),H,12,12,WHITE,{sd:.3}))];
const PALE=C(WHITE),ORANGE=C(BRICK).map(v=>v*.95),ROOM=[.075,.085,.09];
export function draw(kit){const K=pen(kit,W);if(!K)return;const{S,Q,dir}=K,N=6,fh=(H-1)/12;
 for(const[i,j]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const P=Array.from({length:N+1},(_,k)=>bend(k/N)).map(([a,b])=>[a*i,b*j]),O=P.map(([a,b])=>[a+.16*i,b+.16*j]);
  for(let k=0;k<N;k++){const a=O[k],b=O[k+1],x=b[1]-a[1],z=a[0]-b[0],g0=x*i+z*j>0?1:-1,m=dir(x*g0,z*g0),up=(h0,h1,c,q=O)=>Q(S.trim,[[...q[k],h0],[...q[k+1],h0],[...q[k+1],h1],[...q[k],h1]],m,c);
   for(let l=0;l<12;l++){const y=.7+l*fh;up(y-.25,y+.95,PALE);Q(S.trim,[[...P[k],y-.25],[...P[k+1],y-.25],[...b,y-.25],[...a,y-.25]],[0,-1,0],PALE.map(v=>v*.6));
    // the glazing behind the parapet: white frames, every flat has glass of its own
    const g=.7+.7*K.hash(W.c[0]+i*9+k*3,W.c[1]+j*7+l*5,96),v=(q,h)=>K.p(q[0]-.05*i,q[1]-.05*j,h);S.gl.quad(v(a,y+.95),v(b,y+.95),v(b,y+fh-.25),v(a,y+fh-.25),m,[0,0,1,0,1,1,0,1],ROOM.map(q=>q*g))}
   up(H-.6,H+2.3,ORANGE);Q(S.trim,[[...a,H+2.3],[...b,H+2.3],[a[0]-3*i,a[1]-3*j,H+2.3],[a[0]-3*i,a[1]-3*j,H+2.3]],[0,1,0],[.2,.19,.18])}}
 // a dark edge of tin on the walls of the top storey, the door to the street side under a flat roof
 for(const s of[1,3]){const F=K.side(s,A);F.B(S.met,-3.75,3.75,H+3.1,H+3.35,.55,[.16,.13,.11],false)}
 const F=K.side(0,B);F.R(S.met,-.9,.9,.1,2.6,.06,[.09,.06,.05]);F.B(S.trim,-1.6,1.6,2.8,3,1.5,[.4,.39,.37])}
