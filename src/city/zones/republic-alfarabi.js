// Zone republic: Al-Farabi avenue from Nazarbaev (x -250) west to Seifullin (x -1130). Outlines, addresses and most storeys come from OpenStreetMap. Looks, only looked at: KartaView drive 5948889 (August 2022, both ways);
// Almaty Museum of Arts: Chapman Taylor, 2025; Almaty Theatre: Forbes Kazakhstan, 2024, and Basire Design; Metropole: Basire Design, built 2023; AFD Plaza: Bright Rich; Al'Farabi 27: the developer's pictures of the finished yard on korter.kz.
// Where the drive shows a building site and a newer source a house, the house stands here. The glass stars of Nurly Tau have models of their own in src/landmarks.
// Written by x along the avenue and metres from the middle between its carriageways, + = south, uphill. Format: README.md here, tools: republic-parts.js.
import {M,HALL} from './kit.js';import {C,r2,PALE,WHITE,STEEL,DARK,NIGHT,road,tools} from './republic-parts.js';
const R=road([[3400,250],[3401.5,272],[3409.5,372],[3416,512],[3416,604],[3412.5,705],[3417,735],[3424,760],[3443.5,796],[3478.3,844.4],[3534.5,908],[3581,957],[3642,1024],[3721,1110],[3808,1205],[3844.5,1244],[3965,1378]]);
/** a point of the avenue: x along it, o metres to the south of its middle */
export const at=(x,o)=>{const[z,q]=R.at(-x,o);return[-q,z]};
const run=(x0,x1,step=12)=>{const n=Math.max(1,Math.ceil(Math.abs(x1-x0)/step));return Array.from({length:n+1},(_,i)=>x0+(x1-x0)*i/n)},strip=(x0,x1,o0,o1)=>[...run(x0,x1).map(x=>r2(at(x,o0))),...run(x1,x0).map(x=>r2(at(x,o1)))];

// ---------------------------------------------------------------- houses
const OFFICE=(lv,h=33)=>({lv,kind:4,k:5,sd:.4,wall:'#5f86a0',h,shape:0}),STONE='#dfd9cc',HOLL=(h,w=STONE)=>({...HALL(h,w),shape:0}),AFD=(lv,h)=>M(lv,'#b39a7b',.55,{h}),NEW=h=>M(21,'#d2cabc',.55,{h}),JURA='#cbb592',ALU='#b7babb',BLOCK=(lv,h)=>({lv,kind:4,k:5,sd:.4,wall:'#39424c',h,shape:0});
export const houses=[
 // the four offices of the Financial District: blue glass, the western one with a white lattice; the glazed hall between the middle two is built anew below
 [-895,3650,OFFICE(7)],[-852,3622,OFFICE(7)],[-799,3559,OFFICE(7)],[-747,3514,OFFICE(8)],[-827,3583,{gone:true,pass:true}],
 // the theatre: a cake of white stone in tiers
 [-520,3478,HOLL(17)],[-520,3493,HOLL(17)],[-520,3511,HOLL(29)],[-540,3520,HOLL(25)],[-499,3516,HOLL(25)],[-533,3530,HOLL(29)],[-504,3527,HOLL(29)],[-539,3544,HOLL(25)],[-495,3540,HOLL(25)],[-517,3543,HOLL(36)],[-518,3561,HOLL(28)],
 // the museum: an angle of limestone, an angle of aluminium, a glazed street between them
 [-335,3467,HOLL(13,JURA)],[-335,3491,{lv:2,kind:4,k:5,sd:.4,wall:'#6f8590',h:12,shape:0}],[-332,3514,HOLL(12.6,ALU)],[-296,3490,HOLL(15,ALU)],[-281,3484,HOLL(12,JURA)],[-373,3500,HOLL(13,JURA)],[-385,3505,HOLL(11,JURA)],[-283,3525,HOLL(3.4,'#dcdad4')],
 // AFD Plaza: towers of brown and sand ceramics on a long low house with a golden roof edge
 [-760,3345,{lv:2,kind:1,k:4,sd:.5,wall:'#4d4a45',h:8.2,shape:0}],[-785,3295,AFD(21,67.2)],[-785,3345,AFD(21,67.2)],[-823,3370,AFD(21,67.2)],[-882,3368,AFD(21,67.2)],[-915,3327,AFD(15,48.4)],[-939,3286,AFD(21,67.2)],[-902,3259,AFD(21,67.2)],
 // Al'Farabi 27: a dark glass house on the avenue, pale towers with glazed corners behind it
 [-911,3435,BLOCK(6,24)],[-925,3455,BLOCK(4,16)],[-955,3475,BLOCK(6,24)],[-947,3438,BLOCK(2,9)],[-1000,3520,NEW(67.2)],[-1040,3510,NEW(67.2)],[-1036,3440,NEW(67.2)],[-1092,3455,NEW(67.2)],[-956,3375,NEW(67.2)],[-1018,3337,NEW(67.2)],[-1067,3390,NEW(67.2)],[-1021,3534,{lv:2,kind:1,k:4,sd:.5,wall:'#cfc8bb',h:8,shape:0}],
 // Metropole: a white house of scattered windows and hanging gardens, dark brown towers behind it
 [-1100,3622,HOLL(39,'#dcdad4')],[-1113,3598,M(17,'#5b4446',.3,{h:54.6})],[-1136,3578,M(17,'#d6d4cd',.55,{h:54.6})],[-1164,3570,M(17,'#5b4446',.3,{h:54.6})],
 // the two roofs over the stairs of the underpass are drawn below
 [-921,3513,{gone:true,pass:true}],[-889,3551,{gone:true,pass:true}]];
