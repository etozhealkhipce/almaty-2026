// Zone almaly, Makatayev street 131 k1 at Muratbaev street (Atlant): a slab of 13 storeys, white on top, pale grey in the middle, blue-grey below, with white ledges between. Outlines: OpenStreetMap. Storeys: the map says 16, on the photograph of the long side there are 13 rows of windows (3 blue, 7 grey, 3 white).
// Looks from KartaView of 2 to 5 September and 21 October 2022 (drives 6030169, 6019033, 6248825) and photographs on korter.kz (no date; one from above not later than November 2019), only looked at. The two slabs beside it are of the same estate, look the same and hide k1 from Makatayev street, so they are described too. Tools: tall-kit.js.
import {C,frame,rect,plain,vol,pen,OUT} from './tall-kit.js';
const WHITE='#e8e5df',GREY='#c6c1b9',BLUE='#506d78',H=40,fh=3;
const D=[{m:[-2857.28,-430.88],w:frame([-2868.8,-459.6],[-2864.4,-400.75],18.7),main:1},{m:[-2803.78,-434.3],w:frame([-2815.7,-465.25],[-2809.55,-401.65],17.8)},{m:[-2833.97,-471.48],w:frame([-2821.45,-480.8],[-2847.6,-479.1],17)}];
/** outline of a slab, q metres outside: on each long side two broad parts of six windows with a recess between them and at the ends; the short one has one part */
const slab=({w},q)=>{const A=w.A+q,B=w.B+q,s=1.1,X=w.A>20?[[-w.A+3.7,-3.4],[3.4,w.A-3.7]]:[[-w.A+3.4,w.A-3.4]],f=[[-A,B-s],...X.flatMap(([a,b],i)=>[[a-q,B-s],[a-q,B],[b+q,B],[b+q,B-s],...i===0&&X.length>1?[[0,B-s]]:[]]),[A,B-s]];return[...f,...f.map(([a,b])=>[-a,-b])]};
export const houses=D.map(d=>[...d.m,{gone:true}]);
export const build=D.flatMap(d=>{const{w}=d,e=OUT*2;return[vol(w,slab(d,0),H,13,0,WHITE,{far:{k:0,lv:13,h:H,wall:'#c8c6c2'}}),vol(w,slab(d,OUT),10*fh+1,10,0,GREY),vol(w,slab(d,e),3*fh+1,3,0,BLUE),
 // the ends: a white strip with two windows a storey between blind walls, the blue is one storey higher there
 ...[-1,1].flatMap(g=>{const z=(o)=>g<0?[-w.A-o,-w.A+1]:[w.A-1,w.A+o],b=w.B-1.1;return[vol(w,[[z(.6)[0],3.4],[z(.6)[1],3.4],...(g>0?[[z(.6)[1],.7]]:[]),[z(.6)[1],-2],[z(.6)[0],-2],...(g<0?[[z(.6)[0],.7]]:[])],H+.2,13,0,WHITE),...[[3.4,b],[-b,-2]].flatMap(([b0,b1])=>[vol(w,rect(...z(.14),b0,b1),H-.3,13,4,WHITE),vol(w,rect(...z(.3),b0,b1),10*fh+1,10,4,GREY),vol(w,rect(...z(.46),b0,b1),4*fh+1,4,4,BLUE)])]})]});
const PALE=C(WHITE),ROOM=[.1,.108,.115],TIN=[.12,.27,.36],BL=C(BLUE);
export function draw(kit){for(const d of D){const{w}=d,K=pen(kit,w);if(!K)continue;const{S}=K,X=w.A>20?[[-w.A+3.7,-3.4],[3.4,w.A-3.7]]:[[-w.A+3.4,w.A-3.4]];
 for(const i of[0,2]){const F=K.side(i,w.B);for(const[a0,b0]of X){const[a,b]=i?[-b0,-a0]:[a0,b0];
   // white ledges over the blue and over the grey part, the cornice
   for(const[h,o,t]of[[10,.62,.45],[31,.44,.45],[H-.25,.35,.6]])F.B(S.trim,a-.3,b+.3,h,h+t,o,PALE,h<30);
   // the glazed loggias at both ends of a broad part: three panes side by side in a pale surround
   for(const u of[a+2.05,b-2.05])for(let l=0;l<13;l++){const y=.7+l*fh,o=l<3?.35:l<10?.19:.03;F.R(S.trim,u-1.55,u+1.55,y+.62,y+2.6,o,PALE);for(const k of[-1,0,1])F.G(u+k*.94-.47,u+k*.94+.47,y+.75,y+2.45,o+.03,ROOM)}}
  const R=K.side(i,w.B-1.1);if(X.length>1)R.R(S.met,-.12,.12,.5,H,.5,[.16,.17,.18])
  // entrances under roofs of blue tin
  if(i===0||!d.main)for(const[a,b]of X){const u=(i?-1:1)*(a+b)/2;F.R(S.met,u-1.9,u-.7,.1,2.5,.36,[.05,.13,.2]);F.B(S.met,u-2.6,u,2.75,2.95,1.9,TIN)}}
 // blind walls of the ends without the seams of the plain style
 for(const[i,g]of[[1,1],[3,-1]]){const F=K.side(i,w.A),b=w.B-1.1;for(const[u0,u1]of g>0?[[-b,-3.4],[2,b]]:[[3.4,b],[-b,-2]]){F.R(S.trim,u0,u1,31,H-.3,.17,PALE);F.R(S.trim,u0,u1,13,31,.33,C(GREY));F.R(S.trim,u0,u1,.1,13,.49,BL);for(const[h,o]of[[13,.75],[31,.6]])F.B(S.trim,u0,u1,h,h+.45,o,PALE,false)}
  const[c0,c1]=g>0?[-3.4,2]:[-2,3.4];F.R(S.trim,c0,c1,.1,3.5,.64,BL);F.B(S.trim,c0-.2,c1+.2,H-.2,H+.4,.85,PALE,false)}
 // heads of the lifts and the air shafts on the flat roof
 for(const[a]of X.length>1?[[-w.A/2],[w.A/2]]:[[0]]){K.box(S.trim,a,-1,3,3.4,H,H+2.4,PALE);for(const k of[-6,5])K.box(S.trim,a+k,2,1.2,2.2,H,H+1.1,C('#77787a'))}}}
