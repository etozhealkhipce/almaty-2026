// Zone elif: the blocks round Elif Garden (Satpaev, Rozybakiev, Kataev), house by house. Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs
// (KartaView, Wikimedia Commons) that were only looked at. The complex itself belongs to src/landmarks: nothing here touches it. Format: README.md here.
import {F,B,P,L,M,O,SHOP} from './kit.js';
import * as RZ from './elif-rozybakiev.js';
import * as SO from './elif-rozybakiev-south.js';
import * as TI from './elif-timiryazev.js';
import * as SA from './elif-satpaev.js';
import * as AU from './elif-auezov.js';
import * as ZH from './elif-zhandosov.js';
import * as ZK from './elif-zharokov.js';
import * as SE from './elif-serkebaev.js';import * as SS from './elif-serkebaev-south.js';
import * as GG from './elif-gagarin.js';import * as ZS from './elif-zharokov-south.js';
import * as BA from './elif-basenov.js';
import * as BZ from './elif-bukhar.js';
import * as UT from './elif-utepov.js';
import * as PH from './elif-photos.js';
import * as A13 from './abaya-13.js';
import * as A14 from './abaya-14.js';
import * as A15 from './abaya-15.js';
import * as A16 from './abaya-16.js';
import * as A17 from './abaya-17.js';
export const clear=[...RZ.clear,...SO.clear,...TI.clear,...SA.clear,...AU.clear,...ZH.clear,...ZK.clear,...SE.clear,...SS.clear,...GG.clear,...ZS.clear,...BA.clear,...A13.clear,...A14.clear,...A15.clear,...A16.clear,...A17.clear],trees=[...RZ.trees,...SO.trees,...TI.trees,...SA.trees,...AU.trees,...ZH.trees,...ZK.trees,...SE.trees,...SS.trees,...GG.trees,...ZS.trees,...A13.trees,...A14.trees,...A15.trees,...A16.trees,...A17.trees],fences=[...RZ.fences,...SO.fences,...TI.fences,...SA.fences,...AU.fences,...ZH.fences,...ZK.fences,...SE.fences,...SS.fences,...GG.fences,...ZS.fences,...BA.fences,...BZ.fences,...A13.fences,...A14.fences,...A15.fences,...A16.fences,...A17.fences],lamps=[...RZ.lamps,...SO.lamps,...TI.lamps,...SE.lamps,...SS.lamps,...GG.lamps,...ZS.lamps,...A13.lamps,...A14.lamps,...A15.lamps,...A16.lamps,...A17.lamps],young=SO.young,ground=[...SA.ground,...AU.ground],build=[...SO.build,...TI.build,...AU.build,...ZH.build,...ZK.build,...SE.build,...SS.build,...GG.build,...ZS.build,...A13.build,...A14.build,...A15.build,...A16.build,...A17.build];
export const draw=kit=>{RZ.draw(kit);UT.draw(kit);SO.draw(kit);TI.draw(kit);SA.draw(kit);AU.draw(kit);ZH.draw(kit);ZK.draw(kit);SE.draw(kit);SS.draw(kit);A13.draw(kit);A14.draw(kit);A15.draw(kit);A16.draw(kit);A17.draw(kit);GG.draw(kit);ZS.draw(kit);BA.draw(kit);BZ.draw(kit)};
export const houses=[...RZ.houses,...SO.houses,...TI.houses,...SA.houses,...AU.houses,...ZH.houses,...ZK.houses,...SE.houses,...SS.houses,...A13.houses,...A14.houses,...A15.houses,...A16.houses,...A17.houses,...GG.houses,...ZS.houses,...BA.houses,...BZ.houses,...PH.houses,
 // ---- Abay: the piece of the long slab over the passage to the yard (without `pass` it is skipped and stays plain between its neighbours of abaya-15), the low west part of the trade centre behind the front of abaya-13
 [-4565,2122,{lv:7,kind:3,k:12,sd:.4,wall:'#8a735c',h:23.2,shape:0,roof:'#6f6d68',balconies:false,pass:true}],[-3914,2013,{lv:4,kind:4,k:12,sd:.4,wall:'#c0baae',h:15.5,shape:0}],
 // ---- Satpaev, the north side: long slabs of grey-brown brick and panel
 [-5004,2638,F(.8,'#ab8a70',{k:10,sd:.8,shops:2})],[-5055,2633,F(.8,'#ab8a70',{k:10,sd:.8})],[-5075,2533,F(.8,'#a98d76',{k:10,sd:.8,shops:1})],[-4944,2631,F(.8,'#ab8a70',{k:10,sd:.8})],[-4943,2606,F(.8,'#ab8a70',{k:10,sd:.8})],[-5004,2578,B(5,'#9f8a78')],[-5003,2523,{lv:2,kind:8,k:8,sd:.5,wall:'#e0d2ae',h:7.4,shape:1,roof:'#6f7a80'}],[-4901,2595,M(16,'#d9c7ae',.7,{shops:2})],[-4840,2567,{lv:5,kind:4,k:12,sd:.4,wall:'#cfc9bb',h:18}],[-4804,2599,{lv:3,kind:8,k:0,sd:.2,wall:'#a44a35',h:11,shape:1,roof:'#a8322a'}],
 [-4665,2523,F(.35,'#b0a48f')],[-5273,2664,F(.3,'#a9a091',{shops:2})],[-5215,2650,F(.3,'#a9a091')],[-5319,2669,F(.3,'#a9a091')],[-5218,2547,F(.3,'#a59c8c')],[-5323,2636,F(.3,'#a9a091')],[-5281,2609,B(5,'#a08d7b')],[-5294,2544,{lv:2,kind:8,k:8,sd:.5,wall:'#e6ddc6',h:7.6}],[-5436,2630,{lv:3,kind:8,k:12,sd:.6,wall:'#d8cfbb',h:11}],
 // ---- the south side: orange plaster and dressed stone of the fifties, brick of the sixties with shops
 [-4943,2687,{lv:4,kind:3,k:0,sd:.45,wall:'#b87850',h:14.4,shape:1,roof:'#6d6f70',shops:2}],[-4895,2682,{lv:3,kind:4,k:10,sd:.3,wall:'#c2a48c',h:12.4,shape:1,roof:'#5b5550'}],[-4833,2681,{lv:3,kind:4,k:10,sd:.7,wall:'#bda58a',h:12.4,shape:1,roof:'#5b5550'}],[-4856,2683,{lv:1,kind:4,k:8,sd:.5,wall:'#c8a14f',h:4.4}],[-4776,2720,{lv:4,kind:8,k:0,sd:.42,wall:'#7c3337',h:15.2,shape:0,roof:'#4a3030'}],[-4978,2698,{lv:1,kind:4,k:8,sd:.5,wall:'#b88a5c',h:5.6,shape:1,roof:'#8a2f2a'}],[-4984,2760,O('#d2b48c')],
 [-5185,2777,F(.4,'#a89d8a',{shops:2})],[-5270,2738,B(5,'#93816f',.2,{shops:1})],[-5421,2743,B(5,'#93816f',.2,{shops:1})],[-5437,2791,B(5,'#9a8875')],[-5265,2800,B(5,'#9a8875')],[-5259,2857,B(5,'#a08d78')],[-5296,2833,B(5,'#9a8875')],[-5259,2900,B(5,'#a08d78')],[-5288,2946,L(5,'#b5b0a4')],[-5239,2996,L(5,'#b5b0a4')],[-5304,2764,B(5,'#9a8875')],[-5382,2868,{lv:2,kind:8,k:8,sd:.5,wall:'#e8d9b0',h:7.4}],
 [-5177,2903,F(.4,'#a89d8a')],[-5179,2939,F(.4,'#a89d8a')],[-5182,2974,F(.4,'#a89d8a')],[-5148,2995,F(.4,'#a89d8a',{shops:2})],
 // ---- the corner with the big screen and the shops along Rozybakiev
 [-5140,2726,{lv:2,kind:1,k:3,sd:.5,wall:'#7a2d28',h:8.2,shape:0,roof:'#7b7466',shops:1}],[-5138,2782,SHOP(1,'#5d6166',{h:6.5})],[-5139,2860,{lv:3,kind:4,k:5,sd:.4,wall:'#9fb0a8',h:12.5}],[-5138,2928,{lv:2,kind:4,k:12,sd:.5,wall:'#cfcabd',h:9}],[-5107,3034,{lv:8,kind:4,k:12,sd:.6,wall:'#d5d2ca'}],[-5150,2627,SHOP(2,'#c9cdd0',{h:9.5})],[-5159,2581,SHOP(1,'#8b8f93',{h:6.5})],[-5157,2535,SHOP(1,'#a8483a',{h:6})],[-5160,2492,SHOP(1,'#7f8a8a',{h:7})],[-5088,2594,SHOP(1,'#5a7a55',{h:3.95})],
 // ---- between Kataev and Radostovets: eight-flat houses of two storeys, and the towers over them
 ...[[-5015,2896],[-5006,2966],[-5054,2903],[-5005,2998],[-5052,2940],[-5047,2971],[-4997,3065],[-5044,3003],[-4994,3099],[-5042,3039],[-5037,3070],[-5034,3105],[-4993,3133],[-5030,3137],[-4944,3096],[-4940,3128],[-4899,3092],[-4953,2893]].map(([x,z],i)=>[x,z,O(['#d8b87c','#cfae7a','#dcc391','#c99f66','#d9c7a4','#cdb9a0'][i%6],{sd:.3+i*.037%.6,roof:['#8b8b8b','#7a3f30','#868686','#6f4a3a'][i%4]})]),
 [-4946,2777,M(18,'#c9a27e',.2)],[-4861,2760,M(21,'#e0d3bb',.7)],[-4886,2792,M(21,'#e0d3bb',.7)],[-4860,2820,M(21,'#e0d3bb',.7)],[-4960,2937,M(12,'#d8d4cb',.9)],[-4913,2933,M(12,'#d8d4cb',.9)],...[[-4854,2877],[-4856,2931],[-4849,2980],[-4843,3030],[-4775,3027],[-4782,2977],[-4779,2924],[-4784,2873]].map(([x,z],i)=>[x,z,P(4,i<4?'#cbb490':'#d8c8a6',.45,{shape:1,roof:'#7a3f30',h:14})]),
 [-4902,2472,M(18,'#d8b9a0',.2)],[-4847,2467,M(18,'#d8b9a0',.2)],[-4898,2524,M(18,'#d8b9a0',.2)],[-4822,2517,M(21,'#d9c9b6',.7)],[-4794,2465,M(21,'#b9c0c4',.9)],[-4784,2506,M(17,'#b9c0c4',.9)],[-4884,2428,B(5,'#a08d7b')],[-4643,2725,F(.35,'#b0a48f')],[-4649,2669,F(.35,'#b0a48f')]];