const HALLRING=[-865.5,3569.8,-834.1,3540.1,-822,3555,-853.5,3584.8];
export const build=[{ring:HALLRING,...BLOCK(7,32)}];

// ---------------------------------------------------------------- the ground and what stands on it
/** walls of red granite along the slip roads, the street of the underpass lies behind them */
const GRANITE=[run(-274,-452).map(x=>r2(at(x,12.7))),run(-274,-398).map(x=>r2(at(x,-12.8)))];
/** walls of brown stone with a black rail round both mouths of the underpass of Seifullin */
const BROWN=[[[-1096.8,3530.8],[-1028.6,3599.2],[-1042.9,3611.9],[-1110.1,3542.4]],[[-915.6,3716.1],[-985.7,3643.7],[-998.4,3656.2],[-928,3728.2]]];
/** stairs of the underpass of the avenue: the ends of the roof, half its width */
const STAIRS=[[[-927.5,3519.2],[-913.8,3507.5]],[[-895.4,3556.6],[-882,3545.2]]];
/** the fence of green tin before the old houses west of the crossing, the hoarding of the building site across the avenue */
const TIN=[[-1078,-1120]],SITE=[[-1064,-1130]];
const side=([a,b],w)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*w,(b[0]-a[0])/l*w];return[r2([a[0]+n[0],a[1]+n[1]]),r2([b[0]+n[0],b[1]+n[1]])]};
export const fences=[...GRANITE.map(P=>({kind:5,h:1.25,P})),...TIN.map(([a,b])=>({kind:5,h:2.3,P:run(a,b).map(x=>r2(at(x,-27.5)))})),...SITE.map(([a,b])=>({kind:5,h:3,P:run(a,b).map(x=>r2(at(x,28)))})),...BROWN.map(P=>({kind:5,h:1.1,P})),...STAIRS.flatMap(s=>[-2.5,2.5].map(w=>({kind:5,h:1.1,P:side(s,w)}))),
 {kind:3,h:.8,P:run(-816,-640).map(x=>r2(at(x,-.8)))}];
