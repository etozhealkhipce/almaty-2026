// Zone opera: Abai avenue, the NORTH side only, from Zheltoksan east to Nazarbayev avenue, 570 m. Outlines and addresses come from OpenStreetMap; looks come from pictures that were only looked at: the KartaView drives 6312985 (November 2022), 6211417 (October 2022) and
// 6046249 (September 2022), the theatre on Commons (2007), Wikipedia (2009) and dstools.ru (October 2026), the archive at number 39 on edu-kz.com (no date). Numbers 35, 37 and 47 are on the list of fronts renewed in 2026 and stay as they are; Zheltoksan 168 was still being renewed in November 2026 and has the look of 2022; east of Nazarbayev avenue only one free house of five has a picture.
// The crossings of Baiseitova and Nazarbayev are left to the zone republic. Format: README.md here.
import {PALE,walls,trolley} from './opera-kit.js';
export const houses=[
 // the theatre: a closed white box over a glazed ground floor; the archive of grey-brown plaster; the white house at the corner of Zheltoksan
 [-739,1727,{lv:1,kind:4,k:4,sd:.5,wall:'#e6e6e2',h:11.4,shape:0}],[-611,1772,{lv:4,kind:4,k:0,sd:.5,wall:'#827c6c',h:15.4,shape:1,roof:'#6a6660'}],[-943,1791,{lv:4,kind:4,k:0,sd:.5,wall:'#e4dfd2',h:13.8,shape:1,roof:'#5f5b57'}]];
/** the verges and the lawn between the walks are planted anew below, by the pictures */
export const clear=[[[-947.6,1842.1],[-894.6,1837.1],[-841.6,1832.2],[-843.6,1810.5],[-896.6,1815.4],[-949.7,1820.4]],
 [[-799.6,1828.3],[-761.3,1824.7],[-723,1821.1],[-684.6,1817.5],[-687.2,1790.3],[-725.5,1793.9],[-763.9,1797.5],[-802.1,1801.1]],
 [[-684.6,1817.5],[-640.3,1813.3],[-595.9,1809.2],[-551.6,1805.3],[-507.4,1800.8],[-463,1796.2],[-418.7,1791.6],[-421,1769.4],[-465.3,1774],[-509.7,1778.7],[-553.6,1783],[-597.9,1787],[-642.4,1791.1],[-686.7,1795.3]]];
