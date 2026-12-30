// Zone centre, Tole Bi street, segment 4: Panfilov street to Abylai Khan avenue (x -672 to -948, 277 m), both sides.
// North side: Old Square with the former Government House (Tole Bi 59 / KBTU, 1951-1957; its own landmark in src/landmarks).
// South side: memorial park of Aliya Moldagulova and Manshuk Mametova between Tole Bi and Bogenbai Batyr.
// Outlines, paths, lawns, benches, lamps and the memorial axis: OpenStreetMap. Looked at only: KartaView drives 6312809 and 6349993 (November 2022),
// 4904905 (March 2022), 7741001 (September 2023); Wikimedia Commons photographs of April 2024 (P1180212-P1180223) and July 2026; Esri World Imagery.
// The park was rebuilt in 2022-2025 (central flower bed, young lime allee, monument at the end; Vlast, 2026); the photographs of 2022 and 2024 show the work in progress.
// Not seen on any picture: the paving bands of the north forecourt, the exact flower pattern of the bed, the monument inscriptions (left out).
import {streetObjects,kerbBlocks} from './street-kit.js';
import {C} from './republic-parts.js';

const X0=-672,Z0=440,X1=-948,Z1=465,LEN=Math.hypot(X1-X0,Z1-Z0),U=[(X1-X0)/LEN,(Z1-Z0)/LEN],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** a = metres from Panfilov to the west, c = metres across, north (right while riding west) is plus; c = 0 is the middle of the carriageway */
export const at=(a,c)=>[r2(X0+a*U[0]+c*N[0]),r2(Z0+a*U[1]+c*N[1])];

// ---- north side: lamps the map does not have, because the square is paved from kerb to kerb and the map rule only puts lamps on soil
const TOWARD_ROAD=Math.atan2(-U[0],U[1]);
const lampAt=[[16.5,0],[42.0,.4],[67.5,-.3],[92.0,.2],[117.0,-.2],[146.0,.3],[170.5,-.4],[210.0,.1],[233.5,-.2],[255.5,.3]];
export const lamps=[...lampAt.map(([a,d])=>[...at(a,11.3+d),TOWARD_ROAD,1]),
 // four park lanterns on the walks of the memorial axis
 [-817.8,478,0,0],[-817.5,498,0,0],[-791.9,488,Math.PI,0],[-791.5,508,Math.PI,0]];

// ---- north kerb: row of low rose-grey granite blocks before the square (photographs of 2022 and 2024), gaps at the paths and the crossings
const blocks=[];for(let a=15.4;a<=258.4;){if(Math.abs(a-205)<2.3){a+=2.1;continue}blocks.push([a,10-.01*a+.06*Math.sin(a*.61),.9+.2*Math.abs(Math.sin(a*2.17))]);a+=2.02+.22*Math.abs(Math.sin(a*1.13+.7));}

