// The bays of the fences of private houses: the one rule how a fence is cut into lengths between two posts and what stands in each. Three places keep to it: the flat far picture (src/bits.js, the same sums in the shader),
// the quads of the tile (plots-draw.js) and the pieces of tools/props/close/fences.mjs that stand there from less than 13 m (src/props.js). No three.
// A row of 14 numbers for every length: x0 z0 x1 z1 (in the tile, the street on its left: n = (−uz, ux)), ground at both ends, height, look, r g b, number of the plot 0…31/32, flags
import {hash} from './series.js';
export const ROW=14,L={sheet:0,brick:1,wood:2,panel:3,slate:4,gate:5,bars:6,door:7,post:8,vine:9},F={hinge1:1,steps:2,brick:4};
/** metres between two posts, as they are built */
export const BAY=[2.5,3.2,2.5,2.5,2.1];
/** the width as the uv of a quad holds it: steps of 20 cm */
export const wide=w=>Math.max(1,Math.min(250,Math.round(w*5)))*.2;
export const count=(look,w)=>{const q=wide(w);return look===L.gate?q>2.4?2:1:look>4?1:Math.max(1,Math.floor(q/BAY[look]+.5))};
export const number=seed=>Math.floor(seed*31.99)/32;
const fr=v=>v-Math.floor(v);
/** the pieces of one row: [name, variant, matrix of 16, colour] ; X, Z = corner of the tile */
export function pieces(R,o,X,Z,out=[]){const x0=R[o]+X,z0=R[o+1]+Z,x1=R[o+2]+X,z1=R[o+3]+Z,ya=R[o+4],yb=R[o+5],h=R[o+6],look=R[o+7],sd=R[o+11],fl=R[o+12],w=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/w,uz=(z1-z0)/w,n=count(look,w),bw=w/n,flat=fl&F.steps,c=[R[o+8],R[o+9],R[o+10],sd];
 c.id=1+(Math.round(sd*32)+32*(Math.round(c[0]*255)+256*Math.round(c[1]*255)+65536*Math.round(c[2]*255)));
 /** a piece with its middle s metres from the start, stretched sx along and sy up; the x of a piece runs against the row, its front looks to the street */
 const put=(name,v,s,sx,sy,{y=null,off=0,small=false}={})=>{const t=s/w,g=y??ya+(yb-ya)*t,k=flat||y!==null?0:(yb-ya)/w;out.push({name,v,c,small,m:[-ux*sx,-k*sx,-uz*sx,0,0,sy,0,0,uz,0,-ux,0,x0+ux*s-uz*off,g,z0+uz*s+ux*off,1]})};
 if(look===L.post){out.push({name:'f_post',v:fl&F.brick?1:0,c,m:[-ux,0,-uz,0,0,(h+.12)/2.14,0,0,uz,0,-ux,0,x0,ya,z0,1]});return out}
 if(look===L.vine){put('f_vine',sd*32&1,w/2,w/1.5,1,{y:(ya+yb)/2+h-2.02,off:.03});return out}
 if(look===L.door){const v=fr(sd*6.1);put('f_door',v<.45?1:v<.8?0:2,w/2,w/1.05,h/2.03);return out}
 if(look===L.gate){const ty=fr(sd*6.1),st=ty<.45?0:ty<.8?1:2;for(let i=0;i<n;i++){const at1=n>1?i===1:!!(fl&F.hinge1),in_=.085/* the post */;put('f_leaf',st*2+(at1?0:1),(i+.5)*bw+(at1?-in_/2:in_/2),(bw-in_)/1.72,h/2)}return out}
 for(let i=0;i<n;i++){const s=(i+.5)*bw,y=flat?(ya+(yb-ya)*s/w):null,wx=x0+ux*s,wz=z0+uz*s,r=hash(wx,wz,161),o={y},v=Math.floor(fr((i+.5)*.41421+sd*5.17)*3),sx=bw/BAY[look];
  if(look===L.sheet){const set=fr(sd*9.7)>.88?2:fr(sd*5.3)<.6?0:1;put('f_sheet',set*3+(r<.74?0:r<.9?1:2),s,sx,h/2,o)}
  else if(look===L.brick)put('f_brick',fr(sd*7.7)>.62?1:r<.8?0:2,s,sx,h/2,o);
  else if(look===L.panel)put('f_panel',fr(sd*3.7)<.6?0:1,s,sx,h/2.05,o);
  else if(look===L.wood)put('f_wood',v,s,sx,1,o);
  else{put('f_back',0,s,sx,1,o);for(let k=0;k<2;k++){const t=fr((i*2+k)*.618034+sd*7);put('f_slate',t>.78?1:r<.25&&k?2:0,(i+(k+.5)/2)*bw,sx,(1.36+.3*t)/1.5,o)}}
  if(hash(wx,wz,162)<.34)put('x_weeds',hash(wx,wz,163)*6|0,s+(hash(wx,wz,164)-.5)*1.2,1,1,{off:look===L.brick?.17:.07,small:true})}
 /* the post at the start of the row: each bay brings the one at its far end */const e=flat?{y:ya+(yb-ya)*bw/2/w}:{};if(look===L.brick)put('f_pier',fr(sd*7.7)>.62?1:0,0,1,h/2,e);else if(look!==L.panel)put('f_end',0,0,1,look===L.sheet?h/2:.72,e);return out}
