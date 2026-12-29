// id of sites.js → builder(kit, site)
import {opera} from './opera.js';import {monument,towerW,towerE,arcE,arcW,akimat} from './square.js';import {hotel,palace} from './abai.js';import {almatytowers,rahat} from './towers.js';
import {govhouse,circus} from './old.js';
import {almaty2} from './station.js';
import {nurlySW,nurlySE,nurlyNE,nurlyNW} from './glass.js';
import {esentai,flats1,flats2,flats3,mall} from './esentai.js';
import {museum,theatre} from './soviet.js';
import {koktobe} from './koktobe.js';import {oldtv} from './oldtv.js';
import {mosque} from './mosque.js';
import {baiken} from './baiken.js';
import {univermag} from './univermag.js';
import {academy} from './academy.js';
import {glory} from './park.js';const sobor=(K,s)=>import('../../square/build.js').then(m=>m.square(K,s));const gate=(K,s)=>import('../../square/gate.js').then(m=>m.gate(K,s));const along=own=>(K,s)=>import('../../square/streets-build.js').then(m=>m.streets(K,{...s,own}));/* files of their own, fetched near the place */
import {bazar} from './bazar.js';
import {rink,dam} from './medeu.js';
import {elif} from './elif.js';
import {nomad,nomad2} from './nomad.js';
import {resort,chalets} from './resort.js';
import {medlift,lifttop} from './medlift.js';
import {kokup,kokdown} from './kokstation.js';
import {atakent} from './atakent.js';
import {bakshasaray} from './bakshasaray.js';import {bakpark,bakfount,bakbowls} from './bakpark.js';
export const MODELS={atakent,bakshasaray,bakpark,bakfount,bakbowls,kokup,kokdown,resort,chalets,medlift,combitop:lifttop('combi'),kkdtop:lifttop('kkd4',{W:5.4,H:1.8,z0:-3.5,z1:2.5}),nomad,nomad2,elif,rink,dam,bazar,glory,'gogol-gate':gate,'park-kaz-w':along(p=>p[0]<0&&p[1]>184),'park-kaz-e':along(p=>p[0]>=0),'park-kun-n':along(p=>p[0]<0&&p[1]<=24),'park-kun-s':along(p=>p[0]<0&&p[1]>24&&p[1]<=184),sobor,academy,univermag,mosque,baiken,koktobe,oldtv,museum,theatre,esentai,flats1,flats2,flats3,mall,nurlySW,nurlySE,nurlyNE,nurlyNW,almaty2,opera,monument,towerW,towerE,arcE,arcW,akimat,hotel,palace,almatytowers,rahat,govhouse,circus};
