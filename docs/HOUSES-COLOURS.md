# Цвета и размеры типовых домов

Измерено по снимкам улиц с [KartaView](https://kartaview.org) (2022–2024 годы, весь город от Аксая до Турксиба). Из этой таблицы берут значения `src/city/series.js` (цвета стен и крыш), `src/facade.js` (окна, первые этажи, торцы) и `src/bits.js` (рамы балконов). Снимки только смотрим и измеряем, в репе их нет.

## Как измерено

- На снимке выбран кусок стены без окон и вывесок, взята медиана средних по яркости точек. Ветки, провода и блики в неё не попадают.
- **Поправка на выдержку и оттенок:** асфальт с того же снимка принят за нейтральный серый, который отражает 15 % света. Столбец «после поправки» показывает стену при таком асфальте.
- **Насколько верно.** Оттенку можно верить. Яркости примерно: на стену и на дорогу свет падает по-разному, а телефон меняет контраст, ошибка на четверть обычна. Где асфальт в тени, а стена на солнце, поправки нет, стоит прочерк.
- **Красный к синему** (R/B) считается по снимку без поправки: 1 это чистый серый, 2 заметно жёлтая или бежевая стена. Асфальт на этих снимках около 1,05.
- «Тень» это и теневая сторона, и пасмурный день. На солнце те же стены светлее и теплее: у дома, снятого сразу с двух сторон, солнечная стена ярче теневой в 2,4 раза.
- Большинство стен снято в тени, а её подсвечивает голубое небо. В игре тень тоже голубая, и точные цвета из тени выходили синими. Поэтому в `panel` и `nine` лежат цвета между теневыми и солнечными измерениями: на ступень теплее и светлее столбца «после поправки».

## Сводка

| что | домов | с поправкой | средний цвет | доля отражённого света | R/B, тень | R/B, солнце | куда пошло |
|---|---|---|---|---|---|---|---|
| Хрущёвка, голый кирпич | 6 | 6 | `#665d55` | 0,05…0,18 | 1,41 | – | `brick` |
| Хрущёвка, панель и плиты | 7 | 7 | `#a29483` | 0,1…0,66 | 1,58 | 2,01 | `panel` |
| Хрущёвка, покрашена или обшита | 8 | 5 | – | 0,31…0,47 | 1,12 | 2,36 | `plaster` |
| Сталинка | 6 | 6 | `#ceba9e` | 0,2…0,78 | 1,94 | 1,64 | `stalin` |
| Девятиэтажная панель (и 12 этажей той же серии) | 18 | 15 | `#98907f` | 0,09…0,62 | 1,39 | 1,62 | `nine` |
| Она же после покраски | 3 | 3 | – | 0,17…0,55 | 0,93 | – | `nine`, последние два цвета |
| Дома 70-х с лентами балконов, ракушечник, плиты | 5 | 5 | `#aba787` | 0,14…0,55 | 1,94 | – | `stone` |
| Новостройки, основной цвет | 10 | 7 | – | 0,08…0,53 | 1,25 | 1,40 | `fresh` |
| Новостройки, цвет вставок | 4 | 5 | – | 0,05…0,45 | – | – | шейдер, стиль 11 |
| Двухэтажные жилые | 4 | 4 | `#6e6761` | 0,11…0,18 | 1,03 | 1,17 | `low` |
| Частные дома | 12 | 11 | – | 0,07…0,59 | 1,31 | 0,73 | `home` |
| Крыши: шифер и цинк | 7 | 5 | `#7c7a7a` | 0,08…0,47 | 0,84 | – | `ROOF.slate`, часть `sheet` |
| Крыши: крашеный профлист и черепица | 8 | 7 | – | 0,15…0,39 | 1,37 | – | `ROOF.sheet`, `tin` |
| Первый этаж хрущёвки, свой цвет | 5 | 5 | `#67625c` | 0,06…0,18 | 0,96 | 1,20 | шейдер, стиль 0 |
| Первый этаж сталинки под поясом | 3 | 3 | `#8b7669` | 0,09…0,28 | 2,26 | – | шейдер, стиль 1 |
| Швы и светлая полоса на торце девятиэтажки | 2 | 2 | `#b6b6b3` | 0,32…0,65 | 1,07 | – | шейдер, стиль 2 |

Средний цвет нужен только для сравнения. Там, где дома красят кто во что, его нет. В правилах лежат цвета отдельных домов, а не средний, иначе город станет одинаковым.

## Что было не так

- Девятиэтажки в игре были коричневые (R/B около 2,4 у `#a58e6f`), на снимках они серо-бежевые (1,4). То же с кирпичными хрущёвками: на снимках они тёмные серо-бурые.
- Цветная мозаика стояла на каждом торце девятиэтажки. На снимках видно десять торцов: на одном светлая полоса с ромбами, один под муралом, остальные голые, местами с широкими светлыми швами. Мозаику нашёл у одного дома, и та на фасаде. В игре она осталась примерно на каждом десятом торце.
- Панельные хрущёвки были почти только на западе. На снимках они есть и в центре, а на западе много крашеных.

## Окна, первые этажи, крыши

Посчитано и измерено на глаз по тем же снимкам, поэтому числа круглые.

| серия | высота окна к высоте этажа | окно, м | старые деревянные или тёмные рамы |
|---|---|---|---|
| хрущёвка | 0,50–0,54 | 1,4–1,5 × 1,3–1,5 | около 14 % (из 70 окон) |
| девятиэтажка | не измерил | не измерил | до 5 % (из 100 окон) |
| сталинка и двухэтажные | не измерил | не измерил | около 45 % (из 25 окон) |
| новостройка, обычная | 0,47–0,49 | 1,5 × 1,3–1,85 | нет |
| новостройка, дорогая | в пол или почти | не измерил | нет |

Метры получены из высоты этажа: 2,8 м у хрущёвки, 3 м у новостройки. Сам этаж по снимкам не измерить.

- **Первый этаж хрущёвки** на пяти снимках покрашен отдельно: тёмно-серый, синеватый, серо-бежевый, один с розовым поясом. В игре свой цвет у трёх домов из десяти.
- **Первый этаж сталинки** под поясом терракотовый на трёх снимках из шести. В игре у половины.
- **Вставки у новостроек**: оранжевые, графитовые, кирпично-коричневые, вишнёвые. Примерно у половины домов вставок нет.
- **Частные дома**: шифер и цинк встречаются так же часто, как крашеный профлист.

## Чего не нашёл

- Хрущёвку из красного кирпича: на снимках нет ни одной, поэтому красно-бурые цвета из `brick` убраны.
- Конторы, школы и магазины (`band`, стили 3, 7, 12) не измерял, у них прежние цвета.
- Крыши девятиэтажек и новостроек с дороги не видны.
- Частные дома в глубине кварталов: машины с камерой ездят по большим улицам, а там дома чаще закрыты забором.
- Wikimedia Commons: снимки рядом есть, но измерял только KartaView.

## Как дополнить

Измерил ещё дом: добавь строку в таблицу ниже, потом цвет в список в `series.js`. Цвет стоит в списке столько раз, сколько встретился. Дома, описанные в зонах (`src/city/zones/`), эти правила почти не меняют, кроме доли старых рам: их разновидность `sd` задана ровными сотыми, а новые привычки (`rule` в `facade.js`) достаются только домам, у которых она случайная.

## Дома

### Хрущёвка, голый кирпич

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-4740, 3719](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182ZDcxZV82MzZjY2ZjNzkyMTBkLmpwZw) | 2022-11 | тень | `#4d4542` | `#695b52` | 0,11 |
| [-7251, 4615](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M19mOTkwM182MzcxY2FhMTBjNGE1LmpwZw) | 2022-11 | тень | `#5d564f` | `#6b6866` | 0,14 |
| [-3353, 882](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzkvcHJvYy80NzMwMzYxX2Q2NzQ0ZTEyYjU1MjI1NDY2NDZlNmU5MTM3MDU5M2NiLmpwZw) | 2022-03 | тень | `#5c514a` | `#433e3b` | 0,05 |
| [59, 936](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAxNTNfNzYyN2ZfNjM4MGIzNGUxZjI1OC5qcGc) | 2022-11 | тень | `#564f47` | `#645e57` | 0,11 |
| [-6618, 3956](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182NmUxOV82MzcxY2FkNTZkYjhmLmpwZw) | 2022-11 | тень | `#776e65` | `#797672` | 0,18 |
| [-1237, -1201](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE5L3Byb2MvNDgxOTg2NV8wYWIyZGFlNjY3ODUwZTc4ZTVhM2UzM2JhYjBjODI0Yi5qcGc) | 2022-03 | тень | `#504746` | `#484041` | 0,05 |

