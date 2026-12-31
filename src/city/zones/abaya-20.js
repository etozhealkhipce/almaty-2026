// Zone mikro: Abai avenue from Prokofiev street over Tlendiev street westwards, both sides, 397 m (the first half of the way to Utegen Batyr). Outlines, addresses, walks: OpenStreetMap (December 2026).
// Looks, only looked at: KartaView drive 6350041 (14 November 2022, eastward on the southern half, both sides); the southern houses 198-208 from the roof of the institute: a panorama of 13 November 2015 on Wikimedia Commons; Tlendiev street: Commons, April 2026;
// the Mining Institute, 191: archcode.kz; the fenced lot west of it, where an unfinished tower was taken down in the spring of 2026: inform.kz (April 2026), time.kz (January 2026); the metro pavilions: metroalmaty.kz; Jazz quarter: kn.kz; kerbs, trees, roofs, car parks: the satellite picture of Esri.
// Written by a = metres west of Prokofiev along the chord, b = metres north of it: at(a, b). The avenue bends: KS, KN, SA, NA below. The round elms of the median and the northern verge stand where the satellite shows them.
// On no picture: the private houses south of the metro and north of Abai (only roofs), the yards, the shops of 202/1 after 2015. They are kept plain. Signs carry general words. Format: README.md here.
import {C,r2} from './republic-parts.js';import {trolley} from './opera-kit.js';
import {five,modern,fence,door,board,bench,bin,walls,showcase,sign,streetObjects,roadPaint,roadSign,roadFrame,framePlate,hungSignal,passSign,kerbRing,tinFence,metroVault,ribbonFront,cladFront,towerFront,diamondFront,fuelCanopy,priceStele,shippingContainer,steelPosts,laths} from './street-kit.js';
const O=[-6212,2473],LEN=Math.hypot(302,257),U=[-302/LEN,257/LEN],N=[-U[1],U[0]];
export const at=(a,b)=>r2([O[0]+U[0]*a+N[0]*b,O[1]+U[1]*a+N[1]*b]);
const line=(...P)=>P.map(p=>at(...p)),HEAD=v=>(Math.atan2(v[0],-v[1])*180/Math.PI+360)%360,NORTH=HEAD(N),SOUTH=(NORTH+180)%360,WEST=HEAD(U),EAST=(WEST+180)%360;
/** a line that bends: [a, b, a, b, …] → b at any a */
const bend=(...P)=>a=>{let i=0;while(i<P.length-4&&a>P[i+2])i+=2;const t=Math.max(0,Math.min(1,(a-P[i])/(P[i+2]-P[i])));return P[i+1]+(P[i+3]-P[i+1])*t};
/** kerbs of the ground of the map; WS = southern edge of the southern walk; SA, NA = the middle lines of the halves, MID = the lawn between them */
const KS=bend(12,-3.5,20,-1.25,28,.25,36,1.75,44,3.25,52,4.5,60,6,68,7.5,76,8.75,108,13.25,116,14.75,124,15.75,132,17.5,140,18.4,156,20,172,21.2,188,23,204,24.25,220,25.5,240,26.5,264,27.6,300,27.5,336,27.2,360,26.25,384,25,396,24.5,408,23.75),
 KN=bend(0,21,12,23.5,24,25.75,36,28.25,48,31,60,33,72,35.25,108,39.75,120,41.75,132,43.25,156,46.25,180,49,204,51.5,228,53,252,54.25,276,55.5,300,55.75,360,55,384,53.5,396,52.75,408,52.25),
 WS=bend(108,5.25,132,8,148,9.75,172,12.5,188,13.75,204,15.75,228,18.25,252,19,288,20,324,21,348,21,372,20.5,396,19.25),
 SA=bend(-48,-12.3,1,.7,18.8,5,67.9,14.2,88.3,17.1,102.6,19.1,113,20.8,135.1,24.5,166.5,27.4,210.7,31.5,268.7,34.5,278.3,34.3,350.2,33.4,381.6,31.7,430.6,29.1),NA=bend(-47.8,2,-7.8,12.3,55.1,25.2,64.8,27,83.4,30.4,103.3,32.2,127.6,35.8,143.5,37.8,198,44.4,279,48.8,352,49,453,43);
const MID=a=>(SA(a)+NA(a))/2,HALF=a=>Math.max(.45,(NA(a)-SA(a))*.485-6.2);
const up=(f,d)=>a=>f(a)+d,band=(a0,a1,f,g,s=12)=>{const n=Math.max(1,Math.round((a1-a0)/s)),A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n);return[...A.map(a=>at(a,f(a))),...A.reverse().map(a=>at(a,g(a)))]};
/** the lawn between the halves in three pieces: broken by the crossing of Tlendiev and by the place where cars turn back */
const ISLES=[[-18,61],[108.6,273.5],[284,397]],ringOf=([a0,a1],k=1)=>{const n=Math.round((a1-a0)/11),A=Array.from({length:n+1},(_,i)=>a0+(a1-a0)*i/n);return[...A.map(a=>[a,MID(a)-HALF(a)*k]),...A.reverse().map(a=>[a,MID(a)+HALF(a)*k])]};

