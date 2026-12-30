// Zone sayran: Tole bi from Anosov west over Karimov to Turgut Ozal, both sides, 351 m. Outlines, addresses, storeys, drives, crossings, the bus stop: OpenStreetMap (December 2026). Looks from photographs that were only looked at:
// KartaView drives 7187977 of 1 May 2023 (the main source), 6349993 of 14 November and 6312857 of 3 November 2022, all westward on the northern half; the satellite for roofs, lots, beds and the posts of the lamps.
// The frame is that of tole-bi-14.js: a = metres west along the street (1868 to 2218 here), c = metres north. Format: README.md here.
// On no picture: the front of 230 and of 232 behind the trees, the yards and all backs. They are kept plain. Signs carry the general words of the game.
import {C,DARK,STEEL} from './republic-parts.js';import {curtain} from './opera-kit.js';
import {nine,five,door,board,bin,bench,walls,showcase,displayWindow,awning,sign,streetObjects,roadSign,crossingArm,turnSign,noStopSign,noseSign,wallText,signalPost,hungSignal,roadFrame,archWindow,archGable,tinGable,gableAwning,tramTrack,laths,outer,towerFront,archSlab,rollShutter} from './street-kit.js';
import {at,paint,patch,crack,letter} from './tole-bi-14.js';import {strip,rnd,onWall,conditioner} from './tole-bi-17.js';
const U=[-.99519,.0977],WEST=264.4,EAST=84.4,NORTH=354.4,SOUTH=174.4;
const line=P=>P.map(p=>at(...p)),box=(a0,a1,c0,c1)=>strip(a0,a1,c0,c1).flat();

// ---------------------------------------------------------------- houses
const ONE='tole-bi-19 ',plain=o=>({kind:1,k:4,sd:.5,lv:1,shape:0,...o}),old=(lv,h,wall,roof,o)=>({lv,h,kind:3,k:8,sd:.5,wall,shape:1,roof,...o}),office=(lv,h,wall,o)=>({lv,h,kind:4,k:12,sd:.4,wall,shape:0,roof:'#77736d',...o});
export const houses=[
 // built below in the place of the map's boxes: the grill bar, the banquet hall, the shop beside it, the white trade house, the red cafe and its wing; the low shops of the south side
 ...[[1890,31],[1928,38],[1950,35],[1990,43],[2197,44],[2181,46],[1888,-20],[1931,-21],[2060,-28],[2084,-29],[2126,-27],[2175,-27],[2153,-6]].map(p=>[...at(...p),{gone:true}]),
 // north: behind the grill bar, the low row with the parked cars before it, the yards of Karimov street, the long slab 221, its neighbours
 [...at(1916,62),office(3,10.8,'#c3b08c',{roof:'#4a4744'})],[...at(1895,83),office(3,10.4,'#b5ab98',{sd:.6})],[...at(1885,100),office(3,10.4,'#c4b9a2',{sd:.3})],[...at(1918,96),old(2,7.2,'#b9ab94','#7d6a5f')],
 [...at(2018,48),{lv:1,h:3.9,kind:1,k:15,sd:.3,wall:'#878c8d',shape:0,roof:'#a3b0ad'}],[...at(1982,76),office(3,10.4,'#bdb09a',{sd:.7})],
 [...at(2016,69),old(2,6.8,'#c2b498','#8a8f90')],[...at(2000,88),old(2,7,'#b7a68a','#7f4d41')],[...at(2018,100),old(2,7.2,'#cbbf9f','#6d7f77')],[...at(2000,101),old(1,4.2,'#ad9f88','#8f8c85')],
 [...at(2131,61),nine({wall:'#a3937f',sd:.46,balconies:false})],[...at(2065,85),{lv:3,h:10.6,kind:8,k:1,sd:.4,wall:'#cdbf9b',shape:0,roof:'#7c7872'}],[...at(2199,86),five('panel',{wall:'#b7ab98',sd:.6})],[...at(2070,119),nine({wall:'#aba08e',sd:.42})],
 // south: 230 and 232 in the trees, the three slabs with loggias that show their painted ends to the street, what stands in the yards
 [...at(1970,-25),old(2,7.4,'#cbbda2','#8ba6b0')],[...at(2010,-66),five('brick',{wall:'#a89682',sd:.35,shops:0})],
 [...at(2064,-70),nine({wall:'#c3bbab',sd:.45,balconies:false})],[...at(2127,-69),nine({wall:'#b8b0a0',sd:.42,balconies:false})],[...at(2190,-71),nine({wall:'#beb49f',sd:.47,balconies:false})],
 [...at(1970,-63),office(3,10.2,'#b8aa92',{sd:.55})],[...at(1902,-78),office(3,10.4,'#c0b299',{sd:.65})],[...at(1942,-100),old(2,7.2,'#b3a58d','#6f7f86')],[...at(2095,-58),old(2,7,'#c4b495','#7b5a4d',{kind:4})]];
export const build=[
 {ring:box(1879,1902,23.5,38.6),...plain({h:4.3,wall:'#77706a',roof:'#8c9294'}),one:ONE+'99'},
 {ring:box(1918,1939.2,25.8,50.8),...plain({kind:4,lv:3,h:11,wall:'#cbb894',roof:'#c9bea2'}),one:ONE+'207',far:{k:8,lv:3,h:11,wall:'#cbb894',roof:'#c9bea2'}},
 {ring:box(1946,1954.6,24.2,45),...plain({lv:2,h:6.4,wall:'#77614e',roof:'#6f8f9d'}),one:ONE+'209b'},
 {ring:box(1957.6,1973.4,40,61),...plain({kind:4,lv:2,h:10.2,wall:'#d8ccb0',roof:'#8e3a34'}),one:ONE+'209',far:{k:8,lv:2,h:12,wall:'#d8ccb0',roof:'#8e3a34'}},
 {ring:box(1978,2001,33,52.4),...plain({kind:4,lv:3,h:13,wall:'#cfd0cb',roof:'#655a53'}),one:ONE+'211',far:{k:12,lv:3,h:13,wall:'#cfd0cb',roof:'#655a53'}},
 {ring:box(2189.6,2205,38,49.4),...plain({lv:2,h:7.1,wall:'#8b8479',roof:'#8f3d30'}),one:ONE+'221',far:{k:8,lv:2,h:7.1,wall:'#8f5a4a',roof:'#8f3d30'}},
 {ring:box(2176,2189.6,42,50.8),...plain({h:3.5,wall:'#6e3a33',shape:1,roof:'#97432f'}),one:ONE+'221w'},
 // south
 {ring:box(1866.7,1888.2,-27,-14),...plain({h:3.9,wall:'#8b8579',shape:2,roof:'#a7aaa6'}),one:ONE+'226'},
 {ring:box(1888.2,1909.4,-27,-14.2),...plain({h:3.8,wall:'#8d8f88',shape:2,roof:'#2f5f4f'}),one:ONE+'226b'},
 {ring:box(1910,1952,-27,-14.6),...plain({h:4.7,wall:'#d3b765',shape:2,roof:'#6d7a82'}),one:ONE+'228'},
 {ring:box(2049,2072,-31.8,-24.5),...plain({h:4.4,wall:'#c6c9c8',roof:'#8b9294'}),one:ONE+'234'},
 {ring:box(2078,2090,-32.6,-25),...plain({h:4,wall:'#7f7160',roof:'#6b6761'}),one:ONE+'234s'},
 {ring:box(2107,2144,-33,-22.2),...plain({kind:4,lv:2,h:8.6,wall:'#8a8782',roof:'#7f7d79'}),one:ONE+'234a',far:{k:5,lv:2,h:8.6,wall:'#5b5c5b',roof:'#7f7d79'}},
 {ring:box(2147,2165,-32,-22.4),...plain({h:5.9,wall:'#a59d8c',roof:'#a5a9a8'}),one:ONE+'234b'},{ring:box(2165,2204,-32,-22.4),...plain({h:5,wall:'#b3a78f',roof:'#4d4a47'}),one:ONE+'234b'},
 {ring:box(2146.8,2160,-9.2,-3.4),...plain({h:3.4,wall:'#c9c5b6',roof:'#8fa3a6'}),one:ONE+'240'}];
