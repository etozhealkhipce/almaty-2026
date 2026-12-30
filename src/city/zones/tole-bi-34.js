// Tole bi, piece 34: the old lane of that name in Kalkaman-2, from the bend east of 308/25 west to Alty Alash, 483 m, both sides: private houses behind their fences.
// No street photograph of this lane was found (KartaView and Commons are empty, December 2026). Outlines, addresses, storeys: OpenStreetMap, December 2026. Roofs, sheds, yards, tracks, lone trees, parked cars, the masts of the
// power line: the satellite picture of 20 March 2026 (0.31 m a pixel; it lies 2.5 m east of the map, corrected here). NOT known and therefore plain: colours of walls, windows, doors, fences and gates (plots.js builds those), kinds of trees.
// Written by a = metres west of (-11618, 3112) towards (-12011, 3393) and b = metres north of that line: at(a, b). Houses stand turned by 7 degrees, as the lane runs. Format: README.md here.
import {r2} from './republic-parts.js';
import {streetObjects,pylon} from './street-kit.js';
const L=Math.hypot(393,281),U=[-393/L,281/L],N=[-281/L,-393/L],T=.12;
export const at=(a,b)=>r2([-11618+U[0]*a+N[0]*b,3112+U[1]*a+N[1]*b]);
/** a rectangle a0…a1, b0…b1 turned about its middle with the lane */
const turned=(a0,a1,b0,b1,t=T)=>{const a=(a0+a1)/2,b=(b0+b1)/2;return[[a0,b0],[a1,b0],[a1,b1],[a0,b1]].map(([p,q])=>at(a+(p-a)-(q-b)*t,b+(q-b)+(p-a)*t))};
const strip=(...P)=>P.map(p=>at(...p));

// ---------------------------------------------------------------- roofs: old slate in dust, painted sheet. Walls are a choice: white where the picture shows a pale gable, else the plaster and brick usual here
const SLATE='#a39c90',ASH='#8b8983',DARK='#55534f',BLUE='#8aa3ac',PALE='#a3b6bc',TEAL='#2f5c52',GREEN='#2f6b58',BROWN='#6a4a3c',RUST='#84594a',WINE='#6b3f3c',RED='#a83f3f';
const WHITE='#dcd8cc',CREAM='#cfc3a6',GREY='#b3aea3',BRICK='#9a6a55',SAND='#c4b193';
/** a house to live in */
const home=(roof,wall,o)=>({lv:1,kind:5,k:13,sd:.5,wall,roof,shape:2,h:4.7,...o}),two=(roof,wall,o)=>home(roof,wall,{lv:2,h:7.2,...o});
/** a shed, a garage, a summer kitchen: no windows, no plot of its own */
const shed=(roof,wall,h=3.1,o)=>({lv:1,kind:7,k:15,sd:.2,wall,roof,shape:0,h,...o});
/** a long low wing with windows on the yard of a house */
const wing=(roof,wall,h=3.9,o)=>({lv:1,kind:0,k:13,sd:.4,wall,roof,shape:2,h,...o});

