// Three languages: Russian, Kazakh, English. The Russian line is the key: t('Карта'). The language is <html lang>, set by the script in index.html
// (?lang=, else the saved choice, else English); window.setLang(l) changes it and sends 'lang' on window.
import STREETS from './city/streets-kk.json' with {type:'json'};
export const LANGS=[['ru','Русский'],['kk','Қазақша'],['en','English']];
export const lang=()=>{const l=document.documentElement.lang;return l==='kk'||l==='en'?l:'ru'};
/** the one of three lines that fits his language */
export const say3=(ru,kk,en)=>lang()==='kk'?kk:lang()==='en'?en:ru;
export const KK={
 'пр.':'д-лы','мкр.':'ы/а',
 'Шоссейный':'Жол','Обычная':'Күнделікті','Шоссейная':'Жол','С очками':'Көзілдірікпен','Разделочный':'Жарыс','Комбинезон':'Комбинезон','С визором':'Визормен','Синий и коралл':'Көк пен маржан','Жемчуг и бирюза':'Інжу мен көгілдір','Карбон и лайм':'Карбон мен лайм','Велосипед и форма':'Велосипед пен киім','Назад в меню':'Мәзірге қайту','Велосипед':'Велосипед','Цвет рамы':'Жақтау түсі','Форма':'Киім','Цвет формы':'Киім түсі','Шлем':'Дулыға','Классический':'Классикалық','Городской':'Қалалық','Еловый и медь':'Шырша мен мыс','Белый и янтарь':'Ақ пен кәріптас','Карбон и вишня':'Карбон мен шие','Потяни мышью, чтобы повернуть, колесо приближает':'Бұру үшін тінтуірмен тарт, дөңгелегі жақындатады','Вид на велосипед. Стрелки поворачивают, плюс и минус приближают':'Велосипед көрінісі. Көрсеткілер бұрады, плюс пен минус жақындатады',
 'Загрузка':'Жүктелуде','Поехали':'Кеттік','Не загрузилось. Повторить':'Жүктелмеді. Қайталау',
 'км/ч':'км/сағ','ехать':'жүру','быстрее':'жылдамырақ','карта':'карта','меню':'мәзір',
 'Карта':'Карта','Меню':'Мәзір','Открыть карту':'Картаны ашу','Закрыть карту':'Картаны жабу','Ближе':'Жақындату','Дальше':'Алыстату','Где я':'Мен қайдамын',
 'Центр':'Орталық','Горы':'Таулар','Запад и юг':'Батыс пен оңтүстік','Север':'Солтүстік','Точка на карте':'Картадағы нүкте',
 'Перенестись':'Сол жерге өту','Проложить маршрут':'Маршрут құру',
 'Пауза':'Кідіріс','Ехать дальше':'Әрі қарай жүру','Время':'Уақыт','Время идёт само':'Уақыт өзі жүреді','Да':'Иә','Нет':'Жоқ','Погода':'Ауа райы',
 'Ясно':'Ашық','Облачно':'Бұлтты','Дождь':'Жаңбыр','После дождя':'Жаңбырдан кейін','Тяжёлые тучи':'Қалың бұлт','Туман':'Тұман','Само':'Өзі','Графика':'Графика','Быстрее':'Жылдам','Сама':'Авто','Красивее':'Әдемі','Громкость':'Дыбыс деңгейі','Язык':'Тіл',
 'Езда':'Жүріс','Живая':'Шынайы','Аркадная':'Аркадалық','коротко: прыжок, подержать: выше, в повороте: занос':'қысқа басса секіру, ұстап тұрса биігірек, бұрылыста сырғу','вилли: ехать на заднем колесе, медленно подкручивая':'вилли: баяу айналдырып, артқы дөңгелекпен жүру','мэнуал: катиться на заднем колесе':'мэнуал: артқы дөңгелекпен сырғып жүру','Q + Пробел':'Q + Бос орын','баннихоп, выше обычного прыжка':'баннихоп, кәдімгі секіруден биік','A, D в прыжке':'Секіргенде A, D','разворот на 180, из дуги баннихопом на 360':'180 градусқа бұрылу, доғадан баннихоппен 360','A, D задом':'Артқа жүргенде A, D','развернуться вперёд':'алға бұрылу','Катишься задом. A или D: развернуться':'Артқа сырғып барасың. A немесе D: бұрылу','прыжок':'секіру','Управление':'Басқару','Пробел':'Бос орын','ехать и рулить':'жүру және бұрылу','ехать стоя, быстрее':'тұрып жүру, жылдамырақ','коротко: подпрыгнуть, держать: тормоз':'қысқа басса секіру, ұстап тұрса тежеу','держать: ехать на заднем колесе':'ұстап тұрса: артқы дөңгелекпен жүру','на заднем колесе':'артқы дөңгелекпен','карта и быстрый перенос':'карта және жылдам өту','слезть и сесть':'түсу және міну','R: сразу на велосипед, F: дойти до него':'R: бірден велосипедке, F: оған жаяу бару','вернуться на велосипед, если упал или застрял':'құласа не тұрып қалса, велосипедке қайта отыру','камера дальше или ближе':'камера алыс не жақын','вид из глаз':'көзбен көру көрінісі','звонок':'қоңырау','посмотреть назад':'артқа қарау',
 'Авторы и источники':'Авторлар мен дереккөздер','Рядом с этой точкой нет дороги':'Бұл нүктенің жанында жол жоқ','Туда нет дороги':'Ол жаққа жол жоқ','Выезжай на улицу, отсюда маршрут не строится':'Көшеге шық, бұл жерден маршрут құрылмайды','Приехали':'Келдік','Дальше карты пока нет':'Карта осы жерде аяқталады','По маршруту':'Маршрут бойынша','Пригород':'Қала маңы',
 'Турксибский район':'Түрксіб ауданы','Жетысуский район':'Жетісу ауданы','Алатауский район':'Алатау ауданы','Медеуский район':'Медеу ауданы','Алмалинский район':'Алмалы ауданы','Ауэзовский район':'Әуезов ауданы','Бостандыкский район':'Бостандық ауданы','Наурызбайский район':'Наурызбай ауданы',
};
export const EN={
 "пр.":"Ave","мкр.":"Dist.",
 "Шоссейный":"Road","Обычная":"Everyday","Шоссейная":"Road","С очками":"With glasses","Разделочный":"Time trial","Комбинезон":"Skinsuit","С визором":"With visor","Синий и коралл":"Blue and coral","Жемчуг и бирюза":"Pearl and teal","Карбон и лайм":"Carbon and lime","Велосипед и форма":"Bicycle and kit","Назад в меню":"Back to the menu","Велосипед":"Bicycle","Цвет рамы":"Frame colour","Форма":"Kit","Цвет формы":"Kit colour","Шлем":"Helmet","Классический":"Classic","Городской":"City","Еловый и медь":"Spruce and copper","Белый и янтарь":"White and amber","Карбон и вишня":"Carbon and cherry","Потяни мышью, чтобы повернуть, колесо приближает":"Drag to turn, scroll to come closer","Вид на велосипед. Стрелки поворачивают, плюс и минус приближают":"View of the bicycle. Arrow keys turn it, plus and minus zoom",
 "Загрузка":"Loading",
 "Поехали":"Let's ride",
 "Не загрузилось. Повторить":"Did not load. Try again",
 "км/ч":"km/h",
 "ехать":"ride",
 "быстрее":"faster",
 "карта":"map",
 "меню":"menu",
 "Карта":"Map",
 "Меню":"Menu",
 "Открыть карту":"Open the map",
 "Закрыть карту":"Close the map",
 "Ближе":"Zoom in",
 "Дальше":"Zoom out",
 "Где я":"Where I am",
 "Центр":"Centre",
 "Горы":"Mountains",
 "Запад и юг":"West and south",
 "Север":"North",
 "Точка на карте":"Point on the map",
 "Перенестись":"Jump there",
 "Проложить маршрут":"Show the way",
 "Пауза":"Paused",
 "Ехать дальше":"Keep riding",
 "Время":"Time",
 "Время идёт само":"Time passes",
 "Да":"Yes",
 "Нет":"No",
 "Погода":"Weather",
 "Ясно":"Clear",
 "Облачно":"Cloudy",
 "Дождь":"Rain","После дождя":"After rain","Тяжёлые тучи":"Heavy clouds",
 "Туман":"Fog",
 "Само":"Changing",
 "Езда":"Riding",
 "Живая":"Real",
 "Аркадная":"Arcade",
 "коротко: прыжок, подержать: выше, в повороте: занос":"tap to hop, hold to hop higher, in a bend: skid",
 "вилли: ехать на заднем колесе, медленно подкручивая":"wheelie: ride on the back wheel, pedalling lightly",
 "мэнуал: катиться на заднем колесе":"manual: roll on the back wheel",
 "Q + Пробел":"Q + Space",
 "баннихоп, выше обычного прыжка":"bunny hop, higher than a plain hop",
 "A, D в прыжке":"A, D in a hop",
 "разворот на 180, из дуги баннихопом на 360":"turn by 180, out of a bend with a bunny hop by 360",
 "A, D задом":"A, D rolling backwards",
 "развернуться вперёд":"come round to the front",
 "Катишься задом. A или D: развернуться":"Rolling backwards. A or D: come round",
 "прыжок":"hop",
 "Графика":"Graphics",
 "Быстрее":"Faster",
 "Сама":"Auto",
 "Красивее":"Prettier",
 "Громкость":"Volume",
 "Язык":"Language",
 "Управление":"Controls",
 "Пробел":"Space",
 "ехать и рулить":"ride and steer",
 "ехать стоя, быстрее":"stand on the pedals, faster",
 "коротко: подпрыгнуть, держать: тормоз":"tap to hop, hold to brake",
 "держать: ехать на заднем колесе":"hold to ride on the back wheel","на заднем колесе":"wheelie","карта и быстрый перенос":"map and jumps",
 "слезть и сесть":"get off and on",
 "R: сразу на велосипед, F: дойти до него":"R: straight back on the bicycle, F: walk to it",
 "вернуться на велосипед, если упал или застрял":"back on the bicycle after a fall or when stuck",
 "камера дальше или ближе":"camera nearer or farther",
 "вид из глаз":"first person view",
 "звонок":"bell",
 "посмотреть назад":"look back",
 "Авторы и источники":"Authors and sources",
 "Рядом с этой точкой нет дороги":"There is no road near this point",
 "Туда нет дороги":"There is no road to it",
 "Выезжай на улицу, отсюда маршрут не строится":"Ride out to a street first, no route starts here",
 "Приехали":"You have arrived",
 "Дальше карты пока нет":"The map ends here",
 "По маршруту":"To go",
 "Пригород":"Suburbs",
 "Турксибский район":"Turksib District",
 "Жетысуский район":"Zhetysu District",
 "Алатауский район":"Alatau District",
 "Медеуский район":"Medeu District",
 "Алмалинский район":"Almaly District",
 "Ауэзовский район":"Auezov District",
 "Бостандыкский район":"Bostandyk District",
 "Наурызбайский район":"Nauryzbay District"};
