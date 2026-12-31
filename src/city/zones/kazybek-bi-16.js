// Kazybek bi, segment 16 of 17: Kaldayakov street east to Kairbekov street (x 427 to 694, 268 m), both sides. All of it belongs to the hand-made centre (centreFix, src/city/centre.js).
// Outlines, numbers, walks, fences: OpenStreetMap, December 2026. Roofs and tree crowns: Esri World Imagery. Looks: KartaView drives 6052457 (September 2022, a 0 to 90), 6312793 (November 2022, a 0 to 140), 6142697 and 6193321 (September and October 2022, a 140 to 270), 5986601, 6191753 and 7365849 (August 2022 to June 2023, along Abdullin street); all only looked at.
// The house of doctor Fidler on the corner: inbusiness.kz, 11 March 2022, and vapress.kz, February 2022. Kazybek bi 29: four storeys of 1958, by the notices of sale.
// Not on any picture, kept plain: houses 17 to 23 behind the thicket of the north side, the two storeys at Abdullin 49, the yard sides of the garages, the west side of the banquet house above its balcony. Signs carry no names of firms.
import {centreWall,centreKit,streetObjects,archWindow,framedWindow,loggiaStack,wallText,heatPipe,tinFence,roadSign,garageRow,stopSign,plinthRail,marketTent} from './street-kit.js';
import {C} from './republic-parts.js';
import {laySquare,layPath} from '../../square/streets.js';

const L0=Math.hypot(267,24),U=[267/L0,-24/L0],TURN=Math.atan2(-U[1],U[0]),r2=v=>Math.round(v*100)/100;
/** a = metres from Kaldayakov to the east, b = metres across, south is plus; the carriageway lies between -10…-11.2 and 3…1.8 */
export const at=(a,b)=>[r2(427+a*U[0]-b*U[1]),r2(154+a*U[1]+b*U[0])];
const ab=(x,z)=>[(x-427)*U[0]+(z-154)*U[1],(z-154)*U[0]-(x-427)*U[1]],R=P=>P.map(p=>at(...p)),box4=(a0,a1,b0,b1)=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)},all=()=>true;

// ---------------------------------------------------------------- houses, by their number in the map
/** the front of the garages runs a little askew to the street */
const front=a=>6.55+(a-141)*.0245,TIN='#6b5546';
const shed=(wall,o)=>({kind:4,lv:1,h:2.85,k:4,sd:.4,wall,roof:TIN,shape:0,blind:all,...o}),old=(wall,roof,o)=>({kind:3,lv:1,h:4.1,k:8,sd:.4,wall,roof,shape:1,...o});
const HALL=7.2,FLAT=14.6,BANQ=9.7,FID=4.75;
const looks=new Map([
 [48770,{kind:4,lv:2,h:BANQ,k:8,sd:.3,wall:'#cbb796',roof:'#b9bdbb',shape:0,blind:e=>e.N[1]>.9||e.N[0]<-.9}],
 [48757,{kind:3,lv:4,h:FLAT,k:0,sd:.5,wall:'#aca18c',roof:'#a3a6a3',shape:1,balconies:false}],
 [17119,{kind:4,lv:1,h:FID,k:8,sd:.35,wall:'#dcdcd8',roof:'#5e4038',shape:1,blind:all}],
 [17124,{kind:4,lv:1,h:2.6,k:8,sd:.3,wall:'#cfc6b0',roof:'#77756f',shape:0}],[17126,shed('#a39a8a',{h:2.7})],
 [55811,{kind:4,lv:1,h:HALL,k:8,sd:.3,wall:'#d8c9a6',roof:'#6a5148',shape:1,blind:all}],
 [55809,{kind:4,lv:5,h:17.4,k:0,sd:.6,wall:'#b9b3a6',roof:'#aeb2b0',shape:0,balconies:false}],[55810,{kind:4,lv:2,h:7.6,k:0,sd:.6,wall:'#b9b3a6',roof:'#6a5148',shape:0,balconies:false}],
 [48803,{kind:3,lv:2,h:7.8,k:8,sd:.4,wall:'#c9b78f',roof:'#9fa5a5',shape:1}],[61009,{kind:4,lv:2,h:7.8,k:8,sd:.4,wall:'#b98a68',roof:'#736464',shape:0}],
 // the north side behind the thicket: houses of one storey, each its own
 [14627,old('#cfccc2','#4f4a46',{blind:e=>e.N[1]>.9||e.N[0]<-.9})],[14628,old('#8a9a94','#8f9594',{k:6,sd:.3,h:3.9})],[14629,old('#d3c6a6','#bfc3c1',{h:3.8})],[14630,old('#bcb3a2','#b4b8b6',{h:4.4,shape:2})],[14631,old('#a98e68','#6d4a3a',{k:6,sd:.6,h:3.9})],[14632,old('#d6bf97','#a2422e',{h:4.5})],
 [14633,{kind:3,lv:2,h:8.4,k:8,sd:.45,wall:'#d8c7a4',roof:'#97815f',shape:1}],[48806,{kind:3,lv:2,h:7.8,k:8,sd:.4,wall:'#cbbfa8',roof:'#6a7072',shape:1}],[48807,old('#c9c3b2','#3f8f82',{h:4.4})],
 [48802,shed('#8d877b')],[20595,shed('#5c4a3f',{h:3.3})],[5420,shed('#9a9285',{h:3.4,shape:2,roof:'#b4604c'})],[5414,shed('#9c978a',{h:2.6})]]);