// ---- south park: the old trees inside the re-laid axis go, the bed and the plaza get their ground, a young lime allee and the memorial stand there
const BED=[[-810.0,467.2],[-800.2,466.4],[-795.0,527.5],[-804.8,528.3]];
const octo=(cx,cz,rx,rz,n=8)=>Array.from({length:n},(_,k)=>{const t=(k+.5)/n*Math.PI*2;return[r2(cx+Math.cos(t)*rx),r2(cz+Math.sin(t)*rz)]});
const CX=-798.6,CZ=543;
export const inlay=[
 [10,BED,[116,92,42,255]],                                   // central flower bed: dry soil and low planting instead of the map's lawn
 [2,octo(CX,CZ,9.3,10.6)]                                    // granite apron of the memorial, joining the two walks of the axis
];
export const clear=[
 [[-817.5,465.5],[-789,465.5],[-789,530],[-817.5,530]],      // random old trees inside the axis (the map had trees on the new bed and walks)
 [[-808,530],[-787,530],[-787,556],[-808,556]]               // and round the memorial
];
const leftX=z=>-814.1+.0885*(z-467.9),rightX=z=>-797.0+.089*(z-465.9),young=[];
for(let i=0;i<19;i++){const z=470.6+i*2.86;
 young.push([r2(leftX(z)+.12*Math.sin(i*1.7)),r2(z),r2(5.2+1.1*Math.abs(Math.sin(i*1.3+.5))),'elm']);
 young.push([r2(rightX(z)+.12*Math.sin(i*1.9+1)),r2(z+.5),r2(5.0+1.2*Math.abs(Math.cos(i*1.1))),'elm']);
}
export const trees=[...young,
 [r2(CX-4.15),r2(CZ-2.5),4.6,3],[r2(CX+4.15),r2(CZ-2.5),4.2,3]     // two clipped spruces at the sides of the bronze figures
];
export const fences=[
 {kind:1,h:.55,P:[[CX-3.85,CZ-4.65],[CX-3.85,CZ+4.65],[CX+3.85,CZ+4.65],[CX+3.85,CZ-4.65],[CX+1.75,CZ-4.65]]},
 {kind:1,h:.55,P:[[CX-1.75,CZ-4.65],[CX-3.85,CZ-4.65]]}
];

