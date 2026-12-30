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