const dress=(b,l)=>({...b,st:undefined,lv:l.lv,h:l.h,c:l.wall,r:l.roof,s:['flat','hipped','gabled'][l.shape],look:l,sr:{k:l.k,sd:l.sd,wall:l.wall,roof:l.roof,known:true}});
/** the garages: one house of three storeys in the map, in life low blocks of many owners: ring, look. The first takes the number of the map */
const BOX=[214,221.4],SHOP=[225.4,240.6],BLOCKS=[
 [[[141,front(141)],[200.7,front(200.7)],[200.7,19.9],[140.8,19.9]],shed('#8d877b')],
 [[[200.7,front(200.7)],[BOX[0],front(BOX[0])],[BOX[0],19.9],[200.7,19.9]],shed('#97938a',{h:2.95,roof:'#8b8d89'})],
 [[[BOX[0],front(BOX[0])],[BOX[1],front(BOX[1])],[BOX[1],15],[BOX[0],15]],shed('#b99a7c',{h:4.7,k:15})],
 [[[BOX[0],15],[BOX[1],15],[BOX[1],19.9],[BOX[0],19.9]],shed('#8d877b')],
 [[[BOX[1],10.6],[SHOP[0],10.6],[SHOP[0],19.9],[BOX[1],19.9]],shed('#7d766b')],
 [[[SHOP[0],front(SHOP[0])],[SHOP[1],front(SHOP[1])],[SHOP[1],19.9],[SHOP[0],19.9]],shed('#4b3d35',{h:3.7,k:15,roof:'#4a4541'})],
 [[[140.8,19.9],[241,19.9],[241,34.6],[208.7,34.2],[174.6,33.5],[140.5,32.9]],shed('#8a8478',{h:3})],
 [[[241,17.2],[257.1,17.5],[256.8,34.9],[241,34.6]],shed('#857c70',{h:2.9})]];
/** the red roof of 17 as the satellite has it */
const RED17=box4(237.5,254.5,-28,-18.6);

// ---------------------------------------------------------------- the ground
/** just behind the kerbs of the map: north and south, the south kerb itself east of Abdullin */
const kn=a=>a<131?-10.2-(a-6.4)*.0046:-10.78-(a-139)*.0053,ke=a=>2.4-(a-139)*.005,ks=a=>a<131?3.17-(a-6.4)*.0044:ke(a)+.17;
const f=(b,a)=>typeof b==='function'?b(a):b,run=(k,a0,a1,b0,b1)=>({k,P:R([[a0,f(b0,a0)],[a1,f(b0,a1)],[a1,f(b1,a1)],[a0,f(b1,a0)]])});
/** patches of earth in the asphalt before the garages, round the lamps and a tree: from, to, depth */
const ISLES=[[145.1,147.3,4.4],[169.8,171.6,3.7],[203.2,212.4,4.7],[233.4,239.2,4.3]],YARD=[140.2,241.4];
const GROUND=[
 // north, the banquet house: a paved forecourt where cars stand nose in; 29: earth with old trees at the kerb, the walk, trees and bushes under the windows
 run('pave',8.6,13,kn,-12.8),run('pave',13,44.6,kn,-21.4),run('soft',44.6,118.2,kn,-12.7),run('pave',44.6,118.2,-12.7,-15.1),run('soft',44.6,116.6,-15.1,-21.6),
 // south: earth with trees between the kerb and the walk, no ditch
 run('pave',8.6,12.6,ks,7.7),run('soft',12.6,32,ks,7.7),run('pave',12.6,32,7.7,10.7),run('soft',37.4,83.3,ks,7.7),run('pave',37.4,83.3,7.7,10.7),run('pave',88.95,93.45,ks,10.6),run('pave',98.35,98.8,ks,10.6),run('soft',98.8,116.6,ks,7.7),run('pave',98.8,119.4,7.7,10.6),
 // the court of the college
 run('pave',64.6,83,12.3,34.8),
 // north east of Abdullin: the walk between two rows of trees, ways to the gates
 run('pave',139.4,145.4,kn,-15.6),run('soft',145.4,256.4,kn,-13.2),run('pave',145.4,257,-13.2,-15.6),run('soft',145.4,256.4,-15.6,-20.3),run('pave',185.2,187.2,kn,-20.3),run('pave',206.3,209.7,kn,-20.3),run('pave',231.2,233.3,kn,-20.3),
 // the garages: a walk along Abdullin, asphalt from the road to the doors
 run('pave',136.75,140.8,ks,33),run('soft',YARD[1],257.4,ks,6.2),run('pave',YARD[1],257.4,6.2,9.2),
 run('road',YARD[0],YARD[1],1,a=>front(a)+.25),{...run('road',BOX[1]+.1,SHOP[0]-.1,8,10.5),open:true},{...run('soft',222.5,224.3,8.7,10.2),open:true},...ISLES.map(([a0,a1,b1])=>run('soft',a0,a1,ke,b1))];
const KERBS=[[[YARD[0],6.6],[YARD[0],ke(YARD[0])]],[[YARD[1],ke(YARD[1])],[YARD[1],front(YARD[1])]],...ISLES.map(([a0,a1,b1])=>[[a0,b1],[a1,b1],[a1,ke(a1)],[a0,ke(a0)],[a0,b1]]),[[222.5,10.2],[224.3,10.2],[224.3,8.7],[222.5,8.7],[222.5,10.2]]].map(P=>R(P).flat());
const paths=[box4(93.6,95.8,-23.2,-14.9)].map(R);