export const houses=[
 // the first line, north of the lane, from east to west
 [-1,-21,home(ASH,GREY)],[16,-17,home(PALE,WHITE,{h:5.3})],[37,-16,home(SLATE,CREAM)],[69,5,home(BLUE,SAND)],[89,8,home(SLATE,GREY)],[112,10,two(RED,CREAM,{h:6.6})],[174,3,home(BROWN,BRICK)],[209,-22,home(ASH,WHITE,{h:5.4})],[226,-19,home(SLATE,CREAM,{h:5})],
 [272,-13,home(BLUE,WHITE,{h:5.4})],[291,-11,home(SLATE,SAND,{h:5.2})],[327,-5,home(SLATE,GREY,{h:4.5})],[349,-2,home(DARK,BRICK,{h:6,shape:1})],[429,17,home(DARK,SAND)],[471,6,home(SLATE,WHITE)],[465,38,home(BLUE,GREY)],
 // south of it
 [39,-44,home(PALE,WHITE,{h:5.2})],[60,-46,home(SLATE,WHITE,{h:5.4})],[82,-66,home(PALE,WHITE,{h:5.6})],[99,-64,home(BROWN,WHITE,{h:5.2,shape:1})],[120,-60,home(RUST,CREAM,{h:5.4,shape:1})],[142,-59,home(BROWN,WHITE,{h:5})],
 // the backs of the houses on Sagatov, seen over the fences
 [-1,23,home(DARK,GREY)],[21,24,home(SLATE,SAND)],[41,25,two(RED,CREAM,{h:6.6})],[65,28,home(BROWN,BRICK)],[87,29,home(SLATE,WHITE)],[108,30,home(PALE,GREY)],[129,32,home(SLATE,CREAM)],[146,36,home(TEAL,WHITE)],[162,38,home(SLATE,SAND)],
 [185,42,home(SLATE,GREY)],[203,44,home(PALE,CREAM)],[221,47,two(RED,WHITE,{h:6.6})],[251,51,home(GREEN,SAND)],[270,52,home(SLATE,CREAM)],[288,43,home(DARK,GREY)],[304,54,home(BLUE,WHITE)],[323,56,home(RED,CREAM)],[349,60,home(SLATE,SAND)],[371,62,home(BLUE,GREY)],[397,65,home(SLATE,WHITE)],
 // drawn on the map beside their places, built below by the picture; 315/32a is a garden with rubble
 [139,-9,{gone:true}],[256,-18,{gone:true}],[308,-8,{gone:true}],[392,-2,{gone:true}],[404,15,{gone:true}]].map(([a,b,look])=>[...at(a,b),look]);