// ---------------------------------------------------------------- houses
const ROSE='#a08b7b',HOME=(wall,roof,o)=>({lv:1,kind:5,k:13,sd:.4,wall,h:4.2,shape:1,roof,...o}),SLAB=(wall,entrances)=>five('panel',{lv:8,h:27,k:0,wall,plinth:'#6b675f',roof:'#5d5a55',shops:0,balconies:false,bare:true,entrances}),
 BLOCK=(wall,o)=>five('plaster',{lv:8,h:27.6,k:10,wall,plinth:'#6e645a',roof:'#5f5a53',shape:0,shops:0,balconies:false,...o});
/** the northern corners of the three slabs with lattices */
const SLABS={a:[[140.1,-15.5],[172.2,-5.6]],b:[[199.4,-13.8],[232.7,-3.5]],c:[[259.6,-11.5],[291.5,-.9]]},on=([p,q],t,o=0)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]+(q[0]-p[0])*t-(q[1]-p[1])/l*o,p[1]+(q[1]-p[1])*t+(q[0]-p[0])/l*o]},DOORS=[.25,.75],ways=k=>DOORS.map(t=>at(...on(SLABS[k],t)));
export const houses=[
 // the pavilions of the metro and the roof of the filling station: drawn below
 ...[[46.6,46.8],[58,-5.7],[59.4,-10.5]].map(p=>[...at(...p),{gone:true}]),...[[37.9,44.1],[58.7,-8],[107.9,65.7]].map(p=>[...at(...p),{gone:true,pass:true}]),
 // south, the long row 198-208: slabs with lattices between blocks of rose shell stone; 202/1 is ten storeys of cream plaster
 [...at(133.9,-26.8),BLOCK('#a78d7a')],[...at(131.2,-37.1),BLOCK('#a78d7a')],[...at(132.1,-32.2),BLOCK('#a78d7a')],
 [...at(158,-16.7),SLAB('#928d82',ways('a'))],[...at(185.8,-12.4),{lv:10,kind:3,k:11,sd:.3,wall:'#c8bd9b',h:33.4,shape:0,roof:'#7d786c',shops:0,balconies:false,plinth:C('#4b4540')}],[...at(217.9,-14.5),SLAB('#9b8677',ways('b'))],
 [...at(246.4,-12.6),BLOCK(ROSE)],[...at(277.5,-12.1),SLAB('#a29a88',ways('c'))],[...at(306.8,-10.1),BLOCK('#ac9682')],
 [...at(144.3,-72.3),five('panel',{wall:'#aea595',plinth:'#77716a',shops:0})],
 // the grill house at Tlendiev, one low storey; the sales office of two storeys; the new quarter behind it
 [...at(123.6,.1),{lv:1,kind:1,k:4,sd:.4,wall:'#6d5644',h:4.4,shape:0,roof:'#6b6a67',plinth:C('#4c4038')}],[...at(353.8,1.7),{lv:2,kind:4,k:5,sd:.5,wall:'#7f8588',h:8.4,shape:0,roof:'#75797a',plinth:C('#4a4c4e')}],
 [...at(378.7,-29.5),modern({lv:16,h:49.6,wall:'#c5ae84',sd:.35,roof:'#6d6c69',shops:0})],[...at(404.9,-24.2),modern({lv:16,h:49.6,wall:'#c3c3bf',sd:.6,roof:'#6d6c69',shops:0})],[...at(322.9,-84.5),modern({lv:18,h:57.8,wall:'#cdc9c0',sd:.45,roof:'#74726d',shops:0})],[...at(296,-93),modern({lv:18,h:57.8,wall:'#c3a56c',sd:.7,roof:'#74726d',shops:0})],
 // south of the pavilion: garages and private houses between Prokofiev and Tlendiev, roofs from above, no two alike
 [...at(58.4,-46.1),{lv:2,kind:4,k:8,sd:.4,wall:'#c9c6bd',h:7,shape:1,roof:'#b3bbbb'}],[...at(82.1,-29.6),HOME('#b5a893','#7d7468')],[...at(67.4,-65.8),{lv:2,kind:4,k:8,sd:.6,wall:'#b9ae9c',h:6.8,shape:1,roof:'#80878a'}],
 [...at(89.3,-50.4),{lv:1,kind:4,k:4,sd:.4,wall:'#c5cbce',h:5.2,shape:1,roof:'#9fb0b8'}],[...at(95.3,-62.1),HOME('#b1a08c','#74463a',{shape:2})],[...at(96,-70),HOME('#c4b8a4','#9ba3a4',{sd:.6})],[...at(83.2,-72.9),HOME('#a99b88','#8d3f33',{shape:2})],[...at(72.4,-80.5),HOME('#cfc8ba','#4b4a48',{shape:2,h:5})],[...at(99.6,-78.1),HOME('#beb19c','#8f8b80')],
 // north: three pale storeys with a stepped parapet at Prokofiev, private houses behind
 [...at(-2.5,63.4),{lv:3,kind:4,k:4,sd:.3,wall:'#c9bc9f',h:10.8,shape:2,roof:'#96352c',plinth:C('#7b7468')}],[...at(16.8,106.5),HOME('#c9bba4','#8b8579',{lv:2,h:7.2})],[...at(24.8,130.7),HOME('#d3c9b6','#a24a3a',{lv:2,h:7.2,sd:.6})],[...at(-10.5,102.4),HOME('#b9ac98','#8f3a30')],[...at(118.8,97.4),HOME('#b4ada0','#8d9a9f')],
 // the Mining Institute: eleven storeys of grey plaster in rings of loggias, the low hall with a blank end of shell stone
 [...at(186,100),{lv:11,kind:4,k:12,sd:.4,wall:'#76736b',h:36.6,shape:0,roof:'#5b5954',plinth:C('#57544e'),bare:true,balconies:false}],[...at(257.9,111.1),{lv:2,kind:4,k:12,sd:.5,wall:'#a8957a',h:8.6,shape:0,roof:'#6f6c66',plinth:C('#6b6257')}],[...at(227.3,116.9),{lv:1,kind:4,k:5,sd:.4,wall:'#8b867b',h:4.6,shape:0,roof:'#6f6c66'}]];