// ---------------------------------------------------------------- what stands on it
/** along, across, height, kind (0 elm, 3 spruce or thuja). Under the crowns single trunks are not to be told apart on the satellite: their number, size and gaps are by the drives */
const TREES=[[16.2,-12.9,13.8,0],[25,-15.8,16.4,0],
 [46.2,-11.5,15.6,0],[52.3,-11.7,12.2,0],[57.4,-11.3,17.4,0],[66.2,-11.6,14.6,0],[71.1,-11.8,9.8,0],[79.6,-11.4,16.8,0],[84.5,-11.7,13.1,0],[93.4,-11.5,17.9,0],[100.1,-11.8,11.2,0],[109.5,-11.6,16.1,0],[114.4,-11.8,14.3,0],
 [48.7,-18.6,11.4,0],[56,-19.1,14.2,0],[62.2,-18.2,9.2,0],[70.6,-18.9,13.6,0],[77.1,-18.3,15.4,0],[86.8,-18.8,10.6,0],[103.7,-18.4,14.8,0],[111.2,-18.9,12.6,0],[117,-16.6,15.2,0],
 [14.3,5.1,16.8,0],[20.1,5.6,12.4,0],[27.9,5,17.6,0],[39.7,5.3,14.2,0],[45.3,5,18.2,0],[50.2,5.7,11.6,0],[59.1,5.1,15.8,0],[63,5.6,13.4,0],[71.7,5,18.8,0],[76.3,5.5,16.6,0],[100.2,5.2,15.4,0],[103.9,5.7,12.2,0],[110.6,5.1,18.1,0],[115.2,5.6,14.4,0],
 [18.4,12.3,4.6,3],[26.6,12.3,3.9,3],[15.1,18.3,4.2,3],[15.1,26.2,4.9,3],
 [147.2,-12.1,13.2,0],[158,-11.9,16.4,0],[163,-12.4,10.6,0],[167.2,-12,14.8,0],[175,-11.9,17.2,0],[179.1,-12.3,12.4,0],[190.5,-12,15.8,0],[195.4,-12.4,9.4,0],[199.2,-12.1,16.9,0],[204.3,-12.3,13.6,0],[212.6,-12.2,15.2,0],[218,-12.5,11.8,0],[226.4,-12.2,17.6,0],[237.9,-12.6,14.4,0],[244,-12.3,16.2,0],[248.2,-12.6,12.8,0],[253.6,-12.4,17.8,0],
 [146.7,-17.4,11.6,0],[155.1,-17.9,14.6,0],[161.2,-17.2,8.8,0],[166.1,-18.1,13.2,0],[171.9,-17.5,15.6,0],[177.6,-18.2,10.2,0],[182.8,-17.4,14.1,0],[189.3,-17.9,16.2,0],[193.8,-17.3,9.6,0],[198.4,-18.1,13.8,0],[203,-17.6,15.1,0],[214.2,-17.8,12.1,0],[220.7,-17.3,16.6,0],[228.4,-16.9,10.8,0],[236,-17.1,13.4,0],[241.2,-16.8,15.3,0],[247.8,-17.2,11.2,0],[252.4,-16.9,14.9,0],
 [146.2,3.4,13.4,0],[223.4,9.4,17.2,0],[247.6,4.5,15.6,0],[252.4,5.2,18.4,0],[256,4.1,11.8,0]];
const shrubs=[],hedge=(a0,a1,step,b,wide,k,few,free=()=>false)=>{for(let a=a0;a<a1;a+=step)if(h(a,k)>few&&!free(a))shrubs.push([...at(a,b+(h(a,k+1)-.5)*wide),r2(.45+h(a,k+2)*.7),0])};
hedge(47,116,1.5,-20.3,.9,20,.35,a=>Math.abs(a-94.7)<1.9);hedge(146,256,1.4,-19.3,1.2,24,.3,a=>a>184.4&&a<188||a>205.5&&a<210.5||a>230.4&&a<234.1);hedge(150,254,2.1,-12.7,.7,28,.62,a=>a>184.4&&a<188||a>205.5&&a<210.5||a>230.4&&a<234.1);hedge(206.6,212,1.2,3.6,1,32,.4);hedge(38.5,83,2.6,6.8,.8,36,.6);
const LAMPS=[[154.3,-11.6,-1.48],[170.7,3,1.66],[204.9,3.1,1.66],[234.9,3,1.66]];
const SIGNS=[[26.6,-10.9,'parking',1,0],[143.6,-15.9,'cross',1,90],[121.6,-15.7,'cross',-1,90],[121.4,-11.2,'cross',1,0],[116.9,3.6,'cross',-1,0]],STOP=[259.2,2.6];
const PIPE=[[138.9,32.6,3.55],[138.9,5.1,3.55],[150.4,5.3,3.55],[150.4,5.3,5.6],[151.9,-11.9,5.6],[151.9,-11.9,3.1],[149.6,-17.8,3.1],[149.4,-20.7,3.1]],STANDS=[32.6,27.2,21.6,16.4,10.8,5.1],TENTS=[[22.2,-16.1],[42.1,-16]];
const PORT=[1.1,6.4,12.1,17.4],BALC=[19.4,24.2,29,33.8,37.6],RAIL=[[[14.3,11.25],[29.6,11.25]],[[14.3,11.25],[14.3,33.2]]],COURT=[64.6,83,12.3,34.8];
/** old fences of sheets and boards between the houses of the north side */
const GATES=[[159.2,162,-20.5,'#6d3a2e',2.1],[175.7,177.8,-20.6,'#7c8278',1.9],[189.3,191.2,-20.5,'#5d6b52',2],[203,206.2,-20.4,'#7b6a55',2.1],[209.8,222,-20.4,'#6f7a72',2.2],[232.9,237.3,-19.2,'#8a5a40',2],[254.7,257.4,-19,'#7a4a38',2.1]];

