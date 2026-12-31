// Tole bi, piece 42: from (-14296, 4065) 343 m west to Altyn Orda street, both sides. A wide road over open ground: no house stands on its first line, the first roofs are 30 m and more behind the southern wall and beyond Altyn Orda.
// Built in 2023 (gov.kz, 11 March 2024). Axes, lanes, the stop, the track, the pylons of the 220 kV line: OpenStreetMap, December 2026. Everything else: the satellite picture of 1 September 2025 (Esri, 0.34 m a pixel): the true width
// of the asphalt, pits of the saplings, narrow paths between the halves and the service roads, two shelters, walls, sheds, stacks of concrete slabs, heaps of earth, the green hall, thickets.
// On NO photograph from the ground, and therefore plain: heights and walls of the halls and sheds, material of the walls, kinds of the trees, lamps, the shape of the pylon.
// Written by a = metres west along the chord and b = metres north of it: at(a, b), the same line as in piece 41. Format: README.md here.
import {r2,C} from './republic-parts.js';
import {fence,streetLamp,streetObjects,turned,pylon} from './street-kit.js';
import {HALL} from './kit.js';
const L=Math.hypot(340,47),U=[-340/L,47/L],N=[-47/L,-340/L];
export const at=(a,b)=>r2([-14296+U[0]*a+N[0]*b,4065+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p));
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const line=K=>a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
const steps=(a0,a1,s)=>{const o=[];for(let a=a0;a<a1-s*.4;a+=s)o.push(a);o.push(a1);return o};

// ---------------------------------------------------------------- the edges of the asphalt as it is; the service roads of the map (4.4 m) are true enough
const NTOP=[[0,2.4],[60,-4.2],[100,-7.9],[140,-11.8],[180,-11.4],[204,-9.2]],NWEST=[[206,1.2],[222,.7],[240,-2.7],[256,-3.8],[300,-.7],[330,2.5]],NBOT=[[0,-9.45],[12,-11.2],[41.9,-14.7],[60,-17],[100,-20.3],[140,-24],[180,-24],[204,-23],[240,-19.4],[265,-14.8],[300,-11],[330,-7.2]];
const STOP=[[0,-24.5],[60,-30.7],[100,-34.6],[140,-38],[180,-38.9],[205,-37.8],[220,-36],[261,-31],[300,-26.4],[336,-22.8]],SBOT=[[0,-35.7],[60,-42.1],[100,-47.6],[140,-51.4],[180,-50.7],[205,-49.2]],SWEST=[[226,-44.2],[245,-43.4],[256,-43.2],[300,-38.5],[330,-35.2]];
const NT=line(NTOP),NW=line(NWEST),NB=line(NBOT),ST=line(STOP),SB=line(SBOT),SW=line(SWEST);
const NL=line([[0,9],[39.8,4.5],[79.4,0],[121.1,-3.3],[172.2,-4.6],[203.6,-2.6]]),SL=line([[0,-44],[47.1,-48.4],[150.6,-57.8],[199.6,-56.5],[212.5,-53.8]]);
export const wide=[
 R([[-.6,2.5],...NTOP,[206.6,-7.4],[203,-4.6],[192,-3.6],[199,-1],...NWEST,[334,4.4],[336.4,7],[337.4,10.4],[341,10.4],[347,-8],[344,-13],[341.6,-9.6],[337,-7],...NBOT.slice().reverse(),[-.6,-9.4]]),
 R([[-.6,-24.4],...STOP,[341.4,-20.6],[344.6,-16.4],[349,-16],[356,-40],[354,-47.4],[351.4,-47.4],[348.4,-41],[344,-36.8],[338,-34.8],...SWEST.slice().reverse(),[221.6,-46],[217,-51],[212.6,-53.6],[209.4,-50.6],...SBOT.slice().reverse(),[-.6,-35.6]])];

