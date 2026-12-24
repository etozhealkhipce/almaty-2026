# Алматы на велосипеде · Велосипедпен Алматы

Прогулка по Алматы на обычном велосипеде в браузере: весь город, горы, карта с 31 местом и быстрым переносом. Русский и казахский. Только для компьютера.

- `npm ci && npm run dev`: http://localhost:5299 · `npm run build`: `dist/`
- `src/main.js` собирает мир, `src/app.js` хранит время, погоду, маршрут и сохранение, `src/ui/` содержит карту и меню
- `src/places-list.js`: места на карте на двух языках · `src/i18n.js`: переводы и казахские названия улиц
- `node tools/city-look.cjs dist <папка> <сцены.json>`: снимки собранной игры
- Пуш в `main` выкатывает на https://almaty-2026.sskd.tech (`Dockerfile`, `deploy/`, `.github/workflows/deploy.yml`), ключи лежат в GitHub Secrets

Карта: © участники OpenStreetMap, ODbL. Рельеф: Terrain Tiles. Текстуры и небо: ambientCG и Poly Haven, CC0. Шрифты: OFL. Авторы движений и чужого кода: `src/credits.js`, `THIRD_PARTY.md`, `public/*/LICENSES.md`.