export const fronts=[[1889.4,23.5,8],[1950.3,24.2,17],[2203,38,8],[1872.6,-14,1],[1883.6,-14,0],[1893.4,-14.2,4],[1904.6,-14.2,2],[1921.4,-14.6,1],[1948.4,-14.6,4],[1998.6,-34,0],[2009.4,-34,39],[2020.8,-34,7],
 [2053.4,-24.5,4],[2061,-24.5,12],[2068.4,-24.5,17],[2081.2,-25,4],[2086.8,-25,7],[2109.4,-22.2,5],[2121.9,-22.2,0],[2138.6,-22.2,2],[2152.4,-22.4,7],[2169.4,-22.4,0],[2181.6,-22.4,1],[2196.6,-22.4,0],[2076.6,55,13],[2099.7,55,11],[2119.4,55,2],[2140.5,55,14],[2163.8,55,18]].map(([a,c,k])=>door(at(a,c),k));

// ---------------------------------------------------------------- the ground
/** the place where cars turn round between the two ways, the bay for cars before 234a */
export const wide=[line([[2100.8,7.2],[2105.2,7.2],[2105.2,13.8],[2100.8,13.8]]),line([[2106.6,-.8],[2126.4,-.8],[2124.8,-7],[2108.4,-7]])];
const paved=q=>[2,strip(...q),null,true],soil=q=>[0,strip(...q),null,true];
export const inlay=[
 // the strip between the two ways: old paving with the rails of the tram, bare earth where it is broken
 ...[[1864.4,1920,8,11.8],[1920,1980,8,12.4],[1980,2032.6,8.2,13],[2047,2101.4,8,13.2],[2104.6,2160,8,13.4],[2160,2215.6,8,13.6]].map(paved),
 ...[[1881,1889.6,8.7,10.4],[1933,1938.4,8.8,10.2],[1964.4,1975,8.8,10],[2010.6,2017,9,11],[2062,2068.6,8.8,10.6],[2116,2126,8.7,10.6],[2140,2151,8.7,10.3],[2178,2190,8.8,10.8]].map(soil),
 // north, Anosov to Karimov: paving from the kerb to the walls, no ditch, no lawn
 ...[[1875.4,1902,21,23.6],[1902,1918,21,45],[1918,1939.2,21,25.9],[1939.2,1941.2,21,50],[1945.4,1977.8,21,24.3],[1954.6,1978,24.3,40.1],[1977.8,2001,21,33.1],[2001,2032.4,21,41]].map(paved),
 // the trees before the white trade house stand in earth
 ...[[1980.4,1998,23.8,30.6],[2004.6,2011.4,24,31.6],[2016.4,2026,23.8,27.4]].map(soil),
 // north, Karimov to Ozal: earth and grass from the ditch to the walk, the open place at the bus stop, the second walk where the satellite shows it, paths to the doors
 ...[[2050.4,2103.6,25,33.8],[2128.6,2203.6,25,33.8]].map(soil),...[[2050,2104,33.8,36.6],[2128,2204,33.8,36.6],[2104,2128,22.4,36.6],[2204,2211,22.4,38]].map(paved),
 ...[2076.6,2099.7,2119.4,2140.5,2163.8].map(a=>paved([a-.9,a+.9,36.4,55])),paved([2187.6,2207.6,36.4,38.2]),paved([2172,2190,36.6,42.2]),
 // south, Anosov to the drive at 1956: paving from the kerb to the shops with pits for the trees
 ...[[1868.6,1909.6,-14.2,-1.4],[1909.6,1952.4,-14.8,-1.4]].map(paved),...[1871.2,1877,1885.4,1891.8,1903.4,1912.6,1931.2,1937.6,1943.4].map(a=>[0,strip(a-.9,a+.9,-5.6,-3.6),null,true]),
 // to the houses in the trees, before the shops west of Karimov, before 234a and round the kiosk
 paved([1968.4,1970.2,-15.2,-6.6]),...[1998.6,2009.4,2020.8].map(a=>paved([a-.9,a+.9,-34.2,-29.4])),paved([1992,2028,-34.1,-30.6]),paved([2048.6,2074,-24.6,-22]),paved([2076.4,2092,-25.1,-22]),
 paved([2106.4,2144.4,-12.4,-6.6]),paved([2106.4,2144.4,-22.3,-18.6]),soil([2110,2131,-18.6,-12.4]),paved([2132.4,2137,-18.8,-12.2]),paved([2144.4,2211,-11.6,-1.2]),paved([2146.8,2204.4,-22.5,-18.4]),paved([2204.4,2211,-20,-11.4])];
/** poles and trees of the map: in the strip between the ways and on both walks the photographs show others */
export const clear=[strip(1866.4,2212,7.8,14.6),strip(1869,2034,20.6,45),strip(2047,2212,20.6,41.8),strip(1868.6,2034.4,-31,-.9),strip(2045,2212,-22,-.9),strip(2092,2100,-34,-22)];

// ---------------------------------------------------------------- what stands on it
const TREES=[
 // before the low shops of the south side: old elms in the paving, whitewashed at the foot, no two at one distance
 [1871.2,-4.6,13.6,'street'],[1877,-4.7,15.8,'street'],[1885.4,-4.5,12.2,'elm'],[1891.8,-4.8,14.4,'elm'],[1903.4,-4.6,11.4,'elm'],[1912.6,-4.7,13.2,'street'],[1931.2,-4.5,9.8,'elm'],[1937.6,-4.8,12.6,'elm'],[1943.4,-4.6,8.4,'birch'],
 // the broad dark crown beside the drive
 [1972.6,-9.8,14.6,'oak'],[1964.6,-8.8,2.2,4],[1962.4,-8.7,1.9,4],[1966.8,-8.9,2.4,4],[1960.2,-8.8,2.1,4],
 // elms between the parked cars north of the road
 [1982.2,25.2,12.8,'elm'],[1983.2,28.2,14.6,'street'],[1988.8,25.6,11.2,'elm'],[1993.8,27.6,15.4,'street'],[1997,24.8,13.4,'elm'],[2006.8,26.2,14.8,'street'],[2009.4,30,12,'elm'],[2018.2,25.4,11.6,'elm'],[2023.6,25.9,13.8,'elm'],
 [1979,26.4,3.4,3],[1980.2,28.2,2.6,3],[2030.8,33.6,13.6,'elm'],[2031.2,38.4,10.4,'elm'],
 // west of Karimov: a maple with a round crown, two smaller ones
 [2060.2,-9,11.4,'elm'],[2068.4,-8.8,9.6,'oak'],[2073.6,-10.6,8.2,'elm'],[2054.2,-13.6,12.8,'elm'],[2064.6,-15.8,10.2,'elm'],[2084.2,-10.4,9.4,'elm'],[2089.8,-14.8,11.8,'elm'],[2081.6,-16.4,7.6,'birch'],
 [2113.2,-15.4,3.2,4],[2116.8,-16.2,5.6,'birch'],[2122.4,-15.2,2.8,4],[2127.6,-16.4,6.8,'elm'],
 // the great pale crown behind the kiosk, the row that hides the corner
 [2166.8,-9.8,16.4,'street'],[2173.4,-13.4,12.2,'elm'],[2180.6,-9.4,9.6,'elm'],[2186.2,-14.2,13,'street'],[2191.8,-8.8,10.8,'elm'],[2198.4,-10.4,12.4,'elm'],[2154.4,-15.2,9.8,'elm'],[2160.6,-14,11.6,'elm'],
 // the corner before the red cafe: two trees and the dark bushes
 [2184.8,28.6,10.8,'elm'],[2191.2,27.4,9.4,'elm'],[2197.4,27.6,3.1,4],[2199.6,28.9,3.4,4],[2201.6,27.4,2.7,4],[2198.8,30.6,2.9,4]];
