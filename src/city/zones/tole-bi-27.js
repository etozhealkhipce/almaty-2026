// Zone aksai: Tole bi between Otarskaya and Sain, 448 m, both sides, with the bridge over Sain. Outlines, addresses, crossings, the bus stop: OpenStreetMap (December 2026).
// Looks from street photographs that were only looked at: KartaView drives 7187977 of 1 May 2023 (along the north side and down to Sain), 6142089 of 22 September 2022 (over the bridge), 5961177 and 5948889 of 21 August 2022 (Sain, under the bridge),
// two pictures of the car park of the store on Commons. What stands south of the road, its roofs, sheds and the chimney: Esri World Imagery; no street photograph shows those walls from near, they are kept plain.
// Written by a = metres west along the street from (-8836, 1816) and b = metres north of that line: at(a, b). The halves of the road lie round b = 18.5 and b = 1.5. Format: README.md here.
// Estimated: height of the chimney (from its lean on the satellite picture), the slope of the ramps (from how the stone wall grows along the drive). On no picture: the yards, the south walls of the boiler house, the west side of number 14.
import {HALL,L as PANEL} from './kit.js';import {C,r2,PALE,STEEL,DARK,tools} from './republic-parts.js';import {unhang} from './opera-kit.js';
import {five,board,walls,shopSigns,displayWindow,sign,streetObjects,roadSign,raisedBoom,deckRail,raisedTrack,canopy,streetMast} from './street-kit.js';
const l0=Math.hypot(427,135),U=[-427/l0,135/l0],N=[-135/l0,-427/l0],A=[-8836,1816];
export const at=(a,b)=>r2([A[0]+U[0]*a+N[0]*b,A[1]+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),flat=P=>R(P).flat(),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]],mix=(K,a)=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
const WEST=Math.atan2(U[0],-U[1])*180/Math.PI,EAST=WEST+180,NORTH=WEST+90,SOUTH=WEST-90;

// ---------------------------------------------------------------- the bridge
// The map lets the street climb 85 m too early and leaves a gap between two narrow bridges. In life the ground is level as far as the fuel station, the ramps then rise between walls of brown stone to a = 358, the bridge begins there, and the bed of the old tram lies between its halves.
const START=226.1,END=358,HALF=4.4,LIFT=[[START,0],[234,.1],[242,.4],[250,.8],[260,1.25],[340,5],[350,5.4],[360,5.66],[376,5.86],[392.7,6]];
/** middle lines and heights over the sea of the game: the way north, the way south, the tram between them */
const CN=[[226,18.93],[273.7,18.66],[392.7,18.58],[781.3,18.24]],CS=[[226,1.47],[273.6,2.12],[398,1.8],[772.1,.8]];
const yN=a=>a>392.7?-15.1+(a-392.7)*1.7/388.6:-21.1+mix(LIFT,a),yS=a=>a>398?-14.75+Math.min(1,(a-398)/374.1)*1.7:-20.7+mix(LIFT,a)*5.95/6,yM=a=>a>392.7?(yN(a)+yS(a))/2:-20.9+mix(LIFT,a)*5.975/6;
const bN=a=>mix(CN,a),bS=a=>mix(CS,a),bM=a=>(bN(a)+bS(a))/2,KNOTS=[...LIFT.map(p=>p[0]),268,273.65,280,300,320,358].sort((a,b)=>a-b);
/** changes the raised ways of a tile (level.js): what is level becomes a street on the ground, the rest gets its new heights */
const LEVEL=new Set([71517,71169,71170,71167,71135,71139,71172,71173,71171]),HIGH={71168:[bN,yN],71164:[bN,yN],71175:[bS,yS],71263:[bS,yS]};
export function ways(T,X,Z){
 const back=(x,z)=>{const p=x+X-A[0],q=z+Z-A[1];return[p*U[0]+q*U[1],p*N[0]+q*N[1]]},put=(a,b,y)=>[A[0]+U[0]*a+N[0]*b-X,A[1]+U[1]*a+N[1]*b-Z,y],S=[],LN=[];let any=false;
 for(const s of T.strips){const P=[];for(let i=0;i<s.P.length;i+=3)P.push([...back(s.P[i],s.P[i+1]),s.P[i+2]]);
  const low=p=>({cls:s.cls,flags:s.flags,w:s.w,lanes:s.lanes,street:s.street,edge:s.edge,off:s.off,...p});
  if(LEVEL.has(s.edge)&&P.every(p=>p[0]>150&&p[0]<260)){any=true;LN.push(low({P:P.flatMap(p=>put(...p).slice(0,2))}));continue}
  const H=HIGH[s.edge];if(!H||P.some(p=>p[0]<180||p[0]>790)){S.push(s);continue}
  any=true;const[b,y]=H,up=P.at(-1)[0]>P[0][0],a0=Math.min(P[0][0],P.at(-1)[0]),a1=Math.max(P[0][0],P.at(-1)[0]),dist=a=>s.off+Math.abs(a-P[0][0]);
  // a strip ends where its middle meets the border of the tile, its sides miss a wedge there: every piece goes on under its neighbour
  if(a0>450||a1>450&&a0>380){const E=[P[0][0],P.at(-1)[0]].map(a=>a<450?a-3:Math.abs(a-772.1)<1?a+(P[0][0]+P.at(-1)[0]>2*a?-15:15):a);if(E[0]!==E[1]&&Math.abs(E[0]-E[1])>1){const K=[E[0],...P.slice(1,-1).map(p=>p[0]),E[1]];S.push({...s,w:HALF*2,rail:.25,off:dist(E[0]),P:K.flatMap(a=>put(a,b(a),y(a)))});continue}}
  if(a0<START-1){const Q=P.filter(p=>p[0]<START-1);Q[up?'push':'unshift']([START,b(START)]);LN.push(low({off:dist(Q[0][0]),P:Q.flatMap(p=>put(p[0],p[1],0).slice(0,2))}))}
  for(const[c,d,kind]of[[Math.max(a0,START),Math.min(a1,END),0],[Math.max(a0,END),a1,1]]){if(d-c<.5)continue;const K=[c,...KNOTS.filter(a=>a>c+.4&&a<d-.4),d>390&&d<400?d+3:d];if(!up)K.reverse();S.push({...s,kind,w:HALF*2,rail:.25,off:dist(K[0]),P:K.flatMap(a=>{const e=a===P[0][0]?P[0]:a===P.at(-1)[0]?P.at(-1):null;return put(a,e?e[1]:b(a),y(a))})})}}
 if(!any&&!S.some(s=>s.edge===71164||s.edge===71263))return;
 // the tram bed: one more raised way between the two, over their inner edges, so these have no parapet. At the far end it runs onto the southern half
 const M=[[...KNOTS.filter(a=>a<END),END],[END,376,392.7,430,500,600,700,750,760,771]],bed=a=>a>750?[bM(750)+(.85-bM(750))*(a-750)/21,yM(a)+(yS(a)-yM(a))*(a-750)/21]:[bM(a),yM(a)];
 M.forEach((K,i)=>{const L=K.map(a=>put(a,...bed(a)));let run=[];const end=()=>{if(run.length>3)S.push({kind:i,cls:11,flags:68,w:9.4,lanes:1,street:0,edge:-1,off:0,rail:.25,P:run});run=[]};
  for(let k=0;k+1<L.length;k++){const p=L[k],q=L[k+1];let t0=0,t1=1;for(const[d,v]of[[p[0]-q[0],p[0]],[q[0]-p[0],512-p[0]],[p[1]-q[1],p[1]],[q[1]-p[1],512-p[1]]]){if(d<0)t0=Math.max(t0,v/d);else if(d>0)t1=Math.min(t1,v/d);else if(v<0)t1=-1}
   if(t1-t0<1e-6){end();continue}const e=t=>p.map((v,n)=>v+(q[n]-v)*t),g=3/Math.hypot(q[0]-p[0],q[1]-p[1]);if(t0>0)end();if(!run.length)run.push(...e(t0>0?Math.max(0,t0-g):0));run.push(...e(t1<1?Math.min(1,t1+g):1));if(t1<1)end()}end()});
 T.strips=S;T.lines=[...T.lines,...LN]}

