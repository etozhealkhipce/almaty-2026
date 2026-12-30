// Zone nomad: the blocks round Nomad (Tole bi, Zharokov, Gagarin, Auezov), house by house. Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs
// (KartaView, Wikimedia Commons) that were only looked at. The complex itself belongs to src/landmarks: nothing here touches it. Format: README.md here.
import {F,B,L,M,O,HALL,SHOP} from './kit.js';import * as T14 from './tole-bi-14.js';
/** pieces of streets in files of their own */
const PIECES=[T14],more=k=>PIECES.flatMap(p=>p[k]||[]);
export const fronts=more('fronts'),wide=more('wide'),lawn=more('lawn'),inlay=more('inlay'),clear=more('clear'),things=more('things'),fences=more('fences'),marks=more('marks');
export const houses=[...more('houses'),
 // ---- Tole bi, the north side: the old carpet factory with its arches, now a mall; its eastern third has a skin of white panels
 [-4420,740,{lv:2,kind:4,k:14,sd:0,wall:'#cbb084',h:13.4,shape:0,roof:'#7c7f80'}],[-4300,735,{lv:2,kind:4,k:14,sd:.6,wall:'#cbb084',h:13.4,shape:0,roof:'#7c7f80'}],[-4362,742,{...{lv:2,kind:4,k:14,sd:0,wall:'#cbb084',h:13.4,shape:0,roof:'#7c7f80'},pass:true}],[-4506,727,{lv:2,kind:4,k:8,sd:.46,wall:'#dcb99d',h:7.4,shape:1,roof:'#8c4239'}],[-4504,759,{lv:1,kind:4,k:8,sd:.62,wall:'#cdb391',h:4.1,shape:0,roof:'#85898a',shops:1}],[-4395,700,HALL(7,'#a9a59c')],[-4222,730,SHOP(2,'#8d9296',{h:8})],[-4281,659,HALL(7.5,'#b9b4a8')],
 [-4179,734,F(.5,'#9d9484',{k:0,sd:.85,shops:1})],[-4170,686,F(.4,'#a39a88',{shops:2})],[-4178,639,F(.45,'#a79d8c')],[-4090,584,M(16,'#5f6b73',.9,{k:5,h:56})],[-4187,526,HALL(9,'#b7ae9c')],[-4089,616,F(.6)],[-4086,660,F(.6)],[-4077,675,F(.6)],[-4076,582,F(.6)],[-4063,690,F(.3)],[-4082,695,B(5)],
 [-4740,732,HALL(8,'#b2aa9a')],[-4747,692,HALL(8,'#a8a090')],[-4810,702,HALL(7,'#b0a48c')],[-4681,726,{lv:2,kind:4,k:12,sd:.7,wall:'#b8b2a5',h:7.6}],[-4694,750,{lv:2,kind:4,k:8,sd:.5,wall:'#cfc6b2',h:7}],[-4746,620,HALL(9,'#c3b9a8')],[-4608,588,HALL(9.5,'#9c958a')],[-4623,506,HALL(8.5,'#aaa397')],[-4799,471,HALL(8,'#a79e8e')],[-4676,448,HALL(10,'#98948c')],[-4771,574,HALL(7,'#9f9788')],[-4487,233,HALL(11,'#b9b3a7')],[-4332,279,{lv:2,kind:4,k:12,sd:.8,wall:'#c6beac',h:8}],[-4392,357,HALL(8,'#a39d92')],[-4717,299,HALL(8,'#a29a8b')],[-4578,278,HALL(8,'#a8a194')],
 // ---- the south side: slabs of nine storeys with triangles on the loggias, two-storey houses of the fifties behind elms
 [-4779,903,F(.42)],[-4764,881,F(.42)],[-4727,874,F(.42,'#a89b85',{shops:2})],[-4691,909,F(.47,'#ab9f8b')],[-4635,864,F(.43,'#a59a86',{shops:2})],[-4585,867,F(.43,'#a59a86')],[-4559,872,F(.43,'#a59a86')],[-4539,877,F(.43,'#a59a86')],[-4592,986,L(5,'#b3aea2')],[-4600,927,L(5,'#b7b1a4')],[-4521,916,L(5,'#aaa598',.8,{shops:2})],
 [-4525,844,{lv:1,kind:1,k:3,sd:.5,wall:'#7d3b2c',h:5.2,shape:1,roof:'#6b2f26',shops:1}],[-4452,840,{lv:2,kind:1,k:0,sd:.15,wall:'#6b2c1d',h:8.2,shape:1,roof:'#5d2a22',shops:1}],[-4413,834,O('#dcb878',{shops:2})],[-4421,860,O('#cfc0a0')],[-4395,919,B(5,'#a8937c')],[-4448,919,O('#d2a964')],[-4465,872,O('#d8b06c',{shops:2})],[-4453,970,O('#cfa662')],[-4450,1019,O('#d3ae70')],[-4360,840,{...O('#d9bd88'),lv:3,h:10.6}],[-4348,882,O('#c8bda6')],[-4320,824,SHOP(2,'#a5432f',{h:8,shape:1,roof:'#7a2f28'})],[-4301,873,O('#d6c49c')],[-4283,821,SHOP(2,'#b04a38',{h:7.6,shape:2,roof:'#8a2f2a'})],[-4254,820,SHOP(2,'#c9c2b4',{h:7.6})],[-4215,839,SHOP(2,'#d4cdbd',{h:7.8})],
 [-4405,888,F(.3,'#b6a88f')],[-4326,947,{lv:7,kind:8,k:12,sd:.3,wall:'#d6d1c4'}],[-4360,951,{lv:2,kind:8,k:8,sd:.6,wall:'#e2d3a8',h:7.4,shape:1,roof:'#4f6257'}],[-4408,955,O('#d9c08c')],[-4340,1006,L(5,'#b4ac9b')],[-4405,1011,B(5,'#a6927d')],[-4154,826,SHOP(2,'#6d7f9a',{h:8.5})],[-4172,850,F(.7)],[-4188,858,F(.7)],[-4153,860,F(.7)],[-4240,900,O('#cbbf9f')]];
