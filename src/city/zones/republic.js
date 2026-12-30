// Zone republic: Republic Square, the museum, Nurly Tau, Dostyk avenue up to Al-Farabi and on to z 3800. How to fill it: README.md here.
export default {id:'republic',box:[-1700,1800,900,3800],
 // the circles end before the crossings with lights: inside them the rules would put railings there, and the photographs show none
 areas:[[312,1836,74],[318,1910,74],[325,1990,74],[332,2072,70],[346,2222,66],[350,2270,56],[362,2400,60],[252,2152,64],[170,2160,70],[-20,2177,70],[-120,2188,74],[-220,2200,74],[-268,2204,58],[376,2500,60],[397,2580,74],[414,2640,46],[446,2755,58],[486,2895,70],[526,3033,56],[563,3165,64],[585,3240,74],[597,3285,40],[635,3420,34],[649,3472,74],[664,3525,32],[695,3635,68],[716,3710,74],[733,3770,60],/* a node of Abai avenue west of Nazarbaev: a row of parked cars at the north kerb, as on every picture */[-411,1798,4]],
 // but it ends before the bus stop at the theatre, and nobody parks between Abylai Khan and Chaikovsky
 noslots:[[-1105,1780,-618,1890]],
 // Seifullin between its concrete walls: nobody parks on the carriageway (photograph of 19 June 2026)
 nopark:[[-1316,2882,50]],
 load:()=>import('./republic.data.js')};