### Хрущёвка, панель и плиты

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-3463, 1281](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAwNTdfOWY2OTZfNjM4MGFlNTU3MTVkNC5qcGc) | 2022-11 | тень | `#655f51` | `#5f594d` | 0,1 |
| [-1222, -1041](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE5L3Byb2MvNDgxOTg2NV8wZjgzOGY0ODUyYjhlNmQ0ZTQ5YTAwNDMyMWRiYjFlMi5qcGc) | 2022-03 | тень | `#9e9c96` | `#a2a3a2` | 0,37 |
| [-1208, -884](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE5L3Byb2MvNDgxOTg2NV80NTk0N2ZiYjUxNGJmN2ZjOWI2MjM5YzkwMjUxN2NmZi5qcGc) | 2022-03 | тень | `#8c8b87` | `#747575` | 0,18 |
| [-3615, 1289](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAwNTdfNTlhNGRfNjM4MGFlMjM4Njk5MS5qcGc) | 2022-11 | солнце | `#e8d5c4` | `#ded3c8` | 0,66 |
| [-3615, 1289](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAwNTdfNTlhNGRfNjM4MGFlMjM4Njk5MS5qcGc) | 2022-11 | тень | `#9f9181` | `#989083` | 0,28 |
| [-4838, 1091](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5XzBiYjE1XzYzYjFkYzE5Mzc0NTQuanBn) | 2022-12 | солнце | `#bda687` | `#d7bb99` | 0,53 |
| [-3806, 928](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5X2QzMmM0XzYzYjIwNmVhYjFiYzUuanBn) | 2022-12 | солнце | `#e3cba6` | – | – |
| [-5246, 1257](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5XzdjYTIyXzYzYjFjZWU4YTlhODcuanBn) | 2022-12 | тень | `#8f7766` | `#b79480` | 0,33 |

