// Zone republic: Zheltoksan street, piece 9 of 11, from Satpaev (z 2285) to Timiryazev (z 2598), 315 m, both sides.
// Outlines, storeys and doors: OpenStreetMap (2026). Looks, only looked at: KartaView drive 6315993 (7 November 2022, rides south along the west carriageway, 15 frames)
// and 6046249 (6 September 2022, coming north to Satpaev).
// The street is two carriageways (southbound 2 lanes, northbound 3 lanes) parted by a painted strip of asphalt with a white hatch, not by a lawn: the grass, the two ditches
// and the row of trees the bake put between them are taken away here. Two lamps of the map stand on that strip and stay.
// East of the street: a wooded park strip, a footway and a service drive, as the map has it and the pictures show. No houses.
// Not seen on any picture: the yard behind 179, 181 and 180, the backs of all houses, the west side of Satpaev 16. Format: README.md here, tools: street-kit.js, republic-parts.js.
import {C,r2,tools} from './republic-parts.js';
import {streetObjects,roadSign,noStopSign,prioritySign,laneBoard} from './street-kit.js';

const A0=[-918,2283],LEN=Math.hypot(3,315),U=[-3/LEN,315/LEN],N=[-U[1],U[0]],q2=v=>+v.toFixed(2);
/** a = metres south from (-918,2283) along the chord of the piece, c = metres west of it */
export const at=(a,c)=>r2([A0[0]+U[0]*a+N[0]*c,A0[1]+U[1]*a+N[1]*c]);
const ap=(x,z)=>[(x-A0[0])*U[0]+(z-A0[1])*U[1],(x-A0[0])*N[0]+(z-A0[1])*N[1]];

// the two carriageways of the map: centres from OpenStreetMap, 7.5 m and 10 m wide
const CW=[[-937.4,2285.2],[-933.8,2303.8],[-930.9,2332.6],[-927.9,2359.8],[-922.6,2405.9],[-921.9,2412.9],[-912.8,2514.0],[-909.9,2545.4],[-908.0,2583.1]];
const CE=[[-917.9,2284.8],[-918.8,2293.3],[-919.7,2302.8],[-916.5,2341.5],[-912.9,2384.3],[-911.0,2405.2],[-900.5,2513.0],[-897.6,2544.8],[-895.0,2582.5]];
const cx=(L,z)=>{let i=0;while(i<L.length-2&&L[i+1][1]<z)i++;const p=L[i],q=L[i+1];return p[0]+(q[0]-p[0])*(z-p[1])/(q[1]-p[1])};
const we=z=>cx(CW,z)+3.72,ew=z=>cx(CE,z)-4.97;// east edge of the southbound half, west edge of the northbound half

// ---------------------------------------------------------------- houses
export const houses=[
 // 177А: four storeys, ochre plaster, a pale pink plinth, flat facade behind the trees (drive 6315993, frame at 59 m)
 [-958,2337,{lv:4,kind:3,k:0,sd:.56,wall:'#c19a64',h:13.7,shape:0,plinth:'#b09490',balconies:false}],
 // 177: the same years, warmer walls and a dark terracotta foot; a shop in the first floor (frame at 81 m and 103 m)
 [-953,2386,{lv:4,kind:3,k:0,sd:.33,wall:'#c8a676',h:13.7,shape:0,plinth:'#8e5f49'}],
 // Satpaev 16: on the corner, no picture shows its front, the bake's plain four storeys
 [-984,2315,{lv:4,kind:3,k:0,sd:.72,wall:'#bdb6a4',h:13.7,shape:0,plinth:'#898276',balconies:false}],
 // 179: behind the white house, only the roof over the trees
 [-992,2455,{lv:2,kind:3,k:0,sd:.5,wall:'#b5ad9c',h:7.2,shape:1,roof:'#6f6257'}],
 // the white two-storey house between 177 and the gate: light grey plaster, a bright red parapet cap and a red belt between the floors (frames at 103 m and 125 m); lower than the bake guessed
 [-951,2454,{lv:2,kind:4,k:0,sd:.3,wall:'#dcdad3',h:7.5,shape:0,plinth:'#c7c4ba',balconies:false}],
 // 181 and 180: one-storey private houses behind it, dark brown walls, white window frames, low hipped roofs
 [-970,2452,{lv:1,kind:5,k:13,sd:.35,wall:'#8a6b55',h:3.9,shape:1,roof:'#664a3c'}],
 [-969,2463,{lv:1,kind:5,k:13,sd:.55,wall:'#7d6350',h:4.1,shape:1,roof:'#5c463b'}],
];

