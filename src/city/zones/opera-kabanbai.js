// Zone opera: Kabanbai Batyr street from Abylai Khan east to Nazarbayev, past the opera (its own model is in src/landmarks). Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs
// (KartaView drive 6350153 of November 2022, Wikimedia Commons) that were only looked at. In 2026 the city renews fronts here, 112, 114, Baiseitova 1 and Nazarbayev 139 among them: how they look now was not found. The corner houses at Abylai Khan are in opera-abylai.js. Format: README.md here.
import {PALE,WHITE,DARK,CREAM,walls,shops,trolley} from './opera-kit.js';
const ROOF='#a5a39d',H=(lv,h,roof=ROOF,o)=>({lv,kind:3,k:1,sd:.8,wall:'#e2c681',h,shape:1,roof,...o});
export const houses=[
 // the south side: three storeys of yellow plaster under a wide pale cornice, then four with balconies at the boulevard
 [-818,1045,H(3,11.4)],[-821,1046,H(3,11.4,ROOF,{pass:true})],[-800,1047,H(3,11.4)],[-771,1074,H(4,14.4)],
 // the north side: the hotel of 1967 with ribbons of balconies behind the trees, its low wing, the long yellow house opposite the square
 [-699,942,{lv:9,kind:4,k:12,sd:.4,wall:'#e4e0d5',h:30,shape:0}],[-679,939,{lv:8,kind:4,k:12,sd:.4,wall:'#e4e0d5',h:27,shape:0,pass:true}],[-684,942,{lv:2,kind:4,k:3,sd:.4,wall:'#dcd8cd',h:7,shape:0}],
 [-584,974,H(4,14.4,'#7f7d78')],[-500,946,H(4,14.4,'#7f7d78')]];
/** the flower pavilion at the boulevard and the stand with the posters of the opera, both missing on the map */
export const build=[{ring:[-739.2,1031.8,-731.7,1031,-731.2,1035.5,-738.7,1036.4],kind:1,lv:1,h:4,k:3,sd:.4,wall:'#c9b896',shape:0},{ring:[-578.6,1017.5,-573.6,1017,-573.4,1018.8,-578.4,1019.3],kind:7,lv:1,h:3.3,k:15,sd:.2,wall:'#e6e3da',shape:0}];
/** the verges are planted anew below, by the pictures */
export const clear=[[[-874.7,1020.8],[-814.6,1015.2],[-815.6,1004.9],[-875.8,1010.6]],
 [[-873.3,1034.2],[-813.4,1028.5],[-812.4,1038.7],[-872.2,1044.4]],
 [[-807.5,1014.5],[-775.5,1012.2],[-776,1006.9],[-807.9,1009.3]],
 [[-806.5,1027.9],[-774.5,1025.5],[-774,1030.8],[-806.1,1033.2]],
 [[-767.6,1011.5],[-713.7,1005.9],[-659.7,1000],[-660.8,989.8],[-714.8,995.6],[-768.4,1001.2]],
 [[-766.4,1024.9],[-712.3,1019.2],[-658.3,1013.3],[-657.2,1023.6],[-711.2,1029.4],[-765.6,1035.1]],
 [[-602.7,994.4],[-573.7,991.4],[-574.2,986.2],[-603.2,989.1]],
 [[-601.3,1007.7],[-572.3,1004.8],[-571.8,1010],[-600.8,1013]],
 [[-566.7,990.7],[-529.7,986.9],[-492.9,982.5],[-494.2,972.3],[-530.8,976.7],[-567.7,980.5]],
 [[-565.3,1004.1],[-528.3,1000.2],[-491.1,995.8],[-489.8,1006],[-527.2,1010.5],[-564.3,1014.3]],
 [[-648.3,1012.3],[-627.4,1010.3],[-607.3,1008.3],[-606.5,1015.6],[-626.8,1017.6],[-647.6,1019.6]]];
