// Zone sayran: lake Sayran and the coach station. How to fill it: README.md here.
export default {id:'sayran',box:[-9000,-600,-5600,3200],
 paving:[
  /* Tole bi, Anosov to Ozal: the same grey as east of Anosov */{o:[-3660,731],u:[-.99519,.0977],a:[1866,2212],b:[-36,46],band:[13,13]},
  {o:[-6212,998],u:[-.96559,.26006],a:[4,357],b:[-26,54],band:[300,301]},
  /* Tole bi between Ozal and Brusilovsky: grey, the pavements there are old asphalt */{o:[-5868,946],u:[-.98877,.14947],a:[5,346],b:[-16,62],band:[300,301]},
  /* Tole bi, Utegen Batyr to Otarskaya: plain grey */{o:[-7870,1452],u:[-.92038,.39103],a:[23,572],b:[-26,86],band:[300,301]},
  /* Tole bi west of Otarskaya: worn grey, without the red belts */{o:[-8409,1681],u:[-.95347,.30145],a:[8,441],b:[-36,49],band:[900,901]},
  /* Tole bi, Tlendiev to Surikov lane: plain grey pavements along both pieces */{o:[-6561,1092],u:[-.97156,.23675],a:[8,854],b:[-42,38],band:[300,301]},
  /* Tole bi, Surikov lane to Utegen Batyr: the promenade and its square pale, the pavements plain grey */...[[13,110,-92,-32],[110,150,-76,-25],[150,183,-68,-21.4],[183,219,-171,-16.5]].map(([a,b,c,d])=>({o:[-7381,1291],u:[-.94983,.31272],a:[a,b],b:[c,d],band:[-300,300],pale:[.47,.455,.42]})),{o:[-7381,1291],u:[-.94983,.31272],a:[9,503],b:[-31,48],band:[300,301]},
  /* the promenade of the lake: pale slabs, first the square before the gate */{o:[-6971,1192],u:[-.97207,.23472],a:[44,90],b:[-204,-23.4],band:[-300,300],pale:[.47,.455,.42]},{o:[-6971,1192],u:[-.97207,.23472],a:[90,434],b:[-92,-31.6],band:[-300,300],pale:[.47,.455,.42]}],
 load:()=>import('./sayran.data.js')};
