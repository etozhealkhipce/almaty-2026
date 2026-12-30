// Tole bi, piece 38: the new road through the private houses of Shugyla, from the lane Targap to Kenzhetayev, 263 m, both sides. Opened in the autumn of 2026.
// No street photograph of this piece was found (KartaView and Commons are empty, December 2026). Outlines, addresses, the road: OpenStreetMap, December 2026. Roofs, sheds, yards, fences, garden trees: the satellite picture of 20 March 2026
// (0.31 m a pixel; it lies 2.5 m east of the map, corrected here), when the strip for the road had just been cleared. How such yards look from the street (grey sheet fences, white plaster over a dark foot, red-brown gates): an advertisement
// of Kenzhetayev 45, November 2026, one plot to the north. NOT known and therefore plain: colours of walls, windows, doors, which fence is of what, everything planted along the road since it opened.
// Written by a = metres west of (-13052, 3758) towards (-13302, 3840) and b = metres north of that line: at(a, b). Format: README.md here.
import {r2} from './republic-parts.js';
import {fence,streetLamp,streetObjects,canopy} from './street-kit.js';
const L=Math.hypot(250,82),U=[-250/L,82/L],N=[-82/L,-250/L];
export const at=(a,b)=>r2([-13052+U[0]*a+N[0]*b,3758+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
/** a value read off the map at a few places, straight between them */
const lerp=K=>a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
/** the southern edge of the asphalt, the outer edge of the northern pavement */
const SK=lerp([[8,-35.6],[12,-35.6],[18,-37.1],[24,-39.4],[30,-40.7],[36,-39.9],[42,-38.9],[48,-38.4],[60,-37.1],[72,-35.4],[90,-33.7],[108,-31.9],[126,-30.1],[144,-28.3],[162,-26.4],[180,-24.6],[198,-22.5],[216,-20.6],[240,-18.2],[264,-15.9]]);
const NW=lerp([[10,27.4],[30,29.4],[60,32.8],[90,35.8],[120,38.9],[150,42.3],[180,45.3],[210,47.9],[240,50.8],[262,52.9]]);
const along=(a0,a1,step,f,g)=>{const K=[];for(let a=a0;a<a1;a+=step)K.push(a);K.push(a1);return[...K.map(a=>[a,f(a)]),...K.reverse().map(a=>[a,g(a)])]};

// ---------------------------------------------------------------- houses. Roofs as seen from above; walls are a choice among the plasters and bricks usual here
const SLATE='#a39c90',ASH='#8b8983',DARK='#4b4a48',BLUE='#8f9ea2',PALE='#b9bbb6',TEAL='#2c7466',GREEN='#3a5347',BROWN='#5c463d',RUST='#80604f',RED='#c0564c',ROSE='#b34a58';
const WHITE='#dcd8cc',CREAM='#cfc3a6',GREY='#b3aea3',BRICK='#9a6a55',SAND='#c4b193';
const home=(roof,wall,o)=>({lv:1,kind:5,k:13,sd:.5,wall,roof,shape:1,h:5.2,...o}),two=(roof,wall,o)=>home(roof,wall,{lv:2,h:6.8,...o});
/** a shed or a garage: no windows, no plot of its own */
const shed=(roof,wall,h=3.1,o)=>({lv:1,kind:7,k:15,sd:.2,wall,roof,shape:0,h,...o});
/** a long low wing with windows on the yard of a house */
const wing=(roof,wall,h=3.9,o)=>({lv:1,kind:0,k:13,sd:.4,wall,roof,shape:2,h,...o});
export const houses=[
 [38,-60,home(GREEN,WHITE,{h:5.6})],[37,-87,home(SLATE,SAND,{shape:2})],[73,-79,home(BROWN,CREAM,{sd:.3})],[182,-35,shed('#8f887c','#bdb5a5',5,{shape:2,sd:.3})],[182,-51,home(DARK,SAND,{h:5.5})],[181,-72,home(BROWN,GREY,{sd:.3})],
 [234,-43,home('#5d5c5a',CREAM,{h:5,sd:.35,kind:0})],[237,-60,home(ROSE,WHITE,{h:5.6,sd:.7})],[131,-82,home(SLATE,WHITE,{shape:2})],[225,-81,home(DARK,BRICK)],
 [88,52,home(DARK,WHITE,{h:5,shape:2,sd:.6,kind:0})],[153,65,home('#345349',CREAM,{h:5.3})],[194,71,home(BROWN,SAND,{h:5.3,sd:.65})],[211,90,home(BROWN,WHITE,{sd:.25})],[244,79,two('#7a4a41',BRICK,{shape:2,sd:.4})],[101,92,home(BROWN,GREY,{shape:2})],[140,99,home(BROWN,CREAM)],[61,117,home(SLATE,WHITE)],
 // drawn on the map beside their places, built below by the picture; Sygay 47 is a bare foundation behind a wall
 ...[[77,-47],[118,-51],[52,40],[43,63],[39,88],[110,71],[143,45],[140,83]].map(p=>[...p,{gone:true}])].map(([a,b,look])=>[...at(a,b),look]);

/** a0, a1, b0, b1, look, then a door as [a, b] beside the wall */
const NEW=[
 // ---- south of the road, from east to west. What stood nearer to the lane Targap was under the new asphalt
 [-1.5,12.4,-51.6,-41,shed('#7d8788',GREY,4.4,{shape:2})],[1.4,12.4,-66,-53.6,shed(BLUE,SAND,3.8,{shape:2})],[15.6,25.4,-52,-47,shed(ASH,GREY,2.9)],
 [68.6,84,-53.4,-41,two(GREEN,CREAM,{sd:.3}),[76,-40.6]],[84,89,-62,-45.2,wing('#35564a',CREAM,3.8,{shape:0})],[69.2,84,-62,-53.4,wing('#35564a',CREAM,3.8,{shape:0})],
 [90.8,103.4,-60,-44,home('#5a4540',WHITE,{h:5.7,sd:.62}),[97,-43.6]],[109.4,124.4,-58.6,-45.6,two(TEAL,WHITE,{h:6.5,sd:.8}),[117,-45.2]],[104.4,109.4,-50,-43.4,wing(TEAL,WHITE,3.6)],[104.4,108.6,-60,-50,shed(ASH,GREY,2.8)],
 [125.6,145.4,-50.6,-43.8,wing('#6f5343',BRICK,4)],[138.8,145,-58.6,-50.6,shed(GREEN,SAND,3.2)],
 [197.6,201,-42,-31,shed(BLUE,GREY,3.4)],[210,217,-48.6,-31,wing(BLUE,WHITE,4.1)],[217,223.4,-48.6,-45,shed(PALE,WHITE,3.1)],[202.2,209,-48,-39.6,shed(ASH,SAND,3.4)],[201.6,208,-66,-48.2,wing(BLUE,GREY,3.7)],
 [243.6,255,-40,-33.4,shed('#a3b0ae',GREY,3.5)],[245.8,255,-60,-52,shed('#b397a1',WHITE,3.3)],[208.8,228.6,-55.8,-50.4,wing('#aa9c84',SAND,3.4)],
 // ---- north of it
 [48.2,58.6,35.2,40.6,shed(PALE,GREY,2.8)],[32.4,50,54,72.4,two(RED,CREAM,{h:7,sd:.75}),[41,53.6]],[50,57,61.4,68.4,wing(RED,CREAM,3.8)],[20.6,32.4,64.6,71,wing(RED,CREAM,3.7)],[10.8,20.6,60,70.4,home(RED,CREAM,{h:4.3,sd:.2})],
 [15.8,23.8,53.6,59.4,shed('#7d3a39',BRICK,2.8)],[55.8,65,70.4,76,shed('#bd6a58',CREAM,3)],[22.6,39,75.2,88.4,two('#b23f3e',WHITE,{sd:.3})],[10.6,21.6,72.2,77.6,shed(PALE,WHITE,3)],[11.6,21.6,79.6,85,shed(SLATE,GREY,2.7)],
 [102,118,63.6,78,home(BROWN,SAND,{h:5.4,sd:.4}),[110,63.2]],[88.4,98,62.4,68,shed('#4a4341',BRICK,3)],[114.6,119.4,53.2,59.8,shed('#b5aa9b',GREY,2.7)],
 [125.6,129.2,43.8,53.4,shed('#c18470',GREY,2.8)],[121.8,129.2,55.6,60,shed('#8fa0a6',WHITE,3)],[145.6,160.6,77.2,87.6,home('#b0554c',WHITE,{h:5.6,sd:.35})],[200.8,208.6,71.4,79.4,shed(BROWN,SAND,2.9)]];
export const build=NEW.map(([a0,a1,b0,b1,look,door])=>({ring:R(box4(a0,a1,b0,b1)).flat(),...look,...(door?{entrances:[at(...door)]}:{})}));

// ---------------------------------------------------------------- the ground
const EARTH=[128,112,86,215],DUST=[142,126,100,235],soil=(P,tint=EARTH)=>[0,R(P),tint];
export const inlay=[
 // between the new pavements and the yards the machines have left dry open ground, bare soil in places
 [10,R([[9,27],[30,29],[62,32.6],[62,34],[34,32],[9,30.6]])],[10,R([...along(77.6,166,12,a=>NW(a)-.2,a=>Math.max(NW(a)+1.2,a<120?41.6:43.4))])],[10,R([[183,45.2],[210,47.6],[240,50.6],[261,52.6],[261,65.6],[233,67.4],[231.6,63],[201,60.4],[183,59.2]])],
 [10,R(along(62,149,12,a=>SK(a)-2.2,()=>-43.6))],[10,R(along(158,255,12,a=>SK(a)-2.2,a=>-29.6-(a-158)*.03))],
 soil([[186,47],[199,47.8],[214,49.6],[226,51.8],[222,57],[209,60],[194,57.4],[187,53]]),soil([[236,52],[251,53],[259,54.6],[257,62],[243,65],[235,60]]),soil([[80,36.4],[97,37.6],[104,40],[90,40.4]],DUST),
 soil([[92,-37],[108,-35],[126,-33],[139,-32.4],[144,-38],[122,-42],[101,-41.6]]),soil([[205,-25],[224,-22.6],[247,-20.4],[252,-26],[236,-30],[214,-28.6]]),soil([[160,-29.4],[170.6,-28],[171.6,-42],[160.4,-42]],DUST),
 // the southern pavement: the map has it only east of the lane Targap; it runs on behind the kerb of the service road
 [2,R(along(8,264,6,a=>SK(a)+.4,a=>SK(a)-2.1))],
 // a sliver of paving half a metre wide that the map leaves between the ditches
 [0,R([[206,28.75],[281,34.95],[281,35.85],[206,29.65]])],
 // bare earth in the foundation
 [6,R([[136.4,45],[164.4,47],[164,53.6],[136.4,52.8]])],
 // the way over the open strip to the gate of Sygay 48
 [6,R([[205,47.4],[208.4,47.7],[206.8,61.6],[203.4,61.3]])]];
/** the map had rows of grown trees along all kerbs; on 20 March 2026 this was bare ground. Also the fences of plots that the road has cut */
export const clear=[R([[-19.7,60],[262,60],[262,-60],[19.7,-60]]),/* and trees that the houses of the picture would stand on */...[[91,-60.3],[194.7,61.5],[56.4,64.4],[21.4,62.2]].map(([a,b])=>R(box4(a-1,a+1,b-1,b+1)))];
/** the lamps of the map, which the ring above has taken with the trees */
export const lamps=[[4.4,7.3,1.36],[37.4,-.7,4.5],[62.8,13.3,1.35],[95.7,5,4.49],[126.5,19.4,1.35],[261.2,5.7,1.36],[230.5,-9,4.5],[197.5,-1.1,1.36],[166.9,-15.8,4.5],[133.9,-7.8,1.36],[103.2,-22.4,4.5],[70.2,-14.3,1.36],[39.6,-29.1,4.51],[169.1,23.7,1.36],[202,15.5,4.47],[233,29.4,1.33],
 [15.7,22.9,1.33],[33.7,24.9,1.37],[81.1,30.2,1.36],[144.8,36.9,1.36],[185.6,41,1.35],[218.5,32.7,4.49],[249.3,47,1.35]].map(([a,b,g])=>streetLamp(at(a,b),g));

// ---------------------------------------------------------------- fences where the picture shows their line. Kind 4 sheet, 1 wall: which is which is mostly a guess
export const fences=[
 [4,2,[8.6,30.6],[34,32.2],[63.4,34]],[1,1.9,[77.6,42],[87,41],[102,41.3],[118,42.5],[121.4,42.7]],[1,2,[134.4,42.6],[150,43.7],[166.6,45.3]],[4,1.8,[120.2,43],[120.6,62]],
 // Targap 46 along its lane, open at the drive; Targap 47 and the yards between Sygay and Kenzhetayev towards the service road
 [1,1.9,[77.6,42],[78.6,52.4]],[1,1.9,[79,56.4],[79.4,61]],[4,2,[13.2,-40.4],[20,-41.4],[30,-43.8],[40,-42.4],[50.4,-41.6],[49.8,-52]],[1,1.9,[201.2,-31.2],[204.6,-31.2]],[1,1.9,[217.4,-31],[231,-31.2],[243,-31.8],[255.2,-32.4]],
 [1,1.8,[183,59.4],[202.6,60.8]],[1,1.8,[207.6,61.3],[231.6,63.2],[232.6,69]],[4,1.7,[233,67.8],[248,67.4],[261.6,66]],
 // the foundation of the house that was not built
 [1,.55,[136.4,45],[164.4,47],[164,53.6],[136.4,52.8],[136.4,45]],[1,.55,[146,45.8],[145.8,53]],[1,.55,[155.4,46.4],[155,53.3]]].map(([kind,h,...P])=>fence(R(P),kind,h));

// ---------------------------------------------------------------- trees: a few saplings between the paths in the middle, as on the piece to the east; crowns of the picture in the yards. Kinds are a guess
export const trees=[
 [9,-11.8,3.4,'elm'],[24,-10.4,4.3,'elm'],[29,-11.5,2.3,4],[51,-8.2,3.8,'birch'],[58,-6.4,4.8,'elm'],[83,-5.2,2.6,4],[88,-3.6,4.1,'elm'],[111,-2.6,5.1,'elm'],[128,.4,3.3,'birch'],[131,-.8,2.1,4],[159,2.6,4.6,'elm'],[172,4.7,3.6,'elm'],[193,5.8,2.8,4],[199,7.4,4.9,'elm'],[226,9.1,3.7,'birch'],[247,11.8,4.4,'elm'],[251,10.6,2.4,4],
 // the old willow at the corner of Targap 47, spruces behind the wall of Kenzhetayev 55, fruit trees
 [46.4,-49.2,8.8,'elm'],[238.4,-32.6,7.4,3],[234.9,-33,8.6,3],[231.4,-32.4,6.8,3],[227.8,-33.1,7.9,3],[22.6,-59.6,4.6,'birch'],[133.4,-55,4.4,'birch'],[204.6,-35.4,4.2,'birch'],[165.4,-47,5.6,'elm'],
 [28.4,46.2,4.1,'birch'],[38.6,42.4,3.4,'birch'],[61,49,4.7,'birch'],[106.6,50.6,4.9,'birch'],[96.4,72.4,6.3,'elm'],[100.6,46.6,3.8,'birch'],[211.4,67.8,7.6,'elm'],[218.6,74,5.4,'birch'],[139.6,66.6,4.6,'birch'],[253.6,72.8,5.2,'birch']].map(([a,b,h,k])=>[...at(a,b),h,k]);
/** cars in the yard of the hall on Sygay */
export const cars=[[166.2,-31.4,1],[166.6,-34.6,-1]].map(([a,b,s])=>[...at(a,b),+(U[0]*s).toFixed(3),+(U[1]*s).toFixed(3)]);

export function draw(kit){
 const place=streetObjects(kit,at,U),TIN=[.42,.44,.44];
 // roofs on posts: over the cars beside the hall, the long white one in the yard of Sygay 57
 canopy(place(167.2,-33),{l:7.6,w:8.4,h:3,edge:TIN,deep:.16,posts:[[-3.5,-3.9],[-3.5,0],[-3.5,3.9]]});
 canopy(place(134.6,-63.2),{l:18.6,w:3.4,h:2.5,edge:[.66,.66,.63],deep:.14,posts:[[-8.8,1.4],[-3,1.4],[3,1.4],[8.8,1.4]]});
}
