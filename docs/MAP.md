# Где что лежит

Новый файл или инструмент: добавь или поправь строку здесь, в том же PR.

## Координаты

Метры. `x` на восток, `z` на юг, `y` вверх. Ноль у Вознесенского собора.

```
x = (долгота − 76.9532) × 111320 × cos(43.2588°)
z = −(широта − 43.2588) × 110574
```

Город нарезан на плитки 512 × 512 м, файл плитки `public/city/t/<i>_<j>.bin`, `i = floor(x/512)`, `j = floor(z/512)`. Центр (x −605…740, z −620…575) сделан отдельно, из `public/world.json`.

| что | где |
|---|---|
| сборка мира, цикл, ввод | `src/main.js` |
| загрузка: срок ожидания и повтор файла | `src/ask.js`; сторож старта, который открывает страницу заново или просит повторить, в `index.html` (`boot`) |
| уровень графики при старте: телефон, слабая машина, обычная | `src/level.js`; кнопки для пальцев `src/ui/touch.js`, телефон или компьютер решает строка в `index.html`; что нужно от физики без движка: `src/physics-shared.js` |
| память телефона и слабого ноутбука: размеры картинок и плиток по ступеням, что отпускать после отправки на видеокарту, отметка «страницу закрыла система» | `src/small.js`; на телефоне `small.on` сжимает картинки и плитки, на слабом ноутбуке `small.drop` отпускает массивы и листы дальней и печёной застройки, картинки рядом остаются прежними |
| замер скорости `?bench` | `src/bench.js`, таблица словами `src/bench-text.js`, без браузера `node tools/speed/bench.mjs`, по частям `node tools/speed/cost.mjs` |
| что стоит и что движется: матрицы неподвижного считаются один раз | `src/still.js`; движущееся внутри неподвижной группы пометь `moves()` |
| плитки города, рельеф, дома, дворы, газоны | `src/city/`, формат данных в `src/city/FORMAT.md` |
| старт на телефоне без браузера: рабочий поток жив, пропал или молчит | `node tools/city/start.mjs ok\|gone\|mute`; сам поток `src/city/worker.js`, работа `src/city/work.js` |
| цена кадра на телефоне и слабом ноутбуке без браузера: вызовы, треугольники, загрузка, мусор | `node --expose-gc tools/speed/phone.mjs phone --top --hot`, около минуты |
| два знака подряд в шейдере (`x--1.0`): весь материал пропадает | `node tools/city/minus.mjs`, после правок чисел в GLSL |
| что видно: клетки плиток, горизонт домов, тени по каскадам | `src/visible.js`, счётчик в `src/census.js`, проверка без браузера `node tools/city/visible.mjs` |
| дальние дома: коробки с окнами, цвет и стиль ближнего дома | `src/city/far.js`; после новой выпечки города, правки `series.js` или домов в зонах запусти `node tools/city/farlook.mjs` |
| огни города издали ночью: точки вдоль улиц и окна высоток, один вызов | `src/city/citylights.js`, край ночной равнины в `src/mountains.js` |
| фонари: угол в плитке смотрит на дорогу | `src/city/index.js`, свет от них и от витрин (`src/city/shoplight.js`) в `src/weather-fx.js`, проверка `node tools/city/lamps.mjs` |
| какой дом как выглядит | `src/city/series.js`, фасады в `src/facade.js`, балконы и двери в `src/bits.js`, измеренные цвета и размеры в [docs/HOUSES-COLOURS.md](HOUSES-COLOURS.md) |
| **зоны города**: дома по фотографиям, деревья, ограды, поправки рельефа | `src/city/zones/`, формат в `src/city/zones/README.md` |
| тропинки, мостики и решётки через арык, съезды с бордюра, площадки остановок | `src/city/paths.js` |
| развилки насыпных дорожек и мостов: где край одной лежит на другой, там нет парапета и стены | `src/city/deck-forks.js`, одно правило для картинки, колёс и столкновений, проверка без браузера `node tools/city/deck-forks.mjs` |
| дом на склоне: пол, цоколь, крыльцо, ступени, уличные лестницы | `src/city/slopes.js` |
| известные места | `src/landmarks/sites.js` и `src/landmarks/models/` |
| земля центра, деревья | `src/ground.js`, `src/trees.js`; кто где рисуется `src/city/trees.js`, от 96 м картинки `src/tree-pictures.js` |
| бугры и ямы газонов, трава у глаз | `src/relief.js`: одна высота для картинки, колёс и ног, `city.bumps(x, z)` в метрах над ровным газоном, на всём остальном 0. Что плитка для этого знает, считает `src/city/relief-bake.js`, центр `src/relief-centre.js`, рисует `src/relief-view.js`. Новое, что лежит на газоне, получает ровное место само, если оно есть в `solidsOf` или в кодах поверхности |
| горы на горизонте | `src/mountains.js`, высоты `tools/mountains.py` → `public/mountains.bin`: скрипт сам сверяет контур хребта с рельефом |
| свет, небо, воздух, тени, погода | `src/light.js` (час и погода одним правилом на весь город, `look` для камеры), `src/weather.js`, `src/weather-fx.js` |
| выдержка, кривая, цвет, тень в углах; пятна под машинами и людьми | `src/grade.js`, `src/contact.js` |
| экшн-камера (клавиша B, или `?action` в адресе): крепление и тряска; картинка; руки в кадре и отметка записи | `action()` в `src/camera.js`, `src/lens.js`, `src/film.js` |
| машины и трафик | `tools/cars/` → `public/cars/`, `src/cars.js`, `src/traffic.js`, как добавить модель: [docs/CARS.md](CARS.md) |
| предметы на улицах: скамейки, урны, баки, остановки, площадки | `tools/props/` → `public/props/`, `src/props.js`, места в `src/city/furniture.js` и `src/city/yards.js`, как добавить: [tools/props/README.md](../tools/props/README.md); вблизи `src/props-near.js`, `tools/props/close/`, таблица [docs/THINGS.md](THINGS.md); закоулки `src/city/corners.js` |
| прохожие | `src/people.js` (кто куда идёт), `src/people-steps.js` (начал идти, встал, повернул: ведёт запись из `src/crowd-moves.js`), `src/crowd-pose.js` (позы вблизи), `src/figure.js` (вдали). После правок: `node tools/people/slip.mjs` (ступни), `node tools/people/manner.mjs` (рывки, повороты, темп, где ходят), `node tools/people/react.mjs` (как отвечают на велосипед, звонок, тормоз), `node tools/people/film.mjs <папка>` (короткий фильм без браузера) |
| велосипедист и движения | `src/hero.js`, `src/motion.js` (подбор движений и закон шага `pace`, общий с `src/foot.js`), `src/clips.js`, `src/gait.js`. Проверка без браузера: `node tools/people/motion-lab.mjs measure` (скорость, отклик, скольжение ступней, рывки), `sheet` и `film` дают кадры |
| велосипед и езда | `src/rides.js`, `src/drive.js`, `src/bike.js` (уравнения езды, она одна), `src/tricks.js` (трюки), `src/bikes.js` (физические числа видов), `src/fit.js` (посадка), `src/jolt/`; проверка: `node tools/people/ride-lab.mjs table` (`turn`: только повороты), `trick-lab.mjs`, `ride-city.mjs` |
| тело пешком, падение, вставание | записи людей `public/anim/body.bin` и их путь `src/body-moves.js` делает `tools/people/moves.mjs`. `src/stride.js`: какая запись идёт (старт, стоп, повороты ведут его сами, между ними закон `pace`), `src/body.js`: поза и ступни на земле, `src/doll.js`: тело для Rapier, его части повёрнуты как кости, `src/brace.js`: чего хотят мышцы. Стык любых двух источников позы: `join` в `src/hero.js`. Проверка: `node tools/people/fall-lab.mjs measure` (также `sheet`, `film`; `SEED=3`, `KIND=road`). Кисти: пальцы из тех же записей, `dangle` в `src/body.js` даёт им висеть свободно, меш кладёт на кости `tools/people/bend.mjs`; смотреть вблизи: `BIG=2 node tools/people/motion-lab.mjs sheet out.jpg walk 4 4 hands`. Земля движка падений (`carry` в `src/physics.js`) едет за велосипедистом: `fall-lab.mjs measure` первой строкой проверяет, что она есть везде |
| велосипеды и форма на выбор | `src/garage/` (список, загрузка, материал), `src/ui/garage.js`; модели лепит `node tools/bikes/bake.mjs road tt`, хват на руле ищет `tools/bikes/grip.mjs`, шлемы и обувь `tools/bikes/gear.mjs`, форму `tools/people/kit.mjs`; проверка: `KIND=tt node tools/people/rider-check.mjs` и `pose-stress.mjs` |
| места на карте, тексты, языки | `src/places-list.js`, `src/i18n.js` |
| запекание города из OpenStreetMap | `tools/city/README.md` |
