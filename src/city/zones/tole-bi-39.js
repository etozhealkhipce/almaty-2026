// Tole bi, piece 39: the new road in Shugyla from Kenzhetayev past Zhunisov, 339 m, both sides. Written by a = metres west of (-13302, 3840) towards (-13629, 3929) and b = metres north of that line: at(a, b). Format: README.md here.
// Sources, only looked at. Outlines, addresses, roads, the pylon: OpenStreetMap, December 2026. Roofs, sheds, walls, yards, soil, parked cars: the satellite picture of 20 March 2026 (0.31 m a pixel, 2.5 m east of the map, corrected here), when the
// eastern third was still cleared ground. The panel houses: two photographs of Alma City on kn.kz (undated, the houses are of 2021 and 2022): ten storeys, strips of orange, pale and dark grey, white and glazed loggias, blind dark ends with a yellow gas pipe.
// On no street photograph at all, therefore plain: walls and fences of the private houses, the yard of the depot behind its wall, what was planted and paved along the road since it opened in the autumn of 2026. The wires of the pylon are left out: no source shows where they go.
import {r2} from './republic-parts.js';
import {fence,streetLamp,streetObjects,pylon,loggiaBlock,walls,showcase,awning} from './street-kit.js';
const LEN=Math.hypot(327,89),U=[-327/LEN,89/LEN],N=[-89/LEN,-327/LEN];
export const at=(a,b)=>r2([-13302+U[0]*a+N[0]*b,3840+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];

// ---------------------------------------------------------------- the panel houses on Zhunisov: the corners of the front as seen from outside. Those along the road stand in pairs
const block=(a0,b0,a1,b1,ends,o)=>loggiaBlock(at(a0,b0),at(a1,b1),{ends,...o});
const BLOCKS=[
 block(119.5,-22.2,154.1,-27.7,[1,0]),block(154.2,-27.7,188.8,-33.1,[0,1]),// 8/12, 8/11
 block(201.3,-34.1,235.9,-39.6,[1,0],{main:'#b86a50'}),block(236,-39.6,270.6,-45,[0,1],{main:'#b86a50'}),// 8/10, 8/9
 block(309.3,-28,344,-33.2,[1,0],{main:'#b26049',pale:'#a9a8a2'}),// 14/7; 14/8 beside it belongs to the next piece
 // the second row, across the street
 block(113,-90.6,118.7,-56.2,[1,1]),block(175.5,-65.5,169.9,-99.9,[1,1]),block(205.1,-103.5,210.8,-69.1,[1,1],{main:'#b86a50'}),block(268.4,-77.8,262.8,-112.2,[1,1],{main:'#b86a50'}),block(303.4,-98.3,308.5,-63.2,[1,1],{main:'#b26049',pale:'#a9a8a2'})];
const OLD=[[136,-31],[171,-37],[218,-43],[253,-49],[325,-37],[122,-74],[166,-82],[214,-87],[259,-94],[312,-82]];

// ---------------------------------------------------------------- private houses, sheds, the depot
const SLATE='#a39c90',ASH='#8b8983',DARK='#4b4a48',BLUE='#8f9ea2',GREEN='#3f5f50',BROWN='#5c463d',RUST='#7a5a49',RED='#b34f45',ROSE='#a8605a',PALE='#bdb7a8',WHITE='#dcd8cc',CREAM='#cfc3a6',GREY='#b3aea3',BRICK='#9a6a55',SAND='#c4b193';
const home=(roof,wall,o)=>({lv:1,kind:5,k:13,sd:.5,wall,roof,shape:1,h:5.2,...o}),two=(roof,wall,o)=>home(roof,wall,{lv:2,h:6.8,...o}),shed=(roof,wall,h=3,o)=>({lv:1,kind:7,k:15,sd:.2,wall,roof,shape:0,h,...o}),wing=(roof,wall,h=3.8,o)=>({lv:1,kind:0,k:13,sd:.4,wall,roof,shape:2,h,...o});
export const houses=[...OLD.map(p=>[...p,{gone:true}]),
 [17,-20,{gone:true}],[48,-20,{gone:true}],// Kenzhetayev 60 and 60A gave way to the road
 [26,-34,home(GREEN,WHITE,{h:4.9})],[13,-54,home('#575c61',CREAM,{h:5.4,sd:.3})],[71,-31,two(RED,WHITE,{h:7,sd:.7})],[69,-51,two('#8b968f',SAND,{sd:.35})],[83,-92,home(SLATE,WHITE,{shape:2})],[36,-79,home(GREEN,GREY,{sd:.35})],[17,-96,home(BROWN,CREAM,{sd:.65})],
 [89,65,two(DARK,WHITE,{h:7.2,sd:.62})],[105,68,wing(BROWN,SAND,4.4,{shape:1})],[53,64,wing(RUST,CREAM,4.2)],[33,73,home('#6d5145',SAND,{h:5.4,sd:.3})],[100,83,home(BROWN,GREY,{shape:2})],[36,92,home(SLATE,CREAM,{sd:.7})],[38,112,home(DARK,WHITE,{sd:.25})],[103,106,two(RED,BRICK,{sd:.4})],
 // behind the walls north of the road: the ribbed white hall, small service houses, tanks
 [196,68,shed('#cfccc2','#d2d0c8',6.4,{sd:.7,shape:2})],[152,56,shed('#a9aca8',WHITE,3.2)],[131,53,shed('#a9aca8',GREY,2.7)],[160,107,shed(ASH,SAND,4.6)],[234,103,shed('#9aa3a6',GREY,5.4)],[202,90,shed(PALE,PALE,6.2)],[204,107,shed(PALE,PALE,6.2)],[272,55,shed('#9c9f9b',WHITE,3.6)],[280,110,shed(ASH,GREY,3.6)]
].map(([a,b,look])=>[...at(a,b),look]);
/** a0, a1, b0, b1, look, then a door as [a, b] beside the wall */
const NEW=[
 // south: what is left of Kenzhetayev 60A, wings and sheds of the yards towards Zhunisov
 [46.8,51.8,-37,-24.8,wing(PALE,GREY,3.5,{shape:0})],[54.6,60,-37.6,-31.4,shed(ROSE,BRICK,2.8)],[51,61.4,-57.6,-41,wing('#a4aba7',SAND,4)],[79.6,100,-48.6,-43,wing('#3d6a4f',WHITE,3.6),[90,-42.6]],
 // the little shops before 8/9 and 8/10, three boxes on the way into the yards
 [244.2,253.2,-26.8,-20.9,shed('#8e4138','#b9b2a4',3.2,{kind:0})],[229.6,236.8,-31.4,-21,shed('#8fa3a3','#b4b3ac',3.2,{kind:0})],[293.4,297.6,-30.2,-24.2,shed('#9aa5a6','#74797a',2.7)],[287,292.4,-28.4,-22.2,shed('#a5aaa8','#6c7072',2.9)],[286.2,291.2,-37.6,-30.6,shed('#98a5a5',GREY,2.7)],
 // north: the wing of Zhunisov 45, the blue store of the depot, the long shop with a red front beside the turn to the yards of 4/1
 [61.4,76.6,59.8,67.4,wing(RUST,CREAM,3.9)],[183.6,186.4,63.6,75,shed('#48699a','#53729c',3)],[303.8,312.8,62,95,{lv:1,kind:1,k:4,sd:.4,wall:'#b9b7ae',roof:'#90a2a5',shape:0,h:4.6,shops:0}]];
export const build=[...BLOCKS.flatMap(b=>b.build),...NEW.map(([a0,a1,b0,b1,look,door])=>({ring:R(box4(a0,a1,b0,b1)).flat(),...look,...(door?{entrances:[at(...door)]}:{})}))];

// ---------------------------------------------------------------- the ground
const EARTH=[128,112,86,215],DUST=[142,126,100,235],dry=P=>[10,R(P),null,true],soil=(P,tint=EARTH)=>[0,R(P),tint,true],walk=P=>[2,R(P),null,true];
export const inlay=[
 // the strips that the machines cleared on both sides and nobody has sown yet
 dry([[17,53.2],[30,52.2],[40,51.8],[50,49.2],[60,46.6],[70,42.4],[80,39],[100,39],[111,39.8],[111,56.2],[78,57],[61,57.4],[44,58.4],[17,61]]),dry([[128,40.4],[160,41],[200,41],[244,41.6],[244,46],[215,46.2],[160,45.2],[150,45.4],[128,48.6]]),dry([[257.6,41.6],[284,42],[296,47.4],[301,51.4],[290,49.6],[279,50.6],[257.6,51.4]]),
 soil([[22,53.6],[38,53],[52,50],[60,49.6],[52,55],[30,57]]),soil([[72,43],[88,40.6],[104,41.6],[106,48],[90,52],[76,49]]),soil([[131,41.4],[146,41.6],[163,41.4],[156,44.4],[140,46]],DUST),soil([[176,41.6],[238,42.2],[232,45],[196,45.2]],DUST),
 dry([[5,-18.6],[99,-18.6],[99,-22.6],[78,-21.4],[78,-19.6],[63,-19.6],[56,-23.6],[5,-25.4]]),soil([[8,-19.2],[44,-19.2],[40,-23.4],[22,-24.4],[9,-23]],DUST),soil([[80,-19],[98,-19],[97,-22],[82,-21]],DUST),
 // the pavement along the southern service road goes on from Kenzhetayev to Zhunisov
 walk([[5,-16.3],[100,-16.3],[100,-18.5],[5,-18.5]]),
 // before the houses on Zhunisov the strip under and behind the screens is paved up to the drive
 walk([[202,-12.8],[240,-13],[301.6,-12.7],[301.6,-15.9],[202,-15.6]]),
 // the last metres of the sliver of paving between the ditches that piece 38 takes away
 [0,R(box4(-2,13,33.6,35.2))],
 // from the doors in the stair towers to the drives of the yards
 ...[[134.8,-40.8,-49.5],[169.5,-46.3,-53.5],[216.6,-52.7,-61],[251.4,-58.2,-66],[324.8,-46.5,-53]].map(([a,b0,b1])=>walk(box4(a-1.2,a+1.2,b1,b0))),...[[153,156.8,-80.7],[223.8,227.6,-88.3],[245.4,249.7,-93]].map(([a0,a1,b])=>walk(box4(a0,a1,b-1.2,b+1.2))),
 // the forecourts of the little shops, down from the drive
 walk([[227,-20.3],[255,-20.3],[255,-21.2],[227,-21.2]]),walk([[303,59.8],[313.4,59.8],[313.4,62.2],[303,62.2]])];
/** the map had rows of grown trees along all kerbs; on 20 March 2026 this was bare ground. Also the fences of the plots that the road has cut */
export const clear=[R(box4(0,339,-20.6,57.4)),R(box4(-1,62,-29,-16)),R(box4(249,262,42,67)),R(box4(227,256,-33,-20)),R(box4(285,299,-39,-21))];
/** the lamps of the map, which the ring above has taken with the trees */
export const lamps=[[132.7,35,1.34],[156.9,35.4,1.31],[188.9,24.1,4.45],[220.8,35.8,1.33],[263.5,36.6,1.33],[301,37.3,1.32],[333.1,26.5,4.46],[94.7,-4.1,4.46],[62.5,6.9,1.32],[30.7,-5,4.46],[35.5,32.5,1.33],[67.7,21.9,4.47],[92.5,33.8,1.33],[333.5,-4.4,1.32],[287.8,-12.7,4.45],[255.8,-5,1.31],[223.8,-13,4.45],[183.6,-13.6,4.48],[151.3,-6.8,1.34],[328.3,50.9,1.29],
 [333.5,9.9,1.31],[301.6,-1.8,4.45],[269.5,9.2,1.31],[237.7,-2.5,4.45],[205.5,8.5,1.31],[173.6,-3.2,4.45],[124.8,-3.7,4.45],[143.8,13.6,6.01],[21.3,47.6,1.26],[3.7,20.3,4.47]].map(([a,b,g])=>streetLamp(at(a,b),g));

// ---------------------------------------------------------------- walls and fences where the picture shows their line. Kind 4 sheet, 1 wall
export const fences=[
 // the wall of the depot from the corner of Zhunisov to its gate, the plot beside it, the wall along the long shop
 [1,2.4,[126.6,64],[125.8,50.4],[140,47.6],[152,46],[160,45.8],[215,46.8],[241,47]],[1,2.2,[257.2,47.4],[258.2,60],[259.4,72]],[1,2.2,[266.4,57.4],[258.2,57.6]],[1,2.2,[278.6,51.8],[290,50.2],[297.6,50.6],[301.4,52.6],[301.4,82]],
 // the yards of Zhunisov 45 and Kenzhetayev 54
 [1,1.9,[112,57.4],[98,57.6],[78,57.8],[61.6,58.2]],[4,1.8,[44.4,59],[34,60.2]],
 // south: along the cleared strip
 [1,1.9,[7.4,-26],[22.4,-25.9]],[1,1.9,[37.8,-25.2],[46.4,-24.6]],[4,1.8,[84.4,-22.4],[99,-23.4]],
 // the screens between the service road and the houses, open at the paths and the drives
 [4,2.2,[208.4,-13.3],[236,-13.4],[270.6,-13.6]],[4,2.2,[271,-13.6],[297.6,-13.8]]].map(([kind,h,...P])=>fence(R(P),kind,h));

// ---------------------------------------------------------------- trees: few and young along the new road, as on the pieces beside it. The big one stands behind the wall of the depot
export const trees=[
 [11,13.4,3.6,'elm'],[27,14.2,4.4,'elm'],[33,12.9,2.2,4],[56,14.6,3.9,'birch'],[70,13.1,4.7,'elm'],[74,14.8,2.4,4],[106,14.7,4.2,'elm'],[118,15.8,3.1,'birch'],[127,15.2,2.3,4],[158,15,4.9,'elm'],[171,16.8,3.4,'elm'],[178,15.6,2.1,4],[202,16.4,4.4,'birch'],[214,15.3,3,'elm'],[241,17.2,4.8,'elm'],[247,16,2.6,4],[268,17.6,3.7,'elm'],[290,16.8,4.5,'birch'],[297,18.2,2.2,4],[321,17.4,4.1,'elm'],
 [159.6,55,9.2,'elm'],[131,43.8,3.2,4],[129.4,46.2,2.4,4],[262,45.4,2.3,4],[284.6,45.8,2.8,4],[74,54.6,3.4,4],[66,55.6,2.6,4],[36,55.8,3.1,4],[24.6,56.4,5.2,'elm'],
 // lawns before the houses on Zhunisov: thin saplings, spruces are not seen there
 [163.4,-23.4,5.2,'elm'],[174,-24.6,4.1,'birch'],[186.4,-25.6,4.8,'elm'],[193.4,-24.4,5.6,'elm'],[208.6,-26.2,4.3,'birch'],[221,-28,5,'elm'],[262.6,-27.4,4.7,'elm'],[272.8,-33.6,5.4,'birch'],[278.4,-26,4.2,'elm'],[295.4,-41.6,4.9,'elm'],
 [40.4,-32,4.8,'birch'],[8.6,-31.8,5.6,'elm'],[36.6,-41.4,4.2,'birch'],[88.4,-28.2,4.4,'birch'],[96.6,-35,5.1,'elm']].map(([a,b,h,k])=>[...at(a,b),h,k]);
/** left on the open ground, at all angles: a, b, degrees against the street */
export const cars=[[135.4,42.6,78],[144.6,43.4,-96],[170.6,43,4],[201.4,43.6,183],[227,43.2,-5],[262.2,48.6,86],[266,48.2,93],[275.4,46.4,12],[12.6,-21.8,170],[44.6,-21.9,84],[87.4,-25.6,-88],[91,-26.2,95],[97.6,-29.4,84],[294.6,-34.2,-84]].map(([a,b,t])=>{const c=Math.cos(t*Math.PI/180),s=Math.sin(t*Math.PI/180);return[...at(a,b),+(U[0]*c+N[0]*s).toFixed(3),+(U[1]*c+N[1]*s).toFixed(3)]});

// ---------------------------------------------------------------- the picture
const wallOf=(p,l,r)=>[...at(...p),...at(...l),...at(...r)];
const WALL={red:wallOf([248,-24],[244.2,-20.9],[253.2,-20.9]),grey:wallOf([233,-25],[229.6,-21],[236.8,-21]),long:wallOf([308,75],[312.8,62],[303.8,62])};
export function draw(kit){
 for(const b of BLOCKS)b.draw(kit);
 const{S}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 pylon(place(88,14.9),{h:32,base:4});
 for(const[n,c]of[['red',[.32,.06,.045]],['grey',[.2,.27,.29]],['long',[.36,.05,.04]]]){const W=wall(n);if(!W)continue;const w=W.L;
  showcase(kit,W,w*.32,w*.42,{bottom:.7,top:2.4});W.B(S.met,w*.74,1.12,.05,1.02,2.2,.1,[.23,.22,.21]);W.B(S.gl,w*.74,1.45,.12,.66,1.1,.04,[.05,.06,.07]);W.B(S.trim,w*.74,.06,.6,1.7,.3,1.2,[.34,.33,.31]);awning(kit,W,w/2,w-.3,2.75,1.1,c)}
}