/** the walks of the park south of the road, as the map draws them */
const PATHS=[[2030,-4,2002,-22],[2002,-22,1990,-5],[2030,-29,2007,-30],[2007,-30,2002,-22],[2002,-22,1985,-32],[2030,-4,2030,-29],[1983,-5.5,2030,-5.5]],off=(a,c)=>Math.min(...PATHS.map(([p,q,r,s])=>{const l=(r-p)**2+(s-q)**2,t=Math.max(0,Math.min(1,((a-p)*(r-p)+(c-q)*(s-q))/l));return Math.hypot(a-p-t*(r-p),c-q-t*(s-q))}));
const DOORS=[1998.6,2009.4,2020.8,2076.6,2099.7,2119.4,2140.5,2163.8],BOARD=[2052.4,26.8];
const row=(c,a0,a1,step,k,h0,h1,wob=1)=>{for(let a=a0,i=0;a<a1;i++){const p=rnd(i,k),q=rnd(i,k+37),x=a+q*1.7,z=c+(p-.5)*wob;if(p>.13&&(c>0||off(x,z)>2.3)&&!DOORS.some(d=>Math.abs(d-x)<1.9)&&Math.hypot(BOARD[0]-x,BOARD[1]-z)>3.4&&!TREES.some(t=>Math.hypot(t[0]-x,t[1]-z)<2.6))TREES.push([+x.toFixed(2),+z.toFixed(2),+(h0+(h1-h0)*q).toFixed(1),q>.7?'street':p>.94?'birch':'elm']);a+=step*(.65+.7*q)}};
row(26.8,2055.6,2102,5.6,41,7.5,13,2);row(31.2,2051,2103,6.8,43,8.5,15,2.4);row(27.2,2130.4,2182,6.4,47,7,13.5,2.2);row(31.4,2130,2203,7.6,53,8,14.5,2.2);row(41.6,2054,2172,8.6,59,7,14,4);row(48,2058,2174,10.4,61,6,12,4);
row(-9.4,1985,2027,5.2,67,9,15.5,2.4);row(-14.6,1986,2028,6,71,9,16,3);row(-20.4,1984,2028,6.8,73,8,15,3.4);row(-26,1986,2028,7.6,79,8,14,2.6);
export const trees=TREES.map(([a,c,...o])=>[...at(a,c),...o]);
/** lamps with two arms between the two ways, as their feet stand on the satellite */
const POLES=[[1866.2,10.6],[1908.4,10.9],[1952,11.1],[1999.4,11.6],[2051.4,11.9],[2092.4,12],[2128.4,12.1],[2160.8,12.2],[2203.8,12.3]];
export const median=[{x0:-5866,x1:-5510,a:1.665,at:POLES.map(p=>at(...p))}];
export const boards=[board(at(...BOARD),WEST+.6,3,1),board(at(1886,26.4),WEST+.6,5,1),board(at(2140,-10.6),EAST+.6,0,1),board(at(2026.8,25.2),WEST+.6,6,1)];
export const wires=[{P:[...at(1868,8.3),...at(2212,8.3)],w:11.4}];
export const things=[bin(at(1903.4,22.9),SOUTH),bin(at(1880.6,-7.4),NORTH),bin(at(1941.4,-7.6),NORTH),bin(at(2109.4,28.4),SOUTH),bin(at(2170,-4.2),NORTH),bench(at(1874.2,-9.6),NORTH),bench(at(1878.4,-9.6),NORTH,'bench_iron'),bench(at(2079.4,33),SOUTH),bench(at(2147.6,33.1),SOUTH,'bench_iron'),
 ...[2055.4,2057.8,2060.2].map(a=>[...at(a,-5.7),NORTH,'rack']),[...at(2207.4,25.2),SOUTH,'cabinet'],[...at(2035.2,24.8),SOUTH,'cabinet'],[...at(2206.6,-5.2),NORTH,'cabinet_wide']];
export const cars=[];{const put=(a,c,ux,uz,i,k)=>{const q=rnd(i,k),w=(q-.5)*.07,x=ux*U[0]-uz*U[1],z=ux*U[1]+uz*U[0];cars.push([...at(a+(q-.5)*.3,c+(q-.5)*.5),x-z*w,z+x*w])};
 [2008.8,2011.7,2014.5,2020.4,2023.2].forEach((a,i)=>put(a,38.2,0,i%3?-1:1,i,83));put(1999.8,29,0,1,1,87);put(1960.8,33.8,0,-1,1,89);put(1964,35,0,1,2,89);
 [2110.4,2113.2,2116,2121.8,2124].forEach((a,i)=>put(a-.2,-4.1,.42,i%4===3?-.9:.9,i,97));[2093.6,2096.6].forEach((a,i)=>put(a,-27.6,0,i?1:-1,i,91))}
const SCREEN=1975.4;
export const fences=[{kind:5,h:3,P:line([[SCREEN,25],[SCREEN,35.4]])},{kind:5,h:.8,P:line([[2031.6,9.2],[2031.6,12]])},{kind:5,h:2.8,P:line([[2093.6,-4.6],[2093.6,-6]])}];
const arrow=(a,c,g)=>[paint([a,c],[a+3.6*g,c],.16),paint([a+3*g,c-.45],[a+4.8*g,c],.16),paint([a+3*g,c+.45],[a+4.8*g,c],.16)];
export const marks=[...[[1882,13.4,5.4,1.2,.36],[1897,2.6,3.8,1.9,.32],[1915,18.6,6.8,.9,.4],[1929,-.2,3,1.8,.36],[1949,15.4,4.2,2.1,.32],[1971,4.4,6.4,1,.38],[1990,17.8,2.8,2.3,.34],[2006,.6,5.2,1.3,.36],[2021,14.4,3.4,1.6,.38],[2040,9.6,4.4,2.6,.3],[2057,5.6,3.2,1.8,.36],[2073,19.2,7.2,.9,.4],[2088,15,2.8,2,.32],[2112,2.8,5.6,1.1,.38],[2134,20.4,3.4,1.8,.34],[2150,5.2,6.2,1,.4],[2169,.8,2.8,2.2,.32],[2186,16.2,5,1.3,.36],[2207,5.8,3.6,2,.32]].flatMap(p=>patch(...p)),
 ...[[[1888,17.6],[1893,18.1],[1899,17.4]],[[1922,5.8],[1922.7,2.6],[1922,-.4]],[[1958,13.4],[1958.8,16.8],[1958.2,20.2]],[[1983,1.2],[1988,.8],[1994,1.6]],[[2012,19.4],[2017,18.9],[2023,19.6]],[[2064,16],[2069,16.5],[2076,15.7]],[[2095,6.2],[2095.8,3],[2095.2,-.4]],[[2142,17],[2147,16.6],[2153,17.3]],[[2178,3.4],[2183,3.9],[2190,3.1]]].flatMap(crack),
 ...[[1910,20],[1996,20.4],[2070,21],[2146,21.2]].flatMap(([a,c])=>letter(a,c,-1)),...[[1924,-.1],[2004,.1],[2082,.1],[2176,.1]].flatMap(([a,c])=>letter(a,c,1)),...[[2176,14.8,1],[2176,18.2,1],[2132,14.8,1],[2132,18.2,1],[1884,6.4,-1],[1884,3,-1]].flatMap(p=>arrow(...p))];

// ---------------------------------------------------------------- the picture
/** walls that carry something, from left to right as seen from outside */
const north=(p,a0,a1,c)=>onWall(p,[a1,c],[a0,c]),south=(p,a0,a1,c)=>onWall(p,[a0,c],[a1,c]),east=(p,a,c0,c1)=>onWall(p,[a,c0],[a,c1]),west=(p,a,c0,c1)=>onWall(p,[a,c1],[a,c0]);
const WALL={gf:north([1890,31],1879,1902,23.5),ge:east([1890,31],1879,23.5,38.6),gw:west([1890,31],1902,23.5,38.6),bf:north([1928,38],1918,1939.2,25.8),be:east([1928,38],1918,25.8,50.8),bw:west([1928,38],1939.2,25.8,50.8),ruin:north([1910,60],1903,1918,45.2),
 sf:north([1950,35],1946,1954.6,24.2),se:east([1950,35],1946,24.2,45),sw:west([1950,35],1954.6,24.2,45),pf:north([1965,50],1957.6,1973.4,40),pe:east([1965,50],1957.6,40,61),wf:north([1990,43],1978,2001,33),we:east([1990,43],1978,33,52.4),ww:west([1990,43],2001,33,52.4),
 low:onWall([2018,48],[2030,41],[2006.6,41]),lf:north([2131,61],2069.5,2192.9,54.8),le:east([2131,61],2069.5,54.8,68.1),lw:west([2131,61],2192.9,54.8,68.2),rf:north([2197,44],2189.6,2205,38),re:east([2197,44],2189.6,38,49.4),rw:west([2197,44],2205,38,49.4),vf:north([2182,46],2176,2189.6,42),
 a1:south([1877,-20],1866.7,1888.2,-14),a2:south([1898,-20],1888.2,1909.4,-14.2),y1:south([1931,-21],1910,1952,-14.6),yw:west([1931,-21],1952,-27,-14.6),h232:onWall([2010,-38],[1991.9,-33.9],[2025.6,-34.2]),
 t1:south([2060,-28],2049,2072,-24.5),te:east([2060,-28],2049,-31.8,-24.5),t2:south([2084,-29],2078,2090,-25),t2e:east([2084,-29],2078,-32.6,-25),m1:south([2126,-27],2107,2144,-22.2),me:east([2126,-27],2107,-33,-22.2),mw:west([2126,-27],2144,-33,-22.2),
 b1:south([2156,-27],2147,2165,-22.4),b2:south([2185,-27],2165,2204,-22.4),bz:west([2185,-27],2204,-32,-22.4),kf:south([2153,-6],2146.8,2160,-3.4),ke:east([2153,-6],2146.8,-9.2,-3.4),kw:west([2153,-6],2160,-9.2,-3.4),
 e87:onWall([2064,-70],[2056.4,-104.6],[2056.3,-35.1]),n87:onWall([2064,-70],[2056.3,-35.1],[2071,-35]),eA:onWall([2127,-69],[2119,-102.8],[2120.4,-34.1]),nA:onWall([2127,-69],[2120.4,-34.1],[2134,-34.4]),e94:onWall([2190,-71],[2183,-104],[2184,-37.1]),n94:onWall([2190,-71],[2184,-37.1],[2196.6,-37.3])};
