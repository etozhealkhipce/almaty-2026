// Which series an ordinary house belongs to, and its colours. No three, no page: the worker, node and the centre use the same rules.
// OpenStreetMap has a year for very few houses, so the series comes from storeys, kind, footprint and the part of the city.
// Facade styles (src/facade.js): 0 khrushchevka (brick, plaster, panel) · 1 Stalin era · 2 nine-storey panel with ornament · 3 shop · 4 plain · 5 glass · 6 old wooden ·
// 7 late Soviet office with ribs · 8 low plaster · 9 market hall · 10 shell stone and slabs, 1970s-80s centre · 11 new residential · 12 modernist bands · 13 private house
// 14 the old factory with arches on Tole bi · 15 hall without windows, white panels when the seed is over .5 · 16 concrete frame of a building site
/** width of a window bay in metres, by style */
export const BAY=[3.1,3,3.3,3.9,5,1.5,2.35,3,3.1,4.4,3.2,2.9,3,3.4,7.6,6,3.6];
export const bays=(k,L)=>{const n=Math.max(1,Math.floor((L-.9)/BAY[k]));return[n,(L-.9)/n]};
/** 0…1 from a place, the same in every tile, batch and stage of detail */
export const hash=(x,z,k=0)=>{let h=Math.imul(Math.round(x*2),374761393)+Math.imul(Math.round(z*2),668265263)+Math.imul(k+1,974634777);h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>16)>>>0)/4294967296};
// the parts of the city in metres of the game (x east, z south): the old centre with its Stalin and Brezhnev quarters, and the panel districts in the west
const inOld=(x,z)=>x>-2700&&x<1100&&z>-1700&&z<2700,inWest=(x,z)=>x<-3600&&x>-11500&&z>-900&&z<7600;
// measured on street photographs, house by house: docs/HOUSES-COLOURS.md. A colour stands in a list as often as it was met, so change the table there first (band is not measured yet)
export const WALLS={
 stalin:['#d3bb99','#d9c9a6','#d2c2a8','#e6dcc2','#c9b9a2','#d8c08f','#c99a45'],plaster:['#d9a25f','#ceb1ac','#a7a6a7','#c4b189','#c9a27c','#d8d5cb','#dcdadc','#b9bcb9'],
 brick:['#8a7c72','#7d7873','#877d74','#8f8b86','#8a7b78','#96887a'],panel:['#aaa69f','#979289','#a89f91','#b8aea1','#c6b8a7','#978d7f'],nine:['#b8a793','#a8a299','#9f9486','#b8b1a8','#968b7c','#b2a08c','#9c8f88','#c0a78e','#a29f92','#b3a98f','#bfb6a5','#c2b9a1','#d9a24a','#b6bab2'],
 stone:['#aba79f','#c9b69f','#a8997b','#cdb08c','#8f897f'],fresh:['#e1b8aa','#e3ddd0','#ece4d4','#e6e0da','#c3c6cc','#ac9d9c','#b09c86','#909da8','#8b8681','#c0a499','#5c5f66'],band:['#dcd8cd','#cec8b9','#c3beb3','#e3e0d7'],
 low:['#a09789','#958b7d','#a39b98','#9c9082','#c29a4c','#cfc3a4'],home:['#e3dfd6','#a39c93','#9a6a5c','#b8ab9f','#a5a19f','#a39682','#d6d7dc','#a9b7c4','#9c7d68','#8f8880','#aaa097']};