/** a0, a1, b0, b1, look, then a door as [a, b] beside the wall */
const NEW=[
 // ---- north
 [47,58.2,-17.4,-8.4,home(SLATE,WHITE,{h:4.6}),[52.6,-8]],
 [117,141,-17,-12.4,wing(PALE,WHITE,3.6,{shape:0}),[128.4,-17.6]],[118.6,139.4,-9.4,-1.6,home(PALE,CREAM,{h:5}),[121.5,-10]],[170.2,181.6,-17,-12.8,shed(BROWN,SAND,2.9)],
 [221,227.4,-31,-28.4,shed(SLATE,WHITE,2.8)],[219.8,225.8,-9.4,-.4,shed(SLATE,GREY)],[205,210.6,-5.4,7,wing(SLATE,WHITE)],[211.2,217.6,-5,7,wing(BROWN,BRICK)],
 [240.6,247.6,-27.2,-7.4,two(RED,CREAM),[248.2,-24.6]],[248.1,255.6,-22,-10.4,two(RED,CREAM,{h:6.4})],[258.4,263,-17,5,wing(BROWN,SAND,3.6)],
 [301.2,310.2,-14.6,-2.8,home(PALE,WHITE,{h:5}),[305.5,-15]],[311.2,318.6,-19.4,4.4,wing(DARK,BRICK,4.1)],[300.8,310,3.8,12.6,home(GREEN,CREAM,{h:5.2})],[300.8,309.4,-19.4,-15.8,shed(RUST,BROWN,2.6)],[324.4,333,-16,-12.8,shed(ASH,GREY,2.8)],
 [359.6,372,1.6,16,two(WINE,CREAM,{shape:1}),[365,1.2]],[354,372.4,17.4,32,two(WINE,CREAM,{shape:1,h:7.6})],[362.6,368.4,-12.4,-3.6,shed(BROWN,BRICK,3.2)],
 [379.4,396.6,-9.4,5.4,home(PALE,WHITE,{h:5.6}),[388,-9.8]],[423.8,430,-5.6,-.4,shed(TEAL,TEAL,2.9)],[431,437.6,-4.8,5.4,wing(SLATE,CREAM,3.6)],[443.8,453.4,1.6,41,wing(ASH,GREY,4)],[457.6,464.6,-.6,12.4,wing(PALE,WHITE,4.2)],
 // ---- south
 [68.2,72.2,-50.4,-35.4,wing(PALE,GREY,3.4)],[79.4,86,-52.4,-41.6,wing(BLUE,WHITE,3.8)],[52,56,-71,-64.4,shed(SLATE,WHITE,2.7)],[95.6,104.8,-37.4,-29.2,shed(PALE,GREY,3.2)],[89.4,94.4,-48,-29.6,wing(SLATE,SAND,3.4)],
 [120.8,126.2,-48.4,-31.4,wing(SLATE,CREAM,3.6)],[128,132.2,-48,-40.4,shed(BLUE,GREY,2.8)],[129.2,134.2,-64.6,-57.6,shed(SLATE,WHITE,2.8)],[137.8,146.4,-50,-41.4,home(TEAL,SAND,{h:4.4})],[159.6,165.2,-61,-53.4,shed(SLATE,GREY,2.7)],[170,175.6,-83.4,-75,wing(RUST,BRICK,3.4)],
 [231,239.4,-51,-43.2,home(WINE,WHITE,{h:4.4}),[235,-51.4]],[250.8,256,-53,-43.8,wing(DARK,BRICK,3.5)],[251,261.2,-58.4,-54,shed(BROWN,SAND,2.9)],[253.6,261.4,-73,-60.4,home(TEAL,CREAM,{h:5.6,shape:1}),[257.5,-60]],[254,259,-85.6,-74.6,wing(SLATE,WHITE,3.6)],
 [262.4,268.6,-51,-43.6,shed(SLATE,GREY,2.9)],[271,278,-63,-49.4,home(BLUE,WHITE,{h:4.8}),[278.4,-56]],[271.2,277.2,-73.8,-66.6,shed(SLATE,SAND,3)],
 [300,314,-42,-35,wing(BLUE,WHITE,3.4)],[315.4,317.8,-51.8,-45.2,shed('#c9c9c4','#c9c9c4',2.6)],[326,339.6,-53,-32.6,home(RUST,WHITE,{h:5.4}),[340,-44]],[343.8,349.2,-58.4,-30.6,wing(SLATE,GREY,3.5)],[350.8,359.4,-44,-31.6,home(SLATE,CREAM,{h:4.5}),[355,-44.4]],
 [340.8,345.4,-75.8,-66.4,shed(SLATE,WHITE,2.8)],[317.2,327.8,-79,-67.6,home(SLATE,SAND,{h:4.8}),[322,-67.2]],[368,373.6,-39.8,-24.4,wing(BLUE,GREY,3.8)],[377.8,382.2,-38.6,-23.4,wing(DARK,BRICK,3.6)],[370,381.8,-55,-41.6,home(PALE,WHITE,{h:5.8}),[375,-41.2]],
 [374.8,381.8,-77,-58,home(PALE,CREAM,{h:5.2})],[366.6,373.6,-77,-58,wing(RUST,SAND,4)],[384,389.6,-41,-22.8,wing(BROWN,SAND,3.8)],[383.8,394.4,-74,-42.4,wing(BROWN,BRICK,4.2)],[390.6,401.2,-39.6,-24,home(GREEN,CREAM,{h:5.4}),[396,-40]],
 [402.6,415.4,-38,-25,two('#b4665a',WHITE,{h:6.4}),[409,-38.4]],[416.6,422.6,-38.4,-21.8,wing(PALE,GREY,3.7)],[409,423.4,-49.6,-45.4,shed(DARK,GREY,2.7)],[409,425.4,-69,-54.4,home(RUST,SAND,{h:4.9})],[397.4,406.2,-73,-61.4,home(BLUE,GREY,{h:4.6})],
 [443.8,451,-36.6,-22,home(SLATE,CREAM,{h:4.4}),[443.4,-30]],[445.2,451,-44.4,-38.4,shed(BROWN,SAND,2.8)],[453,458.6,-34,-20,shed(BROWN,BRICK,2.9)],[453.4,472.4,-49.6,-40,home(PALE,WHITE,{h:5.6}),[463,-39.6]]];