const e='elm',o='oak',s='street';
/** four rows between the kerb and the houses: old leaning elms on the verge, then the row between the walks, then the lawn. Dark spruces before the west half of the theatre. Every place was tried on the ground of the tile: not on a road, a path, in a ditch or a wall. Rows and kinds follow the pictures, a single trunk is a few metres off */
export const trees=[
 [-948,1825.2,13.7,e],[-945.7,1830.6,15.3,s],[-939.4,1835.1,15.2,s],[-935.9,1824,15.6,s],[-930.3,1834.2,17.9,e],[-926.6,1823.5,13.2,e],[-922.1,1833,17.3,s],[-917.8,1821.8,15.5,s],[-916.9,1828.2,14,e],[-911.8,1832.5,15.7,e],[-908.5,1822.2,13.5,s],[-906.6,1831.5,19.7,o],
 [-906.5,1826.6,16.2,e],[-901.7,1820.8,15.6,e],[-900.2,1826.1,14.7,s],[-894.7,1830.8,19.8,o],[-891.7,1826.1,18.5,s],[-891.7,1819.7,13.7,e],[-886.4,1829.6,19.7,o],[-885.6,1824.6,15,s],[-876.9,1823.9,17.8,e],[-874.9,1818.6,14.1,e],[-868.5,1828.1,17.1,s],[-866.4,1817.4,15.1,e],
 [-857.6,1822.7,14.4,s],[-854.6,1816.3,15.9,s],[-848.2,1815.4,13.6,s],[-845.3,1821.2,17.6,s],[-844.9,1826.4,17.7,o],[-797.7,1821.2,16.8,o],[-793.3,1816,18.5,o],[-791.7,1808.7,14.4,o],[-783.8,1819.8,17.5,s],[-781.9,1808.8,14.2,o],[-777.8,1776.8,12,3],[-774.9,1770.5,13,3],
 [-774.3,1819.4,18.7,s],[-773.9,1814.5,14.8,o],[-769.7,1771.5,12,3],[-767.2,1818.7,19.5,o],[-764.9,1768.5,11,3],[-761.8,1813.2,15.6,s],[-760.7,1807.7,16.7,e],[-759.8,1770,9,3],[-756.1,1817.8,16.6,o],[-754.9,1768.6,6,3],[-752.8,1812.6,18.9,o],[-752.4,1804.4,15,o],
 [-749.5,1816.7,19.7,e],[-743.6,1811.6,15,o],[-741.4,1816,19.5,o],[-737.5,1810.9,18.7,o],[-733.3,1815,18.9,s],[-732,1804.7,16.2,s],[-725.5,1809.7,15.3,o],[-722.4,1770.8,13,3],[-721.5,1814.4,18.3,s],[-718.2,1803.5,15.1,s],[-713.9,1813.4,20,s],[-712,1803,15.2,o],
 [-710.8,1808.4,18.9,o],[-704.6,1808,18.9,e],[-699.1,1812.4,20,o],[-693.7,1806.4,14.7,o],[-690.9,1811,16.6,s],[-689.4,1799.1,15.5,e],[-679.8,1809.9,17.9,s],[-673.4,1810,16.5,e],[-663.1,1808.5,20,s],[-653.2,1808,19.4,s],[-649.7,1802.5,14.2,e],[-645.9,1794.1,13.7,e],
 [-644.7,1806.7,19.2,e],[-637.8,1806.5,15.8,e],[-633,1793,15.7,e],[-628.9,1805.6,17.3,e],[-625.9,1792.5,12.8,s],[-622.6,1800.5,17.9,s],[-619.5,1805.2,16.7,s],[-618.6,1792.1,12.8,s],[-612.8,1804.6,18.3,e],[-603,1800.6,18.4,s],[-600.1,1790.6,12.3,e],[-597,1803.2,17.1,e],
 [-591.4,1790.1,15.3,s],[-591.1,1797.6,14.6,e],[-588,1802.4,15.6,o],[-583.5,1796.7,16.6,e],[-582.7,1789.3,13.5,e],[-576.2,1796,14.2,e],[-568.4,1795.5,17.4,s],[-568.3,1800.4,16.9,e],[-563,1800.2,19.5,o],[-561.4,1787.5,15.5,s],[-559.7,1794.5,17.8,s],[-554.4,1799.4,19.2,o],
 [-553.1,1786.9,16.7,e],[-545.1,1793.1,16.5,e],[-543.8,1785.5,12.6,s],[-543.7,1798.4,17.8,o],[-535.6,1797.6,18.5,o],[-533.8,1783,12.9,e],[-529.2,1797,17.7,e],[-528.8,1792,17.7,s],[-527.6,1783.1,17,e],[-519.2,1783.6,15.1,s],[-517.6,1792.6,19.9,s],[-512.7,1791.9,17.5,o],
 [-507,1782.6,15.6,s],[-500.4,1791,18.7,o],[-500,1781.7,12.4,s],[-493.3,1790.5,18.3,s],[-491.4,1780.9,12.9,s],[-484.8,1789.6,19.7,e],[-482.5,1779.9,12.4,s],[-480.7,1786.9,14.3,s],[-476.1,1789,17.8,s],[-472.5,1778.9,14.3,e],[-467.7,1788.1,19.5,s],[-462.9,1784.5,15.9,e],
 [-457.3,1787.5,15.4,o],[-456.7,1777.3,13.9,s],[-451.2,1787.1,17.6,o],[-446.5,1782.8,16.7,o],[-443.4,1776.6,15,s],[-442.7,1786,15.5,o],[-438.4,1782.8,15.6,o],[-436,1775.6,15.4,s],[-433.8,1785.6,19.4,e],[-430,1781.9,16.2,s],[-427,1775.1,15.2,s],[-423.5,1784.5,16.2,e]].filter(([x,z])=>{const b=1854-(x+818)*.0916-z;return x>-820||b<28.4||b>33.6});/* west of Abylai Khan the walk is one broad strip there: abaya-04.js */
