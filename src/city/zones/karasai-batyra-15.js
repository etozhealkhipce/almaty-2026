// Zone opera: Karasai Batyr street, fifteenth and last piece, from Zenkov street east to Kaldayakov street, both sides, 134 m. Outlines, storeys, addresses, the walk and the fence of the kindergarten: OpenStreetMap (December 2026).
// Nobody has driven here with a camera. Seen from its eastern end, only looked at: KartaView drive 6350153 of 20 November 2022 and 6019513 of 2 September 2022 along Kaldayakov street (the end of house 59, its eave, the loggias at its corner, the crossing, the sign at the mouth, the institute across the street).
// From above, Esri World Imagery of several years: one narrow lane for cars, a row of them at its north side, no walk there but bare earth and a front garden behind a clipped hedge; in the south a strip of grass with young trees, a pale walk, the trees of the kindergarten;
// the white porch in the middle of 59 with a path down to the road, its glazed balconies, the red roofs of kindergarten 105 and of the huts in its yard, two sheds behind the fence.
// a = metres east along the street from the crossing with Zenkov street (0 to 134), b = metres north. On no picture: the front of 59 from close by (what its balconies are glazed with, its western end), the walls of 54 and of the kindergarten, lamps, kinds of trees. Plain on purpose. Format: README.md here.
import {C,r2} from './republic-parts.js';
import {five,fence,streetLamp,walls,streetObjects,balconyColumns,crossingArm,roadSign,yieldSign,roadPaint,shadeHut} from './street-kit.js';
import {hash} from '../series.js';
const LEN=Math.hypot(133,16),U=[133/LEN,-16/LEN],at=(a,b)=>r2([346+U[0]*a+U[1]*b,723+U[1]*a-U[0]*b]),line=P=>P.map(p=>at(...p)),strip=(a0,a1,b0,b1)=>line([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);

// ---------------------------------------------------------------- houses
const end=e=>e.L<16,H=17;
/** the way in from the south, under the white porch */
const PORCH=[47.1,18.64];
export const houses=[
 // 59: 97 metres of grey-beige plaster, blank ends, a hipped roof of pale tin over a broad brown eave; the old doors are on the yard
 [...at(65,23),five('plaster',{h:H,wall:'#b0a18a',sd:.46,shape:1,roof:'#b9b1a3',plinth:'#5b5e63',balconies:false,blind:end,entrances:[[29.6,30.1],[53.9,29.3],[78.2,28.6],[102.5,27.8],PORCH].map(p=>at(...p))})],
 // 51 with shops towards Kaldayakov street, 54 in the yard with a rusty edge to its roof
 [...at(110,80),five('plaster',{h:H,wall:'#b99f7c',sd:.62,shape:1,roof:'#9d9789',plinth:'#6d625a',shops:2})],
 [...at(40,70),five('panel',{h:H,wall:'#bcb4a2',sd:.78,shape:1,roof:'#aca494',plinth:'#6f6a61'})],
 // the kindergarten: two storeys under red tin
 [...at(60,-75),{lv:2,kind:8,k:0,sd:.5,h:8,shape:1,balconies:false,wall:'#d3c3a2',roof:'#a5545a',plinth:C('#7a7167')}],
 // 74, the institute across Kaldayakov street: pinkish slabs between ribs, a dark red foot
 [...at(160,-40),{lv:4,kind:4,k:7,sd:.5,h:17.2,shape:0,balconies:false,wall:'#b3917a',roof:'#84504a',plinth:C('#74322c')}]];
/** the sheds of the kindergarten behind its fence: they turn their backs to the street */
const SHED={kind:4,k:15,sd:.2,lv:1,shape:0};
export const build=[{...SHED,ring:[415,736.6,427,736.6,427,740.2,415,740.2],h:2.9,wall:'#93aeb4',roof:'#c3cdcf'},{...SHED,ring:[405.4,738.2,408.4,738.2,408.4,743.4,405.4,743.4],h:2.6,wall:'#a39a88',roof:'#9fb0b3'}];

// ---------------------------------------------------------------- the ground
const paved=P=>[2,line(P),null,true],soil=(P,c=null)=>[0,line(P),c,true],DUST=[108,95,72,255];
export const inlay=[
 // north: no walk and no ditch, a trodden edge where the cars stand, then grass
 soil([[9,3.5],[119,3.5],[119,9.2],[9,9.2]]),soil([[13,3.5],[46.1,3.5],[46.1,4.4],[13,4.4]],DUST),soil([[48.1,3.5],[88,3.5],[88,4.9],[48.1,5.3]],DUST),paved([[46.3,3.5],[47.9,3.5],[47.9,18.4],[46.3,18.4]]),
 // south: one walk where the map has two side by side, grass on both sides of it
 soil([[8,-5.7],[119,-5.7],[119,-6.9],[8,-6.5]]),soil([[8,-8.3],[119,-8.7],[119,-12.6],[8,-10]]),paved([[7.4,-6.5],[119.4,-6.9],[119.4,-8.7],[7.4,-8.3]])];
/** [x, z, radius] of the red huts in the yard of the kindergarten */
const HUTS=[[451.6,741.8,1.7],[372.6,750.6,2.3],[374.4,764.2,2.5],[433,772.8,2.4],[397,776.2,2.5]];
export const clear=[strip(8,120.5,-17.2,15.8),[[414,736],[428,736],[428,741.2],[414,741.2]],[[404.6,737.6],[409.2,737.6],[409.2,744.2],[404.6,744.2]],...HUTS.map(([x,z,r])=>[[x-r-.7,z-r-.7],[x+r+.7,z-r-.7],[x+r+.7,z+r+.7],[x-r-.7,z+r+.7]])];

// ---------------------------------------------------------------- trees: high crowns over the northern edge as far as the house, young ones in the grass of the south, old ones behind the walk
const TREES=[
 [26.8,9.6,13.5,'elm'],[29.4,12.8,16,'street'],[33.1,7.1,11.2,'elm'],[36.6,10.8,17.4,'street'],[40.2,6.6,14.8,'elm'],[43.1,12.9,12.1,'elm'],[50.3,7.4,16.6,'street'],[52.2,12.6,13.4,'elm'],[56.9,6.3,12.3,'elm'],[60.4,9.9,18.2,'street'],[62.3,6.9,9.1,'elm'],[66.7,12.2,15.1,'elm'],[70.1,7.6,17,'street'],[74.9,6.2,13.2,'elm'],
 [77.3,11.4,16.2,'street'],[81.8,8.2,11.6,'elm'],[85.2,6.4,15.7,'street'],[87.6,11.9,14.2,'elm'],[92.9,7.2,17.8,'street'],[95.4,10.9,8.6,'elm'],[99.6,6.5,13.9,'elm'],[103.5,9.8,16.4,'street'],[108.9,7,14.6,'elm'],[112.2,11.6,12.4,'elm'],[116.8,8.3,15.5,'street'],
 [10.6,-5.8,9.8,'elm'],[21.6,-5.9,4.2,'elm'],[33.9,-5.8,5.1,'elm'],[53,-5.9,3.6,'elm'],[60.7,-6,4.8,'elm'],[82.4,-6.1,6.4,'elm'],[105,-6.2,3.9,'elm'],[109.6,-6.2,4.5,'elm'],
 [13.8,-11.4,14.2,'street'],[18.2,-14.3,11.8,'elm'],[24.7,-10.6,16.1,'street'],[29.3,-13.9,13.3,'elm'],[37.4,-11.2,15.2,'elm'],[41.1,-15.1,10.4,'elm'],[48.3,-10.4,18.6,'street'],[51.9,-14.4,12.7,'elm'],[63.4,-11,14.9,'street'],[67.8,-15.2,11.3,'elm'],[76.5,-10.9,16.8,'street'],[79.2,-15.6,13.1,'elm'],
 [87.9,-11.8,12.2,'elm'],[91.6,-15.3,15.4,'street'],[97.8,-10.8,17.2,'street'],[102.1,-15.9,9.9,'elm'],[108,-13.6,14.4,'elm'],[118,-11.6,11.6,'elm']];
/** what grows wild under the windows of 59 */
for(let a=26,i=0;a<112;i++){const p=hash(a*3,i*7,91),q=hash(i*5,a*3,92),b=14.4-(a-26)*.03+(p-.5)*1.3;if(q>.25&&Math.abs(a-47.1)>2&&!TREES.some(t=>Math.hypot(t[0]-a,t[1]-b)<1.1))TREES.push([+a.toFixed(1),+b.toFixed(1),+(1+1.6*p).toFixed(1),4]);a+=2.2+3.4*q}
export const trees=TREES.map(([a,b,...o])=>[...at(a,b),...o]);
export const noTrees=[8,31,54,77,100].map(a=>{const P=strip(a,a+22,-16,15.5),x=P.map(p=>p[0]),z=P.map(p=>p[1]);return[Math.min(...x),Math.min(...z),Math.max(...x),Math.max(...z)]});

// ---------------------------------------------------------------- what stands on it
export const lamps=[23.6,56.4,91.2].map(a=>streetLamp(at(a,-4.1),4.59));
/** the clipped hedge round the front garden at Zenkov street */
export const fences=[fence(line([[25.6,5],[11.8,5.1],[11.9,17.2]]),2,.9)];
const P=roadPaint(at);
export const marks=[...[[17,1.2,3.4,1.5,.3],[36,-1.6,5.2,1.2,.36],[58,1.4,2.8,1.8,.3],[79,-1.2,6,1,.38],[101,.8,3.6,1.6,.32],[115,-1.8,2.6,1.4,.3]].flatMap(p=>P.patch(...p)),
 ...[[[12,-.3],[19,.1],[27,-.2],[35,.2]],[[41,.1],[50,-.2],[57,.2],[66,-.1]],[[70,.3],[77,0],[86,.3],[94,-.1]],[[98,-.2],[106,.2],[114,-.1]],[[47,2.4],[49.4,1.6],[52.6,2.1]],[[88,-2.4],[90.6,-1.5],[95,-1.9]]].flatMap(P.crack)];
/** no paint on it from above in any year */
export const noPaint=[[352,702,470,728]];

// ---------------------------------------------------------------- the picture
const onWall=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={front:onWall([65,23],[17.1,19.6],[114.3,16.5]),east:onWall([65,23],[114.3,16.5],[114.6,27.4]),west:onWall([65,23],[17.5,30.5],[17.1,19.6]),yard:onWall([65,23],[114.6,27.4],[17.5,30.5]),
 rib:onWall([160,-40],[153.1,-12.3],[150.7,-54.1]),brow:onWall([160,-40],[204,-15.2],[153.1,-12.3])};
const EAVE=C('#54382b'),WHITE=C('#d6d6d0'),PALE=C('#b9b19c'),FOOT=C('#4f5257'),FASCIA=C('#a59c8c');
export function draw(kit){
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 59: the eave, balconies in pairs and one at each corner, no two parapets alike; pale plaster over a dark foot at the blank ends
 for(const n of['front','east','west','yard']){const W=wall(n);if(!W)continue;W.B(S.met,W.L/2,H-.05,.42,W.L+.84,.2,.84,EAVE);
  if(n==='front'){balconyColumns(kit,W,[0,3,4,7,8,11,12,15,16,19,20,23,24,27,30],{lv:5,h:H,colors:['#a08a6c','#8d7d69','#b9ae9a','#7c7a72','#a99b84'],some:.74,seed:15});
   W.B(S.met,W.L-2.2,H-.62,.75,4,.09,1.6,WHITE);const u=(PORCH[0]-17.1)*W.L/97.2;W.B(S.met,u,3.05,.8,2.6,.14,1.6,WHITE);for(const g of[-1,1])W.B(S.met,u+g*1.2,1.2,1.5,.08,3.6,.08,WHITE)}
  else if(n!=='yard'){W.B(S.trim,W.L/2,2,.03,W.L-.1,2.5,.06,PALE);W.B(S.trim,W.L/2,.2,.06,W.L+.1,1.5,.12,FOOT)}}
 // ---- 74: the blind brow over its ribs
 for(const n of['rib','brow']){const W=wall(n);if(W){W.B(S.trim,W.L/2,16.7,.55,W.L+1.1,1.7,1.1,FASCIA);W.B(S.met,W.L/2,17.6,.6,W.L+1.2,.12,1.2,EAVE)}}
 // ---- the mouth at Kaldayakov street: give way; the crossing under signs on arms, lit from both sides
 yieldSign(place(121.4,-4.6),{g:-1,turn:0,plate:false});
 for(const[a,b,side]of[[127.9,-19.6,-1],[142.7,-19.4,1]]){const q=place(a,b,90);crossingArm(q,{side,g:1,reach:4.2});roadSign(q,{h:5.6,w:.95,g:-1,v:4.2*side,post:false});roadSign(q,{h:2.75,w:.75,g:-1,post:false})}
 // ---- the huts of the playgrounds
 for(const[x,z,r]of HUTS){const dx=x-346,dz=z-723;shadeHut(place(dx*U[0]+dz*U[1],dx*U[1]-dz*U[0]),{r})}}