const GRAN=[.24,.185,.165],GRAN2=[.31,.225,.20],BRONZE=[.115,.095,.07],MARBLE=[.66,.64,.58],MARBLE2=[.58,.56,.50],GLOBE=[.10,.12,.10];
/** the memorial of Manshuk Mametova and Aliya Moldagulova (1997): bronze figures on a red and pink granite plinth, a white marble obelisk and the bronze globe with children and birds */
function memorial(kit){
 const {S,X,Z,here,y,rod}=kit;if(!here(CX,CZ))return;const Y=y(CX,CZ),w=7.7,d=9.4;
 const B=(m,x,yy,z,l,h,dep,col,btm=false)=>kit.box(m,x-X,yy,z-Z,1,0,l,h,dep,col,btm);
 // stylobate of red and pink granite slabs (the lower one reaches below the slope), five steps on the north side
 B(S.trim,CX,Y-.08,CZ,w,.56,d,GRAN);B(S.trim,CX,Y+.33,CZ,w-.9,.26,d-.9,GRAN2);
 for(let k=0;k<5;k++){const top=.36-.115*k;B(S.trim,CX,Y+top-.15,CZ-d/2-.16-k*.31,3.3,.3,.33,GRAN2);}
 // pedestal of the figures, with two plain gold plaques (Hero stars)
 const pz=CZ-2.65,py=Y+.46;
 B(S.trim,CX,py+.82,pz,3.4,1.64,1.7,GRAN2);B(S.trim,CX,py+1.66,pz,3.6,.08,1.86,GRAN);
 for(const sx of[-1,1])B(S.met,CX+sx*.62,py+1.05,pz-.87,.2,.24,.03,C('#c39a3c'));
 // two bronze figures walking in step
 const yF=py+1.66+.04;
 for(const [sx,dz] of [[-.62,0],[.62,.16]]){
  const x=CX+sx,z=pz+dz;
  for(const s of[-1,1])rod(S.met,[x+s*.13-X,yF+1.55,z+s*.17-Z],[x+s*.13-X,yF+.02,z+s*.06-Z],.085,BRONZE);
  B(S.met,x,yF+2.02,z,.5,1.25,.32,BRONZE,true);
  for(const s of[-1,1])rod(S.met,[x+s*.27-X,yF+2.46,z-Z],[x+s*.31-X,yF+1.7,z+.1-Z],.065,BRONZE);
  B(S.met,x,yF+2.79,z,.23,.23,.23,BRONZE,true);B(S.met,x,yF+2.95,z,.29,.13,.29,BRONZE,true);
 }
 // square granite tumba between the figures and the obelisk
 B(S.trim,CX,Y+.46+1.72,CZ-.95,1.75,2.45,1.5,GRAN);
 // white marble obelisk with two lower side pylons and a brown granite inset
 const oy=Y+.46,oz=CZ+1.25,oh=10.2,bx0=1.55,bx1=.68,bz0=.78,bz1=.36,top=oy+oh;
 const V=(sx,sy,sz)=>[CX+sx-X,oy+sy,oz+sz-Z];
 S.trim.quad(V(-bx0,0,-bz0),V(bx0,0,-bz0),V(bx1,oh,-bz1),V(-bx1,oh,-bz1),[0,0,-1],null,MARBLE);
 S.trim.quad(V(bx0,0,bz0),V(-bx0,0,bz0),V(-bx1,oh,bz1),V(bx1,oh,bz1),[0,0,1],null,MARBLE);
 S.trim.quad(V(-bx0,0,bz0),V(-bx0,0,-bz0),V(-bx1,oh,-bz1),V(-bx1,oh,bz1),[-1,0,0],null,MARBLE2);
 S.trim.quad(V(bx0,0,-bz0),V(bx0,0,bz0),V(bx1,oh,bz1),V(bx1,oh,-bz1),[1,0,0],null,MARBLE2);
 S.trim.quad(V(-bx1,oh,-bz1),V(bx1,oh,-bz1),V(bx1,oh,bz1),V(-bx1,oh,bz1),[0,1,0],null,MARBLE);
 for(const s of[-1,1]){const px=CX+s*1.72,pzz=oz+.15;
  B(S.trim,px,oy+3.35,pzz,.62,6.7,.95,MARBLE2);B(S.trim,px,oy+6.76,pzz,.48,.16,.8,MARBLE);}
 S.trim.quad(V(-.34,.25,-bz0-.012),V(.34,.25,-bz0-.012),V(.17,oh-1.4,-bz1-.012),V(-.17,oh-1.4,-bz1-.012),[0,0,-1],null,GRAN);
 // bronze globe and the children who let birds go
 const gx=CX-X,gz=oz-Z,gy=top+.86,n=8,N=6,pt=(k,j)=>{const a=k*Math.PI*2/n,b=-Math.PI/2+j*Math.PI/N,r=.86;return[gx+Math.cos(a)*Math.cos(b)*r,gy+Math.sin(b)*r,gz+Math.sin(a)*Math.cos(b)*r]};
 for(let j=0;j<N;j++)for(let k=0;k<n;k++){const a=(k+.5)*Math.PI*2/n,b=-Math.PI/2+(j+.5)*Math.PI/N;S.met.quad(pt(k,j),pt(k+1,j),pt(k+1,j+1),pt(k,j+1),[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)],null,GLOBE)}
 for(const [dx,dz,hgt] of [[-.45,.1,1.25],[.35,.2,1.15],[0,-.35,1.0]]){const x=gx+dx,z=gz+dz;
  rod(S.met,[x,gy+.55,z],[x+.08,gy+.55+hgt,z-.05],.075,BRONZE);rod(S.met,[x-.12,gy+.55+hgt*.75,z],[x+.12,gy+.55+hgt*.82,z],.06,BRONZE);rod(S.met,[x-.02,gy+.55+hgt,z],[x+.04,gy+.55+hgt+.24,z],.08,BRONZE)}
 for(let i=0;i<5;i++){const a=i*1.3,tx=gx+Math.cos(a)*1.1,tz=gz+Math.sin(a)*1.1;rod(S.met,[tx,gy+1.25,tz],[tx+Math.cos(a)*.5,gy+1.85,tz+Math.sin(a)*.5],.028,BRONZE);rod(S.met,[tx-.1,gy+1.5,tz-.04],[tx+.14,gy+1.72,tz+.06],.022,BRONZE)}
}

export function draw(kit){
 const place=streetObjects(kit,at,U);
 kerbBlocks(place,blocks,{seed:4});
 memorial(kit);
}