/** a line in his language; {0}, {1} are filled in */
export const t=(s,...a)=>(say3(s,KK[s],EN[s])||s).replace(/\{(\d)\}/g,(m,i)=>a[i]);
// ---- names of streets: 368 come from OpenStreetMap (name:kk), for the rest the kind of the street is translated and the genitive of a surname taken off
const KIND=[['улица','көшесі'],['проспект','даңғылы'],['переулок','тұйық көшесі'],['микрорайон','ықшамауданы'],['бульвар','бульвары'],['шоссе','тас жолы'],['площадь','алаңы'],['проезд','өткелі'],['тупик','тұйығы']];
const NOM=[[/ского$/,'ский'],[/(ов|ев|ёв|ин|ын)а$/,'$1']],made=new Map();
function kkStreet(n){for(const[r,k]of KIND){const m=n.match(new RegExp('^'+r+' (.+)$'))||n.match(new RegExp('^(.+) '+r+'$'));if(!m)continue;const w=m[1].split(' '),i=w.length-1,last=w[i];for(const[a,b]of NOM)if(a.test(last)){w[i]=last.replace(a,b);for(let j=0;j<i;j++)w[j]=w[j].replace(/ия$/,'ий').replace(/([бвгдзклмнпрстфхш])а$/,'$1');break}return w.join(' ')+' '+k}return n}
// ---- English: the kind of the street is translated, the name goes into Latin letters, the genitive is taken off where that is safe
const KINDEN=[['улица','Street'],['ул\\.','Street'],['проспект','Avenue'],['переулок','Lane'],['микрорайон','District'],['бульвар','Boulevard'],['шоссе','Highway'],['площадь','Square'],['проезд','Drive'],['тупик','Dead End'],['көшесі','Street'],['даңғылы','Avenue'],['линия','Line'],['тракт','Highway'],['набережная','Embankment'],['трасса','Highway'],['поворот','Turn'],['квартал','Block'],['тұйығы','Dead End'],['даңғыл жолы','Highway'],['СТ','Gardens']];
const OWN={'Абылай Хана':'Abylay Khan','Наурызбай Батыра':'Nauryzbay Batyr','Райымбека':'Raiymbek','Тургут Озала':'Turgut Ozal','Шакарима':'Shakarim','Маргулана':'Margulan','Чойбалсана':'Choibalsan','Сухэ-Батора':'Sukhbaatar','Левитана':'Levitan','Джалиля':'Jalil','Фурката':'Furkat','Радостовца':'Radostovets','Щорса':'Shchors','Махамбета':'Makhambet','Демьяна Бедного':'Demyan Bedny','40 лет Победы':'40 Years of Victory','Тропа здоровья':'Health Trail','Аллея Выпускников':"Graduates' Alley",'Абая':'Abay','Гоголя':'Gogol','Горького':'Gorky','Аль-Фараби':'Al-Farabi','Жибек Жолы':'Zhibek Zholy','Жибек жолы':'Zhibek Zholy','Толе би':'Tole Bi','Казыбек би':'Kazybek Bi','Айтеке би':'Aiteke Bi','Карасай Батыра':'Karasay Batyr','Назарбаева':'Nazarbayev','Достык':'Dostyk','Байсеитовой':'Baiseitova','Шолохова':'Sholokhov','Шевченко':'Shevchenko','Манаса':'Manas','Навои':'Navoi','Саина':'Sain','Масанчи':'Masanchi','Панфилова':'Panfilov','Есенина':'Yesenin','Северное кольцо':'Northern Ring Road','Восточная объездная автомобильная дорога':'Eastern Bypass','Независимости':'Independence','Республики':'Republic'};
const LAT={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ә:'a',ғ:'g',қ:'k',ң:'n',ө:'o',ұ:'u',ү:'u',һ:'h',і:'i'};
export const latin=s=>s.replace(/(^|[^а-яёәғқңөұүһі])е/gi,(m,a)=>a+(m.at(-1)==='Е'?'Ye':'ye')).replace(/[иы]й(?![а-яё])/gi,'ы').replace(/[а-яёәғқңөұүһі]/gi,c=>{const l=LAT[c.toLowerCase()]??c;return c===c.toLowerCase()?l:l&&l[0].toUpperCase()+l.slice(1)});
const GEN=[[/([сцж]к)ого$/,'$1ий'],[/(ов|ев|ёв|ин|ын)а$/,'$1'],[/(ов|ев|ин)ой$/,'$1а']];
function enName(s){if(OWN[s])return OWN[s];s=s.replace(/^(\d+)-?\s?(ая|я|й|ый|ой|ші|ші)(?= |$)/i,'No. $1');const w=s.split(' '),i=w.length-1;for(const[a,b]of GEN)if(a.test(w[i])){w[i]=w[i].replace(a,b);for(let j=0;j<i;j++)w[j]=w[j].replace(/ия$/,'ий').replace(/([бвгдзклмнпрстфхш])а$/,'$1');break}return latin(w.join(' '))}
function enStreet(n){if(OWN[n])return OWN[n];for(const[r,k]of KINDEN){const m=n.match(new RegExp('^'+r+' (.+)$','i'))||n.match(new RegExp('^(.+) '+r+'$','i'));if(m)return enName(nominative(m[1],n))+' '+k}return latin(n)}
/** the Kazakh name of the same street is in the nominative: it tells whether the last а is an ending */
function nominative(s,full){const k=STREETS[full]?.replace(/ (көшесі|даңғылы|тұйық көшесі|бульвары)$/,'');return k&&!OWN[s]&&/[^аяео]а$/i.test(s)&&!/(ов|ев|ин|ын)а$/.test(s)&&!/[аяәе]$/i.test(k)&&k.split(' ').length===s.split(' ').length?s.slice(0,-1):s}
export function streetName(n){n=n?.replace(/[\u200b-\u200f]/g,'');const l=lang();if(!n||l==='ru')return n||'';const key=l+n;let v=made.get(key);if(v===undefined)made.set(key,v=l==='en'?EN[n]||enStreet(n):STREETS[n]||KK[n]||kkStreet(n));return v}
