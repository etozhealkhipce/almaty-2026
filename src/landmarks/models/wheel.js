// The turning part of the big wheel, axis along z through the origin. Drawn by ropeway.js, which turns it; the legs stand still and belong to the square.
import {mat} from '../kit.js';import {WHEEL as W} from './kokstation-data.js';
const WH=mat('metal','#e2e4e4','solid',.4),GR=mat('metal','#9ea4a6','solid',.4),{PI,cos,sin}=Math;
export {W as WHEEL};
export function wheelRim(K){const N=40,p=(a,r,z)=>[cos(a)*r,sin(a)*r,z];for(const s of[-1,1]){const z=s*1.15;for(let i=0;i<N;i++){const a=i*2*PI/N,b=(i+1)*2*PI/N;K.bar(WH,p(a,W.R,z),p(b,W.R,z),.1,5);K.bar(WH,p(a,W.R*.87,z),p(b,W.R*.87,z),.07,4);K.bar(WH,p(a,W.R*(i%2?1:.87),z),p(b,W.R*(i%2?.87:1),z),.045,3)}
  for(let i=0;i<W.n;i++){const a=i*2*PI/W.n,h=PI/W.n;K.bar(WH,p(a+h*(i%2?1:-1),.9,z*1.5),p(a,W.R,z),.055,4);K.bar(WH,p(a+h,W.R*.45,z*1.27),p(a+2*h,W.R*.87,z),.03,3)}
  for(let i=0;i<W.n;i++){const a=i*2*PI/W.n,b=a+2*PI/W.n;K.bar(WH,p(a,W.R*.45,z*1.27),p(b,W.R*.45,z*1.27),.04,3)}}
 for(let i=0;i<W.n;i++){const a=i*2*PI/W.n;K.bar(GR,p(a,W.R,-1.15),p(a,W.R,1.15),.07,5);K.bar(WH,p(a,W.R*.87,-1.15),p(a+PI/W.n,W.R*.87,1.15),.035,3)}
 K.rot('x',PI/2,()=>K.lathe(GR,0,0,[[0,-1.9],[1.05,-1.9],[1.05,1.9],[0,1.9]],20))}
/** cabin i at the angle t of the wheel, in the frame of the hub: [x, y] of its axle */
export const wheelAt=(i,t)=>{const a=t+i*2*PI/W.n;return[cos(a)*W.R,sin(a)*W.R]};
