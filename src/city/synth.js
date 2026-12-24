// A made-up tile in the shape decodeTile returns: a street grid every 128 m that fits across tile borders. For tests without baked data.
import {rng} from '../util.js';const S=512,B=128,HW=5;
export const synthIndex=n=>({version:1,tile:512,U:.05,base:804,centre:null,tiles:Array.from({length:(2*n)**2},(_,k)=>[k%(2*n)-n,(k/(2*n)|0)-n,0,0]),bounds:{x0:-n*S,x1:n*S,z0:-n*S,z1:n*S},shops:['cafe','pharmacy','convenience','_'],wall:['#dfd0a8','#cfc3a8','#d8b98a','#c9cbc4'],roof:['#77756f','#7a4038','#4f6a5c'],classes:[],houseKinds:[]});
export function synth(i,j){const R=rng(Math.imul(i,73856093)^Math.imul(j,19349663)),T={surfaces:[],noKerb:new Set(),lines:[],strips:[],houses:[],foreign:[],fences:[],gates:[],trees:[],lamps:[],zebras:[],junctions:[],stops:[],doors:[],fronts:[],rails:[]};
 const road=[],pave=[],soft=[],rect=(x0,z0,x1,z1)=>[[x0,z0,x1,z0,x1,z1,x0,z1]];let e=0;const add=(r,open)=>{road.push(r);for(const k of open)T.noKerb.add(e+k);e+=4};
 for(let a=0;a<S;a+=B){const m=a+B/2;add(rect(0,m-HW,S,m+HW),[0,1,2,3]);T.lines.push({cls:3,flags:32,w:10,lanes:2,street:1,edge:-1,off:0,P:[0,m,S,m]});for(let b=0;b<S;b+=B){const n=b+B/2;// vertical pieces between the horizontal streets
   const z0=b===0?0:b-B/2+HW;add(rect(m-HW,z0,m+HW,n-HW),[0,2]);if(b===S-B)add(rect(m-HW,n+HW,m+HW,S),[0,2]);T.junctions.push([m,n,8,(a+b)%256?0:1])}T.lines.push({cls:4,flags:0,w:10,lanes:2,street:2,edge:-1,off:0,P:[m,0,m,S]})}
 for(let a=-1;a<S/B;a++)for(let b=-1;b<S/B;b++){const x0=Math.max(0,a*B+B/2+HW),x1=Math.min(S,(a+1)*B+B/2-HW),z0=Math.max(0,b*B+B/2+HW),z1=Math.min(S,(b+1)*B+B/2-HW),l=a>=0?3:0,r=a<S/B-1?3:0,t=b>=0?3:0,d=b<S/B-1?3:0,ox=x0+l,oz=z0+t,ex=x1-r,ez=z1-d;
  pave.push([[x0,z0,x1,z0,x1,z1,x0,z1],...(l&&r&&t&&d?[[ox,oz,ox,ez,ex,ez,ex,oz]]:[])]);if(!(l&&r&&t&&d))continue;soft.push(rect(ox,oz,ex,ez));
  const tall=R()<.4;for(let h=0;h<(tall?2:6);h++){const w=tall?60:12,dp=tall?12:9,x=ox+8+(h%(tall?1:3))*32,z=oz+10+(tall?h*50:(h/3|0)*46),P=[x,z,x+w,z,x+w,z+dp,x,z+dp],lv=tall?(R()<.5?5:9):1;T.houses.push({flags:0,kind:tall?3:5,lv,h:lv*3+1,roof:tall?0:1,wall:R()*4|0,roofc:R()*3|0,street:1,num:String(h+1),min:0,rings:[P]});
   T.doors.push({house:T.houses.length-1,x:x+w/2,z:z+dp,a:Math.PI/2,addr:-1});if(tall)T.fronts.push({house:T.houses.length-1,x:x+w*.25,z,a:-Math.PI/2,kind:R()*4|0,front:-1})}
  if(!tall)T.fences.push({kind:4,h:1.8,P:[ox+2,oz+2,ex-2,oz+2]});for(let k=0;k<14;k++)T.trees.push([ox+R()*(ex-ox),R()<.5?oz+1.5:ez-1.5,8+R()*9,R()*4|0]);T.lamps.push([x0+.6,z0+.6,0,1])}
 T.surfaces=[{code:1,polys:road},{code:2,polys:pave},{code:0,polys:soft}];return T}
