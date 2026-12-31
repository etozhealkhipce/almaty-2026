// Zone centre: the old centre: Panfilov park, Green Bazaar, Arbat. How to fill it: README.md here.
export default {id:'centre',box:[-1150,-1100,740,620],load:()=>import('./centre.data.js'),
 kerbcars:[/* Tole bi, Valikhanov to Tulebaev: the drives named in tole-bi-02.js */[-228.6,399.2,140],/* Kazybek bi, Tulebaev to Panfilov: traffic keeps to the inner lanes, the cars themselves are in kazybek-bi-03.js */[-485.6,236.6,7],[-606.2,246.1,7]],
 // the Arbat: grey pavers in three tones, a pale band in the middle; metres along it from the kerb of Abylai Khan street and across it
 noslots:[[-690,214,-405,272],[-1095,270,-985,306]],/* Kazybek bi, Tulebaev to Panfilov and Abylai Khan to Zheltoksan: the parked cars are placed by kazybek-bi-03.js and kazybek-bi-04.js */nocars:[[-885.6,-333.1,5]],/* Baiseitova street runs out in the Arbat */paving:[{o:[-1013.6,-320.9],u:[.9948,-.10184],a:[-8,402],b:[-21.5,21.5],band:[-2.4,2.4]}]};
