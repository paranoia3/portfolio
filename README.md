# Портфолио

Страница о себе: проекты, учёба и то, чему я хочу научиться. Сделана с Claude Code.

Живая версия: https://yerkegali.vercel.app, на английском: https://yerkegali.vercel.app/en

Стек: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, деплой на Vercel.

## Запуск

```bash
npm install
npm run dev
```

Откроется на http://localhost:3000.

## Где что лежит

- `src/content/ru.ts` и `src/content/en.ts` — все тексты страницы на русском и английском, по одному типу из `src/content/types.ts`.
- `src/app/(ru)` и `src/app/(en)` — две корневые раскладки: русская версия на `/`, английская на `/en`, у каждой свой `<html lang>` и своя картинка превью. Общие шрифты и метаданные лежат в `src/app/shared.tsx`.
- `src/components/Portfolio.tsx` — вёрстка страницы, получает тексты через пропсы.
- `src/components/Gallery.tsx` — галерея скриншотов с просмотром в полном размере.
- `public/screenshots/` — скриншоты проектов, у которых закрытый репозиторий.
