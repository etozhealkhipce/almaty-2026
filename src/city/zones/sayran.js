// Zone sayran: lake Sayran and the coach station. How to fill it: README.md here.
export default {id:'sayran',box:[-9000,-600,-5600,3200],
 paving:[
  {o:[-6212,998],u:[-.96559,.26006],a:[4,357],b:[-26,54],band:[300,301]},
  /* Tole bi between Ozal and Brusilovsky: grey, the pavements there are old asphalt */{o:[-5868,946],u:[-.98877,.14947],a:[5,346],b:[-16,62],band:[300,301]},
  /* Tole bi west of Otarskaya: worn grey, without the red belts */{o:[-8409,1681],u:[-.95347,.30145],a:[8,441],b:[-36,49],band:[900,901]},
  /* Tole bi, Tlendiev to Surikov lane: plain grey pavements along the whole piece */{o:[-6561,1092],u:[-.97156,.23675],a:[8,420],b:[-42,38],band:[300,301]}],
 load:()=>import('./sayran.data.js')};