### Хрущёвка, покрашена или обшита

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-3962, 2583](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8xMS9wcm9jLzYyMDQ4NDFfODI1NjZfNjM0NTlmZDkxMTk5YS5qcGc) | 2022-10 | тень | `#df974b` | `#e9a156` | 0,44 |
| [-3640, 3615](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M184NzQ5ZF82MzZjY2M1MmQyYmQxLmpwZw) | 2022-11 | тень | `#9f9097` | `#ceb1ac` | 0,47 |
| [-4033, 3651](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M19iZDhkNV82MzZjY2RhMjdhOGQ3LmpwZw) | 2022-11 | тень | `#8e8e97` | `#a7a6a7` | 0,38 |
| [-3282, 2383](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi85LzcvcHJvYy82MDQ2MjQ5XzQwNTNiOTYwMTU3MWZjZjY2NzZiYWRlNjM0ZGY1MTJiLmpwZw) | 2022-09 | солнце | `#988466` | `#a29576` | 0,31 |
| [-5297, 3742](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xMS8yOC9wcm9jLzgzMjAxMzdfMTcxYzNmNTYxYWE0N2IxNzA5OTBmYzJhYWIzOTQxMTQuanBn) | 2023-11 | солнце | `#ae8b66` | – | – |
| [-3760, 2676](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xMS8yOC9wcm9jLzgzMjAxMzdfZTk0NTkyMDQwNGIzMGQ1MWJlMjgwZTA3OWVlZmVhNjguanBn) | 2023-11 | тень | `#87837b` | – | – |
| [-9185, -7038](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzE3L3Byb2MvNTkxODA1N18yYjUxNzk5ODI3NTI3NTM5OWJmNWNiNDAxYzg3ZjMyOC5qcGc) | 2022-08 | солнце | `#dcdadc` | – | – |
| [-2320, -414](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8xMC9wcm9jLzYxOTgwNTdfODMwNmVfNjM0NDIyMzdhMzU5Zi5qcGc) | 2022-10 | тень | `#b6babe` | `#b1b4b1` | 0,45 |

### Сталинка

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-483, 989](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAxNTNfMzUxMGJfNjM4MGIyZjIzYmM0Ni5qcGc) | 2022-11 | тень | `#ab9f85` | `#c9b9a2` | 0,5 |
| [-838, -106](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzkvcHJvYy82NTQyOTg1XzUyYWZmXzYzYzEyOTE3MDdlODguanBn) | 2023-01 | тень | `#a79273` | `#d3bb99` | 0,52 |
| [-1337, 498](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNDk5OTNfNzJlZWNfNjM4MjYxYTkyNGJmMi5qcGc) | 2022-11 | солнце | `#fdedcb` | `#e9e5d0` | 0,78 |
| [-1460, -45](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzkvcHJvYy82NTQyOTg1XzdmMzI0XzYzYzEyOGY4YmE5YzEuanBn) | 2023-01 | тень | `#b19e83` | `#d2c2a8` | 0,55 |
| [-381, 979](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAxNTNfM2ZmMzhfNjM4MGIzMDE5MzcyNi5qcGc) | 2022-11 | тень | `#757167` | `#89847d` | 0,23 |
| [-3953, 2598](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8xMS9wcm9jLzYyMDQ4NDFfNDBhYzhfNjM0NTlmZDE2N2QwZS5qcGc) | 2022-10 | тень | `#846325` | `#9a7731` | 0,2 |