export const build=[
 // north, white brick under a dark ribbed parapet round two sides of a court (satellite, April 2026 from Tlendiev)
 {ring:line([12.5,56.5],[53.5,69.5],[50.3,79.6],[20.4,70.1],[16.2,83.4],[4.4,79.6]).flat(),kind:4,lv:1,h:5.4,k:8,sd:.3,wall:'#c9c7c0',shape:0,roof:'#7f9298'},
 // the shop under the roof of the filling station
 {ring:line([97,67.2],[115.5,73.3],[113.8,78.3],[95.3,72.2]).flat(),kind:1,lv:1,h:4,k:3,sd:.4,wall:'#5b6166',shape:0,roof:'#75797a'}];
export const fronts=[door(at(113.2,3.93),2),door(at(178.8,-2.4),31),door(at(184.6,-.5),13),door(at(106.2,70.22),0),door(at(33,63),31)];

// ---------------------------------------------------------------- the ground
const pave=P=>[2,P,null,true],soil=P=>[0,P,null,true];
/** the rows of cars stand behind the southern walk, with ways in at both ends; asphalt under the roof of the station */
export const wide=[line([152,WS(152)-5.8],[152,WS(152)-.1],...[164,176,188,198].map(a=>[a,WS(a)-.1]),[199,KS(199)+.6],[206.4,KS(206.4)+.6],[207.4,WS(207.4)-.1],...[222,240,262,284,306,317.5].map(a=>[a,WS(a)-.1]),[318.4,KS(318)+.6],[325,KS(325)+.6],[326,WS(326)-5.8],...[306,284,262,240,222,206,190,176,164].map(a=>[a,WS(a)-5.8])),
 line([92.5,52.6],[125.5,61],[120.5,79],[89,69.5]),
 // the thin strip of the map between the halves goes, a wider lawn lies there
 ...[[196,273.5],[284,397]].map(([p,q])=>band(p,q,up(MID,-1.1),up(MID,1.1)))];
export const ground=ISLES.map(p=>[0,ringOf(p).map(q=>at(...q))]);
const CROSS=k=>DOORS.map(t=>{const p=on(SLABS[k],t),e=on(SLABS[k],t,1);const q=s=>[p[0]+(e[0]-p[0])*s,p[1]+(e[1]-p[1])*s];let s=1;while(s<40&&q(s)[1]<WS(q(s)[0])-5.7)s+=.5;const A=q(.05),B=q(s),w=.85,d=[(e[1]-p[1]),-(e[0]-p[0])];return pave(line([A[0]-d[0]*w,A[1]-d[1]*w],[A[0]+d[0]*w,A[1]+d[1]*w],[B[0]+d[0]*w,B[1]+d[1]*w],[B[0]-d[0]*w,B[1]-d[1]*w]))});
export const inlay=[
 // south: paving to the kerb at the stop, then one walk and a verge with trees between it and the kerb; the ditch of the map lies in no picture
 pave(band(108,152,WS,up(KS,-.25))),...[[152,198.9],[206.6,317.9],[325.4,346]].flatMap(([p,q])=>[pave(band(p,q,WS,up(WS,3.1))),soil(band(p,q,up(WS,3.1),up(KS,-.25)))]),...[[354.5,379],[385.5,397]].flatMap(([p,q])=>[pave(band(p,q,WS,up(WS,2.6))),soil(band(p,q,up(WS,2.6),up(KS,-.25)))]),
 soil(band(15,58,up(KS,-2.7),up(KS,-.25))),
 // the shops of 202/1, the grill house, the forecourt of the office, the ways to the doors
 pave(line([174.6,-3.2],[188,1],[187.6,8],[173.4,6.6])),pave(line([109.4,2.8],[117.4,5.6],[117.2,6.6],[109.2,5.8])),pave(line([330.5,8.4],[338.6,5],[345,9],[361,8],[377.6,7],[378,12.2],[330.5,12.6])),...['a','b','c'].flatMap(CROSS),
 // north: one walk instead of two, a lawn at the kerb, paving to the kerb at the stop
 pave(line([-8,24.4],[9,26.6],[9,30.2],[-8,27.8])),pave(band(9,35,up(KN,2.9),up(KN,8.6))),soil(band(9,58,up(KN,.25),up(KN,2.6))),pave(band(172,211,up(KN,.25),up(KN,5.6))),soil(band(108,172,up(KN,.25),up(KN,1.9))),soil(band(211,297.5,up(KN,.25),up(KN,2.6))),
 soil(band(297.5,397,up(KN,.25),up(KN,4.8))),pave(band(297.5,397,up(KN,4.8),up(KN,8.4))),
 // bare soil and rubble on the fenced lot
 [12,line([300,66.5],[397,63.8],[392,88],[372,112],[338,128],[306,116],[297,92]),null,true]];