/** houses that the map calls a building site: five towers in their concrete, outlines from the map */
export const build=[[-4256.6,599.4,-4240.6,588,-4259.7,561.6,-4244.3,550.6,-4214.1,592.3,-4245.6,614.7],[-4340.4,564.9,-4318,563.1,-4278.9,620.2,-4295.1,631.1],[-4366.7,585.7,-4382.8,597.2,-4401.9,570.8,-4417.2,581.8,-4387.1,623.5,-4355.6,601],[-4312.8,516.2,-4310.9,538.4,-4411.4,546.9,-4401.8,523.8],[-4205.4,500.8,-4203.7,523.4,-4254.1,527.3,-4255.8,504.6]].map(ring=>({ring,kind:3,lv:13,h:43,k:16,wall:'#a5a198'})).concat(more('build'));
/** lamps with two arms on the median of Tole bi, west of Zharokov */
export const median=[{x0:-4850,x1:-4502,a:1.665,at:[[-4518,807.5],[-4552,810],[-4588,814.5],[-4623,818],[-4659,821.5],[-4694,825],[-4729,828.5],[-4764,831.5],[-4799,834.5]]}];
export const wires=[...more('wires'),{P:[-4088.59,1098.1,-4101.96,960,-4105,940,-4121,775,-4144,551,-4172,238],w:9.6,trolley:true},{P:[-4486,803.5,-4386,794,-4229,778.5,-4141,770.5],w:15,trolley:false}];
export const masts=[...more('masts'),[-4139,757,265,10],[-4104,787,85,10],[-4477,785,265,10],[-4517,821,85,9],[-4838,819,265,9],[-4877,856,85,9]];
export const boards=[...more('boards'),[-4355,809,85,0,1],[-4452,819,85,1,1],[-4143,794,85,2,1],[-4512,783,265,3,1],[-4742,803,265,4,1],[-4320,764,265,5,2],[-4085,744,265,6,1],[-4818,858,85,7,1]];
/** cars that stand in rows on a parking lot */
export const cars=[...[715,718.2,721.4,727.6,730.8,734,740.4,743.6,750,756.4,759.6,766].map((z,i)=>[-4495.6,z,i%3?1:-1,0]),...[708,711.2,720.6,723.8,727,736.4,739.6,746,749.2,758.6].map((z,i)=>[-4484.6,z,i%4?-1:1,0])];
/** trodden and planted: the row of elms between the lot and the mall */
export const trees=[709,717.5,726,735,743.5,752,761].map((z,i)=>[-4480.2,z,9+i*37%5,['elm','street','birch'][i%3]]).concat(more('trees'));
/** the landmark plants its own trees */
export const noTrees=[[-4525,555,-4430,702]];
/** young trees with gaps in front of the old factory, so that its arches are seen */
export const young=[[-4482,744,-4236,776]];
/** what the photograph of 187 k3 beside the lot shows and the general house has not: grey dressed corners, a belt between the storeys, two iron doors under bent little roofs, air conditioners, a downpipe */
export function draw(kit){for(const p of PIECES)p.draw(kit);house187(kit)}
function house187({S:{trim,met},box,y,here,X,Z}){if(!here(-4506,727))return;const R=[[-4499.7,736.9],[-4511.2,737.7],[-4512.7,718.1],[-4501.2,717.2]],ST=[.34,.32,.3],WALL=[.62,.45,.33],IRON=[.035,.035,.04],Y=Math.min(...R.map(p=>y(...p)));
 for(let i=0;i<4;i++){const a=R[i],b=R[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;let nx=-uz,nz=ux;if((a[0]+4506)*nx+(a[1]-727)*nz<0){nx=-nx;nz=-nz}const B=(S,d,h,o,w,hh,t,c)=>box(S,a[0]+ux*d+nx*o-X,Y+h,a[1]+uz*d+nz*o-Z,ux,uz,w,hh,t,c,true);
  B(trim,l/2,3.72,.03,l,.24,.1,ST);B(trim,l/2,6.75,.05,l+.2,.2,.14,ST);for(const e of[.32,l-.32])for(let k=0;k<13;k++)B(trim,e<1?(k%2?.28:.36):l-(k%2?.28:.36),.55+k*.5,.035,k%2?.56:.72,.44,.09,ST);
  if(i===0){for(const[d,h]of[[2.2,2.6],[8.7,5.6],[4.9,5.4]]){B(met,d,h,.22,.82,.56,.32,[.6,.6,.58]);B(met,d-.12,h,.385,.44,.44,.02,[.2,.2,.2])}B(met,l/2,3.4,.1,.1,6.6,.1,[.5,.48,.44])}
  if(i===3)for(const s of[4.2,15.2]){const d=l-s;/* metres are counted from the south corner */B(trim,d,1.5,.05,2,3,.1,WALL);B(met,d,1.32,.12,1.15,2.2,.08,IRON);B(met,d-.42,1.3,.18,.05,.2,.05,[.45,.42,.3]);B(trim,d,.12,.6,1.7,.24,1.1,[.4,.39,.36]);for(let k=0;k<5;k++){const o=.12+k*.22;B(met,d,2.98-k*k*.022,o,1.8,.05,.25,[.1,.09,.085])}for(const e of[-.82,.82]){B(met,d+e,2.75,.55,.04,.04,.95,IRON);B(met,d+e,2.5,.12,.04,.6,.04,IRON)}}}}
