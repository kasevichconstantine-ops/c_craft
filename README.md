# c_craft

Сайт-портфолио креативного директора. Astro + Tailwind, деплой на Vercel.

## Стек
- Astro 6 (i18n: ru default, en на будущее)
- Tailwind CSS 4 (через `@tailwindcss/vite`)
- Content Collections для проектов
- Astro View Transitions (плавные переходы между страницами)
- pnpm

## Команды

| Команда           | Что делает                                  |
| :---------------- | :------------------------------------------ |
| `pnpm install`    | Установить зависимости                      |
| `pnpm dev`        | Локальный dev-сервер: http://localhost:4321 |
| `pnpm build`      | Production-сборка в `./dist/`               |
| `pnpm preview`    | Локальный просмотр production-сборки        |

## Структура

```
src/
  content/
    projects/             # md-файлы проектов: <slug>.ru.md / <slug>.en.md
  layouts/
    Base.astro            # базовый layout с meta + ClientRouter
  pages/
    index.astro           # главная (ru, без префикса)
    work/[...slug].astro  # страница проекта (создаётся в таске 6)
  styles/
    global.css            # @import "tailwindcss" + CSS-переменные
  content.config.ts       # схема content collections
public/
  favicon.svg, favicon.ico
astro.config.mjs          # i18n + tailwind vite plugin
```

## Деплой

Push в `main` -> Vercel ребилдит и публикует автоматически.