// ---------------------------------------------------------------- the ground
const EARTH=[128,112,86,235],DUST=[146,130,103,240],WEEDS=[118,110,74,225],BROWN=[112,94,66,225];
/** the ground between two lines, cut into pieces: one long ring would be cut by every triangle of the road */
const between=(code,f,g,a0,a1,tint=null,piece=46)=>{const S=steps(a0,a1,piece);return S.slice(1).map((e,i)=>{const K=steps(S[i],e,piece/2);return[code,R([...K.map(a=>[a,f(a)]),...K.slice().reverse().map(a=>[a,g(a)])]),tint,true]})};
/** a band of the half width w along a bent line */
const band=(P,w)=>{const l=[],r=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],q=Math.hypot(b[0]-a[0],b[1]-a[1]),x=-(b[1]-a[1])/q*w,y=(b[0]-a[0])/q*w;l.push([p[0]+x,p[1]+y]);r.push([p[0]-x,p[1]-y])});return[...l,...r.reverse()]};
const WALL=line([[0,21.2],[38.2,15.8],[48.2,14.5],[62,18],[79,15.4],[91,16.6],[104,24]]),RAKED=line([[92,14],[104,8.6],[130,7],[180,7],[200,8.6],[220,7],[240,4.8],[270,6],[300,8],[326,13.4]]),SWALL=line([[0,-58.5],[6.8,-59.3],[40,-64],[90,-68.3],[140,-72.6],[190,-73.2],[206,-74.6]]);
const TRACK=[[90,3.4],[98,12],[109,24],[118.6,40],[128.6,60],[135,80],[144,100],[153,126]],A0=-.3,END=338;
export const inlay=[
 // open field north of the road, brown weeds; the place where a yard of 2020 stood is bare sand, beside it lie long ridges of tipped earth
 ...between(10,()=>128,a=>a<104?WALL(a):RAKED(a),A0,286,null,58),[10,R([[30,18],[48.2,13.6],[63,16.6],[63,21],[30,21]]),null,true],[10,R([[285.8,7],[285.8,128],[289,104],[302,72],[309,40],[321,31],[329,17],[331.4,13],[326,12.6],[300,7.4]]),null,true],[12,R([[196,24],[230,12],[284,14],[286,52],[262,96],[214,104],[206,72],[238,48]]),BROWN,true],
 [12,R([[A0,60],[20,45],[38,39],[50,62],[64,84],[86,106],[60,126],[A0,126]]),DUST,true],[12,R([[38,39],[52,28],[74,24],[96,40],[112,66],[104,92],[86,104],[64,84],[50,62]]),EARTH,true],
 // the lorries' way round the sand platform, the wide earth track between the two rows of trees
 [12,R([[162,34],[186,28],[199,36],[200,60],[194,84],[196,112],[186,126],[160,126],[168,100],[166,62]]),DUST,true],[12,R([[124,17],[131,13],[164,36],[164,48],[150,44]]),DUST,true],[12,R(band(TRACK,3.6)),DUST,true],
 // raked earth from the service road to the wall and on along the kerb
 ...between(12,a=>WALL(a)+1,a=>NL(a)+1.6,A0,92,EARTH),...between(12,a=>RAKED(a)+.9,a=>a<203?NL(a)+1.4:NW(a)-.5,92,331,EARTH),...between(10,a=>NW(a)+2.8,a=>NW(a)-.3,244,331),
 // the middle: weeds, bare round the mouth of Altyn Orda
 ...between(10,a=>NB(a)+.3,a=>ST(a)-.3,A0,331),[12,R([[331,-6.6],[337,-6.6],[342,-9.2],[344.4,-13],[344.4,-17],[341.6,-21],[337,-23],[331,-23.6]]),WEEDS,true],
 // the strips between the halves and the service roads: paved where the bus stops, then a narrow path along the service road with weeds beside it
 [2,R([[A0,7.2],[28,3.9],[57.4,.5],[57.4,-4.2],[28,-1],[A0,2.1]]),null,true],...between(12,a=>NL(a)-2,a=>NT(a)-.3,57.4,205,WEEDS,50),...between(2,a=>NL(a)-1.6,a=>NL(a)-3.75,57.4,204,null,50),
 ...between(12,a=>SB(a)+.3,a=>SL(a)+2,A0,209,WEEDS,50),...between(2,a=>SL(a)+3.7,a=>SL(a)+1.6,18,207,null,50),
 // south: weeds down to the wall, behind it the bare building site, the cleared field of the green hall
 ...between(10,a=>SL(a)-2,SWALL,A0,206),...between(12,a=>SWALL(a)+.7,line([[0,-112],[60,-107.8],[110,-104.6],[186,-95.5],[206,-93.8]]),A0,206,DUST,56),
 [12,R([[106,-105],[186,-95.5],[232,-92],[253,-89.5],[262,-90.5],[312,-93],[316,-134],[262,-140],[106,-140]]),DUST,true],
 // the open yard at the pylon and the way from it to Altyn Orda, weeds along the kerb
 [12,R([[206,-93],[206,-60],[211,-55],[216,-49],[221,-44.4],[227,-42.6],[245,-41.8],[262,-41.4],[300,-37],[338,-33.6],[345,-36],[349.4,-41],[352,-47],[351.6,-59.4],[330,-60],[310,-63],[262,-89.5],[253,-90]]),DUST,true],
 [10,R([[247,-42],[262,-41.4],[300,-37],[338,-33.6],[344,-36.4],[343,-42],[326,-45],[300,-43.6],[268,-47.4],[247,-49]]),null,true],[10,R([[259,-91.4],[310.4,-62.8],[312,-93.4]]),null,true],[12,R([[311,-63.4],[330,-60.4],[350.4,-58.4],[356,-90],[341,-92.6],[311.4,-92.6]]),EARTH,true]];