### Девятиэтажная панель (и 12 этажей той же серии)

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-9863, 2051](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyNC8zLzE2L3Byb2MvODU2NjUwNV83NTFkMzU1MTk3ZWNhNjgyYThlMGIyZmRlM2RhNzA0MC5qcGc) | 2024-02 | тень | `#bfb5a5` | `#ab9781` | 0,32 |
| [-9836, 2028](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyNC8zLzE2L3Byb2MvODU2NjUwNV80NDIyZTc0YWY4MTE0NzJkY2NiYWUzNjE2YmI5MmRjNC5qcGc) | 2024-02 | тень | `#cdccce` | `#989797` | 0,31 |
| [-3881, 1286](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5XzEyMjMxXzYzYjIwMGYwNDY0ZjYuanBn) | 2022-12 | тень | `#726961` | `#8d8277` | 0,23 |
| [-5094, 2690](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M18xM2ZhZl82MzcyNGViZDkyMGVmLmpwZw) | 2022-11 | тень | `#89827e` | `#aea9a8` | 0,4 |
| [-5382, 2720](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M18zMDU3ZV82MzcxZDdmOGYxMzRhLmpwZw) | 2022-11 | тень | `#6e6254` | `#7c7366` | 0,17 |
| [-4605, 1197](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDI1XzczNGE0XzYzYjE5MGFkYzZmMGMuanBn) | 2022-12 | тень | `#867261` | `#a0907f` | 0,29 |
| [-4605, 1197](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDI1XzczNGE0XzYzYjE5MGFkYzZmMGMuanBn) | 2022-12 | солнце | `#e8d4bb` | – | – |
| [-4329, 2581](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8xMS9wcm9jLzYyMDQ4NDFfYmVhZTBfNjM0NTlmYjNkMTNjOS5qcGc) | 2022-10 | тень | `#756d6b` | `#897d7b` | 0,21 |
| [-3136, -403](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8yMS9wcm9jLzYyNDg4MjVfMzUxMGJfNjM1MmI0ZWVlYmEwYy5qcGc) | 2022-10 | тень | `#9d887d` | `#bf9d82` | 0,37 |
| [-10227, 1727](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy81LzQvcHJvYy83MTg3OTc3XzMwZTE2XzY0ODA0ZmRiNTIxODkuanBn) | 2023-05 | тень | `#bdb5a1` | – | – |
| [-5047, 3242](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzE1L3Byb2MvNzQyODg4OV8xNTYwMF82NDhiZGU4ZjBhYTA2LmpwZw) | 2023-06 | тень | `#9f9b8f` | `#75756e` | 0,18 |
| [65, 3404](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzExL3Byb2MvNzM4Mzk3N19jYzJjNV82NDg1YjI5ZDU1OWQxLmpwZw) | 2023-06 | тень | `#605a58` | `#5a5858` | 0,1 |
| [-9789, 2858](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyNC8yLzEwL3Byb2MvODUzOTcyMV8wOWVjZjI3MTA5NWI0NjM4ZjY5OWQyYWRlOTk2YjY5NC5qcGc) | 2024-01 | солнце | `#b0a58b` | `#b0b5a2` | 0,45 |
| [-4026, 1357](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDI1XzhkZjdiXzYzYjE4Mzc1YTU4OWMuanBn) | 2022-12 | солнце | `#ae9880` | `#daccbe` | 0,62 |
| [-4097, 1339](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5XzRmMzJlXzYzYjFmZDJlYWNkNDkuanBn) | 2022-12 | солнце | `#feefd5` | – | – |
| [-9327, 1671](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy81LzQvcHJvYy83MTg3OTc3X2U0MmQ1XzY0ODA0YzQ0OWRlNWUuanBn) | 2023-05 | тень | `#7b705c` | `#a49b82` | 0,33 |
| [-9740, 2068](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyNC8zLzE2L3Byb2MvODU2NjUwNV8wYzY0NTEwNjI1MDBlZWM2ZWY0NWVjZDViNzgwNTQxYy5qcGc) | 2024-02 | солнце | `#fffde3` | – | – |
| [-5255, 844](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzMxL3Byb2MvNDk4MTAwMV9hYjM5ZmNlMDNlZmE0MTI5MmM1NDBjYTgxYmFmNDA5Ny5qcGc) | 2022-03 | тень | `#82766f` | `#5b5551` | 0,09 |
| [-6127, 5087](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy84LzI1L3Byb2MvNzY4MTk0NV9hNTFmMmMwNTU1OGJlYmUzOGEwNmVkYWM0ZDFlMzBlYS5qcGc) | 2023-08 | тень | `#4b4748` | `#636970` | 0,14 |

