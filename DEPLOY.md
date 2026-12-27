# Публикация сайта на GitHub Pages

Инструкция для Windows, macOS и Linux. Публикация займёт около 15 минут.

## 0. Что понадобится

1. **Node.js** версии 22 (LTS): https://nodejs.org. После установки проверьте в терминале:
   ```bash
   node -v    # должно быть v22.x (или v20.19 и новее)
   npm -v
   ```
2. **Git**: https://git-scm.com/downloads. Проверка: `git --version`.
3. **Аккаунт на GitHub**: https://github.com.

## 1. Распаковать и запустить проект локально

```bash
# распакуйте архив irkgeo-portal.zip и перейдите в папку проекта
cd irkgeo-portal
npm install        # установка Vite и Sass (папка node_modules)
npm run dev        # откройте адрес из терминала, обычно http://localhost:5173
```
Остановить сервер: `Ctrl + C`.

Проверка финальной сборки:
```bash
npm run build      # результат появится в папке dist/
npm run preview    # просмотр сборки, обычно http://localhost:4173
```

## 2. Создать репозиторий на GitHub

1. На GitHub нажмите **New repository**.
2. Название, например, `irkgeo-portal`.
3. Тип: **Public** (для бесплатных GitHub Pages репозиторий должен быть публичным; по требованиям курсового он и так публичный).
4. **Не** ставьте галочки «Add a README», «.gitignore», «license»: эти файлы уже есть в проекте.
5. Нажмите **Create repository**.

## 3. Загрузить код в репозиторий

В папке проекта выполните (замените `USERNAME` на ваш логин GitHub):
```bash
git init
git add .
git commit -m "Initial commit: IrkGeo Portal"
git branch -M main
git remote add origin https://github.com/USERNAME/irkgeo-portal.git
git push -u origin main
```
При первом `git push` GitHub попросит войти: в окне браузера или по токену (пароль от аккаунта Git больше не принимает). Токен создаётся в *Settings → Developer settings → Personal access tokens*.

Папки `node_modules` и `dist` в репозиторий не попадут: они перечислены в `.gitignore`.

## 4. Включить GitHub Pages

1. В репозитории откройте **Settings → Pages**.
2. В блоке **Build and deployment** в поле **Source** выберите **GitHub Actions**.
3. Ничего больше настраивать не нужно: в проекте уже есть файл `.github/workflows/deploy.yml`.
   Он при каждом `git push` в ветку `main` собирает сайт (`npm ci` и `npm run build`) и публикует папку `dist`.
4. Откройте вкладку **Actions** и дождитесь зелёной галочки у задачи «Deploy to GitHub Pages» (1–2 минуты).
   Если сборка запустилась до переключения Source, нажмите в Actions **Run workflow** или сделайте любой новый push.
5. Адрес сайта появится в **Settings → Pages** и в задаче deploy:
   ```
   https://USERNAME.github.io/irkgeo-portal/
   ```

В `vite.config.js` указано `base: './'`, поэтому сайт работает при любом названии репозитория, менять конфиг не нужно.

### Запасной вариант: ветка gh-pages

Если GitHub Actions недоступны:
```bash
npm run build
npx gh-pages -d dist
```
Затем в **Settings → Pages** выберите Source **Deploy from a branch**, ветку `gh-pages`, папку `/ (root)`.

## 5. Обновление сайта

После любых правок:
```bash
git add .
git commit -m "Описание изменений"
git push
```
Сайт пересоберётся и обновится автоматически.

## 6. Проверки для защиты и пояснительной записки

1. **Lighthouse.** Откройте живой сайт в Chrome, нажмите F12, вкладка **Lighthouse**, режимы Mobile и Desktop, кнопка **Analyze page load**.
   Сохраните отчёт: меню (три точки) → *Save as HTML* или *Print* → PDF.
   В локальной сборке получилось 100 по всем четырём категориям. На реальном хостинге Performance может немного отличаться из-за сети, требование ≥ 85.
2. **W3C HTML.** https://validator.w3.org → *Validate by URI* → адрес сайта.
3. **W3C CSS.** https://jigsaw.w3.org/css-validator → адрес сайта.
4. **Адаптивность.** F12 → значок устройств (Ctrl+Shift+M) → ширина 320, 768 и 1920 px.
5. **Доступность.** Расширение WAVE или axe DevTools.

## Частые проблемы

| Проблема | Решение |
|---|---|
| `npm` не найден | Переустановите Node.js и перезапустите терминал |
| Ошибка Vite о версии Node | Обновите Node.js до 22 LTS |
| Сайт на GitHub Pages показывает 404 | Проверьте, что в Settings → Pages выбран Source «GitHub Actions» и задача в Actions завершилась успешно |
| Нет стилей или картинок | Не меняйте `base: './'` в `vite.config.js` |
| `git push` отклонён (rejected) | Репозиторий создан с README. Выполните `git pull origin main --allow-unrelated-histories`, затем снова `git push` |
