// Zone almaly: Tole bi from Nauryzbai Batyr to Seifullin, both sides. Outlines, storeys and addresses: OpenStreetMap. Looks: KartaView drives 6349993 of 14 November 2022 (107-122), 4904905 of 24 March 2022 (136-153), 6204873 of October 2022 and 4812537 of March 2022
// at Seifullin, only looked at. Kerbs, pavements and roofs: Esri World Imagery, checked on the zebras of the map (under 1 m). The road is 20 m wide, the map had drawn 12.7; its middle lines are `redraw` in almaly.js.
// Tole bi 84: the shape of the portal after a printed description (pink plaster, paired eight-sided half columns, a high attic with three arches); from the road only its pink wall behind the trees was seen. Tole bi 86 stands 70 m back behind the park and is on no picture: storeys and year from the university's report. Format: README.md here.
import {PALE,WHITE,STEEL,DARK,walls,shops,unhang,PANE} from './opera-kit.js';
const L0=Math.hypot(278,25),U=[-278/L0,25/L0],N=[-U[1],U[0]],r2=v=>Math.round(v*100)/100;
/** a = metres along the street from Nauryzbai to the west, b = metres across, north is plus */
export const at=(a,b)=>[r2(-1371+a*U[0]+b*N[0]),r2(511+a*U[1]+b*N[1])];
const R=q=>q.map(p=>at(...p)),flat=q=>R(q).flat(),mix=(K,a)=>{let i=0;while(i+2<K.length&&K[i+1][0]<a)i++;const[p,q]=[K[i],K[i+1]],t=Math.max(0,Math.min(1,(a-p[0])/(q[0]-p[0])));return p[1]+(q[1]-p[1])*t};
/** kerbs and the edges of the northern pavement, [a, b] */
const KN=[[17,13.3],[55,14.4],[65,15.4],[75,15.9],[110,16.8],[124,17.4],[163,17.6],[169,16.4],[215,17.4],[262,18.45]],KS=[[17,-6.6],[45,-6],[73,-5.2],[110,-4.8],[130,-4.8],[150,-4.5],[165,-3.9],[200,-2.7],[215,-2.2],[228,-1.5],[236,-1.1],[262,-.9]],
 WN=[[17,17],[60,17.4],[75,17.9],[110,18.6],[124,19],[160,19.2],[212,20],[262,20.6]],WD=2.8;
const kn=a=>mix(KN,a),ks=a=>mix(KS,a),wn=a=>mix(WN,a),line=(K,f,a0,a1)=>[[a0,f(a0)],...K.filter(p=>p[0]>a0&&p[0]<a1),[a1,f(a1)]];
/** the carriageway with its rounded corners; at both ends it reaches under the asphalt of the cross streets */
export const roads=[R([[2.5,20.5],[3.8,20.5],[4.3,17.8],[5.8,15.4],[8.6,13.8],[12.5,13.25],...KN,[264.6,19],[266.7,20.8],[267.9,23.6],[268.3,27],[270,27],[270,-7.5],[268.3,-7.5],[267.4,-4.2],[265.4,-1.8],...KS.slice().reverse(),[12,-6.8],[8,-7.3],[5.2,-9],[4,-12],[3.6,-15],[2.5,-15]])];
/** no ditch between road and pavement on any picture: the strips of the map become lawn */
export const lawn=[R([[3,8],[3,21.4],[268,24],[268,11]]),R([[3,0],[120,0],[268,4],[268,-4.7],[200,-6],[150,-7],[3,-7]])];
const walk=(a0,a1)=>[...line(WN,wn,a0,a1),...line(WN,wn,a0,a1).reverse().map(([a,b])=>[a,b+WD])],verge=(a0,a1)=>[...line(KN,kn,a0,a1),...line(WN,wn,a0,a1).reverse().map(([a,b])=>[a,b+WD+.1])];
export const inlay=[[0,R(verge(17,262))],[2,R(walk(17,262))],
 // the corners, the court of the office house 73A
 [2,R([[3.9,20],[17,20],[17,13],[8,13]])],[2,R([[258,18.2],[258,23.4],[268,24.2],[268,19]])],[2,R([[127.6,21.7],[152,21.9],[151,39.3],[131,39.3],[127.6,36]])],
 // the square before the portal of number 84 and the walk to it; paving at the bus stop
 [2,R([[17,-6.4],[38,-6],[38,-17],[34.4,-17.4],[34.4,-33.4],[23.6,-33.6],[23.6,-17.6],[17,-17]])],[2,R([[220,-1],[245,0],[245,-5.6],[220,-6.2]])]];