### Она же после покраски

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-10451, 776](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzE3L3Byb2MvNTkxODA1N180Y2EyMzUwMzNmYjI2ZjdjYWFjNzljMWE3ZjlhYjFkYy5qcGc) | 2022-08 | тень | `#636b6b` | `#697676` | 0,17 |
| [-11085, -2222](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzIxL3Byb2MvNTk0ODkwNV9mZDBkYjBkYjhmOGUyY2E4YWNiZTY1NzUzMzYzOWM0Zi5qcGc) | 2022-08 | тень | `#a57232` | `#f9b851` | 0,55 |
| [-3463, 1281](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAwNTdfOWY2OTZfNjM4MGFlNTU3MTVkNC5qcGc) | 2022-11 | тень | `#bac1b9` | `#afb6b1` | 0,46 |
| [-10451, 776](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzE3L3Byb2MvNTkxODA1N180Y2EyMzUwMzNmYjI2ZjdjYWFjNzljMWE3ZjlhYjFkYy5qcGc) | 2022-08 | тень | `#a0e6f1` | – | – |

### Дома 70-х с лентами балконов, ракушечник, плиты

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-1055, -903](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzI4L3Byb2MvNDkyNjQyNV8xZmJlYjIwMWZkNGExY2VhMWQ4MmRkM2QyODIxZDI3My5qcGc) | 2022-03 | тень | `#99928f` | `#aba79f` | 0,39 |
| [-754, -114](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzkvcHJvYy82NTQyOTg1XzNhYmNkXzYzYzEyOTFiMmUxNDYuanBn) | 2023-01 | тень | `#b19e83` | `#d6c0a8` | 0,55 |
| [-617, -698](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzkvcHJvYy82NTQyOTg1Xzk4ZmFkXzYzYzEyOTNlZTg4NWYuanBn) | 2023-01 | тень | `#93805e` | `#a8997b` | 0,32 |
| [-1729, 1144](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5XzZmNGUwXzYzYjFmMGI5YWUwZGQuanBn) | 2022-12 | тень | `#be9f76` | `#e1b787` | 0,52 |
| [-1172, 1065](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS82L3Byb2MvNjMxNTYwOV81NTAzMV82MzY3ZTk3ZjIyYWFlLmpwZw) | 2022-11 | тень | `#675f54` | `#71685e` | 0,14 |

### Новостройки, основной цвет

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-4026, 1357](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDI1XzhkZjdiXzYzYjE4Mzc1YTU4OWMuanBn) | 2022-12 | тень | `#b48972` | `#e1b8aa` | 0,53 |
| [-3092, 1997](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi85LzcvcHJvYy82MDQ2MjQ5X2Q1OTM5NTFhYzExNGRkM2EyNTA0ZThjZTQ1NDdhYjkyLmpwZw) | 2022-09 | солнце | `#feefe3` | – | – |
| [-6334, 2865](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M185MjJkNV82MzcxY2IzMDQ5MTI3LmpwZw) | 2022-11 | тень | `#a7a7ab` | – | – |
| [-10080, 1703](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy85LzIwL3Byb2MvNzc2NDM0NV9lODQ2NzA1NWIzOWJiYzI5ZjhiOGJmMTM5ZDNlMjg3ZC5qcGc) | 2023-09 | солнце | `#fceecd` | – | – |
| [-1742, -429](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE4L3Byb2MvNDgxMjUzN184YjQwYzUyZjRkNzc2M2UwZDkxOGQyNmQ4ZTcxNzNiNy5qcGc) | 2022-03 | тень | `#8c7e7c` | `#ac9d9c` | 0,35 |
| [-6444, 2955](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M184YjI0MF82MzcxY2IyODI5YTBiLmpwZw) | 2022-11 | тень | `#988676` | `#988f83` | 0,28 |
| [-6444, 2955](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M184YjI0MF82MzcxY2IyODI5YTBiLmpwZw) | 2022-11 | тень | `#909398` | `#909da8` | 0,33 |
| [-1668, 1110](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5X2UxOTU5XzYzYjFmMjdiMGRiYjguanBn) | 2022-12 | солнце | `#f5ead3` | – | – |
| [65, 3404](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzExL3Byb2MvNzM4Mzk3N19jYzJjNV82NDg1YjI5ZDU1OWQxLmpwZw) | 2023-06 | тень | `#4f5055` | `#4a4e55` | 0,08 |
| [94, 3700](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzExL3Byb2MvNzM4Mzk3N184NmRlYl82NDg1YWFkOTdkOTRkLmpwZw) | 2023-06 | тень | `#8c8681` | `#757573` | 0,18 |
| [-2332, 403](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzI4L3Byb2MvNDkyNjQyNV9jN2ZmYmM4M2EyZWE5MWJkNmFhYmI0Y2JhOTZkYjFkNy5qcGc) | 2022-03 | тень | `#b4978f` | `#c0a499` | 0,4 |

