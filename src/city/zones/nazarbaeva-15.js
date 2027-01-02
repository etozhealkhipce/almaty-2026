// Nazarbaev 15: Tokmakskaya to the fork north of Raiymbek. Footprints and crossings
// from the tiles; street faces from KartaView 6002969, 6046249, 6204857 and 6215465 (2022).
import {SHOP} from './kit.js';
import {five,modern,stalin,showcase,walls} from './street-kit.js';

// The roofs in the map start at 4.1 m and have no walls below them. The real
// portals are enclosed, over stairs that are not modelled in the tile.
const portals=[
 // South-west and south-east corners of Raiymbek.
 [[-714.70,-1251.95],[-714.15,-1244.45],[-731.15,-1242.95],[-731.80,-1250.50]],
 [[-656.45,-1255.45],[-639.35,-1257.15],[-638.80,-1248.70],[-655.90,-1247.30]],
 // North-west and north-east corners.
 [[-736.75,-1303.00],[-719.95,-1304.45],[-719.40,-1297.25],[-736.10,-1295.80]],
 [[-663.00,-1311.80],[-644.60,-1313.85],[-643.65,-1305.60],[-662.10,-1303.65]],
 // Two more exits beside the bus stops north of the junction.
 [[-718.55,-1483.65],[-710.30,-1484.05],[-709.55,-1464.10],[-717.90,-1464.00]],
 [[-673.55,-1483.15],[-665.30,-1483.55],[-664.60,-1463.60],[-672.95,-1463.50]],
];
const middle=P=>[0,1].map(i=>P.reduce((s,p)=>s+p[i],0)/P.length);
const portal=SHOP(1,'#886452',{
 kind:2,k:7,shops:0,h:3.05,shape:2,roof:'#777b78',entrances:[],balconies:false,
});
export const build=portals.map(P=>({...portal,ring:P.flat()}));
// Roof-only footprints did not reserve ground space for walls or prevent trees.
export const clear=portals;

const salon=[-737.6,-1331.2];
export const houses=[
 ...portals.map(P=>[...middle(P),{gone:true,pass:true}]),
 // No. 27: the visible warm end wall; keep the mapped entrances.
 [-699.9,-1181.6,stalin({lv:4,h:13.7,wall:'#b49676',plinth:'#716962',roof:'#8f9290'})],
 // No. 32 / 100: the long apartment slab with a darker street level.
 [-649.4,-1232.5,five('panel',{h:17,wall:'#aa947d',plinth:'#62574d',sd:.57,shape:1,roof:'#77736e'})],
 // No. 115/23: the upper light panels and clerestory use the hall series.
 [...salon,{kind:4,lv:2,k:15,sd:.26,h:7.4,wall:'#d3d4d1',shape:0,roof:'#92948e',bare:true}],
 // No. 26: the low pale building behind the east verge.
 [-648.5,-1407,stalin({kind:4,lv:2,h:7.4,k:8,wall:'#d3cfc0',roof:'#b5ac94',balconies:false})],
 // No. 28a k1: light cement panels with warm inserts and glazed balconies.
 [-616,-1460,modern({kind:3,lv:13,h:42,sd:.42,wall:'#d5d0c4',shape:0,roof:'#878782',shops:0})],
];

// The two paved strips on the street-facing sides of the northern portals.
// Stop at the ends of the walls rather than cutting across the access roads.
export const inlay=[
 [2,[[-710.55,-1483.85],[-708.0,-1484.0],[-707.2,-1464.1],[-709.65,-1464.01]]],
 [2,[[-673.35,-1483.05],[-675.9,-1482.90],[-675.30,-1463.45],[-672.76,-1463.45]]],
];

const showroom={
 east:[...salon,-705.50,-1314.90,-709.10,-1353.05],
 south:[...salon,-766.10,-1309.25,-705.50,-1314.90],
};
export function draw(kit){
 if(!kit.here(...salon))return;
 const {wall}=walls(kit,showroom);
 // Reuse the tile's glass; leave a strip of the wall between the tall panes.
 for(const name of Object.keys(showroom)){
  const W=wall(name);if(!W)continue;
  const n=Math.round((W.L-1.6)/2.8),bay=(W.L-1.6)/n;
  for(let i=0;i<n;i++)showcase(kit,W,.8+(i+.5)*bay,bay-.21,{bottom:.52,top:3.0,depth:.065,color:[.098,.124,.135]});
 }
}