const STONE=C('#d2c09b'),PIER=C('#bfab84'),COURSE=C('#a8966f'),PLINTH=C('#6f6a63'),GLASS=[.06,.075,.085],WHITE=C('#cbcac3'),TILE=C('#cfd0cb'),SEAM=C('#8f918c'),BLUE=C('#3f8fb8'),NAVY=C('#1d3f8f'),RED=C('#9c1f1d'),GOLD=C('#b08a3c'),BLACK=[.035,.036,.04],BRICK=C('#6a3129'),BAND=C('#a79a86'),BRONZE=[.075,.05,.04],TAN=C('#7d6552'),SLAB=C('#8b7a66'),GREEN=C('#1f7a54'),YELLOW=C('#d2a11c'),TIN=C('#97382b'),CREAM=C('#c8c3b2'),TEAL=C('#2b7f86'),PINK=C('#b48a86'),CLAY=C('#5f322c'),FRAME=C('#c9c7c0');
const windows=(S,W,us,h,w,hh,frame=FRAME,glass=GLASS)=>{for(const u of us){W.B(S.trim,u,h,.05,w+.2,hh+.2,.1,frame);W.B(S.gl,u,h,.1,w,hh,.08,glass);W.B(S.met,u,h,.15,.06,hh,.04,frame)}},courses=(S,W,h0,h1,step,c)=>{for(let h=h0;h<h1;h+=step)W.B(S.trim,W.L/2,h,.012,W.L-.04,.035,.03,c)},
 foot=(S,W,c=PLINTH,h=.5)=>W.B(S.trim,W.L/2,h/2-.4,.05,W.L+.04,h+.8,.12,c);
