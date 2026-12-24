// Zone medeu: the road to Medeu, the rink, the dam. How to fill it: README.md here.
export default {id:'medeu',box:[2800,6200,9500,12500],
 pads:[
 // the rink of the high mountain stadium: a level floor cut into the slope
 {y:903.4,ring:[[8490.7,11190.1],[8581.5,11114.8],[8662.5,11190.6],[8689.6,11220.1],[8693.0,11258.8],[8681.4,11291.8],[8655.3,11313.5],[8618.9,11322.9],[8584.8,11306.9]]},
 // the top of the dam: a level road, the edge of the slope at z = 11936
 {min:1070.4,ring:[[8690,11930],[9100,11930],[9100,11975],[8690,11975]]},
 // and the slope under it: steep, so that one looks down on the rink
 {max:1058.5,ring:[[8740,11898],[8960,11898],[8960,11910],[8740,11910]]}]};
