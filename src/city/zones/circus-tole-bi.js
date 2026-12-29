// Zone circus, Baitursynov street 100 at Tole bi: the main house of the Technological University, 12 storeys (OpenStreetMap). Looks from KartaView of 1 May 2023 (drive 7187977/57-62), only looked at.
// Seen: the north side from the roof down to about the third storey, 24 bays, every bay a window over a blue panel between white ribs, every second panel stands out like a hood; the west end, blind and white with one blue strip.
// On no picture: the two lowest storeys, the south side and the east end. The south side keeps the plain bands, the east end repeats the west one. The letters on the roof are left out. Tools: tall-kit.js.
import {C,frame,rect,plain,vol,pen,OUT} from './tall-kit.js';
const W=frame([-2122.05,684],[-2194.9,691.15],19.1),WHITE='#e4e6e9',H=38.9,N=24,{A,B}=W;
export const houses=[[-2157.53,697.05,{gone:true}],// the red house of three storeys before it, on the same pictures
 [-2187.22,664.73,{lv:3,kind:4,k:0,sd:.5,wall:'#d2623e',h:12.4,shape:0}]];
// far away white ribs and blue panels melt into a pale blue: that is the wall of the plain volume
export const build=[vol(W,rect(-A,A,-B,B),H,12,12,'#a4c4d6',{sd:.3,far:{k:12,lv:12,h:39,wall:'#a4c4d6'}}),...[[-A-OUT,-A+1],[A-1,A+OUT]].map(([a,b])=>vol(W,plain(a,b,-B+.3,B-.3),H+.6,12,4,WHITE))];
const PALE=C(WHITE),BLUE=C('#3b8fb8'),HOOD=C('#2f7fa8');
export function draw(kit){const K=pen(kit,W);if(!K)return;const{S,Q,dir}=K,fh=(H-1)/12,F=K.side(0,B),bw=(2*A-.9)/N,x=k=>-A+.45+k*bw;
 for(let k=0;k<=N;k++)F.B(S.trim,Math.max(-A,x(k)-.48),Math.min(A,x(k)+.48),.6,H,.4,PALE,false);
 for(let k=0;k<N;k++)for(let l=1;l<12;l++){const y=.7+l*fh,a=x(k)+.48,b=x(k+1)-.48;if(l%2)F.R(S.trim,a,b,y-.52,y+.9,.26,BLUE);else{F.R(S.trim,a,b,y-.52,y+.3,.24,PALE);const p=(u,h,o)=>[u,B+o,h];Q(S.trim,[p(a,y+.05,.55),p(b,y+.05,.55),p(b,y+.9,.2),p(a,y+.9,.2)],dir(0,.9,.4),BLUE);Q(S.trim,[p(a,y+.05,.55),p(b,y+.05,.55),p(b,y+.05,.2),p(a,y+.05,.2)],[0,-1,0],HOOD)}}
 F.B(S.trim,-A-.1,A+.1,H-.75,H+.75,.46,PALE,false);
 for(const[i,g]of[[1,-1],[3,1]]){const E=K.side(i,A);E.R(S.trim,-B,B,.1,H+.7,.2,PALE);E.R(S.trim,...(g<0?[-B+1.1,-B+2]:[B-2,B-1.1]),6,H-.9,.23,BLUE);E.B(S.met,-B-.1,B+.1,H+.55,H+.8,.3,[.3,.31,.32],false)}
 // the mast on the roof
 for(const[a,b]of[[-.5,-.3],[.5,-.3],[0,.55]])K.box(S.met,a-4,b-2,.09,.09,H,H+7.5,[.42,.43,.44]);for(let k=1;k<7;k++)K.box(S.met,-4,-2,1.1,.9,H+k*1.1,H+k*1.1+.05,[.42,.43,.44])}
