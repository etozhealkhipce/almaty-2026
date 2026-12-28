// Zone opera: Kabanbai Batyr street from Kunaev east to Dostyk, the continuation of opera-kabanbai-east.js. Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs (KartaView drive 6350153 of November 2022)
// that were only looked at. The houses of Dostyk avenue itself are not described here. Format: README.md here.
import {P,L as PANEL,SHOP} from './kit.js';import {PALE,WHITE,STEEL,DARK,CREAM,walls,shops,trolley} from './opera-kit.js';
const OLD=(lv,wall,h)=>P(lv,wall,.5,{h,shape:1,roof:'#5a5652'}),SCHOOL=(wall,h,roof)=>({lv:3,kind:8,k:0,sd:.5,wall,h,shape:1,roof});
export const houses=[
 // the north side: five storeys with ribbons of windows and the painted end wall, the yellow school, a pink house of one storey, grey plaster with balconies and shops
 [-162,932,{lv:5,kind:3,k:12,sd:.4,wall:'#a89c86',h:16.9,shape:0}],[-31,881,{...SCHOOL('#ecd27c',14,'#7a4a3e'),lv:4}],[56,912,{lv:1,kind:8,k:8,sd:.5,wall:'#d8a58f',h:5,shape:1,roof:'#a8483a'}],[175,902,OLD(5,'#948a7d',17)],[202,901,SHOP(1,'#b5a78c',{h:4.2})],
 // the south side: the pale blue house with white columns, the tower of white panels, two wings of a school under red roofs behind the trees, two houses of dark grey plaster, the chemist
 [-161,992,{lv:2,kind:4,k:8,sd:.5,wall:'#c3d0da',h:7,shape:1,roof:'#8f9aa5'}],[-79,982,PANEL(12,'#cdcac2',.8,{h:38.9,shape:0})],[-6,990,SCHOOL('#dccb9c',11,'#a8523f')],[62,994,SCHOOL('#dccb9c',10.5,'#a8523f')],[119,956,OLD(5,'#857d72',17)],[155,953,OLD(4,'#857d70',14)],[204,950,SHOP(1,'#8d9096',{h:4.2})]];
/** the verges are planted anew below, by the pictures */
export const clear=[[[-171,949.8],[-133.5,945.9],[-96.1,942.3],[-58.8,938.7],[-59.5,931.5],[-96.8,935.1],[-134.2,938.7],[-171.9,942.6]],
 [[-169,966.4],[-131.9,962.6],[-94.5,959],[-57.2,955.4],[-56.5,962.6],[-93.8,966.2],[-131.2,969.8],[-168.1,973.6]],
 [[-46.7,937.6],[-6.7,934.4],[33.4,931.3],[73.4,928.2],[72.9,921.1],[32.8,924.1],[-7.2,927.2],[-47.3,930.5]],
 [[-45.3,954.4],[-5.3,951.2],[34.6,948.1],[74.6,945],[75.1,952.2],[35.2,955.2],[-4.8,958.3],[-44.7,961.6]],
 [[103.1,925.6],[152.1,920.5],[201,914.9],[200.2,907.7],[151.2,913.3],[102.4,918.5]],
 [[104.9,942.3],[153.9,937.2],[203,931.6],[203.8,938.7],[154.8,944.3],[105.6,949.5]]];