const box=([a,b],yaw,l,w)=>{const t=yaw*Math.PI/180,c=Math.cos(t),s=Math.sin(t),p=(u,v)=>[a+c*u-s*v,b+s*u+c*v];return{p,ring:[p(-l/2,-w/2),p(l/2,-w/2),p(l/2,w/2),p(-l/2,w/2)]}};
/** both pavilions look west to Tlendiev */
const PAV=[[[40.4,45],196.4,21,7.4],[[58.4,-8.1],196.8,20,6.8]];
export const clear=[band(9,60,up(KS,-.1),up(KS,-3.2)),band(107,347,up(KS,.1),WS),band(354,397,up(KS,.1),WS),band(152,327,WS,up(WS,-6.4)),band(9,60,up(KN,.1),up(KN,3)),band(107,125,up(KN,.1),up(KN,5)),band(145,397,up(KN,.1),up(KN,6)),
 band(-18,61,up(MID,-1.6),up(MID,1.6)),band(108,397,up(MID,-1.6),up(MID,1.6)),line([88,50],[128,59],[122,81],[86,71]),...PAV.map(([c,y,l,w])=>line(...box(c,y,l+7,w+2.4).ring)),line([11,54.5],[56,68.5],[51,82],[3,82]),line([297,65],[398,61.5],[393,89],[373,113],[338,130],[304,118],[295,92]),line([172,-4],[190,1.4],[190,8.6],[172,7]),line([329,4],[379,6.5],[379,12.6],[329,12.8])];

// ---------------------------------------------------------------- trees: elms clipped to round heads, in the places of the satellite, never two of one height
const rnd=(i,k)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)},K='oak',E='elm',B='birch',S='street';
const MEDIAN=[[2,1],[9.6,0],[22,1],[30.4,1],[44.6,0],[119,1],[125.8,1],[147.6,1],[152.9,1],[167.4,0],[176.2,1],[189.8,1],[200.6,1],[205.4,1],[222.8,0],[229.3,1],[243.4,1],[246.7,1],[250.2,1],[258.6,1],[262.2,1],[286.2,1],[289.9,1],[298.4,1],[301.6,1],[305.2,1],[308.4,1],[321.8,1],[326.6,1],[331.2,1],[340.4,1],[344.8,0],[349.6,1],[363.4,1],[368,1],[373.2,0],[384.8,1],[392.6,1]];
const VERGE=[111.4,153.8,157.6,163.2,167.9,171.2,177.4,181.6,187.9,192.2,196,209.8,213.4,218.7,222.1,227.6,231.4,236.9,243.1,246.4,250.2,256.3,262.8,267.9,271.4,276.2,279.1,284.3,287.8,292.9,298.6,306.4,311.2,314.9,328.4,335.6,340.9,375.8,387.4,391.8,395.4],NORTHV=[149.4,155.2,163.8,168.6,214.8,219.9,228.4,235.2,244.1,247.4,254.6,262.9,270.2,281.4,299.6,304.2,317.8,322.6,336.4,343.2,349.9,361.8,366.1,379.4,388.8,394.2];
export const trees=[...MEDIAN.map(([a,round],i)=>[a,MID(a)+(rnd(i,1)-.5)*.5*HALF(a),round?4.3+rnd(i,2)*1.7:5.4+rnd(i,3)*2,round?i%5===3?E:K:B]),
 ...VERGE.map((a,i)=>[a,KS(a)-1.15-rnd(i,4)*1.1,4.7+rnd(i,5)*1.9,i%6===4?E:K]),
 ...NORTHV.map((a,i)=>{const deep=a>297?3.4:1.35;return[a,KN(a)+deep-.4+rnd(i,6)*(a>297?1.2:.5),i%4===2?1.5+rnd(i,7)*.8:3.9+rnd(i,8)*3.4,i%4===2?4:i%3?K:B]}),
 // tall old elms before the houses, thickets before 204A and 208 (2015, 2022), spruces of 2022 beside the stop and before 208
 [146.4,2.4,13.6,S],[157.8,.2,15.8,S],[167.6,1.9,14.2,E],[212.4,2.6,15.1,S],[227.4,5.8,12.2,1],[200.4,2.6,9.6,E],[236.8,3.2,7.4,E],[241.6,6.4,6.2,B],[247.4,3.8,8.1,K],[252.8,6.6,5.6,B],[257.4,2.2,7,E],[267.6,4.6,6.6,B],[284.8,7.2,8.8,E],[296.4,5.8,7.9,K],[303.4,8.4,6.4,E],[310.6,5.2,9.4,E],[316.4,9.6,7.2,K],[327.8,8.8,8.6,3],[330.4,18.7,5.8,3],[142.6,3.8,10.8,3],[146.2,6.4,8.4,3],
 ...[[322.8,-.6],[325.2,1.8],[326.4,4.6],[333.2,18.5],[337.8,18.9],[341.4,18.6],[262.8,8.4],[271.4,8.8],[290.2,9.2],[299.8,10.6]].map(([a,b],i)=>[a,b,1+rnd(i,9)*.8,4]),
 // the lawns of the metro, young trees
 [19.6,-3.1,4.4,B],[27.8,-1.6,1.4,4],[31.2,-.9,1.7,4],[38.6,.8,5.1,E],[47.2,2.2,1.5,4],[54.4,3.4,4.7,B],[22.4,-16.8,5.4,B],[33.6,-10.4,4.2,B],[41.2,-23.4,6.1,E],[76.4,-15.2,3.6,4],[57.4,40.6,4.4,B],[20.6,41.6,4.8,B],[9.4,38.4,6,E],
 // the garden of the institute: pines at the hall, birches and elms along the paths
 [246.6,68.8,11.8,2],[229.6,88.6,13.4,2],[274.6,84.4,12.6,2],[231.6,67.4,6.8,B],[213.8,66.8,8.6,E],[199.4,64.8,7.4,E],[186.2,66.4,9.2,E],[176.4,77.6,6.4,B],[164.6,79.4,8.8,E],[160.4,62.8,7.6,K],[151.8,74.2,6.2,B]].map(([a,b,h,k])=>[...at(a,b),+h.toFixed(1),k]);