// ---------------------------------------------------------------- houses
const CHIMNEY=[-8907.1,1949.9],drum12=r=>Array.from({length:12},(_,k)=>[CHIMNEY[0]+Math.cos(k*Math.PI/6)*r,CHIMNEY[1]+Math.sin(k*Math.PI/6)*r]).flat().map(v=>+v.toFixed(2)),stack=(r,h,o)=>({ring:drum12(r),kind:7,lv:1,h,k:15,sd:.2,wall:'#b9b1a4',shape:0,one:'boiler chimney',...o});
const shed=(a0,a1,b0,b1,h,wall,o)=>({ring:flat(box4(a0,a1,b0,b1)),kind:7,lv:1,h,k:15,sd:.2,wall,shape:0,...o});
export const houses=[
 // north, from the east: grey works of three storeys, a cream house of two, the banquet hall (built below), two office houses of shell stone
 [...at(-5,50),{lv:3,kind:4,k:7,sd:.4,wall:'#968f86',h:11.4,shape:0}],[...at(60,50),{lv:2,kind:1,k:8,sd:.4,wall:'#d2c8b0',h:7.4,shape:1,roof:'#4d5250',plinth:C('#8a5a48')}],
 [...at(97,46),{gone:true}],[...at(97,80),{lv:2,kind:4,k:8,sd:.5,wall:'#d3b468',h:7.8,shape:1,roof:'#43494a'}],
 [...at(145,43),{lv:3,kind:4,k:10,sd:.7,wall:'#ab9e8b',h:12,shape:2,roof:'#5b5a58',plinth:C('#8d7466')}],[...at(204,46),{lv:3,kind:4,k:7,sd:.6,wall:'#b8a88c',h:11.8,shape:0,plinth:C('#a08a84'),shops:2}],
 [...at(180,115),HALL(9,'#bdb8ac')],[...at(253,44),{gone:true,pass:true}],
 // 14/1: four storeys in pale boards over shops; the low shop at its end; 14 with its narrow side to the road; the houses of the yard
 [...at(320,52),PANEL(4,'#c3b595',.8,{h:13.4,shape:0,shops:2})],[...at(283,62),{lv:1,kind:1,k:4,sd:.4,wall:'#cbbf9e',h:4.8,shape:0,roof:'#5f4436'}],
 [...at(378,72),PANEL(4,'#c6bb9c',.75,{h:14,shape:1,roof:'#b7b3a6'})],[...at(284,132),five('panel',{wall:'#c5b8a4'})],[...at(332,135),PANEL(4,'#bfb4a0',.7,{h:13.7,shape:0})],[...at(393,148),PANEL(4,'#c2b49c',.6,{h:13.7,shape:1,roof:'#9a3133'})],[...at(386,112),{lv:1,kind:1,k:4,sd:.3,wall:'#b3a48e',h:4.6,shape:0,roof:'#5b4336'}],
 // south: a long works, the boiler house with its chimney, the blue store and its pavilions
 [...at(-60,-80),{lv:2,kind:7,k:12,sd:.4,wall:'#c4bdae',h:8.6,shape:0}],[...at(100,-58),{lv:4,kind:7,k:4,sd:.3,wall:'#c7a892',h:17.2,shape:0}],[...at(100,-142),HALL(8.4,'#c0b8a8')],
 [...at(260,-100),{lv:1,kind:1,k:15,sd:.2,wall:'#2f478f',h:9.2,shape:0,roof:'#8b8f8e'}]];
export const build=[
 // the banquet hall: three storeys in yellowish slabs under a blue roof, a low hall with round-headed windows before them
 {ring:flat(box4(85.2,109,43.2,53.4)),kind:4,k:8,sd:.4,lv:3,h:11.2,wall:'#bfa983',shape:0,roof:'#3f6da6',one:'tole-bi-27 hall'},{ring:flat(box4(84.4,109.6,38.4,43.4)),kind:1,k:15,sd:.2,lv:1,h:4.9,wall:'#d0b67c',shape:0,one:'tole-bi-27 hall'},
 // the fuel station: a booth of grey stone, the shop behind
 shed(231.4,238,37.2,43,3.6,'#7f7b73',{kind:1}),shed(243.5,270,50.4,61,4.6,'#cdbf98',{kind:1,k:4}),
 // south: sheds and kiosks behind the trees
 shed(12,40.5,-31.4,-41,5.2,'#aeb6b6'),shed(29.6,40.5,-40.9,-66,5.2,'#a7b0b1'),shed(59.6,67.2,-23.4,-29,3.4,'#4a6f9e',{kind:1,k:4}),shed(120,145,-24,-30,3.4,'#6f7a70'),shed(148,158.4,-24.2,-28.6,2.9,'#9aa09c'),shed(160,171,-23.8,-28.8,2.9,'#8d958f'),
 stack(3.5,20),stack(2.9,40),stack(2.35,60,{far:{k:15,lv:1,h:60,wall:'#b9b1a4'}})];