const e='elm',o='oak',s='street',w='birch';
/** tall old elms in two rows on the shady south side, younger trees before the long house in the north. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off. Kind 3 is a spruce */
export const trees=[
 [-168.6,947.6,9.9,s],[-163.9,974.5,21,s],[-158.6,979.1,15,o],[-153.7,947.4,12.6,e],[-150.5,974.2,15.2,s],[-149.2,966.3,17.3,e],[-146.2,945.5,11.5,o],[-142.1,965.5,19.3,s],[-141.2,945,11.7,s],[-133.7,964.6,20.9,s],[-133.2,971.2,16,e],[-121.6,963.4,21.1,e],
 [-118.1,944,12.6,s],[-116.4,970,15.6,s],[-112.2,942.1,12.1,s],[-109.2,969,16.6,e],[-108.8,962.5,21.1,e],[-100.9,968.8,14.3,o],[-93,940.1,20,e],[-88.5,966.1,18,o],[-83.7,960,20.9,e],[-76.4,965.9,13,3],[-75.1,957.4,20,s],[-68.4,965.1,14,3],
 [-64,958.1,17.2,s],[-62,964.5,16.5,e],[-59.3,937.1,12,e],[-45,956,17.8,e],[-44.6,937,17.1,s],[-41.9,964,14.2,e],[-33.5,962,17.7,s],[-27.2,954.5,20,s],[-26.8,961.5,16,e],[-25.7,934,15.5,e],[-19.7,935.1,15.4,e],[-19.3,954.1,19.8,s],
 [-17.3,961.1,15.1,e],[-11.5,934.5,18.2,e],[-10.6,953.6,18.3,e],[-8.7,960.1,15.8,e],[-5.3,932.6,14.3,e],[0.4,959.1,14,o],[2,932,18.8,s],[3,952.5,19.3,e],[7.9,950.5,19.1,s],[7.9,959,14.4,e],[13,930.9,14.1,e],[13.8,951.5,21,s],
 [16.6,959.4,17.9,s],[19.7,930.6,15.5,e],[22.2,958,17.3,s],[26.7,950.4,20.1,s],[27.4,929.9,16.8,s],[32.5,950,18.8,s],[34.6,957.6,14.1,e],[41.4,949.4,16.1,s],[41.5,929,17.1,e],[48.7,957.1,14.6,s],[51.4,929.4,16.8,s],[53.4,947.1,19.4,e],
 [57.6,956.3,14.1,s],[58.7,948,21,s],[106.9,923.5,15.7,e],[107.3,942.6,15.7,s],[113.7,922.5,16.9,e],[114.4,943,12.1,e],[120.2,923.5,13.2,s],[124,942.1,12.4,s],[130.1,921,15,e],[133.6,941.1,14.6,e],[136.7,920.3,12.9,s],[142.1,940.5,16.6,e],
 [149.7,939.4,12.9,s],[154.6,918.6,14.5,s],[157.6,938.5,15.6,s],[168.2,937.6,13.4,s],[170.8,916.5,12,e],[174,936.5,15,e],[177.2,915.8,12.3,s],[182.8,915.1,13,o],[183.1,935.4,11,e],[192.7,934.4,13.2,e]];
/** lamp posts: x, z, side of the street, metres from the axis. Each carries a bracket with the trolley wires, see draw */
const POSTS=[
 [-167.1,948.8,-1,-8.8],[-137.8,946.1,-1,-8.6],[-104.9,942.7,-1,-8.8],[-73.8,939.7,-1,-8.8],[-42.8,935.9,-1,-9.8],[-9.7,934.2,-1,-8.8],[19.3,932.2,-1,-8.6],[49.3,929.9,-1,-8.6],[75.3,926.4,-1,-10.1],[112.1,924.2,-1,-8.8],[143.1,921.2,-1,-8.6],[174,917.8,-1,-8.6],[-135.1,963.4,1,8.9],
 [-107.2,960.4,1,8.6],[-72.2,957.3,1,8.9],[-41.2,955.7,1,10.1],[-10.3,951.8,1,8.6],[20.7,949.3,1,8.6],[51.7,946.9,1,8.6],[76.6,945.3,1,8.9],[112.9,941.7,1,8.6],[144.9,938.3,1,8.6],[176,934.9,1,8.6]];
export const lamps=POSTS.map(([x,z,g])=>[x,z,g<0?Math.PI/2-.092:-Math.PI/2-.092,1]);
export const boards=[
 [34.7,948.4,84,4,1],[100.2,950.4,84,6,1],[117,922.6,84,3,1],[188,916.1,84,0,1]];