const e='elm',o='oak',s='street',w='birch';
/** old elms and oaks along the kerbs, none along the open square of the opera. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off. Kinds: 3 spruce, 4 bush */
export const trees=[
 [-865.2,1019.6,19,s],[-862.2,1033.6,15.9,s],[-857.9,1017.4,18.7,e],[-850.8,1016.5,18,s],[-849,1033.5,15.6,s],[-842.7,1017.5,20,s],[-835.6,1030.9,14.1,s],[-834.8,1015,17,e],[-828.1,1014.5,18.9,e],[-827.9,1031.6,17.9,e],[-821.9,1013.9,18.9,e],[-819.8,1030.9,17.9,e],
 [-804.4,1012.6,11.4,o],[-796.5,1028.9,14.4,e],[-795.7,1011.9,12.7,e],[-784.8,1027.9,17.7,e],[-779.1,1010.6,13.7,e],[-763,1005.5,19,s],[-747.9,1003.1,14.4,o],[-744.5,1007.4,14.2,s],[-740.8,1024.1,15.1,s],[-737.9,998.6,14.1,e],[-736,1006,20,w],[-733.1,1023.6,17.1,e],
 [-730.5,997.5,12.8,o],[-730.1,1006,14.9,o],[-728.8,1034.4,6,4],[-726.3,1039.1,5,4],[-725.2,1031,17,3],[-724,1005,15.3,e],[-720.9,996.4,13.7,s],[-719.4,1022,16.2,s],[-718.6,1029,14.6,e],[-718,1004.6,15.5,s],[-712.9,995.9,12.7,o],[-712.5,1004.1,14.5,s],
 [-710.8,1028.4,16,o],[-708.7,1020.4,18.2,s],[-705.5,1003,15,s],[-703.8,995,14.6,o],[-702.8,1019.9,15.6,s],[-697.9,1002.5,14.4,s],[-696.1,1027.4,16,o],[-694.6,994.1,13.4,o],[-693.8,1017.5,17.1,s],[-690.6,1001.5,14.2,e],[-689,1019,20,s],[-687.8,1026.5,13.3,e],
 [-682.7,1021.6,19,s],[-682.4,1000.6,15.9,s],[-676.7,1025.5,14.3,e],[-675.7,1000,17.7,o],[-674.8,992,15.8,s],[-672.1,1016.7,16.5,e],[-670.7,1021.6,13.2,e],[-665.3,1014.5,16.6,e],[-664,994.4,15.7,s],[-663,1000.1,14.1,e],[-599.9,992.1,15,o],[-590.9,990.9,14,o],
 [-588.7,1008.1,14.9,e],[-582.8,990.1,12.4,o],[-582.3,1006.1,16,3],[-577.3,989.4,12.9,o],[-572.1,1006.6,17,3],[-562.4,1005.5,18.9,e],[-561.6,1013.9,15,o],[-556.7,987.5,12.4,o],[-554.7,1008.8,19,s],[-550.7,987.1,12.4,o],[-549.3,1004.5,17.9,s],[-548.5,1012.4,15.2,e],
 [-545.6,986.4,13.4,o],[-539.5,1011.9,17.3,s],[-535.9,1007.4,16.5,e],[-535.8,985.5,14.6,e],[-529.5,985,12.7,e],[-523.5,1000,20,e],[-522.2,984,13.9,e],[-518.1,1000.9,19.9,e],[-516.9,983.6,14.3,o],[-512.7,1000.4,18.8,s],[-508.6,982.4,13.4,e],[-508.5,1003.8,18,e],
 [-505.7,999.6,18.3,s],[-500.7,981.5,14.8,o],[-499.4,1002.4,20,s]];
/** lamp posts: x, z, side of the street, metres from the axis. Each carries a bracket with the trolley wires, see draw */
const POSTS=[
 [-863.7,1019.5,-1,-7],[-841.8,1015.9,-1,-8.5],[-805.5,1014.1,-1,-7],[-779.6,1012.2,-1,-7],[-748.9,1007.9,-1,-8.5],[-718.8,1006.1,-1,-7],[-686.8,1002.7,-1,-7],[-660.9,998.3,-1,-8.5],[-626.6,996.5,-1,-7],[-593.7,993.2,-1,-7],[-562.9,988.3,-1,-8.7],[-531.9,985.1,-1,-8.7],[-500.9,983.2,-1,-7],
 [-865.3,1033.7,1,7],[-840.3,1031.3,1,7],[-814.3,1028.9,1,7],[-778.3,1027.6,1,8.5],[-747.2,1023.3,1,7],[-716.2,1019.9,1,7],[-685.1,1018.1,1,8.5],[-659.2,1013.8,1,7],[-625.4,1010.4,1,7],[-592.3,1007.1,1,7],[-561.3,1004,1,7],[-530.2,1000.7,1,7],[-498.9,998.6,1,8.5]];