### Новостройки, цвет вставок

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-10080, 1703](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy85LzIwL3Byb2MvNzc2NDM0NV9lODQ2NzA1NWIzOWJiYzI5ZjhiOGJmMTM5ZDNlMjg3ZC5qcGc) | 2023-09 | солнце | `#f77510` | `#f99e1d` | 0,45 |
| [-10080, 1703](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy85LzIwL3Byb2MvNzc2NDM0NV9lODQ2NzA1NWIzOWJiYzI5ZjhiOGJmMTM5ZDNlMjg3ZC5qcGc) | 2023-09 | солнце | `#736952` | `#858e7c` | 0,26 |
| [-977, 3575](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzIxL3Byb2MvNTk0ODg4OV84YTUwMzZlNjA3OWNhYWFlYWI0Y2JmZTZmMmM2ZWY2ZC5qcGc) | 2022-08 | тень | `#3a333b` | `#453e47` | 0,05 |
| [-9214, 4642](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzIxL3Byb2MvNTk0ODkwNV9mYmQxNTRkYjhhN2ExNGU1NjI3N2ZjMTY1NWQ1ODNkMC5qcGc) | 2022-08 | тень | `#6e493f` | `#b67e66` | 0,26 |
| [-6138, 4914](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy84LzI1L3Byb2MvNzY4MTk0NV80NjVkYmUyNGQ1NDJmMmE4MDZjMjA0NzYxN2NiZDJkNC5qcGc) | 2023-08 | тень | `#78323c` | `#642936` | 0,05 |

### Двухэтажные жилые

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-8883, 6552](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M18yMWQyOV82MzY4OTEzOWM1NTU4LmpwZw) | 2022-11 | тень | `#535054` | `#7d766d` | 0,18 |
| [-6127, 5087](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy84LzI1L3Byb2MvNzY4MTk0NV9hNTFmMmMwNTU1OGJlYmUzOGEwNmVkYWM0ZDFlMzBlYS5qcGc) | 2023-08 | тень | `#4d3f34` | `#665e53` | 0,11 |
| [-3568, 2626](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi85LzcvcHJvYy82MDQ2MjQ5XzdkZjYwYWU1NDlhODA3YTNmNzQ1OWEwMWY1OWMzNzUyLmpwZw) | 2022-09 | солнце | `#605859` | `#6c6664` | 0,14 |
| [-8815, 6486](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M18yOTc0OF82MzY4OTBjNzE5YzI4LmpwZw) | 2022-11 | тень | `#515050` | `#71685e` | 0,14 |

