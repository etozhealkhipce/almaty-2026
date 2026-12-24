// Esentai Park (2008): the office and hotel tower of two leaves of glass, 168 and 125 m, three blocks of flats with white floor bands, the glass lobby and the mall.
// Outlines and heights: © OpenStreetMap contributors, ODbL. Origin (-1940, 4386), no turn.
import {mat,ring,grow} from '../kit.js';import {GL,DARKF,CONC,LEAF,vents} from '../parts.js';import {curtain} from './glass.js';import {FLATS} from './esentai-data.js';
const{hypot,round,max,min,floor}=Math;const g=c=>mat('plaster',c,'glass');
const FIN=mat('metal','#a9b7c0','solid',.5),ROOF=mat('bitumen','#8b8f90'),WHB=mat('metal','#d3d6d4','solid',.3),CORE=mat('metal','#5c6063','solid',.25),STO=mat('travertine','#cfc4ab'),MECH=mat('metal','#6d625a','solid',.3);
const TG={g:[g('#5b7d99'),g('#5b7d99'),g('#6d8fa8'),g('#33475a'),g('#7f9fb5'),g('#4b6a85')],frame:FIN,bay:1.5,floor:3.75};
const A=[[-21.6,-10.9],[12.4,25.1],[25,16.4],[10.9,-3.5],[-10.1,-21.3],[-11.8,-22.6]],B=[[-33.9,-2],[-28,4.2],[-.8,33.1],[2.9,37],[14,26.7],[12.4,25.1],[-21.6,-10.9],[-22.8,-12.3]];
const wall=(K,P0,y0,y1,st,skip)=>{const P=ring(P0);for(let i=0;i<P.length;i++)if(!skip||!skip(P[i],P[(i+1)%P.length]))curtain(K,P[i],P[(i+1)%P.length],y0,y1,st)};
const same=(p,q)=>hypot(p[0]-q[0],p[1]-q[1])<.3,shared=(a,b)=>same(a,A[0])&&same(b,A[1])||same(a,A[1])&&same(b,A[0]);
export function esentai(K){K.at(0,0,0,0,()=>{
 // the high leaf: glass from the ground past the roof, a dark band of the plant floors on the narrower faces
 wall(K,A,-4,72,TG,shared);wall(K,A,80,168,TG,(a,b)=>shared(a,b));{const P=ring(A);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=hypot(a[0]-b[0],a[1]-b[1]);if(shared(a,b)){curtain(K,a,b,125,168,TG);continue}if(l<26)curtain(K,a,b,72,80,TG);else K.on(a,b,72,()=>{K.quad(MECH,[0,0,-.1],[l,0,-.1],[l,8,-.1],[0,8,-.1]);if(K.q)for(let x=0;x<l;x+=1.5)K.box(mat('metal','#8a7d72'),x,0,-.1,x+.1,8,.04,'kbt')})}}
 K.flat(ROOF,ring(A),163.5);K.sweep(FIN,ring(A),[[0,167.8],[.12,167.9],[.12,168.1],[-.3,168.1],[-.3,163.5]]);
 wall(K,B,-4,72,TG,shared);wall(K,B,80,125,TG,shared);{const P=ring(B);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=hypot(a[0]-b[0],a[1]-b[1]);if(!shared(a,b))K.on(a,b,72,()=>K.quad(MECH,[0,0,-.1],[l,0,-.1],[l,8,-.1],[0,8,-.1]))}}K.flat(ROOF,ring(B),122);K.sweep(FIN,ring(B),[[0,124.8],[.12,124.9],[.12,125.1],[-.3,125.1],[-.3,122]]);
 // balconies of the suites near the top
 K.on([-10.1,-21.3],[-11.8,-22.6],0,()=>0);K.on([10.9,-3.5],[-10.1,-21.3],0,l=>{for(let i=0;i<7;i++)K.box(FIN,l-3.4-i*.35,134+i*3.75,0,l-.6-i*.35,134.35+i*3.75,1.1,'k')});
 // the glass lobby that sinks into the hill to the north, its roof on thin ribs, the wing over the entrance
 const L=ring([[10.9,-3.5],[-10.1,-21.3],[31.8,-65.2],[49,-51.3],[23.1,-18.8]]),lg={g:[g('#4d6b7b'),g('#5f7f8c'),g('#3f5866')],frame:DARKF,bay:2.2,floor:3.9};wall(K,L,-4,11.4,lg);K.prism(CORE,grow(L,1),11.4,12.2,{top:ROOF,bottom:FIN});
 K.prism(FIN,ring([[15.6,-4.5],[22.6,6],[49.6,-19.6],[40.3,-26.5]]),4.3,4.9);for(const[x,z]of[[24,1],[34,-9],[44,-19],[30,-14]])K.cyl(FIN,x,-3,z,.2,7.4,10);
 // the wall and the hedge above the avenue
 {const P=[[49,-82.9],[57.1,-90.3],[76.8,-73.1],[70.4,-64.6]];K.prism(STO,ring(P),-6,2)}})}
