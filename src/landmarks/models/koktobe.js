// The television tower on Kok-Tobe (1983), 371.5 m: a ribbed steel shaft in two thicknesses, two round decks, rings of aerials, a red and white mast; the station at its foot.
// Radii and heights: © OpenStreetMap contributors, ODbL; the shape of the decks from photographs.
import {mat,ring,rect} from '../kit.js';import {GL,PVC,DARKF,CONC,vents} from '../parts.js';
const{PI,cos,sin,hypot}=Math;
const ST=mat('concrete','#b3ada1'),RIB=mat('concrete','#8f8a80'),DK=mat('metal','#4a4642'),PAN=mat('metal','#b9b4a8','solid',.2),BND=mat('metal','#6b4a3a'),RED=mat('metal','#b9402f'),WHT=mat('metal','#d9d6cf'),WL=mat('plaster','#d9cba6'),RF=mat('metal','#8a4640');
export function koktobe(K){K.at(0,0,0,0,()=>{const n=K.q?40:16;
 // ---- the station: terraces of two and three storeys
 for(const[P,h]of[[[[-27.4,13],[-27.1,-12.2],[-22.6,-18],[22.9,-17.6],[27.4,-11.5],[27.6,13.9],[22.7,19.8],[-22.6,18.9]],12],[[[-22.6,18.9],[-22.6,33.9],[-16.8,35.6],[-12.5,35.6],[12.6,34.7],[16.4,36.1],[22.7,35],[22.7,19.8]],8],[[[-22.6,-18],[-22.6,-33.2],[-12.2,-34.2],[12.9,-34.2],[23,-32.7],[22.9,-17.6]],8],[[[27.4,-8.3],[27.5,3.4],[60.4,3.1],[60.4,-8.3]],7]]){const q=ring(P);for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],l=hypot(a[0]-b[0],a[1]-b[1]);K.wall(WL,a,b,-14,h,l>5?K.bays(.6,l-.6,3.6,()=>Array.from({length:Math.round(h/4)},(_,j)=>({y:15+j*3.9,w:2.1,h:2,d:.25,st:{m:PVC,g:GL,cols:2}}))):[])}K.sweep(CONC,q,[[0,h-.5],[.35,h-.4],[.35,h+.1],[-.4,h+.15]]);K.flat(RF,q,h)}
 K.lathe(ST,0,0,[[10.2,10],[10.2,16],[8.4,19]],n);
 // ---- the shaft: ribs all the way up
 const shaft=(r,y0,y1,k)=>{K.lathe(ST,0,0,[[r,y0],[r*.985,y1]],n);if(K.q)for(let i=0;i<k;i++){const a=i*2*PI/k;K.at(sin(a)*r,0,cos(a)*r,a,()=>K.box(RIB,-.11,y0,-.1,.11,y1,.34,'kbt'))}};shaft(6.9,12,44,24);shaft(5.95,44,176,24);shaft(4.75,176,243,20);
 // rings of aerials
 for(const[y,r]of[[44,6.9],[126,5.95],[161,5.95],[215,4.8],[231,4.8]]){K.lathe(DK,0,0,[[r,y-.5],[r+1.7,y-.3],[r+1.7,y],[r,y+.1]],n);if(K.q)for(let i=0;i<20;i++){const a=i*PI/10,x=sin(a)*(r+1.65),z=cos(a)*(r+1.65);K.bar(DK,[x,y,z],[x,y+1.2,z],.05,4);if(i%5===2)K.at(x,y+.9,z,a,()=>K.lathe(PAN,0,0,[[.05,0],[.75,.35]],10));if(i%4===1)K.bar(DK,[x,y,z],[x*1.12,y+2.6,z*1.12],.05,4)}}
 // the ladder of dishes on one side of the upper shaft
 if(K.q)for(let i=0;i<9;i++)K.cb(DK,4.9,186+i*3.6,1.2,1.5,2.3,1.5);
 // ---- the decks: a bowl below, bands of windows between bands of steel, a railing on top
 const deck=(r,y,h,k)=>{K.lathe(PAN,0,0,[[r*.46,y-h*.42],[r*.8,y-h*.2],[r*.97,y]],n);const st=h/(k*2);for(let i=0;i<k*2;i++){const a=y+i*st;if(i%2===0)K.lathe(PAN,0,0,[[r,a],[r+.25,a+st*.15],[r+.25,a+st*.85],[r,a+st]],n);else{K.lathe(BND,0,0,[[r-.35,a],[r-.35,a+st]],n);if(K.q)for(let j=0;j<36;j++){const b=j*PI/18;K.at(sin(b)*(r-.33),0,cos(b)*(r-.33),b,()=>K.quad(GL,[-.75,a+st*.15,0],[.75,a+st*.15,0],[.75,a+st*.9,0],[-.75,a+st*.9,0]))}}}
  K.lathe(DK,0,0,[[r,y+h],[r+.5,y+h+.1],[r+.5,y+h+.4],[0,y+h+.9]],n);if(K.q)for(let i=0;i<28;i++){const a=i*PI/14,x=sin(a)*(r+.3),z=cos(a)*(r+.3);K.bar(DK,[x,y+h+.3,z],[x,y+h+1.7+(i%7===0?2:0),z],.05,4)}};
 deck(13.3,173.5,9,2);deck(10.5,240,13,2);
 // ---- the mast, red and white, thinner in four steps, rings where it changes
 let y=253.5;for(const[r,y1,k]of[[1.55,291,7],[1.15,322,6],[.8,349,5],[.45,371.5,4]]){const h=(y1-y)/k;for(let i=0;i<k;i++)K.cyl(i%2?WHT:RED,0,y+i*h,0,r,h,10,r*.97);K.lathe(DK,0,0,[[r,y1-.4],[r+1.1,y1-.2],[r+1.1,y1],[.2,y1+.1]],12);if(K.q)for(let i=0;i<k*2;i++)for(let j=0;j<4;j++){const a=j*PI/2+i*.4,v=y+(i+.5)*h/2;K.cb(DK,sin(a)*(r+.35),v,cos(a)*(r+.35),.3,1.1,.3)}y=y1}
 const L=mat('plaster','#ff4a3a','lamp');for(const v of[254.5,291.6,322.6,349.6,371.9])for(let j=0;j<4;j++){const a=j*PI/2+.4,q=v<255?10.6:v>371?.1:2;K.ball(L,sin(a)*q,v,cos(a)*q,.3,6)}})}