// ---------------------------------------------------------------- posts, lamps
const S_POSTS=[17.4,50.2,79.6,110.2,143.4,175,208.6,241.2,273.4,303.4,332.6,363.2,393.6].map(a=>[a,KS(a)-.75]),N_POSTS=[[4,22.4],...[34.2,60.2].map(a=>[a,KN(a)+.75]),[73.6,37.2,8.6],...[108.6,146.6,180.2,212.4,244.8,277.2,309.4,341.2,373.4,396].map(a=>[a,KN(a)+.75])];
const ANG_S=Math.atan2(N[1],N[0]),ANG_N=Math.atan2(-N[1],-N[0]),MASTS=[31.6,115.6,158.2,195.4,234.6,268,293.4,335.2,378.8];
export const lamps=[...S_POSTS.filter((_,i)=>i!==2).map(p=>[...at(...p),ANG_S,1]),...N_POSTS.filter((_,i)=>i>4&&i%2).map(p=>[...at(p[0],p[1]),ANG_N,1]),...MASTS.flatMap(a=>[[...at(a,MID(a)),ANG_S,1],[...at(a,MID(a)),ANG_N,1]])].map(p=>p.map(v=>+v.toFixed(3)));

// ---------------------------------------------------------------- things
export const moveStops=[[...at(137,16.4),...at(133.4,14.7)]];
export const things=[[...at(191.6,53.6),SOUTH,'stop'],bench(at(184.6,53.4),SOUTH),bin(at(186.9,53.5),SOUTH),bin(at(197,54),SOUTH),bin(at(127.6,13.4),NORTH),bench(at(143.8,11.4),NORTH),bin(at(146,11.8),NORTH),...[[335.6,19.8],[344.6,19.9],[360.4,19.4],[368.8,19.2],[376.6,18.8]].map(([a,b],i)=>bench(at(a,b),NORTH+(i%2?2:-3),'bench_slab')),
 bench(at(70.6,46.6),(WEST+180)%360),bench(at(66.8,43.4),SOUTH),bin(at(69.2,43.9),SOUTH),bench(at(77.4,-6.6),NORTH),bin(at(79.6,-6.1),NORTH),bench(at(168.6,66.4),SOUTH),bench(at(204.8,70.2),NORTH),
 [...at(312,72),30,'x_bricks'],[...at(334,71),110,'x_planks'],[...at(341,74),20,'x_pallets'],[...at(352,70),64,'x_bricks'],[...at(207.6,-33.6),EAST,'container'],[...at(210.6,-33.6),EAST,'container_dark']];
export const fences=[...PAV.map(([c,y,l,w])=>{const[a,b,d,e]=box(c,y,l,w).ring;return fence(line(a,b,d,e),5,2)}),
 // the lot of the unfinished tower: a tall hoarding along the walk and the drive; clipped hedge along Tlendiev
 fence(line([298.4,KN(298)+22],[299.2,KN(299)+9.2],[336,KN(336)+9.2],[368,KN(368)+9.2],[397,KN(397)+9.2]),5,2.2),fence(line([64.6,72],[59.8,87],[54.4,104]),2,1.1),fence(line([377,-1],[386,-6]),2,1)];
export const boards=[board(at(125.4,11.6),WEST,3,2),board(at(253.2,24.6),WEST,5,2),board(at(355.6,23.9),WEST,0,2),board(at(216.6,56.2),EAST,7,2)];
/** noses to the walk with the gaps and slants of a real row; before the office; [a, b, turn from the way west in degrees] */
const ROW=[154.2,157,162.8,165.6,168.4,174.1,179.8,182.6,185.4,191.3,194,211.6,214.4,220.2,223,228.8,234.6,237.4,240.2,246,251.7,254.5,260.4,266.2,269,274.8,277.6,280.4,286.2,292,294.8,300.7,303.5,309.2,312];
export const cars=[...ROW.map((a,i)=>[a,WS(a)-3,(i%5===2?270:90)+(rnd(i,11)-.5)*9]),...[334.6,337.4,340.2,360.2,363,368.6,371.4].map((a,i)=>[a,14.6,(i%3===1?90:270)+(rnd(i,12)-.5)*7])].map(([a,b,t])=>{const c=Math.cos(t*Math.PI/180),d=Math.sin(t*Math.PI/180);return[...at(a,b),+(U[0]*c+N[0]*d).toFixed(3),+(U[1]*c+N[1]*d).toFixed(3)]});