export function centreFix(W0){
 let W=laySquare(W0,GROUND,KERBS);for(const p of paths)W=layPath(W,p);
 const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2,turn=[];
 /** a ring given anew, turned the way the map turns the old one */
 const ring=(b,A)=>{let P=R(A);const o=[];for(let i=0;i<b.P.length;i+=2)o.push([b.P[i],b.P[i+1]]);if(Math.sign(area(P))!==Math.sign(area(o)))P=P.reverse();return{P:P.flat(),H:[],a:r2(Math.abs(area(P)))}};
 const buildings=W.buildings.map(b=>{const l=looks.get(b.id);if(b.id===48802){turn.push(b);return dress({...b,...ring(b,BLOCKS[0][0])},BLOCKS[0][1])}return l?dress(b.id===14632?{...b,...ring(b,RED17)}:b,l):b});
 if(turn[0])BLOCKS.slice(1).forEach(([A,l],i)=>buildings.push({...dress({...turn[0],...ring(turn[0],A)},l),id:-16001-i}));
 const drawn=new Set([48770,17119,48802].map(id=>buildings.findIndex(b=>b.id===id)));
 /** where nothing of the map may stay */
 const free=p=>{const[a,b]=ab(p[0],p[1]);return!(a>12&&a<118.6&&b>-21.6&&b<-9||a>12&&a<118&&b>2&&b<10.8||a>64&&a<84&&b>11&&b<35||a>138&&a<258&&b>-20.6&&b<-10||a>136.5&&a<258&&b>1&&b<20)};
 /** fences of the map that something here takes the place of: round the garden of Fidler, round the court, across the garages */
 const mine=(a,b)=>a>13&&a<32.2&&b>10&&b<33.6||a>63.6&&a<84&&b>10.5&&b<36||a>240&&a<258&&b>8&&b<18;
 const fences=(W.fences||[]).flatMap(q=>{let near=false;for(let i=0;i<q.length;i+=2){const[a,b]=ab(q[i],q[i+1]);near||=a>8&&a<262&&b>5&&b<62}if(!near)return[q];const out=[];let o=[];const end=()=>{if(o.length>2)out.push(o);o=[]};
  for(let i=0;i+3<q.length;i+=2){const x=q[i],z=q[i+1],dx=q[i+2]-x,dz=q[i+3]-z,n=Math.max(1,Math.round(Math.hypot(dx,dz)));let open=false;for(let k=0;k<n;k++){const m=ab(x+dx*(k+.5)/n,z+dz*(k+.5)/n);if(mine(...m)){if(open)o.push(x+dx*k/n,z+dz*k/n);end();open=false}else{if(!o.length)o.push(x+dx*k/n,z+dz*k/n);open=true}}if(open)o.push(q[i+2],q[i+3])}end();return out});
 const wall=(a0,a1,b0,b1)=>{const p=at((a0+a1)/2,(b0+b1)/2);return{x:p[0],z:p[1],ry:TURN,hl:Math.abs(a1-a0)/2,hw:Math.abs(b1-b0)/2}},posts=(L,r)=>L.map(p=>[...at(p[0],p[1]),r]),[c0,c1,d0,d1]=COURT;
 return{...W,buildings,fences,trees:W.trees.filter(free).concat(TREES.map(([a,b,t,k])=>[...at(a,b),t,k])),shrubs:(W.shrubs||[]).filter(free).concat(shrubs),shops:W.shops.filter(s=>!drawn.has(s[5])),
  lamps:W.lamps.filter(p=>{const[a,b]=ab(p[0],p[1]);return!(a>140&&a<242&&b>1&&b<5)}).concat(LAMPS.map(([a,b,t])=>[...at(a,b),t,1])),
  walls:[...(W.walls||[]),...RAIL.map(([p,q])=>wall(p[0]-.18,q[0]+.18,p[1]-.18,q[1]+.18)),...GATES.map(([a0,a1,b])=>wall(a0,a1,b-.08,b+.08)),wall(237.5,242.7,-28,-18.6),wall(116,118.7,-36.2,-27.8),wall(243,244.2,8.95,9.15),wall(255,257.4,8.95,9.15),
   wall(c0,c1,d0-.06,d0+.06),wall(c1-.06,c1+.06,d0,d1),wall(c0-.06,c0+.06,d0,d1),wall(c0,c1,d1-.06,d1+.06)],
  streetPosts:[...(W.streetPosts||[]),...posts(STANDS.map(b=>[138.9,b]),.1),...posts([[150.4,5.3],[151.9,-11.9]],.14),...posts(SIGNS,.09),...posts([STOP],.09),...posts(TENTS,.2),...posts(PORT.map(u=>[19+u,-19.15]),.45),...posts(BALC.map(u=>[17.2,-59.7+u]),.24)],
  extra:[...(W.extra||[]),chunk=>{for(const[a,here]of[[66,x=>x<558],[200,x=>x>=558]])draw(centreKit(chunk,...at(a,4),here))}]};
}