// ---------------------------------------------------------------- what stands on it
/** trees, lamps and fences that rules had put on the road, the field and the building site */
export const clear=[R([[A0,-112],[A0,128],[153,128],[286,128],[286,40],[300,17],[333,15],[341,4],[347,-24],[347,-46],[350,-57],[341,-92],[312,-93],[312,-140],[106,-140],[106,-106]])];
/** halls of 2020 that are gone: earth and weeds on the picture */
export const houses=[...[[26,94],[82,69],[114,105],[75,100],[348,91]].map(p=>[...at(...p),{gone:true}]),[...at(332,-109),HALL(6.4,'#bdbeb8',{shape:2,roof:'#cfd0cb'})]];
/** a house by its corners; a box by its middle, length, width and turn in degrees */
const ring=(P,o)=>({...o,ring:R(P).flat()}),box=(a,b,l,w,turn,height,wall,roof,shape=0)=>{const t=turn*Math.PI/180,c=Math.cos(t),s=Math.sin(t);return ring([[-l,-w],[l,-w],[l,w],[-l,w]].map(([u,v])=>[a+(u*c-v*s)/2,b+(u*s+v*c)/2]),HALL(height,wall,{shape,roof}))};
/** the long row beyond Altyn Orda (2/г): five halls end to end, each with a roof of its own */
const ROW=[[0,.17,5.3,'#a5a79f','#8a9d9e'],[.17,.35,4.7,'#a89a88','#77594b'],[.35,.62,5.9,'#aeb2ab','#94a9a3'],[.62,.8,5.6,'#a39f92','#a9b6af'],[.8,1,5,'#9ea49d','#456b5a']].map(([s,e,height,wall,roof])=>{const p=t=>[361-34*t,21+112*t],q=t=>[373-34*t,25+112*t];return ring([p(s),q(s),q(e),p(e)],HALL(height,wall,{shape:2,roof}))});
export const build=[...ROW,
 ring([[241.4,-99],[120,-111.4],[121.4,-135.6],[243.6,-124.6]],HALL(7.6,'#b4b8b1',{shape:2,roof:'#468a5c'})),
 // sheds and containers of the yard at the pylon
 box(210.4,-81,10.4,11.6,2,3.2,'#8d7a69','#6b574b'),box(231,-85.4,12,2.5,-3,2.6,'#b9b8ae','#c6c5bc'),box(224.8,-78.2,7.4,2.6,-4,2.6,'#9b8f84','#a59a8e'),box(243,-81.4,8,9.6,2,3.3,'#a4a9a6','#8f9ea1'),box(241.2,-74.5,12,2.6,-3,2.5,'#a98d81','#a98074'),box(251.2,-79.3,4.4,8.4,-6,2.9,'#9aa09d','#8d9a9b'),
 // two rusty boxes and a hut at the edge of the bare ground
 box(273,-51,3.8,3.6,3,2.5,'#6d4b3d','#75503f'),box(265.4,-51.2,5.6,3,8,2.4,'#5f4a40','#684c40'),box(243.4,-53.6,3.4,4,-10,2.4,'#7f7061','#6a594c'),
 // trailers behind the wall at the corner, the hut in the field
 box(337.4,-68.6,2.5,12.6,10,3.3,'#a9b3b6','#b4bdbf'),box(331,-70.6,2.5,13.2,9,3.4,'#bdb9ad','#c5c1b5'),box(333,-84.3,12.6,2.6,3,2.9,'#a7aba6','#b1b5af'),box(216,22,2.8,5.8,28,2.6,'#b6b5ab','#c0beb4')];