/** roofs: slate is a grey without any colour, the shader makes waves of it; painted tin and zinc (the bluish greys) have a colour */
export const ROOF={tin:['#7a3f30','#857577','#a09391','#6f4a3a','#5d6b62'],slate:['#8e8e8e','#7c7c7c','#6a6a6a','#9ba2ac'],sheet:['#5f7768','#60727d','#8f5a5c','#b5a294','#a06870','#8a6f69','#a9b2b9'],flat:'#77756f'};
/** the colours tools/city/prepare.py gives when the map has none: they may be replaced, a mapped colour never */
export const GUESS=new Set(['#dfd0a8','#d9c9a5','#e3d8bd','#cfc3a8','#d8b98a','#e0cdb0','#c9cbc4','#d5c1a0','#e6dfcd','#c8a98a','#e9e4d8','#d8c8a4','#b9795a','#c98f62','#e6d2a0','#cfd3cf','#a86f52','#efe9dc','#c9b48c','#bfc7c2','#77756f','#5d6b62','#7a4038','#6d7278','#4f6a5c','#8a4a36','#6b3a30','#59626b','#3f5a4c','#7d7f80','#94553c']);
/** houses recognised on photographs: the middle of the house, style, wall, roof, seed */
const KNOWN=[[-2310,1938,0,'#e9e6dc','#8e8e8e',.5],[-603,375,1,'#b5b3b0','#5d6b62',.8],[-1175,328,1,'#e6c98a','#6f4a3a',.8],[-1131,347,1,'#e6c98a','#6f4a3a',.8],[-348,1524,10,'#a8a399',null,.8],[-210,1513,10,'#aaa59b',null,.8]];
const pick=(l,r)=>l[Math.min(l.length-1,r*l.length|0)];
/** b: {k flat|tower|office|plain|retail, lv, h, a, s roof, st, kind?, free: colours are guesses of the bake}; x,z = middle of the house in the city. Returns {k, wall, roof, sd}: wall and roof null = keep the colours of the map */
export function series(b,x,z,len=0){const r=hash(x,z),q=hash(x,z,1),c=hash(x,z,2),d=hash(x,z,3),old=inOld(x,z),west=inWest(x,z),lv=b.lv,res=b.k==='flat'||b.k==='tower',pitched=b.s!=='flat'&&b.s!=='dome';
 for(const o of KNOWN)if(Math.abs(o[0]-x)<9&&Math.abs(o[1]-z)<9&&res&&lv>2)return{k:o[2],wall:o[3],roof:o[4]&&(pitched?o[4]:null),sd:o[5],known:true};
 // nine storeys: the green mosaic is on every tenth house, the seeds under .55 stand for it
 const n9=d<.1?d*5:.5+.5*d;const S=(k,wall,roof=null,sd=k===2?n9:d)=>({k,wall:pick(WALLS[wall],c),roof:roof&&pick(ROOF[roof],q),sd});
 if(b.st==='g')return S(5,'fresh');if(b.st==='h'&&lv<=2)return S(6,'home');
 if(b.kind===5)return S(lv<=2&&b.a<600?13:8,'home',q<.45?'slate':'sheet');
 if(b.k==='retail')return S(3,'band');if(b.k==='plain'&&b.h<=6)return S(4,'panel');
 if(res){
  if(lv<=2)return S(8,'low',q<.6?'slate':'tin');
  if(lv<=4){if(old&&(lv===3?r<.8:r<.5))return S(1,'stalin','tin');
   // of 22 houses on photographs 6 are bare brick, 8 panels, 8 painted or sheathed; panels stand in the centre too
   const m=west?.1+.9*d:d;return S(0,m<.34?'brick':m<.67?'plaster':'panel','slate',m)}
  if(lv<=6){if(r<(old?.42:west?.12:.25))return S(10,'stone','slate');const m=west?.1+.9*d:d;return S(0,m<.34?'brick':m<.67?'plaster':'panel','slate',m)}
  if(len>62&&lv<=10)return r<.2?S(10,'stone'):S(2,'nine');// long slabs of flats were built before 1991, the new ones are compact
  if(lv<=8)return r<.45?S(10,'stone'):r<.75?S(2,'nine'):S(11,'fresh');
  if(lv<=10)return r<(west?.88:old?.62:.6)?S(2,'nine'):S(11,'fresh');
  if(lv<=12)return r<(west?.6:.35)?S(2,'nine'):S(11,'fresh');return r<.12?S(5,'fresh'):S(11,'fresh')}
 // offices, schools, clinics and houses the map knows nothing about
 if(b.kind===8)return lv<=1?S(8,'low','tin'):r<.4&&old?S(1,'stalin','tin'):r<.75?S(12,'band'):S(7,'band');
 if(lv>=7)return r<.3?S(5,'fresh'):r<.7?S(12,'band'):S(7,'band');
 if(lv>=3)return pitched?old&&r<.75?S(1,'stalin','tin'):S(0,'plaster','tin',.36+.3*d):r<.3?S(7,'band'):r<.6?S(12,'band'):r<.8?S(10,'stone'):r<.9?S(5,'fresh'):S(11,'fresh');
 return pitched||b.a<260?S(8,'low',q<.4?'slate':'tin'):r<.55?S(8,'low'):r<.8?S(12,'band'):S(7,'band')}
// ---------------------------------------------------------------- tall new houses
// Style 11 repeats one storey: at twelve storeys and more it read as a block of five that was pulled up. Such a house gets a foot of stone, its two highest storeys in the colour of its insets under a cornice, and a machine floor.
// Drawn by the block of style 11 in src/facade.js, by tall.js (roof) and by far.js (horizon). Only for looks guessed by the rules: a house of a zone and a landmark keep theirs, and so do all other styles.
/** 0 = no such house, else the variant 1…3; + 4 when the wall colour comes from the map: then the walls keep it from top to foot and only cornice and machine floor are added. b.sr = what series() gave */
export const tall=b=>{const S=b.sr;return!S||b.look||S.known||S.k!==11||b.lv<12||b.m?0:1+(S.sd*997%1*3|0)+(GUESS.has(b.c)?0:4)};
/** stone of the foot by variant 1…3 and the colours of the insets, linear: the same numbers as in src/facade.js */
export const STONE=[[.13,.127,.122],[.44,.395,.32],[.21,.135,.1]],INSET=[[.62,.22,.035],[.17,.075,.055],[.17,.165,.155],[.19,.03,.045],[.62,.6,.56],[.66,.42,.05],[.2,.12,.09],[.68,.66,.61],[.1,.105,.115]];
/** which of INSET a house with the seed sd has, as the shader finds it */
export const inset=sd=>{const s=Math.round(sd*1024)/1024,h=(s*37+.13)%1;return Math.abs((s*100+.5)%1-.5)>.06?h<.2?0:h<.4?1:h<.6?2:h<.75?3:4:s<.25?5:s<.5?6:s<.75?7:8};
/** the machine floor by variant: share of the length and of the width of the house, height in metres */
export const MACHINE=[null,[.42,.42,3.6],[.62,.36,3.2],[.3,.6,4.2]];
/** one byte for the box on the horizon (far.bin, section 3); + 128 = no machine floor, after raise() of tall.js has looked for a place */
export const tallByte=b=>{const t=tall(b);return t&&t+8*inset(b.sr.sd)+(b.mf?0:128)};