export const masts=[
 [206.2,933,84,7]];
/** yellow boards that warn of the school; signs of the crossings on an arm over the road: x, z, side of the street */
const WARN=[[-154.5,972.4],[-92.5,966.4]],SIGNS=[
 [-41.8,954.8,1],[66.8,947.3,1],[-46.8,936.2,-1],[57.3,929.3,-1]];
/** walls that carry something: a point in the house, then the wall from left to right as seen from outside */
const WALL={long:[-162,932,-172.1,939.2,-72,930.4],end:[-162,932,-173.2,926.7,-172.1,939.2],portico:[-161,992,-173.6,981.4,-172.4,991.9],blank:[-161,992,-162.3,980.2,-173.6,981.4],blank2:[-161,992,-152.6,982.1,-161.9,983.1],tower:[-79,982,-78.3,969.7,-88.8,970.5],towerW:[-79,982,-88.8,970.5,-87.8,982.3],
 school:[-31,881,-9.3,926.8,35.1,922.5],grey:[175,902,103.7,916.4,197,906.9],dark:[119,956,144.3,947.2,108.7,950.2],dark4:[155,953,197,943,144.3,947.2],chemist:[204,950,208.9,942,197,943]};
const RED=[.3,.03,.025],SKY=[.5,.56,.62],SAND=[.48,.4,.29],YELLOW=[.72,.4,.02],BLUE=[.02,.14,.4];
/** shops, see opera-kit.js. No names on the signs */
const strips=[['long',2,62,3.9,0,DARK,DARK,DARK,DARK,DARK],['long',72,97,3.6,1.5,RED,RED,RED],['grey',1.5,10,3.9,0,CREAM],['grey',10,17,3.9,0,[.38,.03,.13]],['grey',18,30,3.9,0,[.08,.12,.32],PALE],['grey',31,38,3.5,1.2,[.5,.16,.03]],['grey',39,47,3.8,0,[.12,.2,.05]],['grey',54,74,3.6,0,DARK,DARK,DARK],['dark',1,12,3.7,0,DARK,DARK],['dark',14,20,3.7,0,[.35,.05,.25]],
 ['dark4',1.5,10,3.7,0,DARK],['dark4',11.5,20,3.7,0,PALE],['dark4',22,51,3.7,1.1,DARK,DARK,DARK,DARK],['chemist',.3,11.7,3.5,0,[.06,.065,.075]]];