// ---------------------------------------------------------------- what stands out of the walls
const IVORY=C('#d3c09f'),CREAM=C('#dccfae'),TURQ=C('#35a894'),WOOD=C('#7a4526'),BRICKS=C('#94432f'),STONE=C('#7f7a71'),GREY=C('#8f9290'),YEL=C('#c99a1c'),IRON=[.05,.05,.052],WHITE=C('#d6d5ce'),GLASS=[.055,.07,.085],GREEN=C('#2c6b4c');
const BLUE=C('#2c6fae'),RUST=C('#6c3d2a'),OLD=C('#857862'),PALE=C('#a8a294'),ASH=C('#7f8280'),RED=C('#8a392b'),LEAF=C('#1f7f55'),SOOT=C('#3b322d'),TINW=C('#b2b6b4');
function draw(kit){
 const place=streetObjects(kit,at,U),wall=(p,q)=>centreWall(kit,at(...p),at(...q));
 banquet(kit,place,wall);flats(kit,wall);fidler(kit,place,wall);college(kit,place,wall);corner25(kit,wall);garages(kit,place,wall);street(kit,place);
}

/** Kaldayakov 50, the banquet house: ivory stone in courses, round-headed windows, four square pillars two storeys high before the street, a balcony with balusters on the side of Kaldayakov */
function banquet(kit,place,wall){
 const{S}=kit,F=wall([19,-21.5],[37.5,-21.7]),V=wall([18.4,-59.7],[19,-21.5]);
 const courses=(W,o=.012)=>{W.B(S.trim,W.L/2,.45,.07,W.L,.95,.14,STONE);for(let y=1.5;y<BANQ-.4;y+=.62)W.B(S.trim,W.L/2,y,o,W.L,.035,.024,IVORY.map(v=>v*.6));W.B(S.trim,W.L/2,4.85,.12,W.L,.26,.24,IVORY.map(v=>v*1.08))};
 if(F){courses(F);const w={stone:C('#dccdae')};for(const u of[2.4,5.9,12.6,16.1])archWindow(kit,F,u,1.3,2.95,.8,w);for(const u of[2.4,5.9,9.25,12.6,16.1])archWindow(kit,F,u,5.6,7.3,.78,w);
  F.B(S.met,9.25,1.75,.1,2.5,3,.16,WOOD.map(v=>v*.6));for(const g of[-.6,.6])F.B(S.gl,9.25+g,1.7,.2,1,2.4,.05,GLASS);
  F.B(S.trim,F.L/2,.02,1.6,F.L+.2,.24,3.2,STONE);
  for(const u of PORT){F.B(S.trim,u,4.5,2.4,.74,8.4,.74,IVORY);F.B(S.trim,u,.62,2.4,.96,.6,.96,IVORY.map(v=>v*.86));F.B(S.trim,u,8.35,2.4,1,.34,1,IVORY.map(v=>v*1.1))}
  F.B(S.trim,F.L/2,9.1,1.45,F.L+.3,1.15,2.9,IVORY);F.B(S.met,F.L/2,9.76,1.5,F.L+.7,.18,3.3,IVORY.map(v=>v*.72));wallText(kit,F,'РЕСТОРАН',F.L/2,9.1,.62,C('#8a5a22'),{offset:2.93})}
 if(V){courses(V);for(let i=0;i<8;i++){const u=2.6+i*4.72;archWindow(kit,V,u,1.3,2.9,.72,{stone:C('#dccdae')});archWindow(kit,V,u,5.6,7.2,.72,{stone:C('#dccdae')});V.B(S.trim,u+2.36,4.9,.12,.5,9,.24,IVORY.map(v=>v*1.06))}
  V.B(S.trim,28.5,4.72,.95,19,.3,1.9,IVORY);for(const u of BALC)V.B(S.trim,u,2.35,1.6,.42,4.6,.42,IVORY);V.B(S.trim,28.5,5.86,1.78,19,.14,.26,IVORY.map(v=>v*1.1));for(let u=19.2;u<38;u+=.42)V.B(S.trim,u,5.33,1.78,.15,.95,.15,IVORY.map(v=>v*1.04))}
 for(const p of TENTS)marketTent(place(...p,7),{w:3.6});
}

