// Zone opera: Kabanbai Batyr street from Nazarbayev east to Kunaev, the continuation of opera-kabanbai.js. Outlines, storeys and addresses come from OpenStreetMap, looks from street photographs (KartaView drive 6350153 of November 2022)
// that were only looked at. The house with the tower, Nazarbayev 128, is being restored since 2026; how it looks now was not found. Format: README.md here.
import {P,S as SH} from './kit.js';import {PALE,WHITE,STEEL,DARK,CREAM,walls,dressed,shops,trolley} from './opera-kit.js';
const H=(lv,h,wall,roof,o)=>({lv,kind:3,k:1,sd:.8,wall,h,shape:1,roof,...o}),YELLOW='#ecd592';
export const houses=[
 // the south side: the tower and its two wings, yellow over an apricot ground floor, then the long house of shell limestone with shops
 [-441,1010,H(5,17.6,YELLOW,'#b0b0b0',{shape:0})],[-442,1046,H(4,14.4,YELLOW,'#8d8b86')],[-407,1003,H(4,14.4,YELLOW,'#8d8b86')],[-215,988,SH(4,'#a39888',{h:14,shape:1,roof:'#8b8a86'})],
 // the north side: beige plaster with white balconies behind a dark row of shops, old houses with dark eaves and an arcade, plain plaster
 [-443,951,P(4,'#dccba0',.5,{h:13.7,shape:0})],[-376,950,H(4,13.7,'#d8cba8','#5a5652')],[-360,932,H(4,13.7,'#d8cba8','#5a5652')],[-305,943,H(4,14,'#d9d0b4','#8f8d88',{shape:2})]];
/** the verges are planted anew below, by the pictures */
export const clear=[[[-400.5,973.3],[-346.6,969],[-347.6,958.8],[-401.3,963]],
 [[-399.5,986.6],[-345.4,982.4],[-344.4,992.6],[-398.7,996.9]],
 [[-314.7,965.8],[-252.6,959.7],[-253.4,949.5],[-315.8,955.5]],
 [[-313.3,979.1],[-251.4,973.1],[-250.6,983.3],[-312.2,989.3]],
 [[-245.6,959.1],[-208.6,955.9],[-209.6,945.6],[-246.5,948.9]],
 [[-244.4,972.5],[-207.4,969.2],[-206.4,979.4],[-243.5,982.7]]];
const e='elm',o='oak',s='street',w='birch';
/** old elms along the kerbs, low willows at the corner of Nazarbayev, small clipped trees before the yellow wing. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off. Kind 3 is a spruce */
export const trees=[
 [-459.8,972.6,5,e],[-456.3,971.7,5.5,e],[-451.3,971.2,5,e],[-446.9,995.9,16,s],[-440.9,995.6,5,e],[-424,994.1,4.6,e],[-417.1,993.5,6.5,w],[-407,993,6,w],[-404,967,17,s],[-399,992.4,4.6,e],[-397,966.4,18,s],[-389,966.1,17,e],
 [-387,991.5,4.8,e],[-379.1,990.4,4.8,e],[-377,965.1,16,s],[-372.1,990.1,17,s],[-367,964.1,17,e],[-353.1,963,16,s],[-349.8,984.6,19,s],[-312.9,963.6,16.5,e],[-311.1,980.9,20,s],[-305.9,963.1,14.3,o],[-302.3,957.6,13.7,e],[-297.3,958,13,w],
 [-293.2,961.5,16.9,o],[-292.3,978.9,18.4,e],[-286.7,961.1,13.3,e],[-277.8,960,15.3,e],[-274.5,977,18.8,e],[-270.6,959.6,16,e],[-268.1,976.5,18.2,s],[-266.8,954.4,11.3,o],[-262.8,958.9,15.9,o],[-259.2,953.7,13.9,e],[-258.5,975.5,19.6,s],[-255.9,958,16.4,s],
 [-252.9,974.9,16.5,s],[-243.7,953.1,11.7,e],[-240.2,973.9,20.1,s],[-236.7,956.5,14.6,e],[-229.2,955.6,14.2,o],[-227.3,972.8,5,3],[-226.4,950.8,11.8,e],[-222.2,955,15.7,o],[-221.3,972.2,21,s],[-218.8,949.9,10.7,o],[-216.7,954.6,15.2,o]];
/** lamp posts: x, z, side of the street, metres from the axis. Each carries a bracket with the trolley wires, see draw */
const POSTS=[
 [-448.7,976.7,-1,-7.2],[-422.6,974.6,-1,-7],[-388.5,972,-1,-7],[-357.5,969.6,-1,-7],[-295.8,963.4,-1,-7],[-264.6,960.2,-1,-7.2],[-233.6,957.8,-1,-7],[-449.2,992.8,1,8.8],[-419,993.7,1,12.3],[-385.1,990.8,1,12],[-357.1,988.7,1,12],[-314.2,979.5,1,7],[-294.2,977.3,1,7],
 [-263.4,974.4,1,7],[-232.4,971.7,1,7]];
export const lamps=POSTS.map(([x,z,g])=>[x,z,g<0?Math.PI/2-.092:-Math.PI/2-.092,1]);
/** boards stand on both sides and look at the traffic to the east */
export const boards=[
 [-451.8,996.5,84,5,1],[-372.7,969,84,7,1],[-347.8,962,84,1,1]];
