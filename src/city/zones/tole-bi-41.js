// Tole bi, piece 41: from Alatau avenue (-13956, 4018) 343 m west towards Altyn Orda, both sides. A road over open ground: no house stands on its first line.
// The seven hundred metres up to Altyn Orda were built in 2023, the joint with Alatau in 2026. Axes, lanes, paths, the stop: OpenStreetMap, December 2026. Everything else: the satellite picture of 1 September 2025 (Esri, 0.34 m a pixel):
// the true width of the asphalt, the pits of the saplings in four rows, the stop with its two shelters, walls, containers, tracks, bare earth and dry weeds.
// On NO photograph from the ground, and therefore plain: material and colour of the walls and containers, kinds and heights of the saplings, lamps, everything at Alatau since the joint was made.
// Written by a = metres west along the chord and b = metres north of it: at(a, b). Format: README.md here.
import {r2,C} from './republic-parts.js';
import {fence,streetLamp,streetObjects,gatePost,turned} from './street-kit.js';
import {HALL} from './kit.js';
const L=Math.hypot(340,47),U=[-340/L,47/L],N=[-47/L,-340/L],END=343;
export const at=(a,b)=>r2([-13956+U[0]*a+N[0]*b,4018+U[1]*a+N[1]*b]);
const R=P=>P.map(p=>at(...p));
/** the same number for the same place, always */
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
const line=K=>a=>{let i=0;while(i<K.length-2&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};

// ---------------------------------------------------------------- the lines of the map: middles of the two halves (7.5 m) and of the service roads (4.4 m), the walls
const NM=line([[21.2,19.3],[68.7,25.3],[110.7,23.6],[158.8,17.5],[385.1,-10.9]]),SM=line([[24.5,-2.2],[65.4,1.6],[106.4,-3.3],[163.2,-10],[236.6,-18.7],[347.3,-30.7],[388.4,-34.9]]);
const NL=line([[158.8,17.5],[193.2,26.2],[383,4.5]]),SL=line([[163.2,-10],[178,-22],[187.8,-26],[293.3,-38.2],[348.8,-44.6],[390.3,-48.4]]);
const NWALL=line([[60.2,58],[381.4,15.8]]),SWALL=line([[177.6,-39.4],[350,-59.3]]);
/** the edges of the asphalt as it is: the northern half reaches 4.6 m further out, the southern one 2 m in and 1.6 m out */
const NT=a=>NM(a)+3.78+line([[68.7,0],[110.7,3],[158.8,3],[193,4.6],[END,4.6],[356,0]])(a),NB=a=>NM(a)-3.78;
const ST=a=>SM(a)+3.78+line([[106.4,0],[122,2],[END,2],[356,0]])(a),SB=a=>SM(a)-3.78-line([[186,0],[190,1.6],[END,1.6],[356,0]])(a);
/** the outer edges, service roads and all */
const NOUT=a=>a<160?NT(a):Math.max(NT(a),NL(a)+2.25),SOUT=a=>a<164?SB(a):Math.min(SB(a),SL(a)-2.25);
const steps=(a0,a1,s)=>{const o=[];for(let a=a0;a<a1-s*.4;a+=s)o.push(a);o.push(a1);return o};
/** the ground between two lines, cut into pieces: one long ring would be cut by every triangle of the road */
const between=(code,f,g,a0,a1,tint=null,piece=46)=>{const S=steps(a0,a1,piece);return S.slice(1).map((e,i)=>{const K=steps(S[i],e,piece/2);return[code,R([...K.map(a=>[a,f(a)]),...K.slice().reverse().map(a=>[a,g(a)])]),tint,true]})};
export const wide=[
 R([[68.7,NM(68.7)],[110.7,NM(110.7)],[158.8,NM(158.8)],[250,NM(250)],[356,NM(356)],[356,NT(356)],[END,NT(END)],[270,NT(270)],[194.6,NT(194.6)],[193,22.4],[192.6,24.6],[180,NL(180)],[170,NL(170)],[158.8,NT(158.8)],[110.7,NT(110.7)],[68.7,NT(68.7)]]),
 R([[106.4,SM(106.4)],[163.2,SM(163.2)],[178,SL(178)],[186,SL(186)],[187.4,-23.6],[188.4,SB(190)+.1],[236.6,SB(236.6)],[END,SB(END)],[356,SB(356)],[356,SM(356)],[356,ST(356)],[END,ST(END)],[236.6,ST(236.6)],[163.2,ST(163.2)],[122,ST(122)],[106.4,ST(106.4)]])];

// ---------------------------------------------------------------- the ground: earth that the machines have driven flat, dry weeds, dust
const EARTH=[128,112,86,235],DUST=[146,130,103,240],WEEDS=[118,110,74,225];
const PLAT=[289.4,344.4],PT=a=>SB(a)+.3,PB=a=>SL(a)+1.9;
export const inlay=[
 // north: raked earth from the kerb to the wall; at Alatau the whole corner is bare
 ...between(12,a=>NWALL(a),a=>NOUT(a)-.3,64,END,EARTH),[12,R([[44.4,26],[49,45],[54.5,60],[58.5,64],[60.2,58],[64,57.5],[64,27]]),EARTH,true],[12,R([[37.6,3],[47,2.6],[47,20],[41.6,18]]),EARTH,true],
 // the middle: bare up to where the road of 2023 began, dry weeds from there on
 ...between(12,a=>NB(a)+.3,a=>ST(a)-.3,47,113,EARTH),...between(10,a=>NB(a)+.3,a=>ST(a)-.3,113,END),
 // the weeds do not begin on a line, the lorries have worn it
 [12,R([[111,17],[122,15.4],[116.4,12],[125,8.6],[118,5],[121,1.6],[111,2]]),EARTH,true],[12,R([[103,-8],[113,-9.4],[109,-14],[119,-19],[128,-28],[103,-24]]),DUST,true],
 // the corners where the service roads leave the halves
 [12,R([[157,28],[193,31],[193,26],[172,19],[157,20]]),EARTH,true],[10,R([[161,-10],[170,-13],[190,-24],[190,-32.4],[178,-30.6],[161,-19]]),null,true],
 [12,R([[191,19],[197,19],[197,25],[191,25]]),WEEDS,true],[12,R([[185,-18],[191,-18],[191,-26],[185,-26]]),WEEDS,true],
 // between the halves and the service roads
 ...between(12,a=>NL(a)-1.9,a=>NT(a)-.3,195,END,WEEDS,50),...between(12,a=>SB(a)+.3,a=>SL(a)+1.9,190,PLAT[0]-.6,WEEDS,50),
 // south: weeds between the kerb and the wall of the building site, before it the bare way that the lorries take
 ...between(10,a=>SOUT(a)+.3,line([[178,-39.6],[350,-59.4]]),178,END),...between(10,a=>SOUT(a)+.3,line([[104,-22],[140,-30],[178,-36]]),104,178),
 [12,R([[35.8,-4],[65,-1.6],[104,-6],[104,-22],[140,-30],[178,-36],[177.4,-39.6],[174.4,-56],[170.6,-67],[148,-74],[141,-60],[118,-51],[98,-36],[70,-25],[45,-19],[36.4,-12]]),DUST,true],[12,R([[148,-74],[170.6,-67],[165.4,-92],[160.8,-117],[139,-117],[146,-96]]),DUST,true],
 // the building site itself
 ...between(12,a=>SWALL(a)-.2,line([[178,-116],[343,-108]]),178,END,DUST,56),
 // open field on both sides: brown weeds, no lawn
 [10,R([[45,-19],[70,-25],[98,-36],[118,-51],[141,-60],[146,-96],[139,-117],[-.6,-117],[7,-92],[16.5,-64],[29,-24],[36.4,-12]]),null,true],
 // the beaten way beside the path along Alatau
 [12,R([[52,-20.5],[42,-25],[35,-38],[24,-63],[13,-93],[5,-117],[2,-117],[10,-93],[21,-62],[31.5,-37],[39,-22],[45,-18.6]]),DUST,true],
 ...between(10,()=>108,a=>NWALL(a),78,END,null,66),
 // tracks through the field behind the northern wall
 [12,R([[72,60],[120,62],[190,58],[262,66],[262,71],[190,63.4],[120,69],[76,73]]),DUST,true],
 // the platform of the stop
 [2,R([[PLAT[0],PT(PLAT[0])],[316,PT(316)],[PLAT[1],PT(PLAT[1])],[PLAT[1],PB(PLAT[1])],[316,PB(316)],[PLAT[0],PB(PLAT[0])]]),null,true]];

// ---------------------------------------------------------------- what stands on it
/** trees and lamps that rules had put on the road and the building site; the mesh fence of the map, which is one line from here far up Alatau, gives way to the wall below */
export const clear=[R([[47,10],[47,29],[60,55],[72,55.6],[END+2,NWALL(END+2)-.6],[END+2,-104],[180,-114],[150,-117],[143,-62],[98,-38],[70,-27],[47,-20]]),R([[157.6,390.8],[159.6,390.8],[159.6,392.8],[157.6,392.8]]),R([[287,NWALL(287)+.4],[287,130],[420,130],[420,22],[383,17]])];
const HOUSES=[[371,86],[323,98],[308,110]];
/** these low halls of 2020 are gone: bare sand on the picture */
export const houses=HOUSES.map(p=>[...at(...p),{gone:true}]);
const SOUTH=Math.atan2(-N[1],-N[0]),NORTH=Math.atan2(N[1],N[0]);
/** a lamp must not come too near to a sapling */
const LAMPS=[...[[68.9,-1],[101.4,-1],[134,-1],[166.6,-1]].map(([a,g])=>[a,NOUT(a)+.9,g]),...[198.6,232.4,264.8,299.2,331.6].map(a=>[a,NT(a)+1.1,-1]),...[83.2,116.8,150.4].map(a=>[a,SB(a)-.95,1]),...[193.8,227.6,259.4].map(a=>[a,SB(a)-1,1]),[287,SB(287)-1,1],[317.4,SB(317.4)-1,1]];
export const lamps=[...LAMPS.map(([a,b,g])=>streetLamp(at(a,b),g<0?SOUTH:NORTH)),streetLamp(at(51.6,-4.8),NORTH)];
/** the four rows of pits: [middle of the row, from, to, step] */
const ROWS=[[a=>NL(a)+3.7,178,END,2.8],[a=>NB(a)-1.9,118,END,2.85],[a=>ST(a)+1.7,118,END,2.9],[a=>SOUT(a)-1.6,190,331,2.9],[line([[142,-13.6],[160,-17.2],[172,-24.4],[184,-28.6],[190,-29.6]]),142,188,2.9]];
const PITS=ROWS.flatMap(([f,a0,a1,s],k)=>steps(a0,a1,s).map((a,i)=>[a+(h(a,k)-.5)*.5,k,i]).map(([a])=>[a,f(a)+(h(a,k+9)-.5)*.35])).filter(([a,b])=>h(a,b>0?21:22)>.09&&!LAMPS.some(l=>Math.hypot(l[0]-a,l[1]-b)<1.4));
export const trees=[
 // what has taken root in the pits: thin young trees, many pits are empty
 ...PITS.filter(([a,b])=>h(a+b,23)<.44).map(([a,b])=>[a,b,1.5+h(a+b,24)**2*2.4,h(a+b,25)<.4?'birch':h(a+b,25)<.75?'elm':4]),
 // self-sown bushes along the southern wall and between the road and the lorries' way, the thicket at the end of the wall
 ...steps(186,340,6.4).flatMap(a=>h(a,31)<.3?[]:[[a+h(a,32)*3,SWALL(a)+1.7+h(a,33)*2,1.1+h(a,34)*1.5,4]]),[160.5,-34.5,4.4,'elm'],[156.4,-33.2,2.2,4],[151.2,-31.6,3.1,'elm'],[166.8,-34.2,2.4,4],[126.4,-22.6,1.7,4],[113.8,-18.2,2,4],
 // bushes of the open field
 ...steps(24,136,9.5).flatMap(a=>steps(0,60,12).flatMap(d=>h(a+d,35)<.45?[]:[[a+h(a+d,36)*7,Math.min(-38,-34-Math.abs(a-52)*.55)-d-h(a+d,37)*8,.9+h(a+d,38)*1.4,4]])),
 ...steps(150,330,17).flatMap(a=>h(a,39)<.3?[]:[[a+h(a,40)*9,NWALL(a)+4+h(a,41)*10,1.2+h(a,42)*2,h(a,43)<.25?'elm':4]])].map(([a,b,t,k])=>[...at(a,b),+t.toFixed(1),k]);

/** along the southern wall: a box l long and w deep, d metres behind the wall, its look */
const box=(a,d,l,w,height,wall,roof)=>{const s=-.1155,q=Math.hypot(1,s),e=[1/q,s/q],n=[s/q,-1/q],p=(u,v)=>[a+e[0]*u+n[0]*v,SWALL(a)+e[1]*u+n[1]*v];return{...HALL(height,wall,{shape:0,roof}),ring:R([p(-l/2,d),p(l/2,d),p(l/2,d+w),p(-l/2,d+w)]).flat()}};
export const build=[
 box(251.6,1.1,12.2,2.5,2.65,'#7d5a4c','#8d6455'),box(262.8,1.5,6,2.45,2.6,'#a98873','#b08f7a'),box(270,1.2,6.1,2.5,2.65,'#8f9390','#a3a6a1'),box(277.6,1.8,6,2.45,2.6,'#c2c0b6','#cfcdc4'),box(291.6,1.6,3.2,2.4,2.4,'#8b918f','#9a9f9c'),box(226.4,2.2,5.2,3.2,2.5,'#b5ab96','#bdb39e'),box(183.6,1.2,5.4,2.5,2.6,'#b9c1c4','#c6ccce'),
 // the hut of the watchman at the gate
 {...HALL(2.9,'#a9b0ae',{shape:0,roof:'#8d9a9d'}),ring:R([[176.4,-53.2],[180.4,-54.2],[178.6,-61.2],[174.6,-60.2]].map(([a,b])=>[a+1.6,b])).flat()}];
const GATE=[[172.6,-61.8],[170.9,-67.6]];
export const fences=[
 fence(R([[381.4,15.8],[60.2,58],[58,64.6],[158.6,391.8],[162,421.1],[162.3,460.6]]),4,2),
 fence(R([[350,-59.3],[177.6,-39.4],[174.4,-55.6],GATE[0]]),1,2.2),fence(R([GATE[1],[165.6,-92],[161,-117],[167,-130]]),1,2.2),
 fence(R([[170,-68],[163.4,-69.6]]),0,1.4)];
const FACE=(Math.atan2(N[0],-N[1])*180/Math.PI+360)%360;
export const things=[[...at(341,PT(341)-3),FACE,'stop'],[...at(292.6,PT(292.6)-3),FACE,'stop'],[...at(337.4,PT(337.4)-3.6),FACE,'bin'],[...at(296.2,PT(296.2)-3.6),FACE,'bin'],
 [...at(140.6,-20.4),70,'x_bricks'],[...at(137.8,-21.6),20,'x_planks'],[...at(104,49.2),82,'x_planks'],[...at(96.4,50.4),96,'x_bricks'],[...at(88.6,51),88,'x_pallets']];

const SOIL=C('#8a7655'),CLAY=C('#97825f'),IRON=C('#5d6a6c'),LID=C('#4a4844');
export function draw(kit){
 const place=streetObjects(kit,at,U);
 // the earth thrown up round every pit
 for(const[a,b]of PITS)turned(place(a,b,h(a,51)*70),[[.5+h(a,52)*.22,-.03],[.24,.1+h(a,53)*.09],[0,.07]],h(a,54)<.5?SOIL:CLAY,5);
 // heaps of soil beside the lorries' way
 for(const[a,b,r,t]of[[136,-66,3.4,1.7],[129.6,-61.4,3.9,1.9],[122.8,-58.2,3.2,1.5],[115.6,-55,3.6,1.6],[131.8,-72.4,3,1.4]])turned(place(a,b,h(a,55)*80),[[r,-.25],[r*.62,t*.62],[r*.22,t],[0,t*.98]],h(a,56)<.5?SOIL:CLAY,9);
 // gate of the building site: two posts and two leaves of sheet iron on a frame
 for(const p of GATE)gatePost(place(...p),C('#8c8a82'),.4,2.5);
 {const[p,q]=GATE,m=place((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI),w=Math.hypot(q[0]-p[0],q[1]-p[1])-.5;if(m)for(const s of[-1,1]){m.B(m.S.met,s*w/4,0,1.2,w/2-.06,2,.05,IRON,true);for(const k of[.35,2.1])m.B(m.S.met,s*w/4,0,k,w/2-.06,.07,.1,IRON.map(v=>v*.6),true)}}
 // iron covers in the platform of the stop, one row
 for(const a of[302,311.4,321.6,331.2]){const q=place(a,PT(a)-2.4,-6.6);q?.B(q.S.trim,0,0,.012,.8,.024,.8,LID,false)}
}
