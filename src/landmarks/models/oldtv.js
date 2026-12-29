// The old television tower at Zheltoksan and Satpaev (1958): a free standing lattice of steel tubes, type project 3803 KM.
// Heights: 180 m to the upper platform, base 18.5 m on the map (20 m in the project), kinks of the legs at 32 and 64 m, a pyramid up to 155 m, platforms at 140 and 148 m (Wikipedia, 3803 KM); 192 m with the aerial.
// From photographs that were only looked at (wildticketasia.com, wikimapia.org, informburo.kz of 16 December 2025): sides at 100 to 140 m, the levels between 20 and 134 m (± 2 m), the bands of paint (edges ± 3 m), the shaft in the middle, dishes on the platforms.
import {mat} from '../kit.js';
const{PI,cos,sin}=Math;
const RED=mat('metal','#7c3a33'),WHT=mat('metal','#cdc9bf'),DECK=mat('metal','#5d5a56'),DISH=mat('metal','#dad7cf','solid',.15),CONC=mat('concrete','#9a968c'),LAMP=mat('plaster','#ff4a3a','lamp');
export const TURN=.0892;
/** half a side at a height */
const S=[[0,9.25],[32,6.45],[64,4.8],[155,1.2],[180,1]],half=h=>{let i=0;while(i<S.length-2&&S[i+1][0]<h)i++;const[a,b]=[S[i],S[i+1]];return a[1]+(b[1]-a[1])*(h-a[0])/(b[0]-a[0])};
/** red and white by turns: the upper edge of every band */
const BAND=[20,46,77,105,128,154,180],paint=h=>BAND.findIndex(b=>h<b)%2?WHT:RED;
const LEVEL=[0,20,29,38,46,56,66,77,87,96,105,113,121,128,134,140,148,154,159.2,164.4,169.6,174.8,180];
const Q=[[-1,-1],[1,-1],[1,1],[-1,1]];
export const FEET=Q.map(([x,z])=>[x*9.25,z*9.25]);
export function oldtv(K){K.at(0,0,0,TURN,()=>{const c=(i,h,k=1)=>{const s=half(h)*k;return[Q[i%4][0]*s,h,Q[i%4][1]*s]},mid=(i,h)=>{const a=c(i,h),b=c(i+1,h);return a.map((v,k)=>(v+b[k])/2)};
 for(const[x,z]of FEET)K.cb(CONC,x,-2.5,z,2.2,3.1,2.2);
 if(!K.q){// far away: legs, rings and one cross a section, thick enough for a pixel; the upper end closed
  const L=[0,20,46,77,105,128,148];for(let l=0;l+1<L.length;l++){const a=L[l],b=L[l+1],m=paint((a+b)/2),w=l<4?.46:.4;for(let i=0;i<4;i++){K.bar(m,c(i,a),c(i,b),w,3);if(l<4){K.bar(m,c(i,b),c(i+1,b),.32,3);for(const[p,q]of[[0,1],[1,0]])K.bar(m,c(i+p,a),c(i+q,b),.18,3)}}}
  for(const[h,r]of[[140,5],[148,4.6]])K.lathe(DECK,0,0,[[1.4,h-1.4],[r,h+.2],[1,h+.9]],15);
  for(const[a,b]of[[148,154],[154,180]]){const m=paint((a+b)/2),u=half(a)*.92,v=half(b)*.92;for(let i=0;i<4;i++){const p=Q[i],q=Q[(i+1)%4];K.quad(m,[q[0]*u,a,q[1]*u],[p[0]*u,a,p[1]*u],[p[0]*v,b,p[1]*v],[q[0]*v,b,q[1]*v])}}
  K.lathe(DECK,0,0,[[1.2,178.6],[2.1,180.3],[0,180.9]],15);K.bar(WHT,[0,180.5,0],[0,187.5,0],.5,3);K.bar(WHT,[0,187.5,0],[0,192,0],.3,3);for(const[x,h]of[[2.3,128],[.9,181.4]])K.cb(LAMP,x,h,x,.8,.8,.8);return}
 for(let l=0;l+1<LEVEL.length;l++){const a=LEVEL[l],b=LEVEL[l+1],m=paint((a+b)/2),up=a>=148,r=a<46?.29:a<105?.24:up?.1:.18,kink=a<32&&b>32?32:a<64&&b>64?64:null;
  for(let i=0;i<4;i++){// tubes of the legs, a ring at every level, crossed braces, thin as on the photographs
   if(kink){K.bar(m,c(i,a),c(i,kink),r,6);K.bar(m,c(i,kink),c(i,b),r,6)}else K.bar(m,c(i,a),c(i,b),r,up?4:6);
   K.bar(b===180?RED:m,c(i,b),c(i+1,b),up?.06:.15,4);
   if(up)K.bar(m,c(i+(l&1),a),c(i+1-(l&1),b),.035,3);else for(const[p,q]of[[0,1],[1,0]])K.bar(m,c(i+p,a),c(i+q,b),l?.055:.12,3);
   if(!l){const g=c(i,10),e=c(i+1,10);K.bar(m,g,e,.09,4)}
   // the frame that keeps the square stiff: the middles of the sides joined
   if(!up&&a<134)K.bar(m,mid(i,b),mid(i+1,b),.06,3)}
  // the narrow shaft in the middle with its ladder
  if(!up){for(const[x,z]of Q)K.bar(m,[x*.7,a,z*.7],[x*.7,b,z*.7],.055,3);const n=Math.round((b-a)/3.8);for(let k=0;k<n;k++){const y=a+(b-a)*(k+.5)/n,e=k%2?1:-1;for(const g of[-1,1]){K.bar(m,[-.7*e,y-1.8,g*.7],[.7*e,y+1.8,g*.7],.03,3);K.bar(m,[g*.7,y-1.8,.7*e],[g*.7,y+1.8,-.7*e],.03,3)}}}}
 // ---- the two round platforms on slanting struts, the small one at the top
 const N=12,rim=(r,h,k)=>[cos(k*2*PI/N)*r,h,sin(k*2*PI/N)*r];for(const[h,r]of[[140,5],[148,4.6]]){K.lathe(DECK,0,0,[[1.1,h-.05],[r,h-.05],[r,h+.2],[1.1,h+.2]],N);for(let k=0;k<N;k++){K.bar(DECK,rim(r,h+1.2,k),rim(r,h+1.2,k+1),.035,3);K.bar(DECK,rim(r,h,k),rim(r,h+1.2,k),.03,3);if(k%3===0)for(const e of[-.35,.35])K.bar(DECK,rim(r*.92,h,k+1.5+e),c((k/3+2)%4,h-4),.06,3)}}
 K.lathe(DECK,0,0,[[1.1,178.6],[2.1,180],[2.1,180.15],[0,180.15]],8);for(let k=0;k<8;k++){const p=(j,h)=>[cos(j*PI/4)*2.1,h,sin(j*PI/4)*2.1];K.bar(DECK,p(k,181.2),p(k+1,181.2),.03,3);K.bar(DECK,p(k,180),p(k,181.2),.03,3)}
 // the aerial: a pole with a thick lower half
 K.bar(WHT,[0,180,0],[0,182,0],.14,6);K.bar(WHT,[0,182,0],[0,187.2,0],.42,8,.36);K.bar(WHT,[0,187.2,0],[0,192,0],.11,5,.05);for(let k=0;k<4;k++)K.bar(DECK,[-.7,182.6+k*1.3,0],[.7,182.6+k*1.3,0],.03,3);
 // dishes and drums where the photographs show them: on the lower ring, on the lower round platform
 const dish=(x,h,z,a,r)=>K.at(x,h,z,a,()=>K.rot('x',PI/2,()=>K.lathe(DISH,0,0,[[r*.9,-.35],[r,.05],[.01,-.12]],10)));for(const[x,z,a,r]of[[-6.6,7.9,0,.9],[-4.6,7.9,0,.7],[7.9,3,PI/2,.9],[7.9,5.2,PI/2,.7],[5.5,7.9,0,.6]]){dish(x,22,z,a,r);K.bar(DECK,[x,20,z],[x,23,z],.05,4)}
 K.cyl(DISH,-4.4,140.3,.9,.65,2.1,9);dish(3.2,141.6,3.3,PI/4,.8);dish(-3.4,141.4,-3,-PI*.75,.7);for(const[h,x]of[[87,1],[105,-1]])for(const z of[-1.6,0,1.6])K.cb(DISH,x*(half(h)+.25),h+.1,z,.35,1,.5);
 // red lamps for aeroplanes
 for(const h of[56,87,105,128,181.4])for(const i of h>180?[0]:[0,2]){const p=h>180?[0,h,1.9]:c(i,h,1.04);K.ball(LAMP,p[0],h+.35,p[2],.17,6)}})}