export const build=NEW.map(([a0,a1,b0,b1,look,door])=>({ring:turned(a0,a1,b0,b1).flat(),...look,...(door?{entrances:[at(...door)]}:{})}));

// ---------------------------------------------------------------- the ground
/** bare earth level with the lane: the court of the long white building, the tracks that go down between the plots to the new road */
export const inlay=[
 [6,strip([88,-21.5],[116,-20],[116,-3],[106.8,-3.4],[104.6,-10],[88.6,-10.6])],
 [6,strip([133,-24.8],[136.8,-24.8],[136.4,-53],[134.8,-54])],
 [6,strip([173.4,-31.8],[178,-33],[180,-50],[179,-72],[175.8,-73.4],[175.9,-50])],
 [6,strip([241.4,-38.4],[248.4,-37.6],[249.6,-60],[250.6,-96],[246,-96],[244.8,-60])],
 [6,strip([279.6,-33.4],[294,-31.6],[295.6,-50],[289,-56],[280.4,-54])],
 // plots without houses since 2025: weeds and dry earth
 [10,strip([-3,-46],[23.6,-40],[27,-56],[24,-78],[-1,-80])],[10,strip([183,-44],[229,-44],[229,-58],[240,-60],[240,-92],[184,-94])],[10,strip([404,-79],[478,-68],[477,-53],[428,-53],[427,-71],[405,-76])]];
/** patches of tar and worn wheel tracks on the old asphalt: a, b, length, width, darkness */
const lane=a=>a<50?-36+(a+10)/6:a<99?-26+(a-50)*.082:a<138?-22:a<157?-22-(a-138)*.105:a<207?-24-(a-157)*.31:a<219?-39.4:-38.4+(a-222)*.1213;
export const marks=[[14,1.2,5,2.2,.5],[33,-1.4,2.6,1.6,.7],[61,.6,7,2.4,.4],[84,-1.7,3,1.3,.6],[109,1.5,4.4,2,.55],[127,-.6,9,1.1,.5],[149,1.1,2.4,1.9,.7],[171,-1.3,5.4,2.1,.45],[196,.4,3.2,2.6,.6],[232,1.6,6,1.5,.5],[251,-1.1,2.2,1.4,.7],[276,.9,8,2.3,.4],[299,-1.6,3.4,1.8,.6],[326,1.3,4,1.2,.65],[343,-.4,10,.9,.5],[371,1.5,3,2.2,.55],[398,-1.2,6.2,1.9,.45],[417,.8,2.4,1.5,.7],[441,-1.5,4.6,2.3,.5],[463,1,3.6,1.7,.6]].map(([a,o,l,w,k])=>{const d=(lane(a+2)-lane(a-2))/4,m=Math.hypot(1,d);return[...at(a,lane(a)+o),(U[0]+N[0]*d)/m,(U[1]+N[1]*d)/m,l,w,2,k]});

// ---------------------------------------------------------------- what stands in the lane and in the yards
/** crowns on the picture; b counts for the trunk. The kinds are a guess: elms over the lane, fruit trees and maples in the gardens */
export const trees=[
 [28,-34.6,7.5,'elm'],[9.4,-37.6,6,'birch'],[47.6,-30.6,5.4,'elm'],[265.4,-37,7.2,'elm'],[253.2,-38.4,6.4,'oak'],[236.4,-41.2,8.4,'elm'],[206.4,-44.6,6.2,'elm'],[405,-22.4,5.6,'birch'],[457,-3.8,7,'elm'],[467,-16.2,6.4,'elm'],
 [70,-9.4,5.2,'birch'],[78,-7.8,6.8,'elm'],[63,-3.6,4.6,'birch'],[154.6,-6,7.4,'elm'],[151,2,5.6,'birch'],[106.6,-45,8,'elm'],[101.4,-49.6,6.2,'oak'],[112,-51,5,'birch'],[171.4,-53.6,7.6,'elm'],[153,-45.6,4.8,'birch'],
 [161.4,-41.2,4.4,'birch'],[191,-60.6,5.8,'elm'],[199,-66.4,7.8,'elm'],[213,-72,4.6,'birch'],[266.4,-62.4,8.2,'elm'],[265.6,-70.6,6,'elm'],[238.4,-14.6,6.8,'elm'],[234,-3.4,5,'birch'],[290.6,8,5.2,'birch'],[344,-14,4.2,'birch'],
 [361.6,-50.4,6.4,'elm'],[364.4,-62,5.2,'birch'],[405,-50.4,6.6,'elm'],[430.6,-33.4,7.4,'elm'],[436.2,-41.6,8,'elm'],[431,-47.6,5.6,'oak'],[438.8,-27.2,4.6,'birch'],[462,-62.6,7.8,'elm'],[455,-72,5.4,'elm'],[24.6,-52.4,5.2,'birch'],[410,4.6,5.4,'birch'],[416.4,-2.6,4.4,'birch']].map(([a,b,h,k])=>[...at(a,b),h,k]);