// ---------------------------------------------------------------- the median
/** the row of trees the bake planted in the painted strip; one ring round each, so that the two lamps on the strip stay */
const MED_TREES=[[-925.9,2312.6],[-925.1,2321.5],[-924.4,2330.9],[-925,2335],[-923.6,2339.2],[-924,2343.8],[-923,2347.3],[-922.9,2352.9],[-922.2,2356.7],[-921.5,2364.8],
 [-920.8,2373.9],[-919.9,2379.3],[-919,2386.8],[-916.6,2419.6],[-912.4,2462.7],[-910.5,2475.3],[-910.8,2478.7],[-909.1,2491.2],[-909.3,2494.7],[-908.3,2500.2],[-907.5,2509.6]];
export const clear=[...MED_TREES.map(([x,z])=>[[q2(x-1.6),q2(z-1.6)],[q2(x+1.6),q2(z-1.6)],[q2(x+1.6),q2(z+1.6)],[q2(x-1.6),q2(z+1.6)]]),
 // the two lamps of the map that stood on the strip: they go, and the same poles stand on the kerbs
 [[-925.6,2350.1],[-923.6,2350.1],[-923.6,2352.1],[-925.6,2352.1]],[[-914.4,2459.4],[-912.4,2459.4],[-912.4,2461.4],[-914.4,2461.4]]];
export const lamps=[[-934.5,2351.1,6.2,1],[-899.4,2460.4,3.05,1]];
const ZS=[2310,2332.6,2341.5,2359.8,2384.3,2405.9,2412.9,2513,2514,2544.8,2582];
export const asphalt=[[...ZS.map(z=>[q2(we(z)-1),z]),...[...ZS].reverse().map(z=>[q2(ew(z)+1),z])]];
/** white diagonal hatch of the painted buffer, as the frames at 103, 170 and 234 m show it; it stops at the two drives into the gated estate */
const HATCH=[];for(let z=2322;z<2578;z+=2.6){
 if(z>2510&&z<2524||z>2541&&z<2550)continue;
 const c=(we(z)+ew(z))/2,hw=Math.min(1.4,(ew(z)-we(z))/2-.38),dz=.78,x1=c-hw,z1=z-dz,x2=c+hw,z2=z+dz,l=Math.hypot(x2-x1,z2-z1);
 HATCH.push([q2((x1+x2)/2),q2((z1+z2)/2),+((x2-x1)/l).toFixed(3),+((z2-z1)/l).toFixed(3),q2(l),.38]);
}
/** the yellow criss-cross of the Satpaev crossing, as the frame of 7 November 2022 shows it */
const BOX=[];{const x0=-935,x1=-916,z0=2274,z1=2300;
 for(let c=x0-z1;c<=x1-z0;c+=3.2){const za=Math.max(z0,x0-c),zb=Math.min(z1,x1-c);if(zb-za<1.5)continue;BOX.push([q2((za+zb)/2+c),q2((za+zb)/2),.7071,.7071,q2((zb-za)*1.414),.16,1])}
 for(let c=x0+z0;c<=x1+z1;c+=3.2){const za=Math.max(z0,c-x1),zb=Math.min(z1,c-x0);if(zb-za<1.5)continue;BOX.push([q2(c-(za+zb)/2),q2((za+zb)/2),-.7071,.7071,q2((zb-za)*1.414),.16,1])}}