export const fences=[
 fence(R([[38.2,15.8],[48.2,14.5],[55.3,22.5]]),4,2),
 fence(R([[6.8,-59.3],[40,-64],[90,-68.3],[140,-72.6],[190,-73.2],[204.6,-74.6]]),1,2.2),
 fence(R([[351,-58],[330,-60.2],[310,-63.2],[262,-89.8]]),1,2.4),fence(R([[351,-58],[356.4,-90]]),1,2.4),fence(R([[262,-89.8],[311,-92.8],[314.6,-134]]),1,2),
 fence(R([[253,-89.4],[232,-92],[186,-95.5],[140,-101],[110,-104.6],[60,-107.8],[0,-112]]),1,2)];
const SOUTH=Math.atan2(-N[1],-N[0]),NORTH=Math.atan2(N[1],N[0]);
const LAMPS=[...[20.8,48.2,81.6,114.4,147.8,180.2,200.6].map(a=>[a,NT(a)+1.1,-1]),...[237,269.6,302.4,328].map(a=>[a,NW(a)+1,-1]),...[8.4,41.2,74.6,107.6,141.2,174,202.4].map(a=>[a,SB(a)-.85,1]),...[240.6,273,306.4,331].map(a=>[a,SW(a)-1,1])];
export const lamps=LAMPS.map(([a,b,g])=>streetLamp(at(a,b),g<0?SOUTH:NORTH));
/** the pylon stands where the southern half and its service road part; on the picture the asphalt ended there */
const PYLON=[227,-47.9],NEXT=[619,-84];
/** the rows of pits: two in the middle, one north of the service road that ends at the wall's corner */
const IN=line([[0,1.9],[60,2.2],[140,3.4],[331,3.6]]);
const ROWS=[[a=>NL(a)+3.6,1.6,61,2.8],[a=>NB(a)-IN(a),1.4,331,2.85],[a=>ST(a)+IN(a),1.8,329,2.9]];
const PITS=ROWS.flatMap(([f,a0,a1,s],k)=>steps(a0,a1,s).map(a=>a+(h(a,k)-.5)*.5).map(a=>[a,f(a)+(h(a,k+9)-.5)*.35])).filter(([a,b])=>h(a,b>0?21:22)>.09);
/** trees along a bent line: step, sideways spread, heights from and to, share of poplars; places of the line that stay empty */
const alley=(P,s,spread,h0,h1,k,gap=.12)=>{const o=[];for(let i=0;i+1<P.length;i++){const[p,q]=[P[i],P[i+1]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/s));for(let j=0;j<n;j++){const v=p[0]*3.1+p[1]+j*7.7,t=(j+.2+h(v,61)*.6)/n,d=(h(v,62)-.5)*spread;if(h(v,63)<gap)continue;o.push([p[0]+(q[0]-p[0])*t-(q[1]-p[1])/l*d,p[1]+(q[1]-p[1])*t+(q[0]-p[0])/l*d,h0+(h1-h0)*h(v,64),h(v,65)<k?1:h(v,66)<.7?'elm':'street'])}}return o};
/** the middle of Altyn Orda, and a line d metres west of it */
const ORDA=line([[16,341.8],[46.6,332],[94.3,318.4],[120.7,312.5],[147.5,309.7]]),beside=(d,b0,b1)=>steps(b0,b1,24).map(b=>[ORDA(b)+d,b]);
export const trees=[
 ...PITS.filter(([a,b])=>h(a+b,23)<.44).map(([a,b])=>[a,b,1.5+h(a+b,24)**2*2.4,h(a+b,25)<.4?'birch':h(a+b,25)<.75?'elm':4]),
 // the thick rows on both sides of the earth track, three old trees beside them
 ...alley([[99.6,19.4],[108,30],[115,40],[119.6,47],[127.6,67],[133.4,85],[141.4,109],[147,121]].map(([a,b])=>[a-5.4,b+1]),3.6,2.2,4.4,7.6,.12,.06),...alley([[121,17],[127,29],[133,43],[137,49]],4.2,2.4,4,7,.1),...alley([[143,66],[148,76],[153,86],[158,97],[161,116]],4.6,3,5,8.4,.1),[125,101,10.6,'elm'],[132,113.6,9.4,'street'],[106,76,7.8,'elm'],
 // the tall thicket along Altyn Orda, west and east of it
 ...alley(beside(14.6,22,122),6.2,3,9,14.6,.2),...alley(beside(-14.5,38,126),6.4,3.4,8.6,14,.2),...alley(beside(-22,50,126),7,4,8,13.4,.12),
 // the tree at the pylon, bushes at the walls, along the kerbs and in the field
 [236.6,-47.6,6.4,'elm'],[233.4,-50.6,3.8,'elm'],
 ...steps(12,200,6.6).flatMap(a=>h(a,31)<.24?[]:[[a+h(a,32)*3,SWALL(a)+1.7+h(a,33)*2.4,1.1+h(a,34)*1.7,4]]),...steps(250,340,5.4).flatMap(a=>h(a,35)<.3?[]:[[a+h(a,36)*2,SW(a)-2.6-h(a,37)*2.6,1+h(a,38)*1.5,4]]),[338,-40,3.4,4],[333.6,-41.6,2.8,4],
 ...steps(246,326,7.4).flatMap(a=>h(a,39)<.4?[]:[[a+h(a,40)*3,NW(a)+2.3+h(a,41),.8+h(a,42)*1.1,4]]),...alley([[303,-66.6],[306,-90]],4.6,3,3,5.4,.1),...alley([[306,-96],[308.6,-126]],5,3,4,7,.1),
 ...steps(132,280,15).flatMap(a=>steps(16,110,17).flatMap(b=>h(a+b,43)<.55||a<170&&b>30||a<204&&b>24?[]:[[a+h(a+b,44)*9,b+h(a-b,45)*9,.8+h(a+b,46)*1.4,4]])),[186,15,2.6,4],[182.6,12.8,3,'elm'],[66,24,2.4,4],[64.4,29,3.4,'elm'],[88,21,3,4],[90.6,26,3.8,'elm']]
 .filter(([a,b])=>!LAMPS.some(l=>Math.hypot(l[0]-a,l[1]-b)<1.4)).map(([a,b,t,k])=>[...at(a,b),+t.toFixed(1),k]);