/** no elms and no railings between the carriageways, open lawns on the south side, nothing before the red walls */
export const clear=[strip(-1130,-1385,-5,5),strip(-256,-1200,-4.4,4.4),strip(-440,-700,13,40),strip(-700,-900,13.5,27),strip(-905,-1130,14,28),strip(-270,-440,14,30),strip(-270,-420,-24,-9),strip(-420,-690,-26,-9),strip(-890,-1055,-30,-13),strip(-268,-290,30,60)];
export const ground=[],cars=[];
/** between the carriageways the map has paving, paths and two ditches; the drive shows a kerb and a lawn, narrow under the guard rail and wide west of it */
export const lawn=[strip(-366,-1385,-7,7)];
/** there the map lets the kerb jump 1.6 m to the side within 3 m: the jump is drawn out over 19 m */
export const nudge=[/* these two lie on an edge of the neighbour and go only a part of the way, or a crack opens */[-905.4,3536.9,4.9,-4.48,.2],[-908.5,3539.7,-1.95,1.78,.12],[-905,3536.4,5.9,-5.4,1.4],...[[-906,3541.3],[-906.7,3540.9],[-907.3,3540.7],[-908.5,3540.1]].map(([x,z])=>[x,z,-5.9,5.4,.25])];
/** planted by the pictures and tried on the ground of the tiles: x, z, height, kind */
const e='elm',o='oak',s='street',w='birch';
/** the clipped shrubs on that lawn stand in clumps */
const SHRUB=[[-1002,-976],[-926,-896],[-1062,-1048]].flatMap(([a,b])=>Array.from({length:Math.round(Math.abs(b-a)/1.15)},(_,i)=>{const p=r2(at(Math.min(a,b)+i*1.15,.35*Math.sin(i*2.1)));return[...p,+(1.05+.3*Math.sin(i*1.7)).toFixed(2),4]}));
export const trees=[...SHRUB,
 [-563.9,3387.1,8.7,3],[-550.5,3387.4,6.8,3],[-540.6,3388.4,8.2,3],[-508.6,3387.8,7.6,3],[-478,3385.2,6.5,3],[-469.8,3385.2,6.2,3],[-462,3385.4,6.4,3],[-396.8,3378,7.7,3],[-389.2,3376.2,7,3],[-383.7,3376.2,7.2,3],[-373.6,3376.5,8.7,3],[-366.2,3374.9,8.2,3],[-358,3375.6,7.3,3],[-350.1,3374.9,8.4,3],
 [-342.9,3372.7,7.7,3],[-335.3,3373.1,7.1,3],[-326.3,3372.9,8.9,3],[-320.4,3371.7,6.4,3],[-310,3371.8,7.9,3],[-300.7,3371.3,7.4,3],[-669.5,3385.1,13,e],[-659.2,3387,12.1,e],[-648.7,3387.7,12.5,e],[-639.5,3387.5,12.9,e],[-628.5,3388.4,14.4,e],[-619.2,3388.4,13.1,e],[-763.3,3401.8,9,o],[-744.5,3396.5,9,o],
 [-734.3,3393.9,9.2,o],[-862.4,3464.7,8.8,e],[-851.7,3455.8,8,o],[-841.9,3448.6,9.8,o],[-834,3442.2,10.5,o],[-824.2,3435,11.6,e],[-812.6,3427.5,8.9,o],[-921.8,3515,7.4,2],[-911.7,3506.9,7.6,2],[-905.1,3500.3,8,2],[-897,3493.2,6.8,2],[-888,3485.8,7.4,2],[-1052.3,3634.4,8.7,e],[-1041.6,3624.4,9,e],
 [-1031.6,3614.7,8.9,e],[-1019,3604.1,8.5,e],[-1150.7,3715.4,14,e],[-1142.8,3707.6,15.7,e],[-1133.1,3699,14.8,e],[-1124.3,3690.9,14.4,e],[-1115.3,3682.6,15.1,e],[-1098.6,3666.5,14.9,e],[-1088.5,3657.9,16.5,e],[-885.7,3554.5,5.9,o],[-877,3547.2,7.2,o],[-868.5,3540,5.9,o],[-861.6,3533.3,5.1,o],[-853.2,3526.1,5.8,o],
 [-844.4,3518.7,7.4,o],[-837.2,3511.9,6,o],[-830,3505.1,6.1,o],[-823.1,3500.1,5.6,o],[-812.7,3493.5,5.2,o],[-792.2,3477.3,6.5,o],[-782.6,3471.3,6.7,o],[-778.6,3468.3,5.8,o],[-770.1,3463.9,6.4,o],[-762.6,3459.6,6.2,o],[-754.1,3455.2,7.2,o],[-747.5,3450.9,5.6,o],[-944.5,3601.7,5.9,o],[-934.1,3592.6,4.6,o],
 [-926,3584.4,5.7,o],[-917.4,3576,5.4,o],[-907.9,3567.3,5.8,o],[-899.4,3558.9,5,o],[-887.4,3549.4,5.6,o],[-835.8,3499.9,1.3,4],[-825.6,3492.8,1.7,4],[-819.2,3487.3,1.9,4],[-810,3480.8,1.5,4],[-800.9,3474.3,1.9,4],[-791.6,3467.7,1.7,4],[-784.9,3462.8,2,4],[-775.9,3458,1.8,4],[-766.8,3453.1,1.5,4],
 [-669.3,3445.7,18.4,1],[-660.5,3445.8,15.7,1],[-651.5,3446.2,15.7,1],[-642.6,3446.4,14.2,1],[-623.2,3445.2,4.5,o],[-614.3,3445.5,5.9,3],[-603.8,3446.1,5.8,o],[-595.4,3445.8,5.2,3],[-587,3445.9,4.6,3],[-623.3,3452.1,5.7,o],[-612.7,3453.5,6.6,o],[-601.3,3453.7,6.1,o],[-588.8,3454.1,5.9,o],[-577.7,3454.1,6.2,o],
 [-567.4,3453.8,5.5,o],[-469.8,3445.7,7.7,o],[-458.2,3445.7,7.5,o],[-448.4,3445.1,7.9,o],[-983.1,3639.6,6.9,o],[-970.2,3629.1,6.4,o],[-961.8,3620.9,6,o],[-952.1,3611.9,5.9,o]];
export const lamps=[[-490,25],[-526,25],[-562,22],[-622,14.8],[-656,14.8],[-722,16],[-778,17],[-842,18.4],[-878,17.8],[-932,18.2],[-1088,18.2],[-1120,17.4],[-470,-23.4],[-512,-23.4],[-552,-23.6],[-598,-24],[-800,-17],[-870,-18],[-958,-19],[-1026,-18.4],[-1060,-18],[-1100,-22]].map(([x,o])=>{const p=r2(at(x,o)),q=at(x,o-Math.sign(o));return[...p,+Math.atan2(q[1]-p[1],q[0]-p[0]).toFixed(3),1]});
/** lamps with two arms on the lawn between the carriageways */
export const median=[-890,-930,-968,-1012,-1050,-1088,-1126].map(x=>{const p=r2(at(x,0)),q=at(x,1);return{x0:p[0]-20,x1:p[0]+20,a:+Math.atan2(q[1]-p[1],q[0]-p[0]).toFixed(3),at:[p]}});
/** the back of a board shows picture q+3: no picture comes twice in one view, whichever way one rides */
export const boards=[[-440,25,92,4,2],[-585,14.8,90,7,2],[-690,15.4,85,6,2],[-750,17.4,72,2,2],[-808,17.2,52,1,2],[-895,21,48,0,2],[-495,-23.8,268,3,2],[-528,-23.8,269,5,2],[-572,-24.2,272,6,2],[-752,-20.8,250,2,2],[-784,-17.4,243,0,2],[-893,-19,229,1,2],[-1010,-19,227,4,2],[-1042,-19,227,6,2]].map(([x,d,a,q,k])=>[...r2(at(x,d)),a,q,k]);
export const masts=[[-466,12,90,5],[-412,-13,268,5]].map(([x,d,a,l])=>[...r2(at(x,d)),a,l]);