/** lamp posts of the north kerb, they carry the wires of the trolley buses: x, z, side, metres from the axis of the carriageway */
const POSTS=[
 [-940.8,1839.3,-1,8.8],[-913.6,1838.7,-1,6.9],[-882.8,1834.2,-1,8.6],[-851.8,1831.6,-1,8.3],[-789.6,1827.2,-1,6.9],[-758.7,1824.3,-1,6.9],[-727.8,1819.7,-1,8.6],[-696.8,1816.7,-1,8.6],[-665.7,1815.2,-1,7.2],[-634.7,1812.3,-1,7.2],[-603.6,1809.7,-1,6.9],[-572.7,1805.5,-1,8.3],[-541.6,1804.2,-1,6.9],
 [-510.7,1800.7,-1,7.2],[-479.7,1797.8,-1,6.9],[-448.7,1794.5,-1,6.9]];
export const lamps=POSTS.map(([x,z])=>[x,z,Math.PI/2-.095,1]);
/** paving from the alley to the doors of the theatre, as wide as the portal: hard ground without steps on the picture of 2009, the kind of slab is a guess */
export const inlay=[[2,[[-739.65,1757.7],[-732.38,1757.03],[-731.92,1762.05],[-739.19,1762.72]]]];
export const boards=[
 [-476.9,1795.8,265,1,2],[-599.8,1807.6,265,4,2],[-662.8,1813.5,265,7,1],[-755.8,1822.3,265,2,2]];
export const masts=[
 [-898.8,1835.5,265,7],[-791.6,1822,265,7]];