// ---------------------------------------------------------------- paint: patches, cracks, the line and the letters of the bus lanes
const ink=roadPaint(at),solid=(a0,a1,f)=>{const n=Math.ceil((a1-a0)/18);return Array.from({length:n},(_,i)=>{const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n;return ink.line([p,f(p)],[q,f(q)],.16)})};
export const marks=[...[[24,3.4,5.2,1.3,.36],[46,8.2,3.8,2,.3],[82,15.2,6.4,1,.4],[129,21.4,4.6,1.7,.33],[161,24.8,6.2,1.1,.38],[203,28.4,3.4,2.2,.3],[238,31.2,7,1,.36],[262,37.4,4.4,1.5,.33],[307,30.6,5.8,1.2,.38],[329,36.2,3.6,2.1,.31],[371,29.4,6.8,1,.37],[33,20.6,5,1.3,.34],[86,33,4.2,1.8,.31],[137,39.6,6.4,1,.39],[186,41.8,3.8,2,.32],[224,49.6,5.6,1.2,.35],[271,46.4,6.8,1,.38],[319,52.2,4.4,1.7,.32],[366,45.6,6,1.2,.36]].flatMap(p=>ink.patch(...p)),
 ...[[[58,8.4],[58.7,12],[58.1,15.6]],[[151,23],[157.6,23.8],[164,23.9]],[[252,29.6],[252.8,33],[252.2,36.6]],[[343,29.4],[350,29.9],[357,29.1]],[[122,37.8],[122.8,41]],[[290,46],[297,46.6],[304,45.8]]].flatMap(ink.crack),
 ...[[22,60],[118,150],[158,196],[210,270],[288,316],[328,346],[356,396]].flatMap(([p,q])=>solid(p,q,up(SA,-3.35))),...[[20,58],[112,122],[148,196],[212,268],[298,396]].flatMap(([p,q])=>solid(p,q,up(NA,3.35))),...[48,166,232,340,374].flatMap(a=>ink.letter(a,SA(a)-5,1)),...[40,220,264,316,362].flatMap(a=>ink.letter(a,NA(a)+5,-1))];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)],mid=[186,100];
const WALL={a:onWall([158,-16.7],...SLABS.a),b:onWall([217.9,-14.5],...SLABS.b),c:onWall([277.5,-12.1],...SLABS.c),
 corner:onWall([133.9,-26.8],[120,-22],[139.2,-16]),cornerE:onWall([133.9,-26.8],[123.2,-32.4],[120,-22]),rose:onWall([246.4,-12.6],[234.5,-5.4],[246.3,-1.7]),rose2:onWall([246.4,-12.6],[248.2,-7.6],[254.2,-5.7]),last:onWall([306.8,-10.1],[294.7,-3.8],[307.7,.6]),last2:onWall([306.8,-10.1],[309.2,-3.9],[314.1,-2.3]),lastW:onWall([306.8,-10.1],[314.1,-2.3],[318.5,-15.6]),
 cream:onWall([185.8,-12.4],[175.5,-3.5],[188.3,.7]),creamE:onWall([185.8,-12.4],[177.9,-20.4],[174,-8.5]),creamN:onWall([185.8,-12.4],[190.1,-4.8],[194,-3.5]),creamW:onWall([185.8,-12.4],[194,-3.5],[198.1,-16.3]),
 grillA:onWall([123.6,.1],[108,2],[117.6,5.5]),grillB:onWall([123.6,.1],[119,1.8],[125.9,4.4]),grillC:onWall([123.6,.1],[126.9,1.6],[136.6,5.2]),grillW:onWall([123.6,.1],[136.6,5.2],[140.4,-5.1]),
 office:onWall([353.8,1.7],[360.9,7.7],[377.7,6.8]),officeE:onWall([353.8,1.7],[347.2,5.7],[355.3,8.1]),officeC:onWall([353.8,1.7],[338.6,4.4],[345.1,8.6]),
 instS:onWall(mid,[222.4,106.4],[154.9,85.2]),instE:onWall(mid,[154.9,85.2],[149.5,102.7]),instN:onWall(mid,[149.5,102.7],[217,123.9]),instW:onWall(mid,[217,123.9],[222.4,106.4]),hall:onWall([257.9,111.1],[280.8,92.6],[248.8,83]),
 pale:onWall([-2.5,63.4],[11.4,54.7],[-8.9,48.3]),paleW:onWall([-2.5,63.4],[3.9,78.6],[11.4,54.7]),court:onWall([34,66],[53.5,69.5],[12.5,56.5]),courtW:onWall([48,72],[50.3,79.6],[53.5,69.5])};