/** shop doors: metres along the street, b of the wall, trade. The house stands higher to the west, so the steps grow from none to eight */
const SHOP73=[[21.4,31,11],[36.6,31.1,8],[76.3,31.3,4],[88.6,31.3,0],[97.7,31.4,13],[109.9,31.4,55]],SHOP472=[[204.5,51.8,12],[196,51.8,1],[168.5,51.7,24],[226,51.8,3],[218.5,51.8,30]];
export const fronts=[...SHOP73,...SHOP472].map(([a,b,k])=>[...at(a,b),k]);
const box4=(a0,a1,b0,b1)=>R([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);
/** straight edges instead of the wavy ones of the map before the house */
inlay.push([0,R([[16.9,27.1],[121.8,27.1],[121.8,31.4],[16.9,30.9]])]);
/** the walk along the house with its arms to every door and to the pavement is one ring: laid piece by piece the rings cut each other, and a seam close to the lawn gets a kerb of its own */
const ARMS=[[20.3,22.4],[75.2,77.3],[86.9,94.5],[96.4,99],[108.8,111]];
inlay.push([2,R([[13,23.6],...ARMS.flatMap(([a0,a1])=>{const b=wn((a0+a1)/2)+WD-.2;return[[a0,23.6],[a0,b],[a1,b],[a1,23.6]]}),[121.8,23.6],[121.8,27.1],...SHOP73.slice().reverse().flatMap(([a,b])=>[[a+1.9,27.1],[a+1.9,b-.05],[a-1.9,b-.05],[a-1.9,27.1]]),[13,27.1]])]);
/** the strip with the cars before 472 */
inlay.push([2,box4(162.9,209,44,51.65)],[2,box4(213.9,230.9,44,51.7)]);
/** the map leads a second drive across the court */
export const pave=[R([[141,21.8],[146.6,21.8],[147,31],[152,34.4],[151,38],[141,33]])];
export const clear=[R([[8,7],[8,20.4],[124,22.2],[262,23.8],[262,9]]),R([[39,-6.8],[39,-2],[262,2],[262,-4.4],[200,-5.6],[150,-6.9]]),R([[16,-6],[39,-5],[39,-18],[34.4,-18],[34.4,-34],[23.6,-34],[23.6,-18],[16,-18]]),R([[127,18],[152,18],[152,39],[131,39],[127,36]]),...SHOP73.map(([a,b])=>box4(a-2.6,a+2.6,20,b))];
const P=(lv,wall,o)=>({lv,kind:4,k:1,sd:.8,wall,...o}),STONE={lv:5,kind:4,k:10,sd:.7,wall:'#b3aea3',h:16.9,shape:0};
export const houses=[
 // the north side: yellow plaster of the fifties under a brown hipped roof, the cream office house with its narrow side to the street, five storeys of grey stone slabs in an L round the yard, with a passage
 [...at(70,38),P(4,'#e9c67e',{kind:3,h:14.2,shape:1,roof:'#7d5848'})],[...at(140,70),P(4,'#ead9ac',{h:13.6,shape:1,roof:'#c3c8c8'})],[...at(185,58),STONE],[...at(224,58),STONE],[...at(211,58),{...STONE,pass:true}],
 // the south side behind the park: two pink institutes under red tin, the long house of 1966
 [...at(28,-50),P(3,'#e0a19a',{h:12.4,shape:1,roof:'#a8423c'})],[...at(205,-50),P(3,'#d8a3b4',{h:12.4,shape:1,roof:'#a8423c'})],[...at(115,-100),{lv:4,kind:4,k:7,sd:.4,wall:'#cfc8b8',h:13.6,shape:0}]];
// ---- trees: rows behind the kerbs, an old elm that hangs over the lanes, shrubs before the yellow house, a clipped hedge behind the pavement further west
const h=(a,k)=>{const v=Math.sin(a*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)},FORMS=['street','elm','street','oak'],lampN=[26,58,90,122,171,203,235],lampS=[50,82,114,150,182,214,250],BOARD=[44,167],
 off=(a,L,d)=>L.every(v=>Math.abs(v-a)>d),row=(a0,a1,step,g,b,L)=>{const o=[];for(let a=a0;a<a1;a+=step){const q=a+(h(a,g)-.5)*2.4;if(h(a,g+1)<.06||!off(q,L,2.2))continue;const y=h(a,g+2)<.18;o.push([q,b(q),r2(y?5+h(a,g+3)*2:11.5+h(a,g+3)*5),y?'birch':FORMS[h(a,g+4)*4|0]])}return o};
const TREES=[...row(19,114,6.6,1,a=>kn(a)+1.15,[...lampN,...BOARD]),[116.5,18.3,18.5,'street'],[121,18.5,17,'elm'],...row(173,210,7.8,11,a=>kn(a)+1.4,lampN),...row(218,250,8.2,21,a=>kn(a)+1.4,lampN),
 ...row(44,92,7.8,31,a=>ks(a)-.8,lampS),[96,-5.9,19.5,'elm'],...row(104,129,7.8,41,a=>ks(a)-.9,lampS),...row(149,222,8,51,a=>ks(a)-.95,lampS),[247,-1.9,14,'elm'],[257,-1.9,13,'street']];
const LINKS=[21.4,38.5,52,76.3,83.5,88.5,91.5,97.7,109.9],DOORS=SHOP73.map(p=>p[0]),SHRUBS=[];for(let a=19;a<121;a+=2.1)for(const e of[0,1]){const q=a+h(a,60+e)*1.4;if(h(a,62+e)<.4||!off(q,LINKS,2.9)||e&&!off(q,DOORS,3.7))continue;SHRUBS.push([q,(e?27.9:22.3)+h(a,64+e)*1.5,r2(1.2+h(a,66+e)*1.4),4])}
const HEDGE=[];for(let a=167;a<260;a+=1.15)if(Math.abs(a-213.6)>3.6&&off(a,[182.5,195],1.9)&&/* a tree of the map stands in the hedge */off(a,[236.34],.7))HEDGE.push([a,wn(a)+WD+.75,.95,4]);
export const trees=[...TREES,...SHRUBS,...HEDGE].map(([a,b,t,k])=>[...at(a,b),t,k]);
const south=Math.atan2(-N[1],-N[0]);
export const lamps=[...lampN.map(a=>[...at(a,kn(a)+.7),south,1]),...lampS.map(a=>[...at(a,ks(a)-.75),south+Math.PI,1])];
export const boards=BOARD.map((a,i)=>[...at(a,kn(a)+1.5),265,i?2:6,1]);
/** lights and blue signs over the lanes to the west, before Seifullin */
export const masts=[[...at(258.5,19.5),265,9]];
const north=[N[0],N[1]];
export const cars=[...[132,134.9,137.8,146.2,149].map(a=>[...at(a,27.4),...north]),...[164.8,171.4,179,186.6,189.3,192,199.6,207.2,222.4,229.6].map(a=>[...at(a,48.4),...north])];
const pt=(p,a,b)=>[...at(...p),...at(...a),...at(...b)];
/** walls that carry something: a point in the house, then the wall from left to right as seen from the street */
const WALL={y73:pt([70,38],[124.1,31.5],[16.8,31]),y73e:pt([70,38],[16.8,31],[16.8,44.5]),a73:pt([140,70],[149.4,39],[130.9,39.4]),s472:pt([185,58],[209,51.8],[163,51.7]),s472w:pt([224,58],[231,51.8],[213.8,51.8]),p84:pt([28,-50],[22.6,-33.8],[35.4,-33.6]),w84:pt([28,-50],[73.5,-42.2],[87.4,-41.9]),
 c88:pt([205,-50],[195.6,-32.3],[213.3,-31.9]),e88:pt([205,-50],[161.2,-27.8],[168.9,-27.6]),f88:pt([205,-50],[239.9,-28.8],[247.4,-28.6]),s88:pt([205,-50],[161.8,-56.1],[161.2,-27.8])};
const TEAL=[.03,.2,.17],NAVY=[.03,.05,.22],WINE=[.22,.03,.05],ORANGE=[.5,.17,.03];
/** shops, see opera-kit.js: wall, from, to, height, depth of the cover. No names on the signs */
const strips=[['y73',99.5,107,3.5,0,TEAL],['y73e',.5,6,3.5,1,TEAL],['y73',85.4,89.6,3.5,0,ORANGE],['y73',45.2,50.4,3.5,0,TEAL],['y73',24.3,28.5,3.5,0,WINE],['y73',12.3,16.1,3.5,0,WINE],
 ['a73',.3,18.2,3.95,0,NAVY,NAVY,NAVY],['s472',1.5,45,3.7,0,DARK,WINE,TEAL,DARK,NAVY,WINE,DARK],['s472',12,19,3.2,1.2,WINE],['s472w',1,16.5,3.7,0,DARK,ORANGE]];
const BLUE=[.03,.17,.42],YELLOW=[.62,.4,.04],CREAM=[.62,.52,.33],LILAC=[.7,.66,.66];
export function draw(kit){const{S,X,Z,T,here,y,box,rod}=kit,{wall}=walls(kit,WALL),post=(x,z,r)=>(T.posts??=[]).push({x,z,r,k:'post'});shops(kit,wall,strips);
 /** half a ring over the middle u,h on a wall */
 const arch=(W,u,h,r,w,o,c)=>{const p=(k,q)=>W.at(u+Math.cos(k)*q,h+Math.sin(k)*q,o);for(let j=0;j<8;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8;S.trim.quad(p(a,r),p(a,r+w),p(b,r+w),p(b,r),[W.nx,0,W.nz],null,c)}},
  disc=(W,u,h,r,o,c)=>{const p=(k,q)=>W.at(u+Math.cos(k)*q,h+Math.sin(k)*q,o);for(let j=0;j<8;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8;S.trim.quad(p(a,0),p(a,r),p(b,r),p(b,0),[W.nx,0,W.nz],null,c)}};
 /** a tall window: panes in the blue of the sky that get lighter upwards, pale curtains behind some of them */
 const glaze=(W,u,w,h0,h1,n,m,o)=>{const q=(a,b,g0,g1,c)=>S.gl.quad(W.at(a,g0,o),W.at(b,g0,o),W.at(b,g1,o),W.at(a,g1,o),[W.nx,0,W.nz],PANE,c);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=u-w/2+w*i/n,b=a+w/n,g=h0+(h1-h0)*j/m,t=g+(h1-h0)/m,k=(.8+.6*j/m)*(.85+.3*h(u*3+i,j+90)),v=h(u*7+i,91)<.62?.3+.35*h(u+i,92):0,e=i<n/2?a+(b-a)*v:b-(b-a)*v,c=[.03*k,.052*k,.085*k],d=[.36,.35,.34];if(!v)q(a,b,g,t,c);else if(i<n/2){q(a,e,g,t,d);q(e,b,g,t,c)}else{q(a,e,g,t,c);q(e,b,g,t,d)}}},
  head=(W,u,g,r,o)=>{const p=(k,q)=>W.at(u+Math.cos(k)*q,g+Math.sin(k)*q,o);for(let j=0;j<8;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8,k=1.35+.2*h(u,j+93);S.gl.quad(p(a,0),p(a,r),p(b,r),p(b,0),[W.nx,0,W.nz],PANE,[.03*k,.052*k,.085*k])}},
  /** the thickness of an arch: its inner and outer edge from the wall to the front */
  rim=(W,u,g,r,w,o0,o1,c)=>{const p=(k,q,o)=>W.at(u+Math.cos(k)*q,g+Math.sin(k)*q,o),tx=W.nz,tz=-W.nx;for(let j=0;j<8;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8,m=(a+b)/2,N=s=>[tx*Math.cos(m)*s,Math.sin(m)*s,tz*Math.cos(m)*s];S.trim.quad(p(a,r+w,o1),p(a,r+w,o0),p(b,r+w,o0),p(b,r+w,o1),N(1),null,c);S.trim.quad(p(a,r,o0),p(a,r,o1),p(b,r,o1),p(b,r,o0),N(-1),null,c)}};
 // ---- 73: a white belt over the ground floor and a cornice, white balconies on the two upper floors
 {const W=wall('y73');if(W){W.B(S.trim,W.L/2,4.2,.1,W.L,.22,.2,WHITE);W.B(S.trim,W.L/2,13.75,.3,W.L+.6,.5,.6,WHITE);const n=Math.floor((W.L-.9)/3),bw=(W.L-.9)/n;for(const k of[3,9,14,20,26,31])for(const l of[2,3]){const u=.45+(k+.5)*bw,v=.6+l*3.3;W.B(S.trim,u,v,.5,2.7,.18,1,WHITE);W.B(S.trim,u,v+1,.94,2.7,.12,.14,WHITE);for(let i=0;i<=7;i++)W.B(S.trim,u-1.28+i*2.56/7,v+.52,.94,i%7?.12:.2,.9,.12,WHITE)}}
  const E=wall('y73e');if(E){E.B(S.trim,E.L/2,4.2,.1,E.L,.22,.2,WHITE);E.B(S.trim,E.L/2,13.75,.3,E.L+.6,.5,.6,WHITE)}
  // the dark roof over the grocer's door hangs on two rods; its underside is a pale sheet with two lamps
  if(W){const u=35.5;W.B(S.met,u,3.95,.85,5.2,.22,1.6,[.13,.135,.14]);W.B(S.trim,u,3.82,.85,5,.04,1.45,[.5,.49,.46]);for(const e of[-1,1]){W.B(S.trim,u+e*1.3,3.79,.85,.5,.03,.22,WHITE);rod(S.met,W.at(u+e*2.3,4.05,1.5),W.at(u+e*2.3,5.3,.05),.025,STEEL)}}}
 // ---- 73A: tall windows with round heads through three storeys, a portico of pale columns under the blue signs
 {const W=wall('a73');if(W){unhang(kit,W,[[W.L/2,8.5,W.L,10]]);W.B(S.trim,W.L/2,8.75,.05,W.L,9.1,.1,CREAM);W.B(S.trim,W.L/2,13.3,.3,W.L+.5,.45,.6,WHITE);
  for(const u of[3.4,W.L/2,W.L-3.4]){const w=u===W.L/2?3:1.9;glaze(W,u,w,4.9,11.5,2,4,.12);head(W,u,11.5,w/2,.12);rim(W,u,11.5,w/2,.28,.1,.3,WHITE);arch(W,u,11.5,w/2,.28,.3,WHITE);
   for(const e of[-1,1])W.B(S.trim,u+e*(w/2+.14),8.2,.2,.28,6.6,.2,WHITE);W.B(S.trim,u,4.82,.24,w+.7,.16,.3,WHITE);W.B(S.met,u,8.9,.15,.1,8,.08,STEEL);for(let j=1;j<5;j++)W.B(S.met,u,4.9+j*1.65,.15,w,.12,.08,STEEL)}
  for(const u of[6.3,8.2,10.3,12.2]){const p=W.at(u,0,1.5);W.B(S.trim,u,1.7,1.5,.42,4,.42,PALE);post(p[0],p[2],.3)}W.B(S.trim,W.L/2,3.75,.9,7,.3,1.8,PALE)}}
 // ---- 472: a parapet of pale slabs
 for(const n of['s472','s472w']){const W=wall(n);if(W)W.B(S.trim,W.L/2,16.7,.08,W.L,.6,.18,[.5,.49,.45])}
 // ---- 84: the portal on the corner wing: paired half columns, three arches in the high attic, dark doors in a niche
 {const W=wall('p84');if(W){const m=W.L/2,top=12.4;unhang(kit,W,[[m,6,W.L,12]]);W.B(S.trim,m,top+1.9,-2.4,W.L+.1,3.8,5,[.62,.3,.27]);W.B(S.trim,m,top+3.9,-2.3,W.L+.7,.3,5.5,WHITE);W.B(S.trim,m,top,.3,W.L+.5,.4,.7,WHITE);W.B(S.trim,m,5.6,.06,W.L,11.4,.12,[.62,.3,.27]);
  for(const e of[-1,0,1]){const u=m+e*3.5;glaze(W,u,2.5,3.1,8.3,2,3,.17);W.B(S.met,u,1.6,.16,2.5,3,.1,[.13,.085,.05]);W.B(S.met,u,1.6,.22,.05,2.9,.04,[.05,.035,.025]);for(const v of[3.1,6])W.B(S.trim,u,v,.24,2.5,.14,.1,LILAC);arch(W,u,top+.75,1.25,.3,.16,WHITE);disc(W,u,top+1.35,.5,.16,LILAC)}
  for(const u of[.45,1.15,m-2.1,m-1.45,m+1.45,m+2.1,W.L-1.15,W.L-.45]){W.B(S.trim,u,5.6,.32,.46,11,.5,WHITE);W.B(S.trim,u,11.35,.36,.7,.5,.66,WHITE)}{/* a landing before the doors and a flight of steps down to the square, two rails */
   const c=[.4,.39,.37],w=10.4,q=W.at(m,0,4),gr=y(q[0]+X,q[2]+Z)-q[1],k=Math.max(1,Math.ceil((.3-gr)/.155)),e=(.3-gr)/k,o=i=>2+i*.33;W.B(S.trim,m,(.3+gr-.3)/2,1,w,.3-gr+.3,2,c);
   for(let i=1;i<k;i++){const t=.3-i*e;W.B(S.trim,m,(t+gr-.3)/2,o(i)-.165,w,t-gr+.3,.33,c.map(v=>v*(i%2?.96:1)))}
   const f=o(k-1);for(const u of[-1.75,1.75]){const a=W.at(m+u,1.2,1.9),b=W.at(m+u,gr+.95+e,f-.15);rod(S.met,a,b,.025,STEEL);rod(S.met,W.at(m+u,.2,1.9),a,.025,STEEL);rod(S.met,W.at(m+u,gr,f-.15),b,.025,STEEL)}
   for(let u=-4.8;u<=4.8;u+=.96){const a=W.at(m+u,0,f-.5);post(a[0],a[2],.5)}for(let v=.5;v<f-.6;v+=.9)for(const u of[-4.7,4.7]){const a=W.at(m+u,0,v);post(a[0],a[2],.5)}}}
  const V=wall('w84');if(V){V.B(S.trim,V.L/2,12.2,.25,V.L+.4,.4,.5,WHITE);for(const u of[.4,1.1,V.L-1.1,V.L-.4])V.B(S.trim,u,5.8,.25,.44,11.6,.4,WHITE)}}
 // ---- 88: white pilasters on the middle block and at the corners of both wings
 for(const[n,c]of[['c88',[.35,3.8,7,10.7,13.9,17.4]],['e88',[.35,7.3]],['f88',[.35,7.2]],['s88',[.35,7,14,21,27.9]]]){const W=wall(n);if(!W)continue;W.B(S.trim,W.L/2,12.2,.25,W.L+.4,.4,.5,WHITE);for(const u of c)W.B(S.trim,Math.min(u,W.L-.35),6,.14,.6,12,.24,WHITE)}
 // ---- the frame over Nauryzbai at the corner: blue columns on a yellow foot, a lattice of steel, a no-entry sign
 {const a=at(6.6,19),b=at(-13.5,19),l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l;for(const p of[a,b])if(here(...p)){const Y=y(...p),x=p[0]-X,z=p[1]-Z;box(S.met,x,Y+1.15,z,tx,tz,.62,2.7,.62,YELLOW);box(S.met,x,Y+4.8,z,tx,tz,.6,4.7,.6,BLUE);post(x,z,.45)}
  if(here(...a)){const Y=Math.max(y(...a),y(...b))+7.1,q=(u,h,o)=>[a[0]-X+tx*u-tz*o,Y+h,a[1]-Z+tz*u+tx*o];for(const h of[0,.9])for(const o of[-.35,.35])rod(S.met,q(0,h,o),q(l,h,o),.05,STEEL);const n=14;for(let i=0;i<n;i++)for(const o of[-.35,.35])rod(S.met,q(i*l/n,i%2?.9:0,o),q((i+1)*l/n,i%2?0:.9,o),.03,STEEL);
   for(const o of[-.45,.45]){box(S.met,...q(l*.42,.45,o),tx,tz,1,1,.06,[.5,.02,.02],true);box(S.met,...q(l*.42,.45,o*1.12),tx,tz,.7,.2,.05,WHITE,true)}}}
 // ---- the mast behind the crossing: lights for both ways, boards with arrows that look at the traffic to the east
 {const p=at(15.5,14.7);if(here(...p)){const Y=y(...p),q=(b,h,o=0)=>{const w=at(15.5+o,14.7-b);return[w[0]-X,Y+h,w[1]-Z]};post(p[0]-X,p[1]-Z,.18);rod(S.met,q(0,-.2),q(0,7.3),.13,PALE);for(const h of[6.3,6.9])rod(S.met,q(0,h),q(17,h),.055,STEEL);for(let i=0;i<12;i++)rod(S.met,q(i*17/12,i%2?6.9:6.3),q((i+1)*17/12,i%2?6.3:6.9),.025,STEEL);
   const B=(b,h,o,w,v,c)=>box(S.met,...q(b,h,o),N[0],N[1],w,v,.06,c,true);for(const b of[8.2,16.6]){B(b,6.2,.12,.36,1.05,DARK);B(b,6.2,-.12,.36,1.05,DARK)}for(const b of[11,14]){B(b,6.6,.12,2.4,1,BLUE);B(b,6.6,-.02,2.4,1,[.2,.205,.21]);for(const e of[-.7,0,.7]){B(b+e,6.5,.17,.11,.55,WHITE)}}}}
 // ---- a yellow board that warns of blind walkers, as lines without words
 {const p=at(252,kn(252)+1);if(here(...p)){const Y=y(...p),q=(b,h,o=0)=>{const w=at(252+o,kn(252)+1+b);return[w[0]-X,Y+h,w[1]-Z]};post(p[0]-X,p[1]-Z,.12);rod(S.met,q(0,-.2),q(0,4.6),.05,STEEL);box(S.met,...q(0,3.4,-.05),N[0],N[1],1.25,2.3,.06,[.75,.42,.02],true);[[1,1],[.72,.7],[.44,.85],[-.3,.8],[-.58,.95],[-.86,.65]].forEach(([v,w])=>box(S.met,...q(0,3.4+v*.95,-.1),N[0],N[1],w,.13,.04,DARK,true));box(S.met,...q(0,3.45,-.1),N[0],N[1],.7,.3,.04,DARK,true)}}}