/** Kazybek bi 29, 1958: grey plaster gone dark, balconies of slabs that go round the corners, a pale shop built on at Abdullin street */
function flats(kit,wall){
 const{S}=kit,F=wall([47.9,-22.2],[116,-23.5]),E=wall([116,-23.5],[115.8,-37.2]),V=wall([47.6,-36],[47.9,-22.2]),fh=(FLAT-1)/4,st={h0:.7+fh,floors:3,fh,depth:1.05,color:C('#a59d8d')};
 if(F){F.B(S.trim,F.L/2,.45,.05,F.L,.95,.1,C('#6f6a61'));[[1.75,3.3,3],[17.2,2.9,5],[30.4,2.9,8],[38.6,2.9,12],[51.8,2.9,15],[F.L-1.75,3.3,17]].forEach(([u,w,seed])=>loggiaStack(kit,F,u,w,{...st,seed}));for(const u of[11.4,34.6,57.8])F.B(S.met,u,FLAT/2,.12,.13,FLAT-.6,.13,[.25,.25,.24]);for(const u of[13.6,24.5,44.9,61.2])F.B(S.met,u,4.6+3.4*Math.floor(h(u,3)*3),.24,.84,.56,.34,[.55,.55,.52])}
 if(V){V.B(S.trim,V.L/2,.45,.05,V.L,.95,.1,C('#6f6a61'));loggiaStack(kit,V,V.L-1.6,3,{...st,seed:21})}
 if(E){loggiaStack(kit,E,1.6,3,{...st,seed:23});E.B(S.trim,8.5,1.6,1.35,8.4,3.3,2.7,C('#b9bcbb'));E.B(S.met,8.5,3.3,1.4,8.7,.12,2.95,[.3,.31,.32]);E.B(S.met,8.5,2.75,2.72,8,.7,.06,C('#d4d3cc'));wallText(kit,E,'СЕРВИС ОРТАЛЫҒЫ',8.5,2.75,.34,C('#7e2420'),{offset:2.76});
  E.B(S.met,8.5,1.1,2.72,1.15,2.1,.08,[.07,.07,.075]);E.B(S.gl,8.5,1.15,2.77,.9,1.8,.04,GLASS);for(const u of[5.9,11.1]){E.B(S.met,u,1.35,2.72,2.2,1.5,.08,WHITE);E.B(S.gl,u,1.35,2.77,1.95,1.25,.04,GLASS)}
  E.B(S.met,8.6,4.05,.35,12,.09,.09,YEL)}
}

/** the house of doctor Fidler: a log house plastered white, turquoise pilasters, cornice and foot, brown casings; a railing on a dark wall round its garden */
function fidler(kit,place,wall){
 const{S}=kit,win={frame:WOOD,bars:1,cross:.7,glass:[.05,.06,.07]};
 const skin=(W,pil,wins)=>{if(!W)return;W.B(S.trim,W.L/2,.42,.09,W.L+.16,.9,.18,TURQ);W.B(S.trim,W.L/2,.92,.13,W.L+.24,.12,.26,TURQ.map(v=>v*1.15));W.B(S.trim,W.L/2,FID-.42,.13,W.L+.24,.62,.26,TURQ);W.B(S.trim,W.L/2,FID-.06,.3,W.L+.6,.16,.6,TURQ.map(v=>v*1.12));
  for(const u of pil)W.B(S.trim,u,2.5,.07,.72,3.4,.14,TURQ);for(const[u,w]of wins)framedWindow(kit,W,u,1.65,3.45,w||.95,{...win,bars:w?3:1})};
 skin(wall([29.8,13.5],[16.1,13.5]),[.36,13.34],[[2.6],[5.6],[8.5],[11.3]]);skin(wall([16.1,13.5],[16.1,32.8]),[.36,7.4,13.4,18.94],[[2.5],[5.3],[10.4,2.6],[15],[17.2]]);skin(wall([34,17],[29.8,17]),[],[]);skin(wall([34,32.8],[34,17]),[.36,15.4],[[3.6],[7.2],[11.6]]);
 for(const[p,q]of RAIL){const along=p[1]===q[1],l=along?q[0]-p[0]:q[1]-p[1],n=Math.ceil(l/8);for(let i=0;i<n;i++){const t=(i+.5)*l/n;plinthRail(place(along?p[0]+t:p[0],along?p[1]:p[1]+t,along?0:90),l/n)}}
}

/** the gymnasium of the medical college: cream over brick red, a ribbon of windows to the court; the court behind a tall green mesh */
function college(kit,place,wall){
 const{S}=kit,N=wall([63.3,12.5],[44.1,12.4]),E=wall([63.4,38.4],[63.3,12.5]);
 if(N){N.B(S.trim,N.L/2,1.95,.05,N.L,3.9,.1,BRICKS);N.B(S.trim,N.L/2,3.95,.09,N.L+.1,.14,.18,CREAM);for(let i=1;i<6;i++)N.B(S.trim,i*N.L/6,(HALL+4)/2,.012,.05,HALL-4.2,.024,CREAM.map(v=>v*.7))}
 if(E){E.B(S.trim,E.L/2,.7,.05,E.L,1.4,.1,BRICKS);E.B(S.met,13,2.9,.06,19.4,1.95,.1,WHITE);for(let i=0;i<10;i++)E.B(S.gl,4.27+i*1.94,2.9,.12,1.72,1.7,.05,GLASS);E.B(S.trim,24.4,1.95,.055,3,3.9,.12,BRICKS)}
 const[a0,a1,b0,b1]=COURT,H=4,side=(p,q,yaw)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.round(l/3);for(let i=0;i<n;i++){const t=(i+.5)/n,o=place(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,yaw);if(!o)continue;const w=l/n;o.B(S.met,-w/2,0,H/2,.08,H+.1,.08,GREEN,false);for(const y of[.15,1.1,2.05,3,H-.05])o.B(S.met,0,0,y,w,.045,.045,GREEN,true);for(let u=-w/2+.5;u<w/2-.1;u+=.5)o.B(S.met,u,0,H/2,.018,H-.1,.018,GREEN,false)}};
 side([a0,b0],[a1,b0],0);side([a1,b0],[a1,b1],90);side([a0,b0],[a0,b1],90);side([a0,b1],[a1,b1],0);
 const m=place((a0+a1)/2,(b0+b1)/2);if(m){const l=(a1-a0)/2-.3,w=(b1-b0)/2-.3,flat=(u0,u1,v0,v1,y,c)=>m.Q(S.trim,[[u0,v0,y],[u1,v0,y],[u1,v1,y],[u0,v1,y]],[0,0,1],c),P=C('#c7c6bc');flat(-l,l,-w,w,.035,C('#3f6a4c'));flat(-l+.8,l-.8,-w+.8,w-.8,.05,C('#7d4a3c'));for(const g of[-1,1]){flat(-l+1.4,l-1.4,g*(w-1.4)-.04,g*(w-1.4)+.04,.065,P);flat(g*(l-1.4)-.04,g*(l-1.4)+.04,-w+1.4,w-1.4,.065,P)}flat(-l+1.4,l-1.4,-.04,.04,.065,P);
  for(const g of[-1,1]){m.rod(S.met,[0,g*(w-1),0],[0,g*(w-1),3.3],.06,GREY);m.B(S.met,0,g*(w-1.35),3.35,1.6,1,.05,WHITE,true);m.B(S.met,0,g*(w-1.65),3.02,.42,.03,.42,C('#b4562a'),true)}}
}