// ---------------------------------------------------------------- the ground
const G=(code,P,over=true)=>[code,R(P),null,over];
/** one asphalt where the ways part and meet beside the ramps, the turn through the tram bed, the mouth of the yard of the store, the fuel station */
export const wide=[
 R([[171.5,14],[242,14],[242,23],[358.4,23],[366,25.8],[359.9,27.4],[282.7,28.6],[266,27.8],[237.4,26.8],[235.2,30.4],[224,29.3],[212,28.2],[200,27],[190,25.9],[180,24.9],[171.5,24]]),
 R([[171.5,5.6],[242,5.7],[242,-2.4],[358.4,-2.4],[364,-6.8],[287.5,-7.9],[273,-7.2],[262,-5.8],[250.4,-5.2],[244.4,-5.9],[236,-5.7],[222,-5.3],[205,-4.9],[190,-4.6],[171.5,-4.3]]),
 R([[99.6,4.4],[118.6,4.6],[117.4,6.4],[116.8,9],[117.4,11.8],[118.6,13.6],[99.6,13.4],[100.8,11.6],[101.4,9],[100.8,6.4]]),
 R([[185,-4.3],[188,-5.6],[189.6,-7.6],[190.4,-10],[191,-13],[195.2,-13],[195.6,-10],[196.6,-7.6],[198.4,-5.8],[201.6,-4.6]]),
 R([[239.4,29],[246,29.4],[246,33.4],[247,34],[263.6,34.2],[264.6,33.4],[264.6,30],[271,30],[271,32.4],[269.4,34.4],[269.4,49.8],[243.6,49.8],[239.6,45.6],[239,32]])];
export const inlay=[
 // grass from kerb to kerb between the roads and behind the kerbs: no ditch on any picture
 G(0,[[7.5,0],[7.5,16],[102.4,16],[102.4,2]]),G(0,[[115.6,2],[115.6,16],[243,16],[243,4]]),
 // one lawn from kerb to houses on the north side, the paving is cut into it: pieces laid side by side leave dark slits
 G(0,[[3,22],[3,30.7],[26.6,31],[84,31],[84,33],[176,33],[236.8,33],[236.8,24],[118,22]]),G(2,[[3,22.4],[3,30.6],[84,30.8],[84,28.2],[37,28.1],[37,25.6],[9.4,25.5],[9.4,22.4]]),
 G(0,[[4,-9.4],[4,-4],[50,-3],[184.5,-3],[184.5,-9],[60,-9]]),
 // paved from the kerb: the stop, before the banquet hall, along the office houses, the court of the cream house
 G(2,[[37,22.4],[37,28.3],[62,28.3],[62,22.4]]),G(2,[[82.4,23],[82.4,38.6],[111.6,38.6],[111.6,33],[118,33],[118,23.2]]),G(2,[[118,28],[118,32.95],[173.3,32.85],[179.6,33],[179.6,36.1],[236.5,36.1],[236.5,31.5],[224,30.6],[204,28.8],[178,28]]),G(2,[[48,30.6],[48,42.95],[75,42.95],[75,30.6]]),
 G(2,[[246,31],[246,33.5],[247,34.1],[263.6,34.3],[264.6,33.5],[264.6,31.1]]),G(2,[[199.6,-13],[196,-13],[196,-16],[199.6,-16]])];
