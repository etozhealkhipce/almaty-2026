# Алматы на велосипеде · Велосипедпен Алматы · Almaty by Bicycle

Ride a classic bicycle through the whole city of Almaty, Kazakhstan, in the browser: real streets and houses from OpenStreetMap, the mountains up to Shymbulak, 33 places to jump to. Three.js, own engine. Russian, Kazakh and English, on a computer or a phone. **[Play](https://almaty-2027.sskd.tech/?lang=en)**

**Хочешь помочь?** План: [docs/PLAN.md](docs/PLAN.md) · инструкция для людей и агентов: [AGENTS.md](AGENTS.md) · [свободные задачи](https://github.com/etozhealkhipce/almaty-2026/issues?q=is%3Aopen+label%3A%22status%3A+free%22) · [в работе](https://github.com/etozhealkhipce/almaty-2026/issues?q=is%3Aopen+label%3A%22status%3A+in+progress%22) · [на проверке](https://github.com/etozhealkhipce/almaty-2026/issues?q=is%3Aopen+label%3A%22status%3A+review%22)

Прогулка по Алматы на обычном велосипеде в браузере: весь город, горы, карта с 33 местами и быстрым переносом. Русский, казахский и английский. Для компьютера и телефона.

- `npm ci && npm run dev`: http://localhost:5299 · `npm run build`: `dist/`
- `src/main.js` собирает мир, `src/app.js` хранит время, погоду, маршрут и сохранение, `src/ui/` содержит карту и меню
- `src/places-list.js`: места на карте на трёх языках · `src/i18n.js`: переводы и названия улиц
- `node tools/city-look.cjs dist <папка> <сцены.json>`: снимки собранной игры
- Пуш в `main` выкатывает на https://almaty-2027.sskd.tech (`Dockerfile`, `deploy/`, `.github/workflows/deploy.yml`), ключи лежат в GitHub Secrets

Карта: © участники OpenStreetMap, ODbL. Рельеф: Terrain Tiles. Текстуры и небо: ambientCG и Poly Haven, CC0. Шрифты: OFL. Авторы движений и чужого кода: `src/credits.js`, `THIRD_PARTY.md`, `public/*/LICENSES.md`.