export const wires=[...RZ.wires,...SO.wires,...TI.wires,...SA.wires,...AU.wires,...ZH.wires,...ZK.wires,...SE.wires,...SS.wires,...GG.wires,...ZS.wires,...A13.wires,...UT.wires];
export const noPaint=SS.noPaint,asphalt=ZS.asphalt;
export const masts=[...RZ.masts,...SO.masts,...TI.masts,...SA.masts,...AU.masts,...ZH.masts,...ZK.masts,...SE.masts,...SS.masts,...GG.masts,...ZS.masts,...A13.masts,[-5118,2695,84,8],[-5081,2671,264,8],[-5087,2700,354,7],[-5112,2666,174,7],[-4762,2659,84,9],[-4664,2630,264,8],[-5348,2717,84,8]];
export const boards=[...RZ.boards,...SO.boards,...TI.boards,...SA.boards,...AU.boards,...ZH.boards,...ZK.boards,...SE.boards,...SS.boards,...GG.boards,...ZS.boards,...A13.boards,...A14.boards,...A15.boards,...A16.boards,...A17.boards,[-5318,2721,84,1,1],[-4783,2671,84,3,1],[-5405,2737,84,0,2],[-5126,2705,84,6,3],[-4700,2652,84,4,1]];
export const inlay=[...ZH.inlay,...ZK.inlay,...SE.inlay,...SS.inlay,...A13.inlay,...A14.inlay,...A15.inlay,...A16.inlay,...A17.inlay,...GG.inlay,...ZS.inlay];
/** the landmark plants its own trees */
export const noTrees=[[-5090,2684,-4996,2875]];
const both=k=>[SE,SS,A13,A14,A15,A16,A17,GG,ZS,UT].flatMap(p=>p[k]||[]);
export const fronts=both('fronts'),wide=both('wide'),things=both('things'),cars=both('cars'),marks=both('marks'),noRails=both('noRails'),moveStops=both('moveStops');
