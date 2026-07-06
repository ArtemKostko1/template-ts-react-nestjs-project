# storage-backend

## Быстрый старт

```bash
# из корня storage-project
docker compose up -d

cd storage-backend
cp .env.example .env
npm install
npm run prisma:migrate
npm run start:dev
```

- API: http://localhost:3001/api/health
- Swagger: http://localhost:3001/api/docs

## Документация

- [docs/DEBUG.md](docs/DEBUG.md) — отладка NestJS в Cursor/VS Code
- [docs/SWAGGER.md](docs/SWAGGER.md) — Swagger и авторизация
- [../README.md](../README.md) — общий план монорепозитория

## Роли

`ROLE_IDS` в `src/common/constants/role.constants.ts` соответствуют таблице `roles`:

| id  | code    |
| --- | ------- |
| 1   | ADMIN   |
| 2   | MANAGER |
| 3   | USER    |

При смене схемы БД: `npm run prisma:reset` (удалит данные).