### Частные дома

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-10132, 7481](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182NzhjYl82MzY4OTVmNmM3Mjg1LmpwZw) | 2022-11 | тень | `#3f3837` | `#514948` | 0,07 |
| [-2332, 403](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzI4L3Byb2MvNDkyNjQyNV9jN2ZmYmM4M2EyZWE5MWJkNmFhYmI0Y2JhOTZkYjFkNy5qcGc) | 2022-03 | тень | `#79706a` | `#817a71` | 0,2 |
| [-10838, 6258](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182N2ZkNF82MzY4OWJhMGExZTBkLmpwZw) | 2022-11 | тень | `#6e524d` | `#795d5a` | 0,13 |
| [2799, -9236](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8zL3Byb2MvNjI5ODIwMV9jZjVkM182MzY1MzZlZDEwY2QzLmpwZw) | 2022-11 | тень | `#a89c8f` | `#a89b90` | 0,34 |
| [-3324, -712](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8yMS9wcm9jLzYyNDg4MjVfM2YyZmVfNjM1MmI1MWE3MDMzZC5qcGc) | 2022-10 | тень | `#707070` | `#84807f` | 0,22 |
| [-5663, 1221](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzEvcHJvYy82NTEwNDg5XzZlY2ZkXzYzYjFjYTg1Nzg0MDIuanBn) | 2022-12 | тень | `#66635d` | `#8a7d6d` | 0,21 |
| [-1368, -2882](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzMwL3Byb2MvNDk2NzA5N18xOWZjMGFlY2QyNDA2Y2QzNjQyNGViOGQ4ZWRiMmEwMi5qcGc) | 2022-03 | тень | `#5a5863` | – | – |
| [-1368, -2882](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzMwL3Byb2MvNDk2NzA5N18xOWZjMGFlY2QyNDA2Y2QzNjQyNGViOGQ4ZWRiMmEwMi5qcGc) | 2022-03 | солнце | `#696f7a` | – | – |
| [916, 1783](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzExL3Byb2MvNzM4Mzk3N183NjI3Zl82NDg1YWQ4YzA4MzQyLmpwZw) | 2023-06 | тень | `#acafb3` | `#c8cad4` | 0,59 |
| [-2557, -6539](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzIwL3Byb2MvNTk0ODAyNV9jMDBjMzBlM2E4NzI1NmZmNzQ4YzI2M2FiOGE4YWU5Yi5qcGc) | 2022-08 | тень | `#6c798b` | `#8d9faf` | 0,34 |
| [2359, 107](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS80L3Byb2MvNjMxMjc5M184OTVkN182MzY1MzkxMGM5NDEyLmpwZw) | 2022-11 | тень | `#69503d` | `#896d5a` | 0,17 |
| [-5461, -668](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8xNC9wcm9jLzYzMzA3MTNfOWRlZmNfNjM4MjVmZDFlOGU0ZS5qcGc) | 2022-11 | тень | `#5f5653` | `#726b64` | 0,15 |
| [2571, -1373](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzEwL3Byb2MvNzM4MDM0NV85OGZhZF82NDg0OWI4Y2NhYmY3LmpwZw) | 2023-06 | тень | `#605346` | `#90847e` | 0,24 |

### Крыши: шифер и цинк

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-10132, 7481](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182NzhjYl82MzY4OTVmNmM3Mjg1LmpwZw) | 2022-11 | тень | `#7b7f87` | `#9ba2ac` | 0,36 |
| [-2332, 403](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzI4L3Byb2MvNDkyNjQyNV9jN2ZmYmM4M2EyZWE5MWJkNmFhYmI0Y2JhOTZkYjFkNy5qcGc) | 2022-03 | тень | `#a3aab4` | `#aeb9c0` | 0,47 |
| [-1354, -3044](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzMwL3Byb2MvNDk2NzA5N18wZDgzNzg5OTFkZDBjZTcyNmIyMjRkYmFiOGM0YjFjNy5qcGc) | 2022-03 | тень | `#4e4c55` | – | – |
| [-9754, -1479](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi84LzIxL3Byb2MvNTk0ODg4OV82OTQyNmQ0YWM2MDQxY2ExOWEzNmRjZTQ2Zjg4M2YxMS5qcGc) | 2022-08 | тень | `#716b6b` | `#646363` | 0,12 |
| [-8883, 6552](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M18yMWQyOV82MzY4OTEzOWM1NTU4LmpwZw) | 2022-11 | тень | `#52535e` | `#7c7a7a` | 0,2 |
| [2442, -1338](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzEwL3Byb2MvNzM4MDM0NV9jMmI1ZF82NDg0YTJjMWQ3ZmY5LmpwZw) | 2023-06 | тень | `#c8c5c0` | – | – |
| [-6127, 5087](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy84LzI1L3Byb2MvNzY4MTk0NV9hNTFmMmMwNTU1OGJlYmUzOGEwNmVkYWM0ZDFlMzBlYS5qcGc) | 2023-08 | тень | `#393538` | `#4c5059` | 0,08 |