/** letters on a board that looks to the east or west (q a place of streetObjects, g = -1 looks east) */
const faceOf=(S,q,g)=>({nx:q.dir(g,0)[0],nz:q.dir(g,0)[2],at:(x,h,o)=>q.p(g*o,-g*x,h)});
export function draw(kit){
 const{S,rod,wire,here}=kit,{wall}=walls(kit,WALL),place=streetObjects(kit,at,U);
 // ---- 99, the grill bar at the corner: a black band with red letters over big panes and a teal painted wall, striped tiles below, a small porch
 {const W=wall('gf');if(W){const L=W.L;foot(S,W,C('#5b3a33'),.35);for(let h=.45,i=0;h<2.9;h+=.28,i++)W.B(S.trim,L*.33,h,.02,L*.66,.27,.06,i%4===3?C('#a99a84'):C('#6b3f36'));
   W.B(S.met,7.6,3.75,.35,15.2,1.35,.7,BLACK);W.B(S.met,19.2,3.95,.45,7.7,1.35,.9,BLACK);wallText(kit,W,'БАР КАФЕ',7.4,3.8,.78,WHITE,{offset:.72});wallText(kit,W,'ДОНЕР',19.2,4,.82,RED,{offset:.92});
   showcase(kit,W,19,6.6,{bottom:.7,top:2.9,depth:.3,color:[.1,.12,.12]});for(let i=0;i<=5;i++)W.B(S.met,15.7+i*1.32,1.8,.33,.09,2.3,.06,WHITE);W.B(S.trim,19,.38,.2,6.9,.7,.4,C('#a99a84'));for(let i=0;i<14;i++)W.B(S.met,15.8+i*.52,3.16,.7,.09,.1,.09,[.72,.66,.5]);
   laths(kit,W,3.4,3.2,{top:2.7,color:C('#8a4a22')});W.B(S.met,3.8,1.25,.2,1,2.3,.06,DARK);gableAwning(kit,W,3.4,3.8,2.95,1.1,.55,TIN);for(const u of[1.7,5.1])W.B(S.trim,u,1.4,.95,.16,3,.16,C('#8a4a22'));W.B(S.trim,3.4,.02,.7,3.4,.2,1.3,PLINTH);W.B(S.met,8.4,1.5,.08,1.2,1.7,.05,RED);W.B(S.met,8.4,1.6,.12,.9,.7,.03,CREAM)}
  const E=wall('ge');if(E){const L=E.L;foot(S,E,C('#4a4744'),1.1);E.B(S.trim,L/2,1.9,.04,L,2.4,.08,C('#2f7d78'));for(let u=.5;u<L;u+=.8)E.B(S.trim,u,1.9,.09,.24,2.3,.02,C(['#3f9490','#27706d','#4a9a8c'][(u*5|0)%3]));for(const u of[2.6,8.6])E.B(S.trim,u,1.9,.11,.7,2.3,.03,C('#9fbdb8'));windows(S,E,[5.6],2,3.8,1.4);
   E.B(S.met,L/2,3.95,.4,L+.2,1.35,.8,BLACK);wallText(kit,E,'ДОНЕР',6,4,.95,RED,{offset:.82});E.B(S.met,L/2,3.1,.75,L,.1,1.4,C('#8d9294'));for(let u=.6;u<L;u+=.7)E.B(S.met,u,3,1.3,.09,.1,.09,[.72,.66,.5])}
  const Q=wall('gw');if(Q){foot(S,Q);Q.B(S.met,Q.L/2,3.75,.2,Q.L,1.2,.4,BLACK)}
  const R=wall('ruin');if(R){/* a storey begun on the roof behind it */for(let u=.4;u<R.L;u+=2.3)R.B(S.met,u,12,-.5,.12,2.3,.12,STEEL);for(const h of[11.4,12,12.6,13.1])R.B(S.met,R.L/2,h,-.5,R.L,.1,.08,C('#8a8272'))}}
 // ---- 207, the banquet hall: pairs of half columns between three round-headed windows, a dark portal, a deep cornice, a blank eastern wall with lamps
 {for(const n of['bf','be','bw']){const W=wall(n);if(!W)continue;const L=W.L;foot(S,W,C('#8c7c5f'),.9);courses(S,W,1,n==='bf'?4.3:9.2,.58,COURSE);W.B(S.trim,L/2,4.5,.1,L+.2,.3,.24,PIER);W.B(S.trim,L/2,9.3,.12,L+.24,.3,.28,PIER);W.B(S.trim,L/2,10.35,.3,L+.6,.26,.66,PIER);W.B(S.trim,L/2,10.66,.48,L+.96,.36,1,STONE);W.B(S.trim,L/2,10.95,.56,L+1.12,.2,1.16,C('#6f6048'));
   for(let u=.5;u<L;u+=.62)W.B(S.trim,u,10.14,.24,.26,.2,.44,PIER)}
  const W=wall('bf');if(W){for(const u of[1.5,7.5,13.7,19.7])for(const g of[-.55,.55]){W.B(S.trim,u+g,2.3,.14,.72,4.2,.3,STONE);W.B(S.trim,u+g,6.8,.16,.5,4.2,.34,STONE);W.B(S.trim,u+g,4.8,.18,.7,.3,.4,PIER);W.B(S.trim,u+g,8.95,.2,.74,.42,.44,PIER)}
   for(const u of[4.5,10.6,16.7])archWindow(kit,W,u,5.2,7.6,1.05,{stone:STONE,band:.24});windows(S,W,[4.5,16.7],2.4,1.6,1.8,PIER);
   W.B(S.met,10.6,2.1,.55,3,4.2,1.1,BLACK);W.B(S.met,10.6,1.5,1.12,1.7,2.8,.04,[.09,.075,.06]);W.B(S.met,10.6,4.2,.9,3.4,.16,1.9,BLACK);wallText(kit,W,'КАФЕ',10.6,3.5,.38,CREAM,{offset:1.14});W.B(S.trim,10.6,.02,1.5,3.8,.18,1.9,PLINTH);
   wallText(kit,W,'РЕСТОРАН',10.6,9.8,.62,GOLD,{offset:.1});wallText(kit,W,'БАНКЕТ',7,12.5,1.15,C('#8d8f8e'),{offset:-1.4});for(let u=2.6;u<12;u+=1.8){rod(S.met,W.at(u,10.9,-1.4),W.at(u,13,-1.4),.03,STEEL);rod(S.met,W.at(u,10.9,-2.6),W.at(u,12.6,-1.4),.025,STEEL)}W.B(S.met,7,11.85,-1.4,9.6,.07,.07,STEEL)}
  const E=wall('be');if(E)for(let u=3;u<20;u+=2.9){rod(S.met,E.at(u,3.7,.06),E.at(u,3.9,.5),.02,BLACK);E.B(S.met,u,3.72,.5,.36,.16,.36,BLACK)}}
 // ---- the shop of brown tiles under a heavy slab of a roof; the restaurant with its round gable behind the paved place
 {for(const n of['sf','se','sw']){const W=wall(n);if(!W)continue;const L=W.L;foot(S,W,C('#4f4138'),.4);W.B(S.trim,L/2,6.35,n==='sf'?.75:.35,L+(n==='sf'?1.4:0),1,n==='sf'?1.6:.8,SLAB);W.B(S.met,L/2,6.9,.3,L+.6,.12,.9,C('#6d7f88'));courses(S,W,.9,5.6,.6,C('#5f4d3f'))}
  const W=wall('sf');if(W){const L=W.L;for(let u=1.2;u<L;u+=1.2)W.B(S.trim,u,4.9,.012,.035,1.7,.03,C('#5f4d3f'));windows(S,W,[2.4,6.2],4.95,1.5,1.35);W.B(S.trim,L/2,3.5,.16,L+.1,1.15,.32,CREAM);wallText(kit,W,'КИІМ',2.2,3.65,.62,NAVY,{offset:.34});wallText(kit,W,'ОДЕЖДА',6,3.65,.62,RED,{offset:.34});W.B(S.met,L/2,3.02,.34,L-.3,.16,.03,RED);
   for(const[u,w]of[[1.25,1.9],[7.35,1.9]])displayWindow(kit,W,u,w,{trade:'clothes',bottom:.45,top:2.8,frame:BLACK});for(let k=0;k<2;k++)W.B(S.trim,L/2,.12-k*.14,.9+k*.35,L,.28,1.8,PLINTH)}
  const E=wall('se');if(E){E.B(S.trim,E.L/2,2.2,.03,E.L,.7,.06,C('#4f2f2a'));windows(S,E,[3.6,11,16],4.4,1.4,1.4);conditioner(S,E,2,3.4);E.B(S.met,1.5,5.4,.22,2.7,1.5,.3,BLACK);wallText(kit,E,'КАФЕ',1.5,5.4,.62,C('#c4401c'),{offset:.38})}
  const P=wall('pf');if(P){const L=P.L;tinGable(kit,P,{depth:21,eave:10.2,top:13.2,over:.4,color:C('#8e3a34'),face:STONE,rim:CREAM});foot(S,P,C('#8c7c5f'),.8);archGable(kit,P,L/2,10,12.6,6,{o:.5,d:.7,color:C('#d6caac'),stone:CREAM,posts:[7,1.5],rim:.55});for(let k=1;k<8;k++){const t=k*Math.PI/8,p=r=>P.at(L/2-Math.cos(t)*r,10.4+Math.sin(t)*r*.9,.56);rod(S.trim,p(1.7),p(4.7),.09,C('#b3a27c'))}
   P.B(S.trim,L/2,9.9,.4,L+.5,.5,.9,CREAM);for(const u of[1.2,5,L-5,L-1.2])P.B(S.trim,u,5.2,.3,.8,9,.6,STONE);for(const u of[3.1,L-3.1])archWindow(kit,P,u,1.4,6.4,1.1,{stone:STONE});archWindow(kit,P,L/2,.2,6.2,1.7,{stone:CREAM,sill:false,bars:4});wallText(kit,P,'МЕЙРАМХАНА',L/2,9.2,.58,C('#7a3a28'),{offset:.12})}
  const Q=wall('pe');if(Q){foot(S,Q,C('#8c7c5f'),.8);windows(S,Q,[3.6,8.2,12.8,17.4],5.6,1.4,3.4)}}
 // ---- a dark screen with white letters below it and a painted fence, at the edge of the paved place; they look to those who ride west
 {const q=place(SCREEN,27.3);if(q){q.B(S.met,0,0,3.75,.34,3.1,4.4,BLACK,true);q.B(S.met,-.18,0,3.75,.02,2.9,4.2,[.07,.072,.078],true);for(const v of[-2,2])q.B(S.met,.1,v,1.2,.2,2.6,.2,DARK,false);q.B(S.trim,-.05,0,1.45,.2,1.15,4.3,C('#6b6862'),true);wallText(kit,faceOf(S,q,-1),'АЛМАТЫ',0,1.45,.62,WHITE,{offset:.16})}
  const m=place(SCREEN,32.5);if(m){m.B(S.trim,0,0,1.35,.16,2.9,5.6,C('#5d9aa8'),false);m.B(S.trim,-.09,0,.55,.02,1.1,5.5,C('#c0a873'),true);for(const[v,w,h,c]of[[-2.1,.9,1.5,'#3f7a45'],[-1.3,.6,1.1,'#57904f'],[1.7,1.2,1.6,'#3f7a45'],[2.3,.7,1.2,'#6a9a55']])m.B(S.trim,-.1,v,1+h/2,.02,h,w,C(c),true);m.B(S.trim,-.12,0,1.7,.03,.95,3,C('#7a4a2c'),true);wallText(kit,faceOf(S,m,-1),'КАФЕ',0,1.7,.66,C('#d8c48c'),{offset:.15})}}
 // ---- 211: white tiles with dark joints, blue bands, bronze windows, tall letters on a frame over the roof
 {for(const n of['wf','we','ww']){const W=wall(n);if(!W)continue;const L=W.L;foot(S,W);courses(S,W,1.2,12,1.05,SEAM);for(let u=1.15;u<L-.3;u+=1.15)W.B(S.trim,u,6.2,.012,.03,11.6,.03,SEAM);W.B(S.met,L/2,12.7,.12,L+.24,.75,.34,BLUE);
   if(n!=='wf')windows(S,W,n==='we'?[4,7.4]:[12,15.4],9,1.7,2.5,BRONZE,BRONZE.map(v=>v*1.5)),windows(S,W,n==='we'?[4,7.4]:[12,15.4],5.3,1.7,2,BRONZE,BRONZE.map(v=>v*1.5)),windows(S,W,n==='we'?[15]:[4],9.2,2,1.2,BRONZE,BRONZE.map(v=>v*1.5))}
  const W=wall('wf');if(W){const L=W.L;for(const u of[.5,L-.5,8,15])W.B(S.met,u,6.6,.14,1,12.2,.3,BLUE);for(const u of[4.2,11.5,18.8])for(const h of[9.2,5.6])windows(S,W,[u],h,3.6,h>9?2.6:2.1,BRONZE,BRONZE.map(v=>v*1.6));
   displayWindow(kit,W,4.2,4.4,{trade:'showcase'});displayWindow(kit,W,18.8,4.4,{trade:'office'});W.B(S.met,12.4,3.7,2.1,7.4,.5,4.2,C('#34363a'));W.B(S.met,12.4,3.75,4.24,7,.4,.06,RED);for(const u of[9.2,15.6]){W.B(S.met,u,1.7,3.9,.22,3.8,.22,BLUE);const p=W.at(u,0,3.9);(kit.T.posts??=[]).push({x:p[0],z:p[2],r:.18,k:'post'})}W.B(S.met,12.4,1.45,.1,2.6,2.7,.1,DARK);showcase(kit,W,12.4,2.2,{bottom:.3,top:2.6,depth:.18});
   for(let u=1.5;u<L-1;u+=2.5){rod(S.met,W.at(u,12.9,-1.6),W.at(u,16,-1.6),.04,STEEL);rod(S.met,W.at(u,12.9,-3.4),W.at(u,15.4,-1.6),.03,STEEL)}for(const h of[13.6,15.6])rod(S.met,W.at(1,h,-1.6),W.at(L-1,h,-1.6),.035,STEEL);wallText(kit,W,'ЭЛЕКТРО',6.2,14.7,1.45,RED,{offset:-1.5});wallText(kit,W,'ТОВАРЫ',16.4,14.7,1.45,NAVY,{offset:-1.5})}
  const Z=wall('low');if(Z){Z.B(S.met,Z.L/2,3.6,.45,Z.L+.2,.3,1,C('#6b7072'));for(let u=2,i=0;u<Z.L-1;u+=3.25,i++)rollShutter(kit,Z,u,2.7,2.7,i%3===1?C('#6d7f88'):[.33,.34,.34])}}
 // ---- 221: pairs of white bays between flat strips, brown bands on the blind end, small shops along its foot
 {const W=wall('lf');if(W){const bays=[];for(let i=0;i<6;i++)for(const d of[3.4,6.9,15.8])bays.push([i*20.5+d,3]);const g=[bays.filter((_,i)=>i%3!==2),bays.filter((_,i)=>i%3===2)];
   for(const[k,c]of[[0,C('#c2bfb5')],[1,C('#a9a497')]])towerFront(kit,W,{lv:9,h:29.4,balconies:g[k],tone:c});W.B(S.trim,W.L/2,29.1,.12,W.L+.1,.5,.34,C('#8d8170'));
   for(const[a,w,c,t]of[[2076.6,4.6,'#8f2b25','САЛОН КРАСОТЫ'],[2099.7,5,'#2a6f94','Шаштараз'],[2119.4,5.4,'#2f7d6a','ДӘРІХАНА • АПТЕКА'],[2140.5,4.6,'#6a3b6a','СТОМАТОЛОГИЯ'],[2163.8,5,'#8a5a24','Ателье']]){const u=2193-a;awning(kit,W,u,w,3.35,1.3,C(c).map(v=>v*.8));sign(kit,W,u,Math.min(w,4.6),3.85,{text:t,color:C(c),height:.62,offset:.2,depth:.12})}}
  for(const n of['le','lw']){const E=wall(n);if(!E)continue;E.B(S.trim,E.L/2,14.6,.02,E.L-.06,28.9,.06,C('#c4b9a3'));for(let f=0;f<9;f++)E.B(S.trim,E.L/2,1.9+f*3.16,.03,E.L-.04,1.25,.08,C('#8c5f48'))}}
 // ---- 221/1: dark tiles and a skirt of red tin round the ground floor, a grey storey above, a red gable with a sign; the low red wing
 {for(const n of['rf','re','rw']){const W=wall(n);if(!W)continue;const L=W.L;foot(S,W,C('#3f2a26'),.4);W.B(S.trim,L/2,1.7,.03,L,3,.08,BRICK);S.met.quad(W.at(-1.1,3,1.2),W.at(L+1.1,3,1.2),W.at(L,4.5,.02),W.at(0,4.5,.02),[W.nx*.78,.62,W.nz*.78],null,TIN);W.B(S.met,L/2,2.96,1.16,L+2.3,.12,.1,TIN.map(v=>v*.6));windows(S,W,n==='rf'?[2.4,5.4,10,13]:[3,6.4],5.7,2.1,1.5,DARK);W.B(S.met,L/2,7.05,.15,L+.4,.24,.5,C('#6b3a30'))}
  const W=wall('rf');if(W){gableAwning(kit,W,7.7,6,6.5,.7,1.5,TIN);W.B(S.met,7.7,6.95,.3,3.4,.7,.3,RED);wallText(kit,W,'КАФЕ',7.7,6.95,.5,WHITE,{offset:.47});for(const u of[6,11.4])displayWindow(kit,W,u,3,{trade:'cafe',top:2.7})}
  const E=wall('re');if(E){E.B(S.met,3.4,2.9,.7,3.6,1.1,1.3,BLACK);sign(kit,E,3.4,3.3,3,{text:'ДОНЕР',color:BLACK,height:.7,offset:1.37,depth:.05});E.B(S.met,3.4,1.2,.5,3.4,2.2,1,YELLOW);E.B(S.met,3.4,1.7,1.02,2.6,1,.05,[.09,.075,.06]);for(let i=0;i<3;i++)E.B(S.met,2.4+i,1.05,1.05,.75,.5,.03,i%2?RED:CREAM)}
  const V=wall('vf');if(V){foot(S,V,C('#3f2a26'),.4);windows(S,V,[2.4,6.8,11.2],1.8,2.4,1.5,C('#c9b48c'));V.B(S.met,V.L/2,3.5,.5,V.L+.8,.14,1.2,TIN)}}
 // ---- 226: two low shops under one long roof: a white board with red letters and gables of white planks, then green windows under a green gable
 {const W=wall('a1');if(W){const L=W.L;foot(S,W);W.B(S.trim,L/2,1.8,.04,L,3.4,.08,C('#4b4540'));W.B(S.trim,L*.64,3.75,.4,L*.7,1.3,.5,CREAM);wallText(kit,W,'АСХАНА',L*.62,3.85,.72,RED,{offset:.68});W.B(S.met,3.2,3.6,.35,5.8,.9,.6,C('#39302b'));wallText(kit,W,'ГРИЛЬ',3.2,3.6,.55,C('#c4401c'),{offset:.67});for(const[u,w,t]of[[2.4,3,'cafe'],[9.6,3.2,'bakery'],[13.4,2.8,'food'],[20,2.2,'cafe']])displayWindow(kit,W,u,w,{trade:t,top:2.8});
   for(const u of[9.4,18.4])gableAwning(kit,W,u,3.6,4.35,.8,1.25,C('#b9bab4'));for(let k=0;k<4;k++){const c=k*.62+4.4;for(let e=0;e<8;e++){const t=e*Math.PI/4,p=x=>W.at(c+Math.cos(x)*.27,4.3+Math.sin(x)*.27,.5);rod(S.met,p(t),p(t+Math.PI/4),.03,BLACK)}}}
  const G=wall('a2');if(G){const L=G.L;foot(S,G);G.B(S.trim,5.2,1.9,.04,10.2,3.5,.08,C('#5f7f67'));for(const u of[1.7,8.7]){G.B(S.trim,u,1.8,.1,2.9,2.1,.1,C('#2f5a45'));for(let k=0;k<3;k++)G.B(S.met,u-.9+k*.9,1.8,.16,.76,1.8,.02,C(['#8fae86','#c9c3a0','#6f9a90'][k]))}gableAwning(kit,G,5,6,3.7,.8,1.7,C('#2f5f4f'));
   G.B(S.met,15.4,3.45,.3,10.6,.85,.5,NAVY);sign(kit,G,13,4.6,3.45,{text:'Кеңсе тауарлары',color:NAVY,height:.75,offset:.57,depth:.04});sign(kit,G,18.2,4.4,3.45,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.75,offset:.57,depth:.04});for(const[u,t]of[[12.4,'books'],[19.6,'pharmacy']])displayWindow(kit,G,u,2.4,{trade:t,top:2.7});for(const[w,h]of[[.9,.3],[.3,.9]])G.B(S.met,20.6,3,.9,.12,h,w,[.05,.5,.2]);rod(S.met,G.at(20.6,3,.1),G.at(20.6,3,.9),.03,STEEL)}}
 // ---- 228: yellow plaster between white strips, a dark foot, small windows; a chemist in dark glass at its western end
 {const W=wall('y1');if(W){const L=W.L;foot(S,W,C('#5c5751'),.95);for(let i=0;i<=8;i++)W.B(S.trim,.35+i*4.3,2.4,.07,.44,4.6,.16,CREAM);W.B(S.trim,L/2,4.55,.16,L+.3,.3,.4,CREAM);windows(S,W,[2.5,6.8,15.4,19.7,24,28.3,32.6],2.35,1.35,1.55,CREAM);W.B(S.met,11.2,3.35,.45,4.6,.62,.8,C('#5a2f1a'));sign(kit,W,11.2,4.2,3.35,{text:'Дастарқан',color:C('#5a2f1a'),height:.56,offset:.87,depth:.04});for(const u of[4.6,17.6,30.4])conditioner(S,W,u,3.7);
   for(const u of[8.8,26])gableAwning(kit,W,u,4,4.6,.6,1.3,C('#6d7a82'));W.B(S.met,38.2,1.75,.08,7.4,3.7,.16,DARK);displayWindow(kit,W,35.6,1.6,{trade:'pharmacy',top:2.7,offset:.24});displayWindow(kit,W,41.1,1.3,{trade:'pharmacy',top:2.7,offset:.24});sign(kit,W,38.2,6,3.3,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.62,offset:.3,depth:.2})}
  const Q=wall('yw');if(Q){foot(S,Q,C('#5c5751'),.95);Q.B(S.met,Q.L-2,1.75,.06,4,3.7,.12,DARK);windows(S,Q,[3,6.4],2.35,1.35,1.55,CREAM)}
  // the blue board on two legs at the kerb
  const q=place(1916.4,-3.4);if(q){for(const v of[-.7,.7]){q.rod(S.met,[0,v,-.2],[0,v,1.5],.05,STEEL);q.post(0,v,.1)}q.B(S.met,0,0,2.5,.14,2.2,1.7,NAVY,true);for(const g of[-1,1])for(let k=0;k<5;k++)q.B(S.met,g*.08,0,3.3-k*.38,.02,k?.12:.26,k%2?1.2:1.4,WHITE,true)}}
 // ---- 232 and the row 234: signs over the ground floors
 {const W=wall('h232');if(W){W.B(S.met,W.L/2,3.6,.5,W.L-2,.16,1,C('#6b6761'));for(const[u,w,t,c]of[[6.6,5,'ДҮКЕН • МАГАЗИН',C('#a5521c')],[17.4,5,'АЗЫҚ-ТҮЛІК • ПРОДУКТЫ',GREEN],[28.8,4.6,'БАНКОМАТ 24',NAVY]])sign(kit,W,u,w,4.05,{text:t,color:c,height:.7,offset:.24,depth:.3})}
  const T=wall('t1');if(T){const L=T.L;foot(S,T);T.B(S.met,L/2,3.85,.35,L+.3,.95,.7,C('#3b6ea8'));sign(kit,T,4.4,5,3.85,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.75,offset:.74,depth:.04});sign(kit,T,12,4.8,3.85,{text:'ГҮЛДЕР • ЦВЕТЫ',color:C('#3b6ea8'),height:.75,offset:.74,depth:.04});sign(kit,T,19.2,4.4,3.85,{text:'Ателье',color:RED,height:.75,offset:.74,depth:.04});for(const[u,t]of[[1.8,'pharmacy'],[9,'flowers'],[15,'flowers'],[22,'clothes']])displayWindow(kit,T,u,u>20?1.5:2.2,{trade:t,top:2.9})}
  const e=wall('te');if(e){foot(S,e);e.B(S.met,e.L/2,3.85,.2,e.L,.95,.4,C('#3b6ea8'))}
  const K=wall('t2');if(K){foot(S,K);K.B(S.trim,K.L/2,3.6,.2,K.L+.3,.7,.4,C('#5a4a3c'));sign(kit,K,3.4,4.4,3.6,{text:'ДӘРІХАНА • АПТЕКА',color:GREEN,height:.6,offset:.42,depth:.04});sign(kit,K,8.8,4,3.6,{text:'БАНКОМАТ 24',color:YELLOW,height:.6,offset:.42,depth:.04});K.B(S.met,3.4,5.1,-.8,5.2,1.7,.2,BLACK);for(const u of[1.4,5.4])rod(S.met,K.at(u,3.9,-1.6),K.at(u,5.4,-.9),.04,STEEL)}
  const k=wall('t2e');if(k){foot(S,k);k.B(S.trim,k.L/2,3.6,.2,k.L,.7,.4,C('#5a4a3c'))}}
 // ---- 234a: two storeys of dark glass between stone piers under a black band, then grey plaster; the blank eastern end in white tiles under a brown band
 {const W=wall('m1');if(W){const L=W.L;foot(S,W,PLINTH,.45);curtain(kit,W,8.6,5.9,16.6,2.5,12,1,[.07,.085,.09],BLACK);W.B(S.met,8.6,8.05,.25,17.4,1.15,.5,BLACK);wallText(kit,W,'КОМПЬЮТЕРНЫЙ КЛУБ',8.6,8.05,.62,WHITE,{offset:.52});for(let i=0;i<=4;i++)W.B(S.trim,.3+i*4.18,4,.3,.55,7.4,.6,C('#8f877b'));
   W.B(S.met,8.6,3.85,.4,16.6,.9,.6,C('#5b1c1a'));sign(kit,W,4.8,5,3.85,{text:'БАНК',color:RED,height:.8,offset:.72,depth:.04});sign(kit,W,12.6,4.8,3.85,{text:'КӨШІРМЕ • КОПИЦЕНТР',color:YELLOW,height:.7,offset:.72,depth:.04});for(const[u,t]of[[6.6,'bank'],[10.8,'office']])displayWindow(kit,W,u,3.2,{trade:t,top:3.1});
   windows(S,W,Array.from({length:8},(_,i)=>18.9+i*2.3),6,1.2,1.75,WHITE);W.B(S.trim,27.2,8.3,.14,19.4,.6,.34,C('#a39a88'));W.B(S.trim,27.2,4.45,.08,19.4,.24,.2,C('#a39a88'));W.B(S.met,25,3.75,.28,6.4,.8,.4,C('#6a3b86'));sign(kit,W,25,4.8,3.75,{text:'САЛОН КРАСОТЫ',color:C('#6a3b86'),height:.7,offset:.5,depth:.04});sign(kit,W,33,4.6,3.75,{text:'АЯҚ КИІМ • ОБУВЬ',color:C('#4a4e52'),height:.7,offset:.3});for(const[u,t]of[[21.4,'salon'],[27.6,'showcase'],[35.1,'clothes']])displayWindow(kit,W,u,3,{trade:t,top:3});for(const u of[20,29.2])conditioner(S,W,u,4.95)}
  const E=wall('me');if(E){const L=E.L;foot(S,E);E.B(S.trim,L/2,3.6,.04,L,7.1,.08,WHITE);courses(S,outer(E,.075),.9,7,.8,C('#a3a29a'));E.B(S.trim,L/2,7.9,.1,L+.2,1.5,.24,BRICK)}
  const Q=wall('mw');if(Q){foot(S,Q);Q.B(S.trim,Q.L/2,8.3,.12,Q.L,.6,.3,C('#a39a88'))}}
 // ---- 234b: a long low row, beige band, some of the shutters down
 {for(const[n,B]of[['b1',[[9.6,'food','Мини-маркет',GREEN],[14.8,'bank','БАНК',RED]]],['b2',[[8.4,'cafe','Чайхана',C('#7a4a1c')],[20.4,'food','ДҮКЕН • МАГАЗИН',NAVY],[27.2,'cafe','Самса • Лагман',C('#8a5a24')],[35.6,'showcase','Телефоны • Ремонт',C('#4a4e52')]]]]){const W=wall(n);if(!W)continue;const L=W.L,H=n==='b1'?5.9:5;foot(S,W);W.B(S.trim,L/2,H-.5,.16,L+.06,1,.34,C(n==='b1'?'#8d9092':'#c4b69b'));W.B(S.met,L/2,H+.02,.2,L+.2,.12,.5,C('#6b6761'));
   B.forEach(([u,t,s,c])=>{displayWindow(kit,W,u,2.6,{trade:t,top:2.85});sign(kit,W,u,4.6,3.5,{text:s,color:c,height:.7})});if(n==='b2')for(const u of[1.4,12.2,23.8])rollShutter(kit,W,u,u<2?1.9:2.3,2.7,u>12&&u<13?C('#7d8b8f'):[.4,.4,.38]);for(const u of n==='b1'?[1.8]:[10.4,29.4,38])conditioner(S,W,u,3.2)}
  const Q=wall('bz');if(Q){foot(S,Q);Q.B(S.trim,Q.L/2,4.5,.16,Q.L,1,.34,C('#c4b69b'));windows(S,Q,[3,6.6],2,1.8,1.5)}}
 // ---- 240, the kiosk at the kerb: cream panels, shutters, a flat roof that stands out
 {for(const n of['kf','ke','kw']){const W=wall(n);if(!W)continue;const L=W.L;foot(S,W,C('#7d7a72'),.3);W.B(S.met,L/2,3.4,.35,L+1.1,.34,1.1,C('#a9a99f'));for(let u=1.3;u<L;u+=1.3)W.B(S.trim,u,1.75,.015,.05,3.1,.04,C('#9a978a'))}
  const W=wall('kf');if(W){rollShutter(kit,W,2.5,2.2,2.6,CREAM.map(v=>v*.8));W.B(S.met,5,1.15,.08,1,2.2,.1,[.36,.35,.32]);rollShutter(kit,W,7.6,2.4,2.6,CREAM.map(v=>v*.7));displayWindow(kit,W,11.2,2.4,{trade:'food',top:2.6});sign(kit,W,7.4,4,3.95,{text:'Мини-маркет',color:NAVY,height:.7,offset:.6,depth:.1});sign(kit,W,11.4,3.4,3.95,{text:'Ыстық нан',color:YELLOW,height:.7,offset:.6,depth:.1});conditioner(S,W,5,2.75)}}
 // ---- the three slabs: white loggias with round heads on the long side, a painted blind end to the street
 for(const[e,n,kind]of[['e87','n87',0],['eA','nA',1],['e94','n94',2]]){archSlab(kit,wall(e));const W=wall(n);if(!W)continue;const L=W.L,H=29,c=kind?CLAY:PINK,d=kind?C('#4a2722'):C('#a27a77');W.B(S.trim,L/2,H/2,.04,L-.06,H,.12,c);for(let f=1;f<9;f++)W.B(S.trim,L/2,.9+f*3.16,.105,L-.1,.05,.02,d);
  if(kind)for(let i=1;i<6;i++)W.B(S.trim,i*L/6,H/2,.105,.07,H-.4,.02,C('#8f7a70'));else{const w=C('#cfc6bf');for(const u of[1,L-1])W.B(S.trim,u,17,.11,.24,21.4,.03,w);for(const h of[6.3,27.7])W.B(S.trim,L/2,h,.11,L-2,.24,.03,w)}
  W.B(S.trim,L/2,29.2,.1,L+.2,.5,.4,C('#b9b2a4'));if(kind){for(let i=0;i<=5;i++){const u=.6+i*(L-1.2)/5;rod(S.met,W.at(u,29.3,-.6),W.at(u,32,-.6),.05,STEEL);rod(S.met,W.at(u,29.3,-2),W.at(u,31.6,-.6),.035,STEEL)}for(const h of[30,31,32])rod(S.met,W.at(.4,h,-.6),W.at(L-.4,h,-.6),.04,STEEL)}}
 // ---- between the two ways: one line of the old tram, wires from lamp to lamp, two blocks of concrete at the crossing
 for(const[a0,a1]of[[1866,2030],[2049,2099.6],[2106.4,2210]]){const n=Math.round((a1-a0)/9);tramTrack(kit,Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return at(a,9.65+(a-1866)*.0009)}),{color:[.075,.062,.052]})}
 if(wire){const L=[[1826.6,9.4],...POLES];for(let i=0;i+1<L.length;i++){const p=at(...L[i]),q=at(...L[i+1]);if(!here(...p))continue;for(const[o,h]of[[-.18,8.2],[.18,8.2],[0,7.8]])wire([p[0]-kit.X+U[1]*o,kit.y(...p)+h,p[1]-kit.Z-U[0]*o],[q[0]-kit.X+U[1]*o,kit.y(...q)+h,q[1]-kit.Z-U[0]*o],.55,.1,.13,5)}}
 for(const[c,y]of[[9.9,4],[11.4,-7]]){const q=place(2031.6,c,y);if(q){q.B(S.trim,0,0,.12,.62,.44,1.2,C('#8e8c86'),false);q.B(S.trim,0,0,.55,.34,.6,1.2,C('#a19f98'),false)}}
 // ---- signs and lights
 crossingArm(place(2023.4,23.8),{reach:4});{const q=place(2023.6,-2.7);crossingArm(q,{side:1,g:1,reach:4});roadSign(q,{h:5.6,w:.95,g:-1,v:4,post:false})}roadSign(place(1956.8,23.2),{h:2.6});roadSign(place(2097.6,23.4),{kind:'bus',h:2.9});roadSign(place(2140,-2),{kind:'bus',h:2.8,g:1});roadSign(place(2089.4,-2.2),{kind:'parking',h:2.6,g:1});turnSign(place(2094.6,12),{kind:'back'});turnSign(place(2108.4,12),{kind:'back',g:1});noseSign(place(2050.9,9.5));noStopSign(place(2201,24.2));
 {const q=place(2056.4,24);if(q){const G=[.52,.53,.5];q.rod(S.met,[0,0,-.2],[0,0,4.4],.09,G);q.rod(S.met,[0,0,4.4],[0,-1.8,5.5],.06,G);q.rod(S.met,[0,-1.8,5.5],[0,-5,5.9],.05,G);q.post(0,0,.15);roadSign(q,{kind:'bus',h:5.5,w:.95,v:-5,post:false})}}
 for(const[a,c,g]of[[2032.8,24.2,-1],[2051,-3.2,1]])signalPost(place(a,c),{arm:.9,side:c>0?-1:1,g});signalPost(place(2051.8,24.6,90),{arm:.9,side:1});signalPost(place(2032.2,-8.2,90),{arm:.9,side:1,g:1});
 const TRUSS=C('#b4b6b5');roadFrame(kit,at(2202.4,12.2),at(2202.4,24.6),{legs:TRUSS,foot:TRUSS,bays:12});hungSignal(place(2202.2,18.4),6.4,-1);{const q=place(2202,18.4);if(q)for(const v of[-2.2,1.8]){q.B(S.met,0,v,6.45,.06,.85,1.7,C('#1f63c0'),true);for(const e of[-.42,.42]){const f=(P,c)=>q.Q(S.met,P.map(([a,b])=>[-.045,v+e+a,6.45+b]),[-1,0],c),w=[.72,.72,.7];f([[-.05,-.32],[.05,-.32],[.05,.1],[-.05,.1]],w);f([[-.16,.08],[.16,.08],[0,.34],[0,.34]],w)}}}
 signalPost(place(2205,-3.4,90),{arm:.9,side:1,g:1});
 // ---- the blue board with the rates at the way in to the lot, the back of a small hoarding, the post of the hired bicycles
 {const q=place(2093.6,-5.3);if(q){q.B(S.met,0,0,1.6,.24,3.4,.3,STEEL,false);q.B(S.met,0,0,4.4,.3,3,1.7,NAVY,true);for(const g of[-1,1]){q.B(S.met,g*.16,0,5.5,.02,.4,1.4,WHITE,true);for(let k=0;k<5;k++){q.B(S.met,g*.16,.38,4.9-k*.42,.02,.26,.55,C('#c9b26a'),true);q.B(S.met,g*.16,-.38,4.9-k*.42,.02,.26,.55,C('#7fb0c9'),true)}}q.post(0,0,.25)}
  const h=place(2071.8,-5.2);if(h){h.rod(S.met,[0,0,-.2],[0,0,2.2],.07,STEEL);h.B(S.met,0,0,3,.16,1.9,1.3,[.36,.37,.37],true);h.post(0,0,.12)}
  const b=place(2053.2,-5.4);if(b){b.B(S.met,0,0,1.1,.22,2.4,.75,WHITE,false);b.B(S.met,-.12,0,1.6,.02,.9,.6,GREEN,true);b.B(S.met,.12,0,1.6,.02,.9,.6,GREEN,true);b.post(0,0,.35)}}
}