const FACE=(Math.atan2(-N[0],N[1])*180/Math.PI+360)%360;
export const things=[[...at(54,NT(54)+2.6),FACE,'stop'],[...at(4.4,NT(4.4)+2.6),FACE,'stop'],[...at(49.8,NT(49.8)+3.2),FACE,'bin'],[...at(8.8,NT(8.8)+3.2),FACE,'bin'],
 [...at(236,-70),20,'x_tyres'],[...at(228.6,-72.4),70,'x_pallets'],[...at(219.6,-71.6),110,'x_planks'],[...at(268.6,-47.6),80,'x_bricks'],[...at(77.4,17.8),40,'x_planks']];

const SOIL=C('#8a7655'),CLAY=C('#97825f'),SAND=C('#a08b68'),SLAB=C('#a9a69b'),HOLE=C('#23211e');
/** the ridges of tipped earth, clear of the old service road that the map still has: a, b, length, half width, height */
const YARD=[[44.2,40.8],[56,54.8],[86.5,90.8],[95.5,92.2],[107.8,106.5],[112.2,119.9]];
const offYard=(a,b)=>YARD.slice(1).every((q,i)=>{const p=YARD[i],u=q[0]-p[0],v=q[1]-p[1],t=Math.max(0,Math.min(1,((a-p[0])*u+(b-p[1])*v)/(u*u+v*v)));return Math.hypot(a-p[0]-u*t,b-p[1]-v*t)>6});
const HEAPS=[[44,30],[52,32],[60,34],[68,33],[66,44],[74,42],[82,40],[72,54],[80,52],[88,54],[92,64],[84,66],[76,64],[98,74],[96,84],[34,44],[28,94],[38,98],[46,102],[36,106],[172,34],[178,36],[165,24],[172,20],[194,38]].map(([a,b])=>[a+(h(a,71)-.5)*3,b+(h(b,72)-.5)*3]).filter(p=>offYard(...p));
/** stacks of concrete slabs: middle, turn, length, width, layers */
const STACKS=[[213,64,128,8,2.6,5],[209,63,128,8,2.6,4],[203.6,55.6,128,9,2.6,5],[200,54,128,8,2.4,3],[214.6,52.6,128,6,5,3],[209.4,48,128,6,5,4],[226,42.6,116,12,4.6,5],[228.6,31.6,118,5,4,2],[231.4,26.4,120,4,3,1],[202,99.6,97,6,4,3],[203,92.6,97,6,3.2,4],[204.4,86,97,6,2.6,2]];
export function draw(kit){
 const place=streetObjects(kit,at,U),{y,wire,here}=kit;
 for(const[a,b]of PITS)turned(place(a,b,h(a,51)*70),[[.5+h(a,52)*.22,-.03],[.24,.1+h(a,53)*.09],[0,.07]],h(a,54)<.5?SOIL:CLAY,5);
 for(const[a,b]of HEAPS){const r=2.6+h(a+b,73)*1.6,t=1.1+h(a+b,74)*.9;turned(place(a,b,h(a,75)*80),[[r,-.3],[r*.6,t*.66],[r*.18,t],[0,t*.97]],h(b,76)<.5?SOIL:CLAY,8)}
 // the flat bank of sand beside the lorries' way
 {const q=place(179.6,68.5),A=[[7.6,-22.6],[-7.2,-23.4],[-7.8,23],[6.6,23.4]],B=A.map(([u,v])=>[u*.68,v*.88]);if(q){q.Q(q.S.trim,B.map(p=>[...p,3.1]),[0,0,1],SAND);for(let i=0;i<4;i++){const j=(i+1)%4,u=A[j][1]-A[i][1],v=A[i][0]-A[j][0],s=(A[i][0]*u+A[i][1]*v<0?-1:1)/Math.hypot(u,v);q.Q(q.S.trim,[[...A[i],-.3],[...A[j],-.3],[...B[j],3.1],[...B[i],3.1]],[u*s*.8,v*s*.8,.6],i%2?SOIL:CLAY)}}}
 for(const[a,b,turn,l,w,n]of STACKS){const q=place(a,b,turn);if(q)for(let i=0;i<n;i++)q.B(q.S.trim,(h(a+i,77)-.5)*.5,(h(b+i,78)-.5)*.3,.16+i*.32,l,.24,w,SLAB.map(v=>v*(.82+.24*h(a+i,79))),true)}
 // two open concrete wells of the storm drain in the raked earth
 for(const[a,b]of[[28.2,13.6],[271.6,2.8]]){const q=place(a,b,12);if(!q)continue;for(const s of[-1,1]){q.B(q.S.trim,s*.95,0,.14,.22,.5,2.1,SLAB,false);q.B(q.S.trim,0,s*.95,.14,1.7,.5,.22,SLAB,false)}q.B(q.S.trim,0,0,.03,1.7,.06,1.7,HOLE,false)}
 // the line of 220 kV: this pylon and the next one to the west, three wires between them
 const turn=Math.atan2(NEXT[1]-PYLON[1],NEXT[0]-PYLON[0])*180/Math.PI+90,ends=pylon(place(...PYLON,turn),{h:33,base:4.8});pylon(place(...NEXT,turn),{h:33,base:4.8});
 if(ends?.length&&here(...at(...PYLON))){const m=at(...PYLON),n=at(...NEXT),e=y(...n)-y(...m);for(const p of ends)wire(p,[p[0]+n[0]-m[0],p[1]+e,p[2]+n[1]-m[1]],9,.12,.13,24)}
}