/** the painted end wall that looks at Kunaev: only its big patches of colour, no copy of the picture. Middle, half width and half height in metres, colour; the later lies over the earlier */
const PAINT=[[5.4,10.6,4.4,4.6,[.03,.3,.4]],[3.4,14.2,2.7,1.6,[.02,.4,.5]],[3.1,14.1,1.8,.9,[.45,.58,.6]],[3.3,7.7,2.2,3.2,[.5,.16,.03]],[3.4,11.6,1.15,1.35,[.5,.36,.2]],[3.6,11.4,.7,.95,[.52,.31,.19]],[7.3,8.2,2.1,3.1,[.2,.02,.04]],[7.1,10.4,1.1,.75,[.4,.4,.42]],[7.1,11.6,.75,.95,[.52,.31,.19]],[7.1,12.8,1.2,.7,[.2,.05,.05]],[8.6,5.3,1.9,1.4,[.02,.2,.4]],[6.4,4.4,1.8,.9,[.4,.04,.05]],[5,5.5,.9,.6,[.6,.6,.57]]];
export function draw(kit){const{S,X,Z,T,here,y,box,rod}=kit,{wall}=walls(kit,WALL),post=(x,z,r)=>(T.posts??=[]).push({x,z,r,k:'post'});shops(kit,wall,strips);
 for(const g of[-1,1])trolley(kit,POSTS.filter(p=>p[2]===g),g*.092,-g*.9958);
 {const W=wall('end');if(W){W.B(S.trim,W.L/2,9.5,.05,W.L-.1,14.4,.08,[.45,.39,.29]);PAINT.forEach(([u,h,a,b,c],i)=>{const p=k=>W.at(u+Math.cos(k*Math.PI/8)*a,h+Math.sin(k*Math.PI/8)*b,.13+i*.03);for(let k=1;k<15;k+=2)S.trim.quad(p(0),p(k),p(k+1),p(Math.min(15,k+2)),[W.nx,0,W.nz],null,c)})}}
 // white columns with brown capitals before tall windows and a wooden door, a white cornice; the walls towards the street are blank
 {const W=wall('portico');if(W){W.B(S.gl,W.L/2,3,.1,W.L-.5,5.4,.1,[.05,.055,.06]);for(const h of[1.9,3.9])W.B(S.trim,W.L/2,h,.18,W.L-.4,.16,.1,WHITE);W.B(S.trim,W.L*.52,1.35,.2,1.7,2.6,.14,[.36,.17,.04]);for(let i=0;i<8;i++){const u=.45+i*(W.L-.9)/7;W.B(S.trim,u,2.75,.5,.52,5.9,.52,WHITE);W.B(S.trim,u,5.55,.5,.66,.42,.66,[.16,.1,.06])}W.B(S.trim,W.L/2,6.15,.45,W.L+.5,.8,1.1,WHITE)}}
 for(const n of['blank','blank2']){const W=wall(n);if(W)W.B(S.trim,W.L/2,3.2,.06,W.L,6.6,.1,SKY)}
 // the foot of the tower: sand-coloured stone with pillars and a cornice
 for(const n of['tower','towerW']){const W=wall(n);if(!W)continue;const k=Math.round(W.L/3.2);for(let i=0;i<=k;i++)W.B(S.trim,.3+i*(W.L-.6)/k,1.9,.14,.6,4.4,.28,SAND);W.B(S.trim,W.L/2,4.3,.2,W.L+.3,.7,.45,SAND);W.B(S.trim,W.L/2,.35,.12,W.L,1.5,.2,SAND.map(v=>v*.85))}
 {const W=wall('school');if(W)W.B(S.trim,W.L/2,.1,.07,W.L,1.6,.14,[.2,.075,.05])}
 {const W=wall('chemist');if(W)for(let i=0;i<4;i++)W.B(S.gl,1.6+i*2.9,1.75,.1,2.5,1.7,.12,[.04,.1,.28])}
 for(const[a,b]of WARN){if(!here(a,b))continue;const x=a-X,z=b-Z,Y=y(a,b);for(const g of[-.45,.45])rod(S.met,[x+.092*g,Y-.2,z+g],[x+.092*g,Y+1.9,z+g],.04,STEEL);box(S.met,x,Y+3.3,z,.092,.996,1.3,2.8,.08,YELLOW,true);box(S.met,x-.06,Y+2.6,z,.092,.996,.7,.7,.06,PALE,true);box(S.met,x-.06,Y+3.75,z,.092,.996,.8,.7,.06,PALE,true)}
 // a post with an arm over the road: on the south side the blue sign in its yellow frame looks west, on the north side east
 for(const[a,b,g]of SIGNS){if(!here(a,b))continue;const x=a-X,z=b-Z,Y=y(a,b),q=[-g*.092*4.2,-g*4.2],f=-g;rod(S.met,[x,Y-.2,z],[x,Y+6.6,z],.11,STEEL);post(x,z,.16);rod(S.met,[x,Y+6.2,z],[x+q[0],Y+6.3,z+q[1]],.05,STEEL);const u=x+q[0]*.72,v=z+q[1]*.72;box(S.met,u,Y+5.65,v,.092,.996,1.15,1.15,.06,YELLOW,true);box(S.met,u+f*.05,Y+5.65,v,.092,.996,.85,.85,.05,BLUE,true);box(S.met,u+f*.09,Y+5.62,v,.092,.996,.4,.42,.04,PALE,true)}}
