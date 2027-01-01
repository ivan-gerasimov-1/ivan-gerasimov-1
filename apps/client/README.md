# Сайт

Из корня репозитория (Node.js 24.24.0 и pnpm 12.31.0, версия pnpm закреплена в `package.json`):

```sh
pnpm install --frozen-lockfile
pnpm --filter @gerasimov/client start
```

Сборка сайта в `apps/client/dist`:

```sh
pnpm --filter @gerasimov/client run build
```

## Как добавить язык

Пути ниже — относительно `apps/client`.

1. Добавь код языка, самоназвание и локаль Open Graph в `src/i18n/locales.ts`. Язык по умолчанию остаётся без префикса, остальные получают `/<код>`.
2. Создай `<код>.ts` в `src/features/profiles`, `experiences` и `resumes` по образцу `en.ts`. Подключи их в соответствующих таблицах `profiles.ts`, `descriptions.ts` и `resumes.ts`.
3. Дополни словари `src/i18n/{ui,notFound,navigationBar/content}.ts`, `src/features/*/content.ts` и `src/features/profiles/momContent.ts`. В `experiences/content.ts` есть две таблицы. Запусти `pnpm check` из корня — TypeScript укажет на пропущенные ключи.
4. Положи PDF в `public/` и укажи путь в `cv.link` профиля. Проверь вёрстку при печати.
5. Из корня запусти `pnpm --filter @gerasimov/client test` и сборку. Проверь переключение языка, `dist/<код>/404.html`, `dist/terminal/<код>/` и ссылки на PDF. `dist/_routes.json` генерируется при сборке.