// ---------------------------------------------------------------- the picture
const SAND=C('#bfa57f'),BARK=C('#6b574a'),GOLD=C('#a8814e'),GLASS=[.05,.1,.17],BLUE=[.09,.2,.36],GRANIT=C('#80463d'),TERRA=C('#a5735f'),STONEC=C(STONE),LIME=C(JURA),ALUM=C(ALU),CORTEN=C('#7a4128'),LEAF=[.05,.1,.03];
/** screens on a dark foot, frames of blue and yellow over a carriageway: where the photographs have them */
const SCREEN=[[-962,18.8,[.02,.05,.42],[.1,.4,.6]],[-776,-17.6,[.02,.05,.42],[.5,.08,.02]],[-1112,-20.8,[.02,.05,.42],[.62,.6,.6]]],FRAME=[[-1096,3.3,18.2],[-925,-21.6,-3.8]];
/** marigolds along both kerbs of the lawn */
const MARI=[[-1128,-1062],[-972,-930],[-890,-832]];
export function draw(kit){const{S,X,Z,here,y,box:B,rod,hash}=kit,{post,loc,quad,house,ring,wall,drum,faces}=tools(kit),all=()=>true;
 /** level pieces along a line of points: middle, direction, length */
 const pieces=(P,step,f)=>{let j=0;for(let k=0;k+1<P.length;k++){const[a,b]=[P[k],P[k+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/step)),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L;for(let i=0;i<n;i++,j++){const x=a[0]+(b[0]-a[0])*(i+.5)/n,z=a[1]+(b[1]-a[1])*(i+.5)/n;if(here(x,z))f(x,z,tx,tz,L/n,j)}}};
 // ---- the flowers on the lawn between the carriageways
 for(const[a,b]of MARI)for(let x=a;x<b;x+=1.05)for(const d of[-2.1,2.1]){const p=at(x+hash(x,d,61)*.4,d);if(!here(...p))continue;const r=hash(p[0],p[1],62),g=loc(p,.2);B(S.trim,g[0],g[1]+.1,g[2],.8,.6,.8,.22,.75,[.05,.1,.02]);B(S.trim,g[0],g[1]+.26,g[2],.6,.8,.55,.13,.55,r<.8?[.66,.4,.02]:[.6,.2,.02])}

 // ---- the offices: sheets of blue glass with fine lines, bands of steel at every floor
 const FL=4.4;for(const[a,b]of[[-895,3650],[-852,3622],[-799,3559],[-747,3514]]){const H=house(a,b);if(!H)continue;const f=(x,z,N)=>N[2]>2&&!(a===-895&&N[0]<-.6&&N[1]>.3);for(let h=2;h<32.6;h+=1.1)ring(H,S.met,h,h+.07,.1,h%FL<1.1?[.4,.45,.48]:[.16,.24,.3],f,false);ring(H,S.met,32.4,33.2,.25,[.42,.47,.5],all);ring(H,S.gl,-.4,4.4,.12,NIGHT,f,false)}
 // the lattice of the western one: white floors, leaning blades, tall columns before the ground floor
 for(const W of faces(-895,3650,20,(x,z,N)=>N[0]<-.6&&N[1]>.3)){for(let f=0;f<=6;f++)W.B(S.trim,W.L/2,6.4+f*FL,.55,W.L,f===6?.9:.5,1.1,PALE);const n=Math.round(W.L/1.7);for(let i=0;i<=n;i++)for(let f=0;f<6;f++){const u=i*W.L/n,h=6.65+f*FL;quad(S.trim,W.pt(u,h,.2),W.pt(u+.35,h,1.05),W.pt(u+.05,h+FL-.5,1.05),W.pt(u-.3,h+FL-.5,.2),W.n,STEEL)}for(let u=2;u<W.L;u+=7.8)W.B(S.trim,u,3,.3,1,6.2,.8,PALE);W.G(0,W.L,.2,6,[.09,.12,.14],-.02)}
 for(const W of faces(-895,3650,5,(x,z,N)=>N[0]<-.3&&N[2]<8))for(let f=0;f<=6;f++)W.B(S.trim,W.L/2,6.4+f*FL,.35,W.L,.45,.7,PALE);
 // the frame of sandstone between the middle two, black glass with upright blades, over it a roof of steel lattice
 for(const W of faces(-843,3563,30,(x,z,N)=>N[1]<-.4)){const c=C('#c3b196');W.B(S.trim,2,16.3,.8,4,33,3,c);W.B(S.trim,W.L-2,16.3,.8,4,33,3,c);W.B(S.trim,W.L/2,31.6,.9,W.L,2.6,3.4,c);for(let u=5;u<W.L-4;u+=1.45)W.B(S.met,u,17,.5,.14,27,.7,u%2.9<1.45?[.2,.21,.21]:[.3,.29,.26]);for(let h=6;h<30;h+=FL)W.B(S.met,W.L/2,h,.2,W.L-8,.35,.3,[.1,.11,.12])}
 if(here(-834,3570)){const Y=y(-843,3560)+38.5,A=[-871.7,3563.3],E=[-840.3,3533.6],v=[46,56.7],p=(s,t,h=0)=>[A[0]+(E[0]-A[0])*s+v[0]*t-X,Y+h-t*1.5,A[1]+(E[1]-A[1])*s+v[1]*t-Z],n=9,m=12;quad(S.gl,p(0,0),p(1,0),p(1,1),p(0,1),[0,1,0],[.3,.38,.36]);quad(S.gl,p(0,0,-.03),p(1,0,-.03),p(1,1,-.03),p(0,1,-.03),[0,-1,0],[.2,.27,.25]);
  for(let i=0;i<=n;i++)for(const h of[0,-1.6])rod(S.met,p(i/n,0,h),p(i/n,1,h),.07,PALE);for(let j=0;j<=m;j++)rod(S.met,p(0,j/m,-1.6),p(1,j/m,-1.6),.06,PALE);for(let i=0;i<n;i++)for(let j=0;j<m;j++)rod(S.met,p(i/n,j/m,(i+j)%2?-1.6:0),p((i+1)/n,(j+1)/m,(i+j)%2?0:-1.6),.035,PALE);for(const[s,t]of[[.04,.13],[.96,.13],[.04,.95],[.96,.95]])rod(S.met,p(s,t,-8),p(s,t,-1.6),.25,PALE)}

 // ---- the theatre: glazed flanks, a white brow over tall piers in front, drums of stone above
 {const H=house(-520,3493),flank=(x,z,N)=>(x<-548.5||x>-496.5)&&z<3512;if(H){ring(H,S.gl,.3,12.6,.12,[.045,.07,.1],flank,false);for(let h=4.2;h<12;h+=4.2)ring(H,S.met,h,h+.16,.2,[.35,.38,.4],flank,false);ring(H,S.trim,12.6,17.3,.55,STONEC,flank);ring(H,S.trim,16.6,17.4,.8,WHITE,(x,z)=>z<3520);for(const W of faces(-520,3493,1.2,flank))for(let u=.6;u<W.L;u+=1.5)W.B(S.met,u,6.4,.17,.09,12.2,.1,[.3,.33,.35])}
  const V=house(-520,3478),n=(x,z,N)=>N[1]<.2;if(V){ring(V,S.gl,.3,11,.1,NIGHT,n,false);ring(V,S.trim,11,17.6,2.4,STONEC,n);ring(V,S.trim,17.6,18.2,2.7,WHITE,n);for(const W of faces(-520,3478,1.4,n))for(let u=W.L>4?1.2:W.L/2;u<W.L;u+=3.2){const p=W.pt(u,0,1.9);if(Math.hypot(p[0]+X+534.6,p[2]+Z-3478.5)<1.6)continue;/* the door */W.B(S.trim,u,5.5,1.9,.55,11.2,1.1,C('#c9bda8'));post(p[0],p[2],.5)}}
  for(const[a,b,h]of[[-520,3511,29],[-517,3543,36],[-539,3544,25],[-495,3540,25],[-518,3561,28]]){const D=house(a,b);if(D){ring(D,S.trim,h-1.1,h+.2,.5,WHITE);ring(D,S.trim,h-6.4,h-6,.25,C('#c4bcac'))}}}

 // ---- the museum: courses of Jura stone, openings framed in rusted steel, a box of aluminium that looks north through one great window
 for(const[a,b,h]of[[-335,3467,13],[-373,3500,13],[-281,3484,12],[-385,3505,11]]){const H=house(a,b);if(!H)continue;for(let k=1.1;k<h;k+=1.1)ring(H,S.trim,k,k+.035,.02,LIME.map(v=>v*.72),(x,z,N)=>N[2]>3,false);ring(H,S.trim,h-.1,h+.5,.12,LIME)}
 for(const[a,b,h]of[[-332,3514,12.6],[-296,3490,15]]){const H=house(a,b);if(!H)continue;for(let k=2.4;k<h;k+=2.4)ring(H,S.met,k,k+.05,.03,[.3,.31,.32],(x,z,N)=>N[2]>3,false);ring(H,S.met,h-.1,h+.4,.15,[.5,.52,.53])}
 for(const W of faces(-335,3467,20,(x,z,N)=>N[1]<-.5)){for(const[u,h,ww,hh]of[[W.L*.3,3.2,2.6,6],[W.L*.42,6.6,1.4,3.2],[W.L*.72,4.6,1.8,7.4]]){W.B(S.trim,u,h,.12,ww+.5,hh+.5,.3,CORTEN);W.G(u-ww/2,u+ww/2,h-hh/2,h+hh/2,NIGHT,.3)}if(W.L>40){const m=W.L-7;for(const[u,h,ww,hh]of[[-1.5,7,.5,3.2],[0,7,.5,3.2],[-.75,8.4,1.6,.5],[1.8,6.4,.35,2],[2.6,6.4,.35,2],[3.4,6.4,.35,2]])W.B(S.met,m+u,h,.12,ww,hh,.12,DARK)}}
 for(const W of faces(-296,3490,12,(x,z,N)=>N[1]<-.8)){W.G(.4,W.L-.4,.2,4.2,NIGHT,.1);W.B(S.met,W.L/2,4.7,1.5,W.L+.4,.9,3.2,[.5,.52,.53]);W.B(S.met,W.L/2,14.7,1.5,W.L+.4,1,3.2,[.5,.52,.53]);for(const u of[.4,W.L-.4])W.B(S.met,u,9.7,1.5,.9,10,3.2,[.46,.48,.49]);W.G(1,W.L-1,5.2,14.1,[.05,.09,.15],.5);for(let u=3;u<W.L-1;u+=2.6)W.B(S.met,u,9.6,.56,.1,9,.1,DARK)}
 for(const W of faces(-281,3484,10,(x,z,N)=>N[1]<-.5||N[0]>.8)){W.G(1.2,W.L-1.2,4.4,10.6,[.06,.07,.09],.1);W.B(S.trim,W.L/2,11.2,.8,W.L,1.2,1.8,LIME);W.B(S.trim,W.L/2,3.8,.8,W.L,1.2,1.8,LIME);W.G(.5,W.L-.5,.2,3.2,NIGHT,.1)}
 // the white head before the museum, twelve metres, on a low hill of slabs
 {const c=[-268,3449];if(here(...c)){const g=loc(c),Q=[[0,1.7,2],[2.1,1.25,1.6],[3,1.7,2.4],[4.6,2.2,3],[7.6,2.35,3.25],[9.8,2,2.8],[11.2,1.25,1.8],[12,.05,.05]],n=20,p=(k,[h,a,b])=>{const t=k*Math.PI*2/n;return[g[0]+Math.cos(t)*a,g[1]+.7+h,g[2]+Math.sin(t)*b]};for(let i=0;i+1<Q.length;i++)for(let k=0;k<n;k++){const t=(k+.5)*Math.PI*2/n,s=(Q[i][1]-Q[i+1][1])/(Q[i+1][0]-Q[i][0]),l=Math.hypot(1,s);quad(S.trim,p(k,Q[i]),p(k+1,Q[i]),p(k+1,Q[i+1]),p(k,Q[i+1]),[Math.cos(t)/l,s/l,Math.sin(t)/l],[.78,.78,.76])}
  for(let k=0;k<8;k++){const a=k*Math.PI/4,b=a+Math.PI/4,q=(t,r,h)=>[g[0]+Math.cos(t)*r,g[1]+h,g[2]+Math.sin(t)*r];quad(S.trim,q(a,6.4,0),q(b,6.4,0),q(b,2.4,.75),q(a,2.4,.75),[Math.cos(a+.39)*.2,.98,Math.sin(a+.39)*.2],k%2?[.5,.49,.46]:[.56,.55,.52])}post(g[0],g[2],2.6)}}

 // ---- AFD Plaza: sand below, brown above, blue glass between the piers; white frames on the roofs
 for(const[a,b]of[[-785,3295],[-785,3345],[-823,3370],[-882,3368]]){for(const W of faces(a,b,20,(x,z,N)=>N[1]>-.5)){W.G(3,W.L-3,9,65.6,BLUE,.1);for(let f=0;f<19;f++)W.B(S.trim,W.L/2,9.6+f*3.1,.12,W.L-6,.95,.2,f%6===5?SAND:[.055,.06,.07]);for(const[u,ww]of[[1.6,3.4],[W.L*.34,1.9],[W.L*.66,1.9],[W.L-1.6,3.4]]){W.B(S.trim,u,26,.25,ww,36,.55,SAND);W.B(S.trim,u,55.6,.25,ww,23.2,.55,BARK)}W.B(S.trim,W.L/2,66.4,.3,W.L+.5,1.5,.7,BARK)}
  const H=house(a,b);if(H){const n=H.V.length,cx=H.V.reduce((q,v)=>q+v[0],0)/n,cz=H.V.reduce((q,v)=>q+v[1],0)/n,Y=H.y(cx,cz,67.2);for(const i of[-1,1])for(const j of[-1,1])rod(S.met,[cx+i*7,Y-.5,cz+j*7],[cx+i*7,Y+4,cz+j*7],.16,WHITE);for(const h of[2.4,4])for(const g of[-1,1]){rod(S.met,[cx-8,Y+h,cz+g*7],[cx+8,Y+h,cz+g*7],.14,WHITE);rod(S.met,[cx+g*7,Y+h,cz-8],[cx+g*7,Y+h,cz+8],.14,WHITE)}}}
 {const H=house(-760,3345),f=(x,z,N)=>N[0]>.4||N[1]>.4;if(H){ring(H,S.gl,.3,5.4,.12,[.07,.08,.075],f,false);ring(H,S.trim,5.4,8.6,2.6,GOLD,f,true,3.4);for(const W of faces(-760,3345,6,f))for(let u=1.2;u<W.L;u+=2.5)W.B(S.met,u,2.9,.2,.1,5.2,.12,DARK)}}

 // ---- Al'Farabi 27: upright blades of dark steel over glass; a grid of pale stone on the towers, glass that climbs to one corner, open frames on the roof
 for(const[a,b,h]of[[-911,3435,24],[-925,3455,16],[-955,3475,24]])for(const W of faces(a,b,3,(x,z,N)=>N[1]>-.2)){for(let u=.7;u<W.L;u+=1.5)W.B(S.met,u,h/2+2,.3,.13,h-4.6,.6,[.07,.08,.095]);for(let k=4.2;k<h;k+=4)W.B(S.met,W.L/2,k,.14,W.L,.4,.24,[.05,.055,.065]);W.G(0,W.L,.2,3.9,NIGHT,.12)}
 for(const[a,b]of[[-1000,3520],[-1040,3510]])for(const W of faces(a,b,20,(x,z,N)=>N[1]>-.5||N[0]>.5)){const c=C('#d2cabc'),n=8,q=W.L/n;for(let f=0;f<20;f++)W.B(S.trim,W.L/2,5+f*3.1,.12,W.L,.75,.24,c);for(let i=0;i<=n;i++)W.B(S.trim,Math.min(W.L-.35,Math.max(.35,i*q)),33.6,.16,.8,67,.34,c);for(let i=0;i<4;i++)W.G(W.L-(i+1)*q,W.L-i*q,38+i*6.2,66.6,[.12,.24,.36],.42);W.B(S.trim,W.L/2,2.4,.14,W.L,.5,.4,DARK)}
 for(const[a,b]of[[-1000,3520],[-1040,3510],[-1036,3440],[-1092,3455]]){const H=house(a,b);if(H)for(const W of faces(a,b,20,all))for(const[u,v]of[[.5,9],[W.L-9,W.L-.5]]){for(const t of[u,(u+v)/2,v])rod(S.met,W.pt(t,67,-.4),W.pt(t,71.4,-.4),.2,PALE);rod(S.met,W.pt(u,71.4,-.4),W.pt(v,71.4,-.4),.2,PALE)}}

 // ---- Metropole: windows without order, trays of white concrete with little trees
 for(const W of faces(-1100,3622,8,all)){const n=Math.round(W.L/3.3),q=W.L/n;for(let f=0;f<12;f++)for(let i=0;i<n;i++){const u=(i+.5)*q,h=1.2+f*3.2,r=hash(i*5+W.L,f*3,63),t=hash(i*3,f*7+W.L,64),ww=r<.25?2.6:r<.7?1.7:1.2;W.B(S.met,u+(t-.5)*.7,h+1.15,.03,ww+.3,2.1,.1,[.07,.075,.08]);W.G(u+(t-.5)*.7-ww/2,u+(t-.5)*.7+ww/2,h+.25,h+2.05,NIGHT,.12);
   if(f>0&&t<.2&&i<n-1){W.B(S.trim,u+q*.5,h-.1,1,q*1.7,.95,2,WHITE);W.B(S.met,u+q*.5,h+.85,1.9,q*1.6,.9,.05,DARK);const v=u+q*(.5+(r-.5)*1.1),g=1+r*1.6;W.B(S.trim,v,h+.4+g/2,1.1,.9,g,.9,LEAF);W.B(S.trim,v+.2,h+.5+g*.7,1.2,1.3,g*.55,1.2,[.07,.12,.035])}}
  W.B(S.trim,W.L/2,39,.1,W.L+.2,.7,.4,WHITE)}
 for(const[a,b]of[[-1113,3598],[-1164,3570]])for(const W of faces(a,b,8,all)){const n=Math.round(W.L/3.4),q=W.L/n;for(let i=0;i<n;i++){W.G(i*q+.9,(i+1)*q-.9,4.4,53,[.09,.11,.14],.1);for(const g of[.45,q-.45])W.B(S.trim,i*q+g,28,.22,.5,50,.45,C(i%3===1?'#8a7060':'#6d4c4a'))}for(let f=1;f<17;f++)W.B(S.trim,W.L/2,1.4+f*3.1,.12,W.L,.6,.2,C('#4b3a3b'))}

 // ---- walls. Red granite with a pale rail and boxes of pink flowers; brown stone with a black rail round the mouths of Seifullin
 for(const P of GRANITE)pieces(P,3,(x,z,tx,tz,l,j)=>{const g=loc([x,z]),r=hash(x,z,65),k=.85+.3*r;B(S.trim,g[0],g[1]+.35,g[2],tx,tz,l+.03,1.6,.4,GRANIT.map(v=>v*k));for(const u of[-.3,.05,.34])B(S.trim,g[0]+tx*u*l,g[1]+.2+((r*7+u*3)%1+1)%1*.7,g[2]+tz*u*l,tx,tz,l*.28,.32,.43,GRANIT.map(v=>v*(1.25-.45*((r*13+u*5)%1+1)%1)));B(S.trim,g[0],g[1]+1.2,g[2],tx,tz,l+.05,.12,.55,C('#a8958a'));for(const h of[1.5,1.8])B(S.met,g[0],g[1]+h,g[2],tx,tz,l+.05,.09,.09,PALE);B(S.met,g[0],g[1]+1.5,g[2],tx,tz,.1,.7,.1,PALE);
  if(j%5===2){B(S.trim,g[0],g[1]+1.65,g[2],tx,tz,2.3,.45,.6,[.06,.1,.06]);for(let u=-.9;u<1;u+=.45)B(S.trim,g[0]+tx*u,g[1]+2+hash(x,u,66)*.12,g[2]+tz*u,.8,.6,.5,.34,.5,hash(u,z,67)<.65?[.6,.09,.2]:LEAF)}});
 for(const P of BROWN)pieces(P,3,(x,z,tx,tz,l)=>{const g=loc([x,z]);B(S.trim,g[0],g[1]+.25,g[2],tx,tz,l+.03,1.3,.4,TERRA.map(v=>v*(.92+.16*hash(x,z,68))));B(S.trim,g[0],g[1]+.94,g[2],tx,tz,l+.05,.12,.55,C('#b99a89'));for(const h of[1.35,1.9])B(S.met,g[0],g[1]+h,g[2],tx,tz,l+.05,.06,.06,DARK);for(let u=-.4;u<.5;u+=.2)B(S.met,g[0]+tx*u*l,g[1]+1.45,g[2]+tz*u*l,tx,tz,.05,.95,.05,DARK)});
 // ---- the stairs of the underpass: a foot of brown stone, a bent lattice of steel over it, dark steps
 for(const[a,b]of STAIRS){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(!here(...m))continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l,Y=y(...m),P=(u,h,v)=>[a[0]-X+tx*u-tz*v,Y+h,a[1]-Z+tz*u+tx*v],n=9,top=u=>1.7+3*Math.sin(Math.PI*(.06+.5*u/l));
  for(const v of[-2.5,2.5]){B(S.trim,...P(l/2,.4,v),tx,tz,l,1.4,.45,TERRA);B(S.trim,...P(l/2,1.15,v),tx,tz,l+.1,.12,.6,C('#b99a89'))}for(let i=0;i<10;i++){const d=.22-.02*i;B(S.trim,...P((i+.5)*l/10,.17,0),tx,tz,l/10+.02,.05,4.6,[d,d*.96,d*.9])}
  for(let i=0;i<n;i++){const u=i*l/n,w=(i+1)*l/n,Q=[P(u,top(u),-2.7),P(w,top(w),-2.7),P(w,top(w),2.7),P(u,top(u),2.7)];quad(S.gl,...Q,[0,1,0],[.38,.44,.42]);quad(S.gl,...Q,[0,-1,0],[.24,.29,.28]);rod(S.met,P(u,top(u),-2.7),P(u,top(u),2.7),.06,PALE);for(const v of[-2.6,-.9,.9,2.6])rod(S.met,P(u,top(u),v),P(w,top(w),v),.06,PALE);for(const v of[-2.5,2.5]){rod(S.met,P(u,1.1,v),P(w,top(w),v),.06,STEEL);rod(S.met,P(u,1.1,v),P(u,top(u),v),.06,PALE)}}}

 // ---- the tin fence with painted grass, the green hoarding of the building site
 const board=(P,n,h,f)=>pieces(P,3,(x,z,tx,tz,l,j)=>{const g=loc([x,z]);B(S.met,g[0],g[1]+h/2-.1,g[2],tx,tz,l+.02,h+.2,.1,f(j),true);if(n)for(const u of[-.35,-.1,.2,.4])for(const s of[-1,1])B(S.met,g[0]+tx*u*l-tz*s*.06,g[1]+.5+hash(x+u,z,69)*.6,g[2]+tz*u*l+tx*s*.06,tx,tz,.12,1.1,.02,[.1,.24,.05])});
 for(const[a,b]of TIN)board(run(a,b).map(x=>at(x,-27.5)),true,2.3,j=>[[.42,.5,.4],[.34,.44,.32]][j%2]);for(const[a,b]of SITE)board(run(a,b).map(x=>at(x,28)),false,3,j=>j%7===3?[.62,.63,.6]:[.02,.2,.085]);

 // ---- frames over the carriageways: posts blue above and yellow below with a spike, a row of plates; screens
 for(const[x,o0,o1]of FRAME){const a=at(x,o0),b=at(x,o1);if(!here(...at(x,(o0+o1)/2)))continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l,Y=Math.max(y(...a),y(...b)),p=(u,h,v=0)=>[a[0]-X+tx*u-tz*v,Y+h,a[1]-Z+tz*u+tx*v];for(const q of[a,b]){const g=loc(q,-.2);rod(S.met,g,[g[0],Y+1.7,g[2]],.3,[.62,.38,.02]);rod(S.met,[g[0],Y+1.7,g[2]],[g[0],Y+7,g[2]],.24,[.02,.1,.38]);rod(S.met,[g[0],Y+7,g[2]],[g[0],Y+9,g[2]],.09,PALE);post(g[0],g[2],.38)}
  for(const h of[5.9,7])for(const v of[-.3,.3])rod(S.met,p(0,h,v),p(l,h,v),.07,PALE);const s=o0>0?-1:1,n=7,q=l/n;for(let i=0;i<n;i++){const c=i===2||i===3?[.02,.14,.42]:WHITE;B(S.met,...p((i+.5)*q,6.45,-.42*s),tx,tz,q-.2,1.15,.08,c,true);B(S.met,...p((i+.5)*q,6.45,-.36*s),tx,tz,q-.2,1.15,.05,[.3,.31,.31],true);if(i===2||i===3)for(const k of[-.6,0,.6])B(S.met,...p((i+.5)*q+k,6.4,-.48*s),tx,tz,.12,.75,.04,WHITE,true);else for(const h of[6.65,6.25])B(S.met,...p((i+.5)*q,h,-.48*s),tx,tz,q-.9,.13,.04,DARK,true)}}
 for(const[x,d,c0,c1]of SCREEN){const p=at(x,d);if(!here(...p))continue;const q=at(x+1,d),l=Math.hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l,g=loc(p),b=(v,h,hh,ww,dd,c)=>B(S.met,g[0]+tx*v,g[1]+h,g[2]+tz*v,-tz,tx,ww,hh,dd,c,true);b(0,3.9,8,2.5,.5,DARK);for(const v of[-.27,.27]){b(v,6.2,2.9,2.2,.05,c0);b(v,2.7,3.4,2.2,.05,c1);b(v*1.06,6.4,.9,1,.05,WHITE)}post(g[0],g[2],.75)}}