export const marks=[...HATCH,...BOX];

// ---------------------------------------------------------------- what stands on the pavements
/** the stop of Площадь Республики on the west pavement, z 2361: dark shelter facing the road, its bench and bin (frame at 59 m); the map has the stop, the bake missed it */
export const things=[[-934.9,2361.4,90,'stop'],[-934.6,2365.3,90,'bench'],[-934.2,2369.4,90,'bin']];
/** a clipped hedge between the footway and the fence north of the estate drive (frame at 213 m) */
export const fences=[{kind:2,h:1.55,P:[[-934.4,2482],[-933.6,2491],[-932.4,2500],[-931.5,2510]]}];
/** tall trees inside the drive of the estate, seen over the hedge, and the rounded shrubs round the guard booth */
export const trees=[[-946.5,2534,15,'oak'],[-953.5,2538,16,'elm'],[-949,2544.6,12.5,'oak'],[-943,2543.8,12,2],[-937.6,2541.6,1.35,4],[-937.2,2543.6,1.1,4],[-938.4,2539.4,1.2,4]];

// ---------------------------------------------------------------- the picture
const RED=C('#c3302a'),STEELC=[.3,.31,.32],PALE=[.72,.71,.68],CREAM=C('#d9d3c2'),ROOFG=C('#6f7a6e'),WALLW=C('#e2e0da');
const FLAG=[[.4,.07,.1],[.68,.68,.64],[.07,.26,.1],[.6,.06,.05],[.08,.12,.28],[.62,.48,.05]];
export function draw(kit){
 const {S,X,Z,here,y,box:B,rod}=kit,{post,loc,quad,house,ring}=tools(kit);
 const place=streetObjects(kit,at,U),q=(x,z,yaw=0)=>{const[a,c]=ap(x,z);return place(a,c,yaw)};
 // ---- the white house: a red parapet cap and a red belt between the storeys
 {const H=house(-951,2454);if(H){ring(H,S.trim,6.9,7.62,.14,RED);ring(H,S.trim,3.3,3.64,.1,RED);}}
 // ---- the bus stop's sign on its pole at the kerb
 {const s=q(-933.4,2357.2),g=C('#1c4f9c');if(s){s.rod(S.met,[0,0,-.1],[0,0,3.2],.045,STEELC);s.post(0,0,.09);
  s.B(S.met,0,0,2.62,.72,.52,.05,PALE,true);s.B(S.met,0,0,2.44,.66,.16,.06,g,true);s.B(S.met,0,0,2.66,.3,.14,.07,[.05,.05,.06],true);}}
 // ---- low white wall with piers before the white house (frames at 103 and 125 m)
 {const A=[[-944.2,2441],[-942.6,2453],[-941.4,2465]];
  for(let i=0;i<A.length-1;i++){const p=A[i],r=A[i+1],m=[(p[0]+r[0])/2,(p[1]+r[1])/2];if(!here(...m))continue;const g=loc(m),dx=r[0]-p[0],dz=r[1]-p[1],l=Math.hypot(dx,dz);B(S.trim,g[0],g[1]+.43,g[2],dx/l,dz/l,l,.86,.3,WALLW,true)}
  for(const[px,pz]of A){if(!here(px,pz))continue;const g=loc([px,pz]);B(S.trim,g[0],g[1]+.72,g[2],1,0,.54,1.44,.54,WALLW,true);post(g[0],g[2],.32)}}
 // ---- the drive of the gated estate at z 2522-2547 (frame at 213 m): six slim flagpoles with limp flags on the lawn, a guard booth with a grey-green hipped roof, a no-entry disc at the mouth
 for(let i=0;i<6;i++){const px=-934.4,pz=2529.4+i*2.86;if(!here(px,pz))continue;const b=loc([px,pz]),t=[b[0],b[1]+7.3,b[2]],c=FLAG[i%6].map(v=>v*(.85+hash2(i)*.25));
  rod(S.met,b,t,.04,STEELC);post(b[0],b[2],.1);
  const A=[b[0]+.03,b[1]+6.95,b[2]],Cq=[b[0]+1.02,b[1]+6.86,b[2]+.1],D=[b[0]+.96,b[1]+5.52,b[2]+.14],E=[b[0]+.03,b[1]+5.5,b[2]];
  quad(S.trim,A,Cq,D,E,[0,0,-1],c);quad(S.trim,E,D,Cq,A,[0,0,1],c);}
 {const bx=-940.8,bz=2541.2;if(here(bx,bz)){const g=loc([bx,bz]),w=2.3,d=2.1,h=2.35;
  B(S.trim,g[0],g[1]+h/2,g[2],1,0,w,h,d,CREAM,true);B(S.trim,g[0],g[1]+h+.08,g[2],1,0,w+.7,.16,d+.7,ROOFG);
  const P=(sx,sz,y)=>[g[0]+sx*(w/2+.28),g[1]+h+.16+y,g[2]+sz*(d/2+.28)],Tp=(sx,sz)=>[g[0]+sx*.07,g[1]+h+1.12,g[2]+sz*.07];
  quad(S.trim,P(-1,-1,0),P(1,-1,0),Tp(1,-1),Tp(-1,-1),[0,.7,-.7],ROOFG);quad(S.trim,P(1,1,0),P(-1,1,0),Tp(-1,1),Tp(1,1),[0,.7,.7],ROOFG);
  quad(S.trim,P(-1,1,0),P(-1,-1,0),Tp(-1,-1),Tp(-1,1),[-.7,.7,0],ROOFG);quad(S.trim,P(1,-1,0),P(1,1,0),Tp(1,1),Tp(1,-1),[.7,.7,0],ROOFG);
  quad(S.gl,[g[0]+w/2+.02,g[1]+1.12,g[2]-.62],[g[0]+w/2+.02,g[1]+1.12,g[2]+.55],[g[0]+w/2+.02,g[1]+2.0,g[2]+.55],[g[0]+w/2+.02,g[1]+2.0,g[2]-.62],[1,0,0],[.03,.04,.05]);
  quad(S.gl,[g[0]-.55,g[1]+1.12,g[2]+d/2+.02],[g[0]+.55,g[1]+1.12,g[2]+d/2+.02],[g[0]+.55,g[1]+2.0,g[2]+d/2+.02],[g[0]-.55,g[1]+2.0,g[2]+d/2+.02],[0,0,1],[.03,.04,.05]);
  post(g[0],g[2],1.4)}}
 {const s=q(-931.6,2519.8);if(s){const g=-1,h=2.3,r=.34,red=C('#b3201f');s.rod(S.met,[0,0,-.2],[0,0,h+r+.25],.035,STEELC);s.post(0,0,.09);
  for(let k=0;k<12;k++){const p=e=>[g*.045,-Math.cos(e*Math.PI/6)*r*g,h+Math.sin(e*Math.PI/6)*r],P=[[g*.045,0,h],p(k),p(k+1),p(k+1)];s.Q(S.met,P,[g,0],red)}
  s.Q(S.met,[[g*.06,-.21,h-.055],[g*.06,.21,h-.055],[g*.06,.21,h+.055],[g*.06,-.21,h+.055]],[g,0],PALE)}}
 // ---- the signs at the Timiryazev corner (frames at 234, 256 and 275 m)
 laneBoard(q(-920.0,2532.5),{w:2.8,h:1.7,h0:2.0,legs:.9,g:-1});
 noStopSign(q(-920.4,2538.5),{h:2.7,g:-1});
 prioritySign(q(-919.4,2572),{h:3.5,g:-1});
 roadSign(q(-916.8,2577),{kind:'cross',h:2.75,w:.8,g:-1});
}
const hash2=i=>{const v=Math.sin((i+1)*12.9898)*43758.5453;return v-Math.floor(v)};