export const clear=[R(box4(-9,245,-3,15.5)),R(box4(-2,238,22,33)),R([[82,30],[118,30],[118,38.4],[82,38.4]]),R(box4(176,270,29,49.5)),R(box4(226,412,-3.2,27.5)),R(box4(412,775,-4.6,24.4)),R(box4(48,75,28,42)),R(box4(184,203,-16,-3)),R(box4(8,184,-9,-3)),R(box4(60,86,-31,-20)),R(box4(118,172,-31,-23)),R(box4(11,41,-67,-30))];
const TREES=[
 // old poplars and elms on the north side as far as the stop, the lone oak before the west end of 303
 [11.6,24.4,17,'street'],[14.8,32.2,19,'street'],[19.9,33,16.5,'elm'],[24.4,24.2,18,'street'],[31.6,32.4,14,'elm'],[66.8,24.5,8.5,'elm'],[168.6,25.3,15.5,'oak'],
 // birches and willows on the south side
 [9.6,-8.8,9,'birch'],[14.4,-12.6,11,'birch'],[21.2,-8.6,8,'birch'],[27.4,-13.2,12.5,'elm'],[33.6,-9.4,10,'birch'],[42,-14.6,11.5,'elm'],[63.2,-9.6,12,'elm'],[67.8,-13.4,9.5,'birch'],[72.6,-8.8,10.5,'birch'],[76.4,-14.8,13,'elm'],[82.6,-10.4,8.6,'birch'],[88.2,-14.2,11,'birch'],
 [117.4,-8.4,13,'elm'],[121.8,-13.6,11.5,'elm'],[127.4,-9.6,9,'birch'],[117,-27,10,'elm'],[146.6,-26.4,12,'elm'],[182.6,-10.8,9.5,'elm'],
 // the thicket on the grass between the ramp and the yard of the store
 [208.4,-9.2,7.5,'elm'],[213.2,-7.6,9,'elm'],[216.8,-11.4,8,'birch'],[221.6,-8.6,10,'elm'],[226.4,-11.6,8.5,'elm'],[230.2,-8.8,9.5,'elm'],[235.4,-11.8,7,'elm'],[240.8,-10.2,8.6,'elm'],
 // before the house 14/1, and firs on the island at Sain
 [306,38.6,5.6,'elm'],[316.4,39.4,6.4,'elm'],[331.2,38.8,5,'elm'],[386.6,38.2,7,'elm'],[424.6,37.4,7.5,3],[428.4,41.4,6,3],[431.6,36.2,8,3],[434.2,43.6,6.8,3],[436.8,38.6,7.4,3],[429.4,33.4,13,'oak']];
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)},SHRUBS=[[277.2,39.4,2.6],[280.4,38.8,2.2],[287,39.4,2.7],[291.4,38.6,2.1],[296.8,39.6,1.7],[312,39.8,1.8],[322.6,39.2,2],[338,39.6,1.6]];
for(let a=119.5;a<146;a+=1.9)if(h(a,3)>.3)SHRUBS.push([a,25.1+h(a,4)*.8,1.1+h(a,5)*1.2]);for(let a=396;a<412;a+=1.7)SHRUBS.push([a,36.2+(a-396)*.42+h(a,6)*.6+4,1.5+h(a,7)*.8]);
export const trees=[...TREES,...SHRUBS.map(p=>[...p,4])].map(([a,b,...o])=>[...at(a,b),...o]);
/** tall lamps with two arms between the roads, one arm over the side road; those on the bridge are drawn below, the game sets lamps on the ground only */
const LAMPS=[26,59.5,95,134,168.6,201.8],HIGHLAMPS=[236,270,302,334,366.4,398,430,462,494,527,559,592,624,657,690,722],SIDE=[196.5,254.6];
export const median=[{x0:-9040,x1:-8830,a:Math.atan2(N[1],N[0]),at:LAMPS.map(a=>at(a,12.3))}];
const SN=a=>a<230?26.6+(a-190)*.09:32.2;
export const lamps=SIDE.map(a=>[...at(a,SN(a)+(a<200?.4:0)),Math.atan2(-N[1],-N[0]),1]);
export const boards=[board(at(35,38.4),EAST,3,1)];
export const things=[[...at(7.4,30.2),SOUTH,'bin'],[...at(51.4,27.4),SOUTH,'bin'],[...at(292.6,35.2),SOUTH,'bin']];
export const fences=[
 // panels of concrete and grey gates before the yard of the works; black railings between the fuel station and the shop
 {kind:1,h:2.3,P:R([[15,38],[36,38.2]])},{kind:4,h:2.2,P:R([[36.4,38.2],[47,38.4]])},{kind:0,h:1.4,P:R([[271.6,37.2],[276,37.4]])},
 // solid only: the pumps, the price post
 {kind:5,h:1.4,P:R([[248.4,41],[259,41]])},{kind:5,h:3,P:R([[260.2,32.8],[263,32.8]])}];
export const cars=[[88,28.6],[97.4,28.4],[126,-12],[139.4,-12.2],[152.6,-12],[166,-11.8]].map(([a,b])=>[...at(a,b),U[0],U[1]]);
const paint=(p,q,w=.12,kind=0,v)=>{const a=at(...p),b=at(...q),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[+((a[0]+b[0])/2).toFixed(2),+((a[1]+b[1])/2).toFixed(2),(b[0]-a[0])/l,(b[1]-a[1])/l,+l.toFixed(2),w,kind,...v?[v]:[]]};
/** places that were mended, cracks; the broad joint where the side road leaves the ramp was wet and broken on the picture */
export const marks=[[22,20.4,4.2,1.7,.34],[58,15.6,6,1,.4],[92,20.8,3,2.2,.3],[128,16.2,7.4,1.1,.38],[151,21,3.6,1.9,.32],[199,24,5.4,2.4,.36],[218,26,7,1.8,.42],[36,-1.2,5,1.4,.34],[84,2.2,3.4,2,.3],[141,-1.8,8,1,.4],[206,-1.6,4,2.2,.34],[262,29,4.4,1.2,.4],[318,28.4,3.4,1.8,.32]].flatMap(([a,b,l,w,v])=>[paint([a-l/2,b],[a+l/2,b],w,2,v),...[-1,1].map(s=>paint([a-l/2,b+s*w/2],[a+l/2,b+s*w/2],.05,2,.8))]).concat([[[40,21.8],[41,19],[40.2,16],[41.4,13.8]],[[176,20],[180,20.4],[185,19.8],[190.6,20.6]],[[222,24],[227,24.6],[231,24.1]],[[330,30],[334,29.4],[339,29.8]]].flatMap(P=>P.slice(1).map((p,i)=>paint(P[i],p,.045,2,.7))),
 // the lanes between the last marks of the map and the ramps
 [bN,bS].flatMap(b=>[176,184,192,200,208,216,224].map(q=>paint([q,b(q)],[q+3,b(q+3)]))));

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
/** from left to right as seen from outside */
const WALL={cream:onWall([60,50],[75.6,43],[37.2,42.9]),hall:onWall([97,48],[109,43.2],[85.2,43.2]),low:onWall([97,40.6],[109.6,38.4],[84.4,38.4]),lowE:onWall([97,40.6],[84.4,38.4],[84.4,43.4]),
 h303:onWall([145,43],[173.1,32.9],[117.9,33]),e303:onWall([145,43],[117.9,33],[118,53.6]),h305:onWall([204,46],[227.6,36.1],[179.8,36.2]),booth:onWall([234,40],[238,37.2],[231.4,37.2]),shop:onWall([256,55],[270,50.4],[243.5,50.4]),
 dent:onWall([283,62],[290.1,42.8],[276.8,42.7]),h14a:onWall([320,52],[351.3,44],[290.1,42.8]),e14a:onWall([320,52],[290.1,42.8],[290.1,60.1]),s14:onWall([378,72],[389.2,41.6],[370.7,40.5]),e14:onWall([378,72],[370.7,40.5],[367.1,103.3]),
 store:onWall([260,-100],[222,-35.9],[290.5,-34]),boiler:onWall([100,-58],[61.3,-49.4],[137.8,-48.7])};