/** trees of the map that the new houses would stand on */
export const clear=[[-12007.4,3343.1],[-11989.5,3371.3],[-11957.1,3403.3],[-11971.7,3397.4],[-11652.9,3157.9],[-11856.1,3371]].map(([x,z])=>[[x-1,z-1],[x+1,z-1],[x+1,z+1],[x-1,z+1]]);
/** fences of the plots that have no house at the lane, where the picture shows their line; the gaps are drives. Kind 4 sheet, 1 wall: which is which is a guess */
export const fences=[[4,2,[66,-18.9],[86.6,-15.6],[86.6,-3.8]],[1,1.9,[147.6,-18.6],[162.6,-18.8]],[1,1.9,[166.2,-18.9],[190.4,-19.2],[191.6,-28.4]],[4,1.9,[398,-9.4],[404.4,-9]],[1,2,[404.4,-9],[423,-6.9],[430.4,-6.6]],[4,2.1,[438.4,-5],[440.2,-4.8]],[4,2.1,[443.6,-4.3],[456.8,-2.6]],
 [4,1.9,[80.2,-29.3],[86.8,-29]],[4,2,[107,-27.6],[113.4,-27.6]],[4,2,[117,-27.7],[127.6,-27.9],[132.2,-28.1]],[1,1.8,[157.4,-31],[166,-33.6],[172.6,-35.7]],[4,1.8,[178.8,-37],[187.6,-39.6],[188.6,-58]],[4,2,[256.4,-38.7],[260,-38.3]],
 [4,1.9,[294.8,-34.4],[299.7,-33.7]],[1,1.9,[423,-17.8],[433.8,-16.6]],[1,2,[459.4,-13.6],[472.9,-11.9],[474.2,-38.6]]].map(([kind,h,...P])=>({kind,h,P:P.map(p=>at(...p))}));
/** cars in the court and before the red house, nose to the wall */
export const cars=[[114,-9.6,1],[109.4,-9.2,1],[258.6,-26.4,1],[267.6,-25.6,-1]].map(([a,b,s])=>[...at(a,b),N[0]*s,N[1]*s]);

/** the masts of the old power line across the lane (OpenStreetMap; their tops and shadows on the picture). To the west the new road has cut it */
const MASTS=[[-20.5,8.6],[139.6,-29.4],[290.6,-69.4]];
export function draw(kit){
 const {here,X,Z,y,wire}=kit,place=streetObjects(kit,at,U),d=MASTS[1][1]-MASTS[0][1],yaw=Math.atan2(d,MASTS[1][0]-MASTS[0][0])*180/Math.PI,P=MASTS.map(p=>at(...p));
 MASTS.forEach((m,i)=>{const ends=pylon(place(...m,90+yaw),{h:21,base:2.6}),n=P[i+1];if(!n||!ends.length)return;const dx=n[0]-P[i][0],dz=n[1]-P[i][1],e=y(...n)-y(...P[i]);for(const p of ends)wire(p,[p[0]+dx,p[1]+e,p[2]+dz],4.6,.08,.13,14)});
}