/** a block of flats: 20 floors, every floor a white band, some of them pushed out, balconies cut into the corners; the core dark and higher */
const block=k=>FLATS.slice(k*3,k*3+3).map(p=>{const P=[];for(let i=0;i<p[3].length;i+=2)P.push([p[3][i],p[3][i+1]]);return ring(P)});
function flats(K,O,HI,CO){const fh=3.4,RG=[g('#5a7480'),g('#6f8a94'),g('#48606c'),g('#86a0a8')],floors=(P0,j0,j1)=>{const P=ring(P0),R=K.R;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=hypot(a[0]-b[0],a[1]-b[1]);if(l<.6)continue;K.on(a,b,0,()=>{const n=max(1,round(l/1.7)),w=l/n;for(let j=j0;j<j1;j++){const y=4+j*fh,cut=l>8&&R()<.22?floor(R()*max(1,n-4)):-9,o=l>14&&(j>>2)%2?.55:0;
     if(!K.q){K.quad(RG[j&3],[0,y+.5,0],[l,y+.5,0],[l,y+fh,0],[0,y+fh,0]);K.quad(WHB,[0,y,.02],[l,y,.02],[l,y+.5,.02],[0,y+.5,.02]);continue}
     for(let k=0;k<n;k++){const deep=k>=cut&&k<cut+4,z=deep?-1.7:o;K.seed=(R()*255)|0;K.quad(RG[(R()*4)|0],[k*w,y+.45,z],[k*w+w,y+.45,z],[k*w+w,y+fh,z],[k*w,y+fh,z]);if(deep){K.quad(RG[0],[k*w,y+.45,o+.02],[k*w+w,y+.45,o+.02],[k*w+w,y+1.45,o+.02],[k*w,y+1.45,o+.02])}else K.box(DARKF,k*w-.03,y+.45,z,k*w+.03,y+fh,z+.05,'kbt')}
     K.box(WHB,-.1,y-.02,-1.7,l+.1,y+.45,o+.32,'k')}})}};
 wall(K,O,-5,4,{g:[g('#3c4d56')],frame:DARKF,bay:2.4,floor:4});floors(O,0,19);K.flat(WHB,ring(O),4+19*fh);floors(HI,19,24);K.flat(ROOF,ring(HI),4+24*fh);K.sweep(WHB,ring(HI),[[0,4+24*fh],[.4,4+24*fh],[.4,4.5+24*fh],[-.4,4.5+24*fh]]);
 const y=4+19*fh;K.prism(CORE,ring(CO),y,86.4,{top:ROOF});if(K.q){const C=ring(CO);for(let i=0;i<C.length;i++)K.on(C[i],C[(i+1)%C.length],y,l=>{for(let x=.6;x<l;x+=1.2)K.box(WHB,x,0,0,x+.05,86.4-y,.05,'kbt')})}}
/** origins as in sites.js */
const at=(k,x,z)=>K=>K.at(-x,0,-z,0,()=>flats(K,...block(k)));export const flats1=at(2,-38.3,-61.9),flats2=at(0,-49.1,-137.3),flats3=at(1,28.3,-135.7);
/** the mall: storeys of glass behind a screen of tilted white leaves, a beige end, a flat roof with plant */
export function mall(K){K.at(108.8,0,58.7,0,()=>{const M=ring([[-107,-29],[-125.1,-4.5],[-159.9,45.5],[-181.8,64.8],[-188.2,70.4],[-181.9,77.2],[-193.4,91.5],[-169.2,115],[-157.4,104.8],[-120.1,146.4],[-87.4,118.1],[-72.6,105.3],[-57.8,92.6],[-47.3,83.7],[-41.2,78],[-34.9,72.3],[-24.2,62.6],[-29.5,56.8],[-52.8,31]]),st={g:[g('#58727c'),g('#6d8891'),g('#465e69')],frame:DARKF,bay:1.8,floor:4.7},R=K.R;
 for(let i=0;i<M.length;i++){const a=M[i],b=M[(i+1)%M.length],l=hypot(a[0]-b[0],a[1]-b[1]),nx=(b[1]-a[1])/l;curtain(K,a,b,-5,18.6,st);if(l>25)K.on(a,b,0,()=>{K.box(STO,0,6,.0,l,6.7,.5,'k');K.box(STO,0,17.6,0,l,19.4,.7,'k');if(nx>.2&&K.q)for(let x=2;x<l-3;x+=1.15)for(let y=7;y<17;y+=2.6)if(R()<.8){const t=R()*.5;K.quad(WHB,[x,y,.55],[x+.95,y,.55+t],[x+.95,y+2.4,.55+t],[x,y+2.4,.55]);K.quad(WHB,[x+.95,y,.54+t],[x,y,.54],[x,y+2.4,.54],[x+.95,y+2.4,.54+t])}})}
 K.flat(ROOF,M,18.8);if(K.q){vents(K,-150,50,-70,90,18.8,14);K.prism(CORE,[[-130,70],[-112,70],[-112,96],[-130,96]],18.8,22.6)}})}
