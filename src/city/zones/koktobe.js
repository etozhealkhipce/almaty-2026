// Zone koktobe: the slopes east of Dostyk under Kok-Tobe. Dostyk itself runs west of the box and belongs to other zones. How to fill it: README.md here.
// The gully under the flyover of Tole bi and the hill its tunnel runs through: the grid from space had made one even slope of them, the road lay in the grass before the tunnel and the roof of the tunnel stuck out behind it.
// Nodes of the grid [x, z, height]: the gully 5 m under the bridge, over the portal as much earth as on the photograph of June 2023, from there evenly down to the old ground
const NODES=[[1728,256,13.5],[1760,224,13.6],[1760,256,15.4],[1760,288,18.6],[1792,224,15],[1792,256,18],[1792,288,21.8],[1824,224,17.5],[1824,256,20.5],[1856,192,27],[1856,224,33],[1856,256,33.5],[1856,288,33.8],
 [1888,96,21.4],[1888,128,24.5],[1888,160,27.3],[1888,192,30.2],[1888,224,33],[1888,256,33.8],[1888,288,34],[1920,160,28.5],[1920,192,31],[1920,224,33.2],[1920,256,33.8],
 // east of the tunnel the road comes out level with the ground and climbs evenly to where the side roads leave the flyover; these follow the ground on both sides of its walls
 [1952,224,27.3],[1952,256,27.3],[1984,224,28.8],[1984,256,28.8],[2016,224,30.2],[2016,256,30.2],[2048,224,31.6],[2048,256,31.6],[2080,224,33.1],[2080,256,33.1],[2112,224,34.4],[2112,256,34.5],[2144,224,35.4],[2144,256,35.8],[2176,224,36.5],[2176,256,37.1],
 // the hill behind the wall at the bend
 [2496,160,58],[2528,160,61.5],[2528,192,61.5],[2528,224,58.5]];
export default {id:'koktobe',box:[900,0,2800,3800],
 pads:NODES.map(([x,z,y])=>({ring:[[x-1,z-1],[x+1,z-1],[x+1,z+1],[x-1,z+1]],y})),
 areas:[[996,340,45],[1000,410,45],[1007,490,45],[1014,570,45],[1023,650,45],[1030,730,45],[1034,810,45],[1041,890,45],[1048,970,45],[1046,1045,45],[1018,1115,45],[1002,1190,45],[991,1265,45],[979,1340,45],[969,1405,35]],
 // the lanes in the gully under the flyover: too narrow for a row of parked cars, and on the satellite there is none
 nopark:[[1710.3,212.4,4],[1760.3,213.3,4],[1696.2,170.2,4],/* Baglanova street over the tunnel */[1888.7,224.6,4],
  // the mouth of the tunnel, the lanes that part at the ramp and the side roads: no row of cars on any photograph
  [1952,239.3,7],[2033.8,239,7],[2048,239,9],[2084,238.6,6],[2087,254,4],[2088,224.5,4],[2212,223,4],[2220,253.4,4],[2284,253.9,4],[2283.5,221.6,4],[2299.7,220,4],[2315,266,4],[2313.4,218.2,4]],
 load:()=>import('./koktobe.data.js')};