/** Kazybek bi 25 on the corner of Abdullin street: white lime over an old wall, dark windows, a slate-blue foot */
function corner25(kit,wall){
 const{S}=kit,foot=C('#64727a'),win={frame:C('#454f55'),bars:1,cross:.66,glass:[.035,.04,.045]};
 for(const[W,U0]of[[wall([148.6,-20.9],[158.5,-20.6]),[1.8,4.9,8]],[wall([148.8,-26.8],[148.6,-20.9]),[1.6,4.3]],[wall([149,-33],[148.8,-26.8]),[1.8,4.4]]]){if(!W)continue;W.B(S.trim,W.L/2,.35,.06,W.L+.06,.85,.12,foot);for(const u of U0){framedWindow(kit,W,u,1.45,2.95,1,win);W.B(S.trim,u+.9+h(u,5)*.5,1.6+h(u,6),.012,.5+h(u,7)*.7,.5+h(u,8)*.9,.024,C('#a39e92'))}}
}

/** the garages: along the road, along Abdullin street, the pale box with a shop, the black workshop */
function garages(kit,place,wall){
 const{S}=kit,g=(a0,a1)=>wall([a1,front(a1)],[a0,front(a0)]),W=wall([141,front(141)],[140.72,32.95]);
 // from the east end to the west one, as they are seen from the road
 garageRow(kit,g(200.7,BOX[0]),[[3.3,PALE],[3.2,PALE,{wall:C('#a39d90')}],[3.1,RUST,{band:RUST}],[3.6,BLUE,{rise:.1}]],{seed:3});
 garageRow(kit,g(141,200.7),[[3.6,BLUE,{rise:.1}],[3.2,ASH,{awn:1.5,rise:.35}],[3.1,PALE],[3.4,RUST],[3.2,RUST],[3.3,OLD,{band:C('#7f8583')}],[3.2,RUST,{band:RUST}],[3.4,ASH,{awn:1.9,rise:.45}],[3.1,TINW,{band:TINW,rise:.3}],[3.3,RUST],[3.2,OLD],[3,SOOT],[3.5,ASH],[3.2,TINW,{band:TINW,rise:.4}],[3.3,RUST,{awn:1.4,rise:.3}],[3.4,ASH,{rise:.2}],[3.1,OLD],[4.1,SOOT,{door:null,wall:C('#8b8a84'),band:C('#8b8a84')}]],{seed:11});
 garageRow(kit,W,[[3.9,SOOT,{door:null,wall:C('#8b8a84'),band:C('#5a5d5c')}],[1.6,C('#b0481c')],[3.2,LEAF],[2.8,RED],[3.7,BLUE,{rise:.15}],[3.3,RED],[3.1,BLUE],[3.2,ASH],[2.6,RED]],{seed:19,wall:C('#a08f78')});
 if(W){// the workshop on the corner: grey blocks with two green stripes, an open dark bay
  for(const y of[1.2,1.75])W.B(S.trim,.55,y,.1,1.1,.2,.03,C('#2f7a55'));W.B(S.met,2.5,1.25,.11,2.4,2.5,.05,[.02,.021,.022]);
  const boards=[[2.1,3.1,C('#c9a51f'),'СЕРВИС',C('#26211d')],[5.6,3.9,C('#26282b'),'ЗАМЕНА МАСЛА',WHITE],[13.6,4.6,C('#a3222a'),'АККУМУЛЯТОР ОРТАЛЫҒЫ',WHITE],[21.6,2.8,C('#2a62a0'),'АВТОЭЛЕКТРИК',WHITE]];
  for(const[u,w,c,t,k]of boards){W.B(S.met,u,2.98,1.72,w,1,.06,c);for(const e of[-1,1])W.B(S.met,u+e*(w/2-.3),3.3,.88,.05,.05,1.7,GREY);wallText(kit,W,t,u,2.98,Math.min(.4,w/t.length/.93),k,{offset:1.77})}}
 // the pale box: a white door with a window, a black board, dark sheets with a blue sign
 const B=g(...BOX);if(B){B.B(S.trim,B.L/2,.4,.05,B.L,.9,.1,C('#7d6a58'));B.B(S.met,1.9,1.3,.09,3.3,2.7,.12,SOOT);B.B(S.met,1.9,3.15,.2,3.4,.95,.14,C('#1d2f55'));wallText(kit,B,'АВТОЗАПЧАСТИ',1.9,3.15,.27,C('#c8443a'),{offset:.29});
  B.B(S.met,5.5,1.2,.09,1.05,2.3,.12,WHITE);B.B(S.gl,5.5,1.55,.16,.75,1.2,.05,GLASS);B.B(S.met,6.6,1.6,.09,.9,1.2,.1,WHITE);B.B(S.gl,6.6,1.6,.15,.72,1,.05,GLASS);B.B(S.met,5.8,2.75,.16,2.5,.5,.12,IRON);wallText(kit,B,'ТОҚАТ',5.8,2.75,.26,C('#d0b23a'),{offset:.24});B.B(S.met,B.L/2,4.74,.2,B.L+.3,.1,.7,[.2,.19,.18])}
 // the leaf of a gate that leans beside the old elm
 {const q=place((BOX[1]+SHOP[0])/2-.9,front(223)+.5);if(q)for(let k=0;k<7;k++)q.rod(S.met,[-.75+k*.25,0,.05],[-.75+k*.25,0,2.1],.018,WHITE)}
 const H=g(...SHOP);if(H){for(let i=0,n=15;i<n;i++)H.B(S.trim,(i+.5)*H.L/n,1.85,.04,H.L/n-.04,3.6,.08,C('#4b3d35').map(v=>v*(.75+.5*h(i,41))));H.B(S.met,H.L/2,3.78,.55,H.L+.5,.12,1.5,[.1,.095,.09]);H.B(S.trim,H.L/2,3.62,1.2,H.L+.4,.2,.08,C('#6a5647'));
  H.B(S.met,9.6,1.2,.1,2.9,2.4,.06,[.018,.018,.019]);H.B(S.met,4.4,1.05,.1,1,2.1,.06,IRON);wallText(kit,H,'ШИНОМОНТАЖ',7.2,2.95,.52,C('#b9b09c'),{offset:.1})}
 const E=wall([SHOP[1],19.9],[SHOP[1],front(SHOP[1])]);if(E){E.B(S.met,E.L-1.3,1.7,.06,1.5,1.9,.06,C('#c4a317'));wallText(kit,E,'СТО',E.L-1.3,2.3,.42,[.03,.03,.03],{offset:.1});wallText(kit,E,'РЕМОНТ',E.L-1.3,1.6,.2,[.03,.03,.03],{offset:.1})}
 tinFence(place,243,244.2,9.05,{h:2.2,color:C('#5c3526'),side:-1,seed:5});tinFence(place,255,257.4,9.05,{h:2.1,color:C('#6a3f2e'),side:-1,seed:6});
 // pale sheets let into the brown roofs, seen from the hill and the towers
 for(const[a,b,l,w]of[[154.6,17.4,2.8,2],[204.6,17.5,2.8,4],[149.2,28.6,2.2,4.6],[155.4,28.8,5.2,4],[182.8,30.4,10.2,3.8],[196.6,31.2,2.8,4.4],[205.2,31.4,5,5],[229,32,2.8,4.6],[237,30.6,3,4]]){const q=place(a,b);if(q)q.B(S.trim,0,0,b<20?2.98:3.06,l,.08,w,C('#a9a9a2'),false)}
}