/** walls that carry something: a point in the house, then the wall from left to right as seen from outside */
const WALL={front:[-739,1727,-766.6,1760.3,-706,1754.7],east:[-739,1727,-706,1754.7,-711.6,1694.1],west:[-739,1727,-772.2,1699.6,-766.6,1760.3],arch:[-611,1772,-645.5,1782.3,-573.5,1775.3],archE:[-611,1772,-573.1,1779,-554.6,1777.3],archW:[-611,1772,-663.4,1788.7,-645,1786.9],zhS:[-943,1791,-948.8,1801.3,-935.5,1799.9],zhW:[-943,1791,-950.7,1782.5,-948.8,1801.3]};
const WHITE=[.655,.645,.61],SHADE=[.43,.42,.395],BROWN=[.07,.04,.022],BRONZE=[.034,.025,.018],GRANITE=[.22,.13,.105],PILLAR=[.36,.26,.21],PLINTH=[.2,.07,.055],CREAM=[.66,.64,.57];
export function draw(kit){const{S}=kit,{wall}=walls(kit,WALL),each=(n,f)=>{for(const k of n){const W=wall(k);if(W)f(W,k)}};
 /* on the picture of November 2022 the arms are 6 m long and the wires hang 3 to 4.5 m from the posts */trolley(kit,POSTS,.095,.9955,{arm:1,pair:[2.5,3.1],band:.2});
 // the face of a panel in the layer of the granite, away from its joints (uv stays at one point): the dirt of its corners fades downwards without an edge and breaks up along the wall
 const soiled=(W,i,u,h,l,t)=>{const n=5,D=[[0,10],[.45,26],[.78,62],[1,125]],q=(k,j)=>[...WHITE.map(v=>v*255),D[j][1]*(j?.45+1.1*kit.hash(i*n+k,h*3+j,73):1)],p=(k,j)=>W.at(u-l/2+l*k/n,h-t/2+t*D[j][0],.604);for(let k=0;k<n;k++)for(let j=0;j<3;j++)S.slab.face([p(k,j),p(k+1,j),p(k+1,j+1),p(k,j+1)],[W.nx,0,W.nz],[q(k,j),q(k+1,j),q(k+1,j+1),q(k,j+1)],Array(4).fill([.6,.3]))};
 // ---- the theatre: pillars of pinkish stone with brown glass between them, over it two rows of white panels, every panel with a slanting lip that throws a shadow; the portal of dark granite in the middle
 each(['front','east','west'],(W,k)=>{const n=Math.round(W.L/5.6),l=W.L/n,mid=k==='front'?n>>1:-1;for(let i=0;i<n;i++){const u=(i+.5)*l;if(i!==mid){W.B(S.gl,u,2.1,.1,l-.7,3.7,.1,BRONZE);for(let j=0;j<=4;j++)W.B(S.met,u-l/2+.35+j*(l-.7)/4,2.1,.2,.09,3.7,.08,BROWN);W.B(S.met,u,2.9,.2,l-.7,.09,.08,BROWN)}
   for(const[h,t]of[[5.75,2.9],[9.2,3.5]]){W.B(S.trim,u,h,.3,l-.5,t,.6,WHITE);W.B(S.trim,u,h-t/2+.12,.66,l-1.3,.2,.3,WHITE);W.B(S.trim,u,h-t/2-.06,.45,l-1.3,.14,.5,SHADE);soiled(W,i,u,h,l-.5,t)}W.B(S.trim,u-l/2+.02,7.4,.42,.22,7,.84,WHITE)}
  for(let i=0;i<=n;i++)W.B(S.trim,Math.min(W.L-.35,Math.max(.35,i*l)),1.9,.22,.62,4.6,.44,PILLAR);W.B(S.trim,W.L/2,11.15,.5,W.L+.4,.5,1,WHITE);W.B(S.trim,W.L/2,4.2,.24,W.L,.3,.48,SHADE)});
 each(['front'],W=>{const n=Math.round(W.L/5.6),u=((n>>1)+.5)*W.L/n;for(const g of[-1,1])W.B(S.trim,u+g*3.1,1.6,1.5,1.1,4.4,3,GRANITE);W.B(S.trim,u,3.55,1.5,7.3,.95,3,GRANITE);W.B(S.gl,u,1.58,1.9,5.1,3.05,.1,[.03,.026,.023]);W.B(S.met,u,2.35,2,5.1,.1,.1,BROWN);for(const g of[-2.5,-1.25,0,1.25,2.5])W.B(S.met,u+g,1.58,2,.1,3.05,.1,BROWN);for(const g of[-1.4,-1.1,1.1,1.4])W.B(S.met,u+g,1.2,2.1,.05,.8,.05,[.4,.33,.2]);W.B(S.trim,u,-.55,2.6,8.4,1.2,5.2,[.3,.24,.21])});
 // ---- the archive: a dark red plinth under a white band, a plain cornice, flat piers between the windows
 each(['arch','archE','archW'],W=>{W.B(S.trim,W.L/2,-.1,.1,W.L+.05,1.7,.2,PLINTH);W.B(S.trim,W.L/2,.86,.13,W.L+.05,.24,.26,PALE);W.B(S.trim,W.L/2,15.05,.3,W.L+.4,.5,.8,[.24,.22,.18])});
 // ---- the white house at Zheltoksan: open balconies in one column at its south end, a roof that stands out
 each(['zhS'],W=>{for(let f=1;f<4;f++){const h=.75+f*3.25,u=W.L*.47;W.B(S.trim,u,h+.02,.55,3.6,.18,1.1,CREAM);W.B(S.trim,u,h+.5,1.04,3.6,.85,.1,CREAM);for(const g of[-1,1])W.B(S.trim,u+g*1.75,h+.5,.55,.1,.85,1.1,CREAM);W.B(S.met,u+2.6,h+1.1,.2,.85,.6,.4,[.55,.55,.53])}W.B(S.trim,W.L/2,13.7,.35,W.L+.7,.25,.9,[.16,.14,.125])});
 each(['zhW'],W=>W.B(S.trim,W.L/2,13.7,.35,W.L+.7,.25,.9,[.16,.14,.125]))}