/** frames over the road before and behind the crossing with Kunaev: the north post, the south post */
const FRAMES=[[[-212.7,955.5],[-211.4,970]],[[-179.1,949.7],[-176.9,968.2]]];
/** walls that carry something: a point in the house, then the wall from left to right as seen from the street */
const WALL={wing:[-407,1003,-348,991.3,-441.9,999.7],west:[-442,1046,-450.9,1011.3,-447.1,1059.4],tower:[-441,1010,-444.2,1004,-447.6,1008],towerW:[-441,1010,-447.6,1008,-447.1,1012.8],long:[-215,988,-207.6,979.1,-310.5,988.9],beige:[-443,951,-451.1,965.8,-413.4,962.5],plain:[-305,943,-296.1,949.9,-251.4,945.9],plainW:[-305,943,-311.3,951.3,-298.4,950.1]};
const APRICOT=[.56,.33,.2],GREY=[.2,.205,.21],RED=[.4,.02,.02],BLUE=[.02,.14,.4],stone=[['wing',APRICOT,GREY],['west',APRICOT,GREY]];
/** shops, see opera-kit.js. No names on the signs */
const strips=[['long',91,101,3.9,0,PALE,PALE],['long',82.5,88.5,3.7,0,[.03,.06,.22]],['long',68.5,73.5,3.7,0,[.55,.19,.23]],['long',62.5,67.5,3.6,0,DARK],['long',44.5,58.5,3.6,0,[.02,.025,.07],DARK,DARK],['beige',1,30,3.6,-2,DARK,DARK,DARK],['plainW',.6,12.3,3.8,0,DARK,DARK],['plain',.6,14,3.9,-1.4,DARK,DARK]];
export function draw(kit){const{S,X,Z,T,here,y,box,rod}=kit,{wall}=walls(kit,WALL);dressed(kit,wall,stone);shops(kit,wall,strips);
 for(const g of[-1,1])trolley(kit,POSTS.filter(p=>p[2]===g),g*.092,-g*.9958);
 // white balconies one over another on the tower
 for(const n of['tower','towerW']){const W=wall(n);if(!W)continue;for(let l=1;l<5;l++){const h=.6+l*3.24;W.B(S.trim,W.L/2,h,.5,W.L-.5,.2,1.1,WHITE);W.B(S.trim,W.L/2,h+1.05,.98,W.L-.5,.14,.16,WHITE);for(let i=0;i<=8;i++)W.B(S.trim,.4+i*(W.L-.8)/8,h+.55,.98,i%8?.13:.26,.95,.14,WHITE)}}
 // two porches of pale stone on the yellow wing and the tall arch of the passage to the yard between them, drawn as a dark opening
 {const W=wall('wing');if(W){W.B(S.met,42,2.4,.14,3.6,5,.1,DARK);const p=(a,r)=>W.at(42+Math.cos(a)*r,4.9+Math.sin(a)*r,.19);for(let j=0;j<10;j++){const a=j*Math.PI/10,b=(j+1)*Math.PI/10;S.met.quad(p(a,0),p(a,1.8),p(b,1.8),p(b,0),[W.nx,0,W.nz],null,DARK);S.trim.quad(p(a,1.8),p(a,2.1),p(b,2.1),p(b,1.8),[W.nx,0,W.nz],null,WHITE)}for(const e of[-1.95,1.95])W.B(S.trim,42+e,2.4,.14,.3,5,.16,WHITE)}if(W)for(const u of[33,68]){W.B(S.trim,u,4.5,1.15,7.4,.9,2.3,CREAM);W.B(S.trim,u,5.05,1.2,7.8,.22,2.6,PALE);for(const e of[-3.2,3.2]){W.B(S.trim,u+e,1.7,1.9,.5,5,.5,CREAM);const p=W.at(u+e,0,1.9);(T.posts??=[]).push({x:p[0],z:p[2],r:.32,k:'post'})}}}
 // ---- blue posts and a lattice over the road with lights and blue signs
 FRAMES.forEach(([a,b],k)=>{for(const p of[a,b])if(here(...p)){const x=p[0]-X,z=p[1]-Z,Y=y(...p);box(S.met,x,Y+3.6,z,1,0,.36,7.8,.36,BLUE,true);(T.posts??=[]).push({x,z,r:.26,k:'post'})}
  if(!here(...a))return;const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,Y=Math.max(y(...a),y((a[0]+b[0])/2,(a[1]+b[1])/2))+6.5,at=(u,h,q=0)=>[a[0]-X+tx*u-tz*q,Y+h,a[1]-Z+tz*u+tx*q];
  for(const h of[0,.8])for(const q of[-.3,.3])rod(S.met,at(0,h,q),at(L,h,q),.05,STEEL);const n=Math.round(L/1.3);for(let i=0;i<n;i++)for(const q of[-.3,.3])rod(S.met,at(i*L/n,i%2?.8:0,q),at((i+1)*L/n,i%2?0:.8,q),.03,STEEL);
  const B=(u,h,l,hh,c,q=.42)=>box(S.met,...at(u,h,q),tx,tz,l,hh,.1,c,true);if(!k){B(L*.42,.4,1.9,1.25,BLUE);B(L*.78,.4,1.9,1.25,BLUE);for(const e of[.42,.78])for(const d of[-.45,.45]){B(L*e+d,.25,.12,.7,PALE,.49);kit.tip(S.met,...at(L*e+d,.58,.54),-tz,tx,PALE)}}else B(L*.5,.4,1.6,1,GREY);B(L*.6,.2,.4,1.15,DARK);B(L*.6,.55,.24,.24,RED,.5)})}