/** the gas pipe, the edge of concrete before the garages, signs, fences of the north side */
function street(kit,place){
 const{S}=kit;heatPipe(kit,PIPE.map(([a,b,y])=>[...at(a,b),y]),.085,{color:YEL,legs:0});
 for(const b of STANDS){const q=place(138.9,b);if(q)q.B(S.met,0,0,1.7,.09,3.55,.09,GREY,false)}
 {const q=place(150.4,5.3);if(q)q.B(S.met,0,0,2.7,.13,5.7,.13,GREY,false)}{const q=place(151.9,-11.9);if(q){q.rod(S.trim,[.28,0,-.1],[.28,0,8.6],.12,C('#6d5c4a'));q.B(S.trim,.28,.26,1.1,.2,2.3,.2,C('#9b9a93'),false)}}
 // the strip of concrete lies level with the asphalt, half a hand below the walks
 let a=YARD[0]+.2;for(const[p,q]of[...ISLES,[YARD[1]-.1,0]]){const n=Math.max(1,Math.round((p-a)/5)),l=(p-a)/n;for(let i=0;i<n;i++){const m=a+(i+.5)*l,o=place(m,ke(m)+.02);if(o)o.B(S.trim,0,0,-.15,l-.05,.1,.34,C('#9a978d').map(v=>v*(.82+.28*h(m,51))),false)}a=q}
 for(const[p,b,kind,g,yaw]of SIGNS)roadSign(place(p,b,yaw),{kind,g,h:2.5,w:.66});stopSign(place(...STOP));
 GATES.forEach(([a0,a1,b,c,t],i)=>tinFence(place,a0,a1,b,{h:t,color:C(c),side:1,seed:i+7}));
}