### Крыши: крашеный профлист и черепица

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-10838, 6258](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182N2ZkNF82MzY4OWJhMGExZTBkLmpwZw) | 2022-11 | тень | `#6c6d6b` | `#777c7c` | 0,2 |
| [-3324, -712](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8yMS9wcm9jLzYyNDg4MjVfM2YyZmVfNjM1MmI1MWE3MDMzZC5qcGc) | 2022-10 | тень | `#51636e` | `#60727d` | 0,16 |
| [2359, 107](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS80L3Byb2MvNjMxMjc5M184OTVkN182MzY1MzkxMGM5NDEyLmpwZw) | 2022-11 | тень | `#7f5152` | `#a56f77` | 0,21 |
| [2471, -2442](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy82LzEwL3Byb2MvNzM4MDM0NV8zZmYzOF82NDg0N2JhZTJlNWJkLmpwZw) | 2023-06 | тень | `#c6b5a8` | – | – |
| [-3640, 3615](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M184NzQ5ZF82MzZjY2M1MmQyYmQxLmpwZw) | 2022-11 | тень | `#9e6776` | `#cd7f87` | 0,3 |
| [-5696, 2747](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182NjNkOF82MzcxZDYwZWJjNWE0LmpwZw) | 2022-11 | тень | `#786561` | `#b29b9b` | 0,35 |
| [-3568, 2626](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi85LzcvcHJvYy82MDQ2MjQ5XzdkZjYwYWU1NDlhODA3YTNmNzQ1OWEwMWY1OWMzNzUyLmpwZw) | 2022-09 | тень | `#9f9091` | `#b2a6a2` | 0,39 |
| [-1237, -1201](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE5L3Byb2MvNDgxOTg2NV8wYWIyZGFlNjY3ODUwZTc4ZTVhM2UzM2JhYjBjODI0Yi5qcGc) | 2022-03 | тень | `#847475` | `#77696e` | 0,15 |

### Первый этаж хрущёвки, свой цвет

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-4033, 3651](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M19iZDhkNV82MzZjY2RhMjdhOGQ3LmpwZw) | 2022-11 | тень | `#494c51` | `#575a5a` | 0,1 |
| [-1222, -1041](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE5L3Byb2MvNDgxOTg2NV8wZjgzOGY0ODUyYjhlNmQ0ZTQ5YTAwNDMyMWRiYjFlMi5qcGc) | 2022-03 | тень | `#404043` | `#424349` | 0,06 |
| [-4740, 3719](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS83L3Byb2MvNjMxNTk5M182ZDcxZV82MzZjY2ZjNzkyMTBkLmpwZw) | 2022-11 | тень | `#4b4a4b` | `#67625c` | 0,12 |
| [-3282, 2383](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi85LzcvcHJvYy82MDQ2MjQ5XzQwNTNiOTYwMTU3MWZjZjY2NzZiYWRlNjM0ZGY1MTJiLmpwZw) | 2022-09 | солнце | `#6c6763` | `#737573` | 0,18 |
| [-1227, -1105](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8zLzE5L3Byb2MvNDgxOTg2NV8xMTgxOGExNjM2MzczODliZDI2YTZkNTA3MjQyMGRjNC5qcGc) | 2022-03 | тень | `#8f636a` | `#8e646e` | 0,16 |

### Первый этаж сталинки под поясом

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-483, 989](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAxNTNfMzUxMGJfNjM4MGIyZjIzYmM0Ni5qcGc) | 2022-11 | тень | `#534537` | `#635245` | 0,09 |
| [-381, 979](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMS8yNS9wcm9jLzYzNTAxNTNfM2ZmMzhfNjM4MGIzMDE5MzcyNi5qcGc) | 2022-11 | тень | `#776557` | `#8b766a` | 0,2 |
| [-838, -106](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy8xLzkvcHJvYy82NTQyOTg1XzUyYWZmXzYzYzEyOTE3MDdlODguanBn) | 2023-01 | тень | `#896a4e` | `#ae8969` | 0,28 |

### Швы и светлая полоса на торце девятиэтажки

| снимок (место съёмки x, z) | дата | свет | на снимке | после поправки | доля света |
|---|---|---|---|---|---|
| [-4329, 2581](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMi8xMC8xMS9wcm9jLzYyMDQ4NDFfYmVhZTBfNjM0NTlmYjNkMTNjOS5qcGc) | 2022-10 | тень | `#858587` | `#9b989a` | 0,32 |
| [-9327, 1671](https://cdn.kartaview.org/pr:sharp/aHR0cHM6Ly9zdG9yYWdlMTMub3BlbnN0cmVldGNhbS5vcmcvZmlsZXMvcGhvdG8vMjAyMy81LzQvcHJvYy83MTg3OTc3X2U0MmQ1XzY0ODA0YzQ0OWRlNWUuanBn) | 2023-05 | тень | `#9e9b93` | `#d1d5cc` | 0,65 |
