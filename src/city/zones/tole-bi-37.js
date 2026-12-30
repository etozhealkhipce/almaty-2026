// Aibergenova to Targap. Metres west and south of the datum, not of the curving median.
import {modern,fence,streetLamp} from './street-kit.js';
const at=(m,z)=>[-12698-m,3760+z],points=P=>P.map(p=>at(...p));
// Private plots: keep the mapped storeys and ridge types. Roof tones from the aerial view;
// there are no street views of these walls after the widening.
const home=(m,z,lv,wall,roof,sd)=>[...at(m,z),{kind:5,k:13,lv,wall,roof,sd,shape:lv===1?2:1}];
export const houses=[
 home(0,-37,2,'#d2c3ad','#7a7974',.24),home(12,69,1,'#c7b9a2','#807a72',.57), // Aibergenova 43, 38A
 home(91,44,2,'#d7cdb5','#797e7b',.18),home(82,64,2,'#bd9b7d','#575d56',.63), // Zhakayev 81, 83
 home(139,52,1,'#ccbda6','#959992',.32),home(118,60,1,'#b69c85','#6b7b7d',.87), // 84, 86
 home(137,-69,1,'#cdb696','#85685a',.42),home(183,-77,2,'#d4c9b8','#586c67',.71), // 73, 74
 home(255,-70,2,'#c9b49c','#747b79',.37),home(299,-65,1,'#b7b2a1','#797a70',.81), // Zhualy 123, 116
 home(353,-48,2,'#c9bfad','#445985',.29), // blue roof east of Targap
 [...at(197,27),{gone:true}],
 // Premyera: cream concrete, russet bays and base, residential rather than a retail podium.
 [...at(235,59),modern({lv:14,sd:.37,wall:'#e4dad0',plinth:'#965e53',shops:0})],
 [...at(281,74),modern({lv:12,sd:.41,wall:'#e2d9ca',plinth:'#9c6657',shops:0})]
];
// Zhualy 129: the tip of the old lot protruded into the new service lane.
// Clip that corner back to the footway; retain the oblique walls around the yard.
export const build=[{ring:points([[210.6,24.4],[200,20],[186,21.5],[181.6,31.1],[203.9,40.3]]).flat(),
 kind:4,k:8,lv:2,h:7.1,shape:1,sd:.31,wall:'#c8b99e',roof:'#999489',shops:0,balconies:false}];

// Fill gaps along the outside of both service lanes. Inlays stop at the actual asphalt,
// including the branch of Zhakayev and the turn into the estate. No second kerb there.
const walk=P=>[2,points(P),null,true];
export const inlay=[
 walk([[96,-35.7],[112,-39],[124,-41],[140,-44],[140,-41.6],[124,-38.6],[112,-36.6],[96,-33.3]]),
 walk([[34,37.8],[43,37.8],[56,39.1],[111,28.7],[132,24.8],[185,18.3],[199,16.7],[211,16.5],[220,17.8],[226,21],[225,23.4],[219,20],[211,18.8],[199,19],[185,20.6],[132,27.1],[111,31],[56,41.4],[43,40.1],[34,40.1]]),
 walk([[233,11],[235,11],[234,27],[253,35.8],[252,37.9],[231.6,28.6]]),
 // The short approaches from the front plots, not across the whole verge.
 walk([[90,33],[93,32.4],[91,37.3],[88,36]]),
 walk([[134,26],[137,25.5],[137,44.9],[134,44]]),
 walk([[236,34],[238.5,35],[237,43],[234.8,43]]),
 walk([[274,50],[276,51],[273,65],[270.8,64]])
];
export const fences=[
 fence(points([[172,-61],[174,-52],[196,-51.5]]),4,1.65),
 fence(points([[201,-51.6],[222,-52],[226,-60]]),1,1.45),
 fence(points([[285,-49],[312,-44],[315,-52]]),4,1.7),
 fence(points([[321,-42],[339,-38],[344,-48]]),4,1.55),
 fence(points([[120,42],[125,31],[132,30]]),4,1.6),
 fence(points([[140,29],[157,27],[160,38]]),1,1.45),
 // Low open railing beside the parking drive; breaks at both paths and the fork.
 fence(points([[240,36.8],[249,40.8],[257,44.4]]),0,.87),
 fence(points([[269,49],[273,50.9]]),0,.87),fence(points([[278,53],[295,60.9]]),0,.87)
];
// The aerial view shows cleared ground, not the mature forest generated along all
// three parallel roads. Keep the lamp bearings of the tile on each separate curve.
export const clear=[points([[0,-48],[354,-48],[354,45],[0,45]])];
export const lamps=[
 [9.3,11.45,4.909],[42.75,-6.7,1.761],[76.3,-2.75,4.939],[105.05,-21.25,1.761],[138.6,-15.5,4.878],[169.05,-29.7,1.657],[201.75,-19.9,4.761],[234,-30.9,1.473],[264.05,-15.8,4.51],[297.7,-20.55,1.368],[326.75,-2.95,4.51],
 [336.2,28.35,4.51],[307.15,10.7,1.368],[273.5,15.35,4.51],[244.3,-2.35,1.393],[211.5,6.45,4.719],[178.9,-3.5,1.681],[148.55,11.8,4.841],[115.15,5.35,1.749],[85.7,22.3,4.89],
 [14,39.35,4.896],[21.4,19.2,3.35],[18.45,-15.25,1.779],[81.1,-28.35,1.779],[139.3,-38.65,1.724],[159.75,-41.6,1.583],[191.9,-30.7,4.725],[223.75,-42.6,1.583],[255.1,-30.35,4.602],[278.15,-38.15,1.393],[341.15,-26.7,1.393],[232.9,32.85,5.872]
].map(([m,z,a])=>streetLamp(at(m,z),a));
export const trees=[
 [33,-33,6.4,'elm'],[41,-44,8.2,1],[56,-33,3.1,4],[76,-38,5.6,'elm'],
 [46,45,5.5,'elm'],[72,42,3.2,4],[115,34,7.6,1],[128,37,4.8,'elm'],[154,35,6.9,'elm'],[157,38,2.1,4],[172,39,9.3,1],
 [174,-49,5.8,'elm'],[193,-49,3.6,4],[219,-49,6.3,1],[294,-45,6.5,'elm'],[317,-42,5.3,1],[330,-36,2.5,4],[341,-36,6.7,'elm'],
 [222,33,5.4,'elm'],[245,23,2.7,4],[249,21,4.6,'elm'],[265,27,6.4,'elm'],[269,29,3.7,3],[282,38,5.1,'elm'],[305,35,2.9,4],[323,40,6.6,1],[335,38,4.3,'elm'],
 // Small, intermittent planting in the open centre, between the two paths.
 [48,11.6,2.5,4],[53,10.4,3.9,'elm'],[74,6.7,4.5,'elm'],[89,3.3,2.2,4],[118,-3,4.9,'elm'],[127,-4.7,3.2,4],[152,-8.4,4.1,'elm'],[184,-11.5,3.8,'elm'],[196,-12,2.2,4],[202,-12.4,2.9,4],[224,-12.1,4.9,'elm'],[251,-9,3.5,'elm'],[280,-3.4,4.6,'elm'],[287,-2,2.6,4],[310,2.7,4.1,'elm'],[342,9.5,5.6,'elm']
].map(([m,z,h,k])=>[...at(m,z),h,k]);