const TUFF=C('#b39a86'),CREAM=C('#d3c8a6'),FRAME=[.5,.5,.47],WOOD=C('#5a3d2a'),NAVY=C('#2f4a70'),GREY=C('#8b9195'),BLUE=C('#1f63b0'),YELLOW=C('#e3b21c'),SHELL=C('#b7a07e'),CONCRETE=C('#79766e'),FOOT=C('#d9ae22');
export function draw(kit){
 const{S:M}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- the slabs 202, 204, 206
 const way=i=>i===2||i===7;/* the entrances */
 diamondFront(kit,wall('a'),{door:way,seed:1});diamondFront(kit,wall('b'),{door:way,seed:2,panel:C('#97816f'),pale:C('#bcb394')});diamondFront(kit,wall('c'),{door:way,seed:3,panel:C('#9c9484'),pale:C('#bdb8a2'),strip:C('#96906e')});
 // ---- the blocks between them: stacks of loggias, most of them glazed by their owners
 for(const[k,where,tone]of[['corner',[[3.3,5.4]],TUFF],['cornerE',[[5.4,4.6]],TUFF],['rose',[[8.6,5.2]],C('#a8927f')],['rose2',[[3.1,4.6]],C('#8f7a6a')],['last',[[9.4,5]],C('#c9bd9f')],['last2',[[2.5,3.8]],C('#c9bd9f')],['lastW',[[4.2,4.6]],C('#c9bd9f')]])towerFront(kit,wall(k),{lv:8,h:27.6,from:1,balconies:where,tone});
 // ---- 202/1: cream plaster with white windows over two dark storeys of shops
 for(const[k,bay,s]of[['cream',3.2,1],['creamE',4.1,2],['creamN',4.1,3],['creamW',3.4,4]])cladFront(kit,wall(k),{lv:10,h:33.4,bay,win:[k==='creamN'?1.3:1.9,1.5],color:CREAM,frame:FRAME,skip:(i,l)=>l<2,foot:C('#4b4540'),seed:s});
 for(const k of['cream','creamN','creamW']){const W=wall(k);if(!W)continue;M.trim.quad(W.at(0,3.5,.09),W.at(W.L,3.5,.09),W.at(W.L,7,.09),W.at(0,7,.09),[W.nx,0,W.nz],null,C('#38353a'));W.B(M.trim,W.L/2,7.1,.14,W.L+.2,.26,.3,CREAM);W.B(M.met,W.L/2,3.55,.3,W.L+.2,.3,.6,C('#7a2a26'));const n=Math.max(1,Math.round(W.L/3.3)),d=W.L/n;for(let i=0;i<n;i++){showcase(kit,W,(i+.5)*d,d-.5,{bottom:4.1,top:6.6,depth:.24,color:[.06,.07,.085]});if(k!=='cream')showcase(kit,W,(i+.5)*d,d-.6,{bottom:.4,top:3,depth:.2})}}
 {const W=wall('cream');if(W)sign(kit,W,W.L*.72,5.35,5.6,{text:'ДҮКЕН • МАГАЗИН',color:C('#6b231f'),height:1,offset:.42})}
 // ---- the grill house: brown laths under a dark eaves board, lanterns
 for(const k of['grillA','grillB','grillC','grillW']){const W=wall(k);if(!W)continue;if(k==='grillA'){laths(kit,W,1.9,3.2,{color:WOOD});laths(kit,W,8.6,2.6,{color:WOOD})}else laths(kit,W,W.L/2,W.L-.3,{color:WOOD});W.B(M.trim,W.L/2,4,.32,W.L+.5,.5,.64,C('#2e2622'));for(let u=1.2;u<W.L-.6;u+=2.3){W.B(M.met,u,3.3,.3,.26,.42,.26,[.62,.6,.52]);W.B(M.met,u,3.6,.3,.05,.3,.05,[.05,.045,.04])}}
 {const W=wall('grillC');if(W)sign(kit,W,W.L/2,4.05,4.6,{text:'Чайхана',color:C('#3a2418'),height:.7,offset:.72})}
 // ---- the sales office: a navy frame round glass and one beige field, grey sheets beside it
 {const W=wall('office');if(W){const L=W.L;W.B(M.trim,L/2,7.3,.6,L+.3,2.6,1.2,NAVY);W.B(M.trim,1.3,3,.6,2.6,6.1,1.2,NAVY);W.B(M.trim,L-1,3,.6,2,6.1,1.2,NAVY);W.B(M.trim,5,4.6,.3,4.6,2.8,.4,C('#a39a8b'));showcase(kit,W,5,4.4,{bottom:.3,top:3.1,depth:.2});showcase(kit,W,12.2,5,{bottom:.3,top:3.1,depth:.2});showcase(kit,W,L*.68,L*.4,{bottom:3.5,top:5.9,depth:.2});for(let h=2;h<8;h+=1.5)for(const u of[1.3,L-1])W.B(M.met,u,h,1.21,2,.04,.02,NAVY.map(v=>v*.6))}
  for(const k of['officeE','officeC']){const w=wall(k);if(w){w.B(M.trim,w.L/2,6.3,.1,w.L,4,.2,GREY);w.B(M.trim,w.L/2,4.25,.12,w.L,.12,.26,GREY.map(v=>v*.6));if(k==='officeC')showcase(kit,w,w.L/2,w.L-1.2,{bottom:.3,top:3.6,depth:.2})}}}
 // ---- the Mining Institute: rings of blank parapets round every storey, the glass lies back in their shade
 for(const[k,cell,s]of[['instS',5.9,1],['instE',5.8,2],['instN',11.8,3],['instW',5.8,4]])ribbonFront(kit,wall(k),{lv:11,h:36.6,from:1,out:1.25,cell,open:.86,seed:s,parapet:CONCRETE,side:C('#5f5c55'),glass:[.05,.058,.064]});
 {const W=wall('instS');if(W){W.B(M.trim,W.L/2,37,.9,W.L+1.6,.8,.5,CONCRETE);for(const h of[1.9,3.4])W.B(M.trim,W.L/2,h,.06,W.L,.16,.12,C('#5f5c55'))}}
 {const W=wall('hall');if(W){for(let r=0;r<7;r++)for(let i=0;i<8;i++){const w=(W.L-5)/8;M.trim.quad(W.at(2.5+i*w,.4+r*1.14,.05),W.at(2.5+(i+1)*w,.4+r*1.14,.05),W.at(2.5+(i+1)*w,1.54+r*1.14,.05),W.at(2.5+i*w,1.54+r*1.14,.05),[W.nx,0,W.nz],null,SHELL.map(v=>v*(.86+.26*kit.hash(i*3,r*5,85))))}for(const u of[1.25,W.L-1.25])W.B(M.trim,u,4.2,.4,2.5,8.8,.8,SHELL);W.B(M.trim,W.L/2,8.6,.1,W.L+.2,.5,.3,CONCRETE)}}
 // ---- the pale house at Prokofiev: flat pilasters, a parapet that steps up in the middle
 for(const k of['pale','paleW']){const W=wall(k);if(!W)continue;const n=Math.round(W.L/4),c=C('#d5c9ad');for(let i=0;i<=n;i++)W.B(M.trim,Math.max(.35,Math.min(W.L-.35,W.L*i/n)),5.4,.1,.7,10.6,.2,c);W.B(M.trim,W.L/2,10.9,.12,W.L+.3,.9,.34,c);W.B(M.trim,W.L/2,11.7,.12,W.L*.36,1.1,.34,c);W.B(M.trim,W.L/2,4,.1,W.L,.2,.24,c.map(v=>v*.8))}
 // ---- white bricks and dark ribbed sheets round the court
 for(const k of['court','courtW']){const W=wall(k);if(!W)continue;W.B(M.met,W.L/2,4.7,.16,W.L+.3,1.6,.32,C('#474a4d'));for(let u=.4;u<W.L;u+=.8)W.B(M.met,u,4.7,.34,.07,1.5,.04,C('#5d6164'))}
 // ---- the metro, the filling station
 for(const[c,y,l,w]of PAV)metroVault(place(c[0],c[1],y),{l,w});
 fuelCanopy(place(107.4,64.4,18.3),{l:27,w:14.6,h:4.9,deep:1,edge:BLUE,line:YELLOW,posts:[[-8.6,-3.4],[0,-3.4],[8.6,-3.4],[-8.6,1.2],[0,1.2],[8.6,1.2]],pumps:[-8.6,0,8.6]});
 priceStele(place(120.4,50.6),{h:7,w:1.8,color:BLUE,rows:4});{const q=place(120.4,50.6);if(q)q.B(M.met,0,0,7.45,.5,.5,2,YELLOW,true)}
 // ---- the hoarding of the lot: pale banners on a frame, green ones between them; a site hut and a container behind
 tinFence((a,b)=>place(a,KN(a)+9.2+b,-1.2),299.4,397,0,{h:2.2,color:C('#c5c3bb'),side:-1,sheet:3,seed:4});for(const a of[309.2,327.4,351.6,372.2,388]){const q=place(a,KN(a)+9.05,-1.2);if(q)q.B(M.trim,0,0,1.25,5.4,1.5,.05,C('#5e7a68'),true)}
 shippingContainer(place(382,69.4,-3),{l:12.2,color:C('#c9cbc8')});shippingContainer(place(362.6,73.8,8),{l:6,color:BLUE});
 // broken concrete, no heap like another
 for(let i=0;i<46;i++){const a=306+rnd(i,21)*74,b=74+rnd(i,22)*28,q=place(a,b,rnd(i,23)*180),s=.5+rnd(i,24)*1.5;if(q&&Math.hypot(a-362,b-74)>7&&Math.hypot(a-382,b-69)>9)q.B(M.trim,0,0,s*.22,s*1.5,s*.62,s,C('#a39f96').map(v=>v*(.75+.4*rnd(i,25))),false)}
 // ---- wires of the trolley buses; the first points are the last posts of the piece before
 trolley(kit,[[-12.7,-10.3,7.8],...S_POSTS.map(p=>[...p,8.2])].map(([a,b,d])=>[...at(a,b),1,d]),N[0],N[1],{band:.2});trolley(kit,[[-35.4,13.1,8.4],...N_POSTS].map(([a,b,d=8.4])=>[...at(a,b),-1,d]),-N[0],-N[1],{band:.2});
 // ---- the crossing of Tlendiev: frames with the lanes and lights before both stop lines, discs on the noses of the lawn
 roadFrame(kit,at(110.6,MID(110.6)),at(110.6,KS(110.6)-.7),{foot:FOOT,bays:13});framePlate(place(110.6,24),'lss');framePlate(place(110.6,20.6),'ssr');framePlate(place(110.6,17.2),'');hungSignal(place(110.6,22.2),6.3,1);
 roadFrame(kit,at(58.8,MID(58.8)),at(58.8,KN(58.8)+.7),{foot:FOOT,bays:13});framePlate(place(58.8,23.4),'lss',{g:-1});framePlate(place(58.8,27.8),'',{g:-1});hungSignal(place(58.8,25.6),6.3,-1);
 passSign(place(60.4,MID(60.4)),1);passSign(place(109.2,MID(109.2)),-1);passSign(place(272.6,MID(272.6)),1);passSign(place(285,MID(285)),-1);for(const p of ISLES)kerbRing(place,ringOf(p));
 roadSign(place(148.2,KS(148.2)-.5),{kind:'bus',g:1});roadSign(place(207.6,KS(207.6)-1.3),{kind:'parking',g:1});roadSign(place(177.6,KN(177.6)+.6),{kind:'bus',g:-1});
 steelPosts(place,[356.4,359,362.4,365.6,370.6,373.4].map(a=>[a,WS(a)-.35]),{color:[.05,.052,.055]});
}
