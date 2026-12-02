# Портфолио

Страница о себе: проекты, учёба и то, чему я хочу научиться. Сделана с Claude Code.

Живая версия: https://yerkegali.vercel.app

Стек: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, деплой на Vercel.

## Запуск

```bash
npm install
npm run dev
```

Откроется на http://localhost:3000.

## Где что лежит

- `src/content/ru.ts` — все тексты страницы. Чтобы добавить английскую версию, нужно создать `en.ts` по тому же типу из `src/content/types.ts`.
- `src/components/Portfolio.tsx` — вёрстка страницы, получает тексты через пропсы.
- `src/components/Gallery.tsx` — галерея скриншотов с просмотром в полном размере.
- `public/screenshots/` — скриншоты проектов, у которых закрытый репозиторий.