const RED=C('#b3211c'),YELLOW=C('#d99a16'),RUST=C('#8d7c69'),SAND=C('#7f766a'),KERB=C('#76736c'),STONE=C('#5a433a'),STONE2=C('#6d5a50'),JOINT=C('#40332b'),CREAM=C('#d6c190'),BLUE=C('#1d57a8'),SIDING=C('#c3b595'),PINK=C('#cf9f8e'),FIN=C('#8f7f68'),TILE=C('#ab918b');
export function draw(kit){
 const{S,X,Z,here,y,hash}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U),{quad,house,drum}=tools(kit),pt=(a,b,h)=>{const p=at(a,b);return[p[0]-X,h,p[1]-Z]},on=(a,b)=>here(...at(a,b)),up=[0,1,0];
 // ---- the ramps and the bridge
 const n=[N[0],0,N[1]],s=[-N[0],0,-N[1]],outer=[[bN,yN,1,n],[bS,yS,-1,s]];
 /** rough slabs of brown stone, no two of one size or tone. p(u, v) = the point u metres along and v up the wall, top(u) = its height */
 const clad=(u0,u1,p,top,nn,here2=()=>true)=>{const cw=1.05,ch=.78,n=Math.round((u1-u0)/cw),d=(u1-u0)/n,V=(i,j)=>[i===0||i===n?u0+i*d:u0+(i+(hash(i*3+u0,j*5,91)-.5)*.62)*d,j===0?0:(j+(hash(i*7,j*3+u0,92)-.5)*.62)*ch];
  for(let i=0;i<n;i++){const m=u0+(i+.5)*d;if(!here2(m))continue;const H=top(m);quad(S.trim,p(u0+i*d,0),p(u0+(i+1)*d,0),p(u0+(i+1)*d,top(u0+(i+1)*d)),p(u0+i*d,top(u0+i*d)),nn,JOINT);
   for(let j=0;j*ch<H+.3;j++){const Q=[V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1)].map(([u,v])=>[u,Math.min(v,top(u)-.01)]);if(Math.max(Q[2][1]-Q[1][1],Q[3][1]-Q[0][1])<.05)continue;const cu=Q.reduce((t,q)=>t+q[0]/4,0),cv=Q.reduce((t,q)=>t+q[1]/4,0),w=hash(i*5+u0,j*11,93),k=.78+.42*hash(i*11,j*7+u0,94),c=STONE.map((t,e)=>(t+(STONE2[e]-t)*(w>.8?.9:w*.4))*k);
    quad(S.trim,...Q.map(([u,v])=>p(cu+(u-cu)*.98,cv+(v-cv)*.972,.02)),nn,c)}}};
 for(const[b,yy,g,nn]of outer){const e=a=>b(a)+g*(HALF+.335),low=a=>{const p=at(a,e(a));return y(...p)-.2};
  clad(246,END,(a,v,o=0)=>pt(a,e(a)+g*o,low(a)+v),a=>yy(a)+.05-low(a),nn,a=>on(a,e(a)));
  // a narrow ledge along the foot of the wall
  for(let a=248;a<END-.1;a+=8){const m=Math.min(END,a+8),q=b(a)+g*(HALF+.62);if(!on(a,q))continue;const lo=low(a),lm=low(m),o=g*.3;quad(S.trim,pt(a,q-o,lo+.36),pt(m,q-o,lm+.36),pt(m,q+o,lm+.36),pt(a,q+o,lo+.36),up,KERB);quad(S.trim,pt(a,q+o,lo),pt(m,q+o,lm),pt(m,q+o,lm+.36),pt(a,q+o,lo+.36),nn,KERB)}
  deckRail(kit,at,{a0:240,a1:771,line:a=>b(a)+g*(HALF+.15),level:a=>yy(a)+.27,post:YELLOW,pipe:RUST});
  // lane marks and the edge line
  for(let a=232;a<771;a+=8){if(on(a,b(a)))quad(S.trim,...[[a,-.06],[a+3,-.06],[a+3,.06],[a,.06]].map(([u,w])=>pt(u,b(u)+w,yy(u)+.034)),up,PALE);if(on(a,b(a)+g*3.9))quad(S.trim,...[[a,3.86],[a+8,3.86],[a+8,3.98],[a,3.98]].map(([u,w])=>pt(Math.min(771,u),b(u)+g*w,yy(Math.min(771,u))+.034)),up,PALE)}}
 // the end of the fill under the first span
 {const b0=bS(END)-HALF-.3,b1=bN(END)+HALF+.3,lo=b=>y(...at(END,b))-.2;clad(b0,b1,(b,v,o=0)=>pt(END+.02+o,b,lo(b)+v),b=>(b<bS(END)+HALF?yS:b>bN(END)-HALF?yN:yM)(END)-1-lo(b),[U[0],0,U[1]],b=>on(END,b))}
 // the tram bed: sand and dry earth between two kerbs, four old rails
 for(let a=230;a<750;a+=6){const m=Math.min(750,a+6),i=u=>[bS(u)+HALF,bN(u)-HALF];if(!on(a,bM(a)))continue;const[p,q]=i(a),[r,t]=i(m),k=.97+.06*hash(a,a*3,92),c=SAND.map(v=>v*k);
  quad(S.trim,pt(a,p,yM(a)+.12),pt(m,r,yM(m)+.12),pt(m,t,yM(m)+.12),pt(a,q,yM(a)+.12),up,c);
  for(const[f,g,yy]of[[p,r,yS],[q,t,yN]]){const d=f===p?1:-1,w=.28*d;quad(S.trim,pt(a,f,yy(a)+.2),pt(m,g,yy(m)+.2),pt(m,g+w,yy(m)+.2),pt(a,f+w,yy(a)+.2),up,KERB);quad(S.trim,pt(a,f,yy(a)),pt(m,g,yy(m)),pt(m,g,yy(m)+.2),pt(a,f,yy(a)+.2),d>0?s:n,KERB);quad(S.trim,pt(a,f+w,yM(a)),pt(m,g+w,yM(m)),pt(m,g+w,yy(m)+.2),pt(a,f+w,yy(a)+.2),d>0?n:s,KERB)}}
 for(const o of[-1.9,1.9])raisedTrack(kit,at,{a0:9,a1:748,step:8,line:a=>(a<226?9.3:bM(a))+o,level:a=>a<START?null:yM(a)+.12,gap:[99,118.5],rail:C('#6a4a38'),bed:a=>a<232?C('#736a5c'):null});
 for(const a of HIGHLAMPS){const b=bN(a)-HALF-.85;if(on(a,b))streetMast(kit,at,a,b,yM(a)+.1,{h:10,arms:[1,-1]})}
 // concrete posts of the tram wire
 for(const a of[18,64,122,152,188]){const q=place(a,8.9);if(q){q.B(S.trim,0,0,4.1,.26,8.4,.26,C('#a5a199'),false);q.rod(S.met,[0,0,6.6],[0,3.1,6.8],.04,STEEL);q.rod(S.met,[0,0,6.6],[0,-3.1,6.8],.04,STEEL);q.post(0,0,.24)}}
 // ---- signs: the crossing, the place for the disabled, the nose between ramp and side road
 roadSign(place(-5.4,24.1),{g:-1,h:2.7});roadSign(place(2.8,13.2),{g:-1,h:2.7});roadSign(place(2.6,-7.4),{g:1,h:2.7});roadSign(place(150,24.6),{kind:'parking',g:-1,h:2.6});
 {const q=place(239.2,24.05);if(q){q.rod(S.met,[0,0,-.1],[0,0,2.6],.035,STEEL);q.B(S.met,-.05,0,1.15,.05,.62,.6,YELLOW,true);for(const e of[-.14,.06])q.Q(S.met,[[-.085,-.28,1.02+e],[-.085,0,1.2+e],[-.085,0,1.32+e],[-.085,-.28,1.14+e]],[-1,0],DARK),q.Q(S.met,[[-.085,.28,1.02+e],[-.085,0,1.2+e],[-.085,0,1.32+e],[-.085,.28,1.14+e]],[-1,0],DARK);
  for(let k=0;k<8;k++){const t=k*Math.PI/4,p=[-.06,Math.cos(t)*.36,2.2+Math.sin(t)*.36],r=[-.06,Math.cos(t+Math.PI/4)*.36,2.2+Math.sin(t+Math.PI/4)*.36];for(const f of[-1,1])q.Q(S.met,[[f*.02-.04,0,2.2],[f*.02-.04,...p.slice(1)],[f*.02-.04,...r.slice(1)],[f*.02-.04,0,2.2]],[f,0],f<0?BLUE:STEEL)}
  for(const e of[-.13,.13])q.Q(S.met,[[-.07,e-.03,2.02],[-.07,e+.03,2.02],[-.07,e*1.7+.03,2.36],[-.07,e*1.7-.03,2.36]],[-1,0],PALE);q.post(0,0,.12)}}
 // ---- the cream house: a foot of brown brick, boards
 {const W=wall('cream');if(W){W.B(S.trim,W.L/2,1.45,.06,W.L,3.1,.12,C('#9c7360'));for(const u of[5,11,17,23])displayWindow(kit,W,u,2.6,{trade:u%2?'office':'showcase',bottom:.7,top:2.5});sign(kit,W,9,5,3.55,{text:'ДҮКЕН • МАГАЗИН',color:RED,height:.7});W.B(S.met,20,3.55,.16,7,.7,.2,PALE)}}
 // ---- the banquet hall
 {const W=wall('hall');if(W){W.B(S.trim,W.L/2,10.9,.14,W.L+.3,.34,.34,C('#3a669c'));W.B(S.trim,W.L/2,7.4,.03,W.L,.05,.08,C('#94805a'));sign(kit,W,W.L/2-1,9,6.35,{text:'РЕСТОРАН',color:C('#7d1f28'),height:1});for(const u of[4.4,14.4,20.6])W.B(S.met,u,7.3,.24,.8,.56,.34,C('#c9c7c0'))}}
 {const W=wall('low');if(W){const T=C('#a8745a');W.B(S.trim,W.L/2,.35,.07,W.L+.1,.9,.16,T);W.B(S.trim,W.L/2,4.35,.16,W.L+.4,.34,.4,CREAM);W.B(S.trim,W.L/2,3.95,.08,W.L,.12,.18,CREAM);const nW=8,d=(W.L-6)/nW;
  for(let k=0;k<nW;k++){const u=5.2+d*(k+.5),r=.62;W.B(S.met,u,1.85,.06,r*2,1.9,.08,[.045,.055,.065]);for(let j=0;j<6;j++){const t=j*Math.PI/6,v=t+Math.PI/6,p=(z,q,o)=>W.at(u+Math.cos(z)*q,2.8+Math.sin(z)*q,o);quad(S.met,p(t,r,.1),p(v,r,.1),p(v,0,.1),p(t,0,.1),[W.nx,0,W.nz],[.045,.055,.065]);quad(S.trim,p(t,r,.13),p(t,r+.14,.13),p(v,r+.14,.13),p(v,r,.13),[W.nx,0,W.nz],CREAM)}for(const e of[-r-.07,r+.07])W.B(S.trim,u+e,1.85,.08,.14,1.9,.12,CREAM);W.B(S.met,u,1.95,.11,.06,2.2,.04,T);W.B(S.trim,u,.86,.1,1.6,.1,.2,CREAM);if(k)W.B(S.trim,u-d/2,2.2,.08,.34,3.4,.14,CREAM)}
  // the entrance at the west end under a round gable
  W.B(S.trim,2.4,2.5,.35,3.6,5,.7,C('#c9ae72'));W.B(S.met,2.4,1.25,.72,1.7,2.5,.06,C('#3d2a20'));W.B(S.met,2.4,1.25,.76,.05,2.4,.03,YELLOW);for(let j=0;j<8;j++){const t=j*Math.PI/8,v=t+Math.PI/8,p=(z,q,o)=>W.at(2.4+Math.cos(z)*q,5+Math.sin(z)*q*.62,o);quad(S.trim,p(t,1.8,.7),p(v,1.8,.7),p(v,0,.7),p(t,0,.7),[W.nx,0,W.nz],C('#c9ae72'));quad(S.trim,p(t,1.8,.72),p(t,2,.72),p(v,2,.72),p(v,1.8,.72),[W.nx,0,W.nz],CREAM);quad(S.trim,p(t,2,0),p(v,2,0),p(v,2,.72),p(t,2,.72),[U[0]*-Math.cos(t+.2),Math.sin(t+.2),U[1]*-Math.cos(t+.2)],CREAM)}}
  const E=wall('lowE');if(E){E.B(S.trim,E.L/2,4.35,.16,E.L+.3,.34,.4,CREAM);E.B(S.trim,E.L/2,.35,.07,E.L,.9,.16,C('#a8745a'));E.B(S.met,E.L/2,2.2,.08,1.6,1.1,.08,C('#2e6e4a'))}}
 // ---- 303: gables between the windows of the top floor, a ribbon of attic windows, a red awning, round balconies at the west end
 {const W=wall('h303');if(W){const PEAK=C('#b6a896'),k=Math.floor((W.L-.9)/3.2),d=(W.L-.9)/k;for(let i=0;i+1<k;i+=2){const u=.45+d*(i+1),p=(x,z,o)=>W.at(u+x,z,o),q=[W.nx,0,W.nz];if(u<9)continue;quad(S.trim,p(-3,10.55,.05),p(3,10.55,.05),p(0,11.85,.05),p(0,11.85,.05),q,PEAK);for(const g of[-1,1])quad(S.trim,p(g*3.15,10.5,.1),p(g*2.8,10.5,.1),p(0,11.72,.1),p(0,11.92,.1),q,PEAK.map(v=>v*.7))}
  for(const z of[4.05,7.85])W.B(S.trim,W.L/2,z,.05,W.L,.12,.12,FIN);W.B(S.trim,W.L/2+4,.2,.07,W.L-8,1.1,.16,C('#8d7466'));
  shopSigns(kit,wall,[['h303',14,32,3.3,1.3,C('#8a2f2a')]]);sign(kit,W,37,4.6,3.6,{text:'БАНКОМАТ 24',color:C('#1f7f92'),height:.7});sign(kit,W,43.4,3.2,7.9,{text:'САЛОН КРАСОТЫ',color:C('#8c3a56'),height:.6});for(const[u,t]of[[37,'bank'],[42,'office'],[47.4,'showcase'],[17,'clothes'],[22,'showcase'],[27,'office']])displayWindow(kit,W,u,2.8,{trade:t});
  for(let f=0;f<3;f++){const z=3.75+f*3.35,m=9;for(let i=0;i<m;i++){const t=i*Math.PI/m,v=t+Math.PI/m,p=(e,h)=>W.at(4.4+Math.cos(e)*2.9,h,Math.sin(e)*1.5+.02),mid=h=>W.at(4.4,h,.02),q=[-Math.cos(t+.17)*U[0]-Math.sin(t+.17)*N[0],0,-Math.cos(t+.17)*U[1]-Math.sin(t+.17)*N[1]],c=C('#7e7568'),w=f<2?RUST:C('#c9c5ba');quad(S.trim,p(t,z-.18),p(v,z-.18),p(v,z),p(t,z),q,c);quad(S.trim,p(t,z),p(v,z),mid(z),mid(z),up,c);quad(S.trim,p(t,z-.18),p(v,z-.18),mid(z-.18),mid(z-.18),[0,-1,0],c.map(e=>e*.5));quad(S.trim,p(t,z),p(v,z),p(v,z+1.02),p(t,z+1.02),q,w.map(e=>e*(.85+.2*(i%2))))}W.B(S.met,4.4,z+1.15,.03,1.5,2.1,.05,[.05,.06,.07])}
  for(const[u,h1]of[[12,6],[21,9.4],[26,6],[34,9.4],[40,6],[49,9.4]])W.B(S.met,u,h1,.24,.8,.56,.34,C('#c9c7c0'))}
  const E=wall('e303');if(E){E.B(S.trim,E.L/2,12,.05,E.L-2,1.5,.1,C('#cfc8b8'));for(let i=0;i<6;i++)E.B(S.met,2.6+i*(E.L-5)/5,12,.09,1.7,1,.08,[.07,.09,.11]);E.B(S.trim,E.L/2,.2,.07,E.L,1.1,.16,C('#8d7466'))}}
 // ---- 305: pink tiles on the ground floor, shutters and grilles, boards of the shops
 {const W=wall('h305');if(W){W.B(S.trim,W.L/2,1.35,.05,W.L,3.3,.1,TILE);W.B(S.trim,W.L/2,3.15,.09,W.L,.14,.18,FIN);W.B(S.trim,W.L/2,11.75,.3,W.L+.6,.18,.7,C('#4f4b46'));
  for(const[u,w,c]of[[4.4,3.2,0],[9,2.6,0],[13.2,2.6,1],[24.4,2.6,1],[30,3,0],[41,3,1]]){if(c)displayWindow(kit,W,u,w,{trade:u>30?'food':'office',bottom:.8,top:2.6});else{W.B(S.met,u,1.65,.1,w,1.9,.1,C('#b9b3aa'));for(let k=0;k<7;k++)W.B(S.met,u,.85+k*.27,.16,w,.03,.02,C('#8d8880'))}}
  for(const u of[16.8,35.6]){W.B(S.met,u,1.12,.1,1.3,2.35,.1,C('#7f7c76'));W.B(S.met,u,1.08,.14,1.02,2.12,.08,C('#c9c6bd'));W.B(S.met,u+.38,1.05,.2,.05,.2,.05,DARK);W.B(S.trim,u,.02,.55,1.7,.16,1.1,C('#8b8881'));W.B(S.met,u,2.55,.7,2,.08,1.3,C('#6d7478'))}sign(kit,W,20.8,3.4,3.7,{text:'Мини-маркет',color:RED,height:.75});sign(kit,W,43.4,4.6,3.6,{text:'Телефоны • Ремонт',color:C('#1f7f92'),height:.8});sign(kit,W,28,3.6,6.9,{text:'Ателье',color:C('#5d5a58'),height:.8});
  for(const[u,h1]of[[3,8.7],[7.6,5.2],[12,8.7],[15.4,5.2],[22.8,5.2],[26.6,8.7],[33,5.2],[38,8.7]])W.B(S.met,u,h1,.24,.8,.56,.34,C('#cfcdc6'))}}
 // ---- the fuel station: a red canopy on four posts, pumps on an island, the price post, the booth
 {const q=canopy(place(253.7,38.6),{l:14.5,w:7.4,h:4.9,edge:RED,posts:[[-4.6,-2.4],[4.6,-2.4],[-4.6,2.4],[4.6,2.4]]});if(q){q.B(S.trim,0,2.4,-.1,11,.6,1.3,KERB);for(let u=-5.4;u<5.5;u+=.6)q.B(S.trim,u,3.06,.1,.3,.2,.04,YELLOW);for(const u of[-2.4,2.4]){q.B(S.met,u,2.4,.95,.95,1.6,.55,RED);q.B(S.met,u,2.4,1.45,.7,.45,.58,PALE);q.rod(S.met,[u+.55,2.4,1.5],[u+.6,2.4,.35],.025,DARK)}}}
 {const q=place(261.6,32.8);if(q){q.B(S.trim,0,0,.4,3,.8,1,C('#a9a69d'),false);q.B(S.met,0,0,3.9,2.3,6.2,.34,RED,true);q.B(S.met,0,0,5.62,2.32,.16,.36,YELLOW,true);for(let k=0;k<4;k++)for(const f of[-1,1])q.B(S.met,.5,f*.18,4.8-k*.55,.8,.34,.03,DARK,true),q.B(S.met,-.55,f*.18,4.8-k*.55,.4,.26,.03,PALE,true)}}
 {const W=wall('booth');if(W){W.B(S.met,W.L/2,3.2,.3,W.L+.8,.9,.9,PALE);W.B(S.met,W.L/2,3.05,.78,W.L+.8,.3,.04,BLUE);W.B(S.gl,2.2,1.6,.08,2,1.3,.1,[.06,.08,.1]);W.B(S.met,5,1.05,.08,.95,2.1,.08,C('#6d7478'))}const V=wall('shop');if(V){sign(kit,V,19,6,3.6,{text:'Дүкен 24/7',color:RED,height:.8});displayWindow(kit,V,16.6,2.6,{trade:'food'});displayWindow(kit,V,21.6,2.6,{trade:'cafe'})}}
 // ---- 14/1: the pink end, the low shop in boards, awnings of the shops
 {const E=wall('e14a');if(E){unhang(kit,E,[[E.L/2,8,E.L,13]]);E.B(S.trim,E.L/2,6.7,.06,E.L+.1,14.2,.12,PINK);E.B(S.trim,E.L/2,13.5,.1,E.L+.3,.24,.3,C('#6b4a40'));for(const z of[5.6,8.8,11.8])E.B(S.met,E.L-4,z,.14,.9,1.2,.05,[.07,.08,.09]);}}
 {const W=wall('dent');if(W){W.B(S.trim,W.L/2,3.6,.08,W.L,2.2,.14,C('#c9bd9c'));for(let k=0;k<7;k++)W.B(S.trim,W.L/2,2.7+k*.3,.16,W.L,.03,.02,C('#9d9276'));sign(kit,W,4,4.4,3.7,{text:'СТОМАТОЛОГИЯ',color:C('#a02a55'),height:.8});displayWindow(kit,W,3.4,3,{trade:'clinic'});displayWindow(kit,W,9.4,2.6,{trade:'office'})}}
 {const W=wall('h14a');if(W){const u=a=>351.3-a;for(const z of[4.05,7.2,10.3])W.B(S.trim,W.L/2,z,.05,W.L,.16,.12,C('#a69a7c'));W.B(S.trim,W.L/2,13.5,.3,W.L+.6,.16,.7,C('#564840'));shopSigns(kit,wall,[['h14a',u(301),u(291),3.3,1.4,C('#a3262b')]]);sign(kit,W,u(296),5.4,3.75,{text:'Телефоны • Ремонт',color:C('#a3262b'),height:.62,offset:.5,depth:.06});
  for(const[a,w,t]of[[297,3,'office'],[319,4.6,'cafe'],[327.5,3,'bakery'],[341,4,'showcase'],[346.6,2.6,'office']])displayWindow(kit,W,u(a),w,{trade:t});sign(kit,W,u(319),6,3.5,{text:'Чайхана',color:C('#4a433c'),height:.9});sign(kit,W,u(343.6),6,3.5,{text:'КӨШІРМЕ • КОПИЦЕНТР',color:C('#1c4e92'),height:.9});
  for(const[a,z]of[[294,8.6],[299,5.6],[304,11.7],[311,8.6],[317,5.6],[323,11.7],[330,8.6],[336,5.6],[344,11.7],[348,8.6]])W.B(S.met,u(a),z,.24,.8,.56,.34,C('#cfcdc6'))}}
 // ---- 14: pale green plaster on the blind end, a pink band under the roof, a red door and a counter on the side of the drive
 {const W=wall('s14');if(W){unhang(kit,W,[[W.L/2,7.4,W.L,14.6]]);W.B(S.trim,W.L/2,6.9,.06,W.L,14.2,.12,C('#a9b79f'));W.B(S.trim,W.L/2,3.2,.13,W.L,6.4,.04,C('#b3ad82'));W.B(S.trim,W.L-.4,6.9,.1,.8,14.2,.2,PINK);for(const[u,z]of[[8,8.4],[11.4,11.6],[8,5.2]])W.B(S.met,u,z,.16,1,1.3,.05,[.07,.08,.09])}
  const E=wall('e14');if(E){E.B(S.trim,8.5,13.2,.05,17,.9,.12,PINK);E.B(S.trim,5.4,8.5,.05,.7,10,.12,PINK);E.B(S.met,1.6,1.1,.1,1.1,2.2,.1,C('#7d1f28'));E.B(S.met,4.4,1.15,.5,1.4,2.3,1,RED);sign(kit,E,11,4.6,1.5,{text:'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',color:RED,height:1.1});E.B(S.met,6.6,3,.5,9,.08,1,C('#a3262b'))}}
 // ---- south: the band over the front of the store, tall windows of the boiler house, red rings on the chimney
 {const W=wall('store');if(W){W.B(S.met,W.L/2,8.5,.12,W.L,1.2,.2,C('#22357a'));W.B(S.met,W.L/2,.5,.08,W.L,1.2,.14,C('#8f9294'));for(const u of[14,30,46])W.B(S.met,u,2,.1,3.6,3.8,.1,C('#c5c8c8'))}
  const V=wall('boiler');if(V){const k=12,d=V.L/k;for(let i=0;i<k;i++)V.B(S.trim,d*i+.3,8.6,.12,.5,17,.24,C('#b2937e'));V.B(S.trim,V.L/2,16.9,.14,V.L+.2,.4,.3,C('#8f7565'))}}
 {const H=house(...CHIMNEY);if(H)for(const[r,z]of[[2.4,57.6],[2.4,51.6],[2.4,45.6],[2.95,38]]){const e=r+.06;drum(H,...CHIMNEY,S.trim,e,z-1.4,e,z+1.4,C('#a5463a'),16)}}
 raisedBoom(place(197.4,-15.4))}