export const lamps=POSTS.map(([x,z,g])=>[x,z,g<0?Math.PI/2-.092:-Math.PI/2-.092,1]);
/** low granite walls round the pool before the opera and along the cascade of the boulevard */
export const fences=[{kind:1,h:.7,P:[[-635.2,1022.4],[-585.6,1017.8],[-584.6,1030.4],[-634.2,1035.2],[-635.2,1022.4]]},{kind:1,h:.6,P:[[-746.6,1083],[-752.2,1046.4],[-747.3,1046.3],[-743.8,1083]]}];
/** boards stand on the right of the traffic */
export const boards=[
 [-860.6,1040.9,84,6,1],[-831.3,1030.6,84,3,1],[-721.2,1020.6,84,0,1],[-550.3,1002.9,84,2,1]];
export const masts=[
 [-760.8,1032.3,84,6],[-621.3,1011.4,84,6],[-491.9,997.8,84,6],[-752.3,1004.6,264,6],[-611.3,989.6,264,6],[-862.8,1018.1,264,6]];
/** walls that carry something: a point in the house, then the wall from left to right as seen from the street */
const WALL={corner:[-834,1050,-823.1,1041.7,-858.1,1044.8],south:[-800,1047,-778.5,1037.8,-817,1041.2],four:[-771,1074,-767.5,1036.6,-778.5,1037.8],north:[-584,974,-591.7,982.8,-494.3,973]};
/** shops, see opera-kit.js. No names on the signs */
const GREEN=[.025,.07,.055],strips=[['corner',.5,17,3.7,0,GREEN,GREEN],['south',6,22,4.1,0,[.5,.42,.29],[.5,.42,.29]],['south',23.5,37,3.6,-2.6,GREEN,GREEN],['four',.4,10.6,3.9,-1.8,DARK],['north',1,20,3.7,0,GREEN,[.2,.21,.2],GREEN],['north',22,28,3.7,0,[.52,.4,.05]],['north',56,65,3.6,1.4,CREAM,CREAM],['north',68,90,3.7,0,[.24,.26,.25],[.33,.31,.27],[.24,.26,.25]]];
export function draw(kit){const{S,X,Z,here,y,box}=kit,{wall}=walls(kit,WALL);shops(kit,wall,strips);
 for(const g of[-1,1])trolley(kit,POSTS.filter(p=>p[2]===g),g*.092,-g*.9958);
 // the front of a small house of `build`: its first side looks at the street
 const front=(r,f)=>{const mx=(r[0]+r[2])/2,mz=(r[1]+r[3])/2;if(!here(mx,mz))return;const L=Math.hypot(r[2]-r[0],r[3]-r[1]),tx=(r[2]-r[0])/L,tz=(r[3]-r[1])/L,Y=Math.max(y(r[0],r[1]),y(r[2],r[3]));f((m,u,h,o,l,hh,d,c)=>box(m,mx-X+tx*u+tz*o,Y+h,mz-Z+tz*u-tx*o,tx,tz,l,hh,d,c,true),L)};
 front(build[0].ring,(B,L)=>{B(S.trim,0,3.5,.2,L+.3,1.1,.5,[.5,.43,.3]);B(S.met,0,3.5,.47,L*.62,.5,.05,DARK);for(let i=0;i<=5;i++)B(S.trim,(i/5-.5)*(L-.4),1.45,.08,.3,3,.2,[.5,.43,.3])});
 front(build[1].ring,(B,L)=>{B(S.trim,0,3.35,-.9,L+.9,.35,2.7,WHITE);for(const u of[-1,1])B(S.trim,u*(L/2-.2),1.5,.08,.45,3.3,.25,WHITE);B(S.met,0,1.35,.06,L-1.1,1.7,.08,[.5,.45,.38]);B(S.met,0,2.65,.06,L-1.1,.5,.08,PALE)})}
