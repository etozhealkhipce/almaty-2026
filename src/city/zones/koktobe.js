// Zone koktobe: the slopes east of Dostyk under Kok-Tobe. Dostyk itself runs west of the box and belongs to other zones. How to fill it: README.md here.
// The gully under the flyover of Tole bi and the hill its tunnel runs through: the grid from space had made one even slope of them, the road lay in the grass before the tunnel and the roof of the tunnel stuck out behind it.
// Nodes of the grid [x, z, height]: the gully 5 m under the bridge, over the portal as much earth as on the photograph of June 2023, from there evenly down to the old ground
const NODES=[[1728,256,13.5],[1760,224,13.6],[1760,256,15.4],[1760,288,18.6],[1792,224,15],[1792,256,18],[1792,288,21.8],[1824,224,17.5],[1824,256,20.5],[1856,192,27],[1856,224,33],[1856,256,33.5],[1856,288,33.8],
 [1888,96,21.4],[1888,128,24.5],[1888,160,27.3],[1888,192,30.2],[1888,224,33],[1888,256,33.8],[1888,288,34],[1920,160,28.5],[1920,192,31],[1920,224,33.2],[1920,256,33.8],[1952,224,33]];
export default {id:'koktobe',box:[900,0,2800,3800],
 pads:NODES.map(([x,z,y])=>({ring:[[x-1,z-1],[x+1,z-1],[x+1,z+1],[x-1,z+1]],y})),
 areas:[[996,340,45],[1000,410,45],[1007,490,45],[1014,570,45],[1023,650,45],[1030,730,45],[1034,810,45],[1041,890,45],[1048,970,45],[1046,1045,45],[1018,1115,45],[1002,1190,45],[991,1265,45],[979,1340,45],[969,1405,35]],
 // the lanes in the gully under the flyover: too narrow for a row of parked cars, and on the satellite there is none
 nopark:[[1710.3,212.4,4],[1760.3,213.3,4],[1696.2,170.2,4],/* Baglanova street over the tunnel */[1888.7,224.6,4]],
 load:()=>import('./koktobe.data.js')};
