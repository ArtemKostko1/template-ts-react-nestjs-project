# Отладка NestJS (storage-backend)

## Почему была ошибка `Cannot find module 'ts-node/register'`

Конфигурация запускала Node из **корня** `storage-project`, а `ts-node` установлен только в `storage-backend/node_modules`.  
Правильно: **`cwd` должен указывать на папку backend**, либо использовать встроенный скрипт Nest `start:debug`.

## Быстрый старт

1. Поднять БД: из корня `storage-project` → `docker compose up -d`
2. `cd storage-backend`, скопировать `.env.example` → `.env`
3. `npm run prisma:reset` (или `prisma migrate dev` на чистой БД)
4. В Cursor/VS Code: **Run and Debug** → **Debug NestJS (storage-backend)** → F5

## Конфигурации в `.vscode/launch.json`

| Имя                                | Как работает                                              |
| ---------------------------------- | --------------------------------------------------------- |
| **Debug NestJS (storage-backend)** | `npm run start:debug` в `storage-backend` — рекомендуется |
| **Attach to NestJS :9229**         | Подключение к уже запущенному процессу с `--inspect`      |

## Пошаговая отладка

1. Поставьте breakpoint (F9) в `auth.service.ts`, `jwt.strategy.ts` и т.д.
2. Запустите **Debug NestJS (storage-backend)**.
3. Вызовите API (Swagger `http://localhost:3001/api/docs` или Postman).
4. Исполнение остановится на breakpoint — смотрите Variables, Watch, Call Stack.

## Отладка тестов

```bash
npm run test:debug
```

В `launch.json` можно добавить:

```json
{
  "type": "node",
  "request": "launch",
  "name": "Debug Jest",
  "program": "${workspaceFolder}/storage-backend/node_modules/.bin/jest",
  "args": ["--runInBand", "--no-cache"],
  "cwd": "${workspaceFolder}/storage-backend",
  "console": "integratedTerminal",
  "internalConsoleOptions": "neverOpen"
}
```

## План настройки debug для нового NestJS-проекта

1. Создать проект: `nest new my-api`
2. В `package.json` убедиться, что есть `"start:debug": "nest start --debug --watch"`
3. Скопировать в корень репозитория (или в `my-api/.vscode`) конфигурацию с:
   - `"cwd": "${workspaceFolder}/my-api"` (или путь к backend-папке)
   - `"runtimeExecutable": "npm"`, `"runtimeArgs": ["run", "start:debug"]`
4. **Не** запускать `src/main.ts` через `ts-node/register` из корня монорепо без `cwd` на backend.
5. Установить расширение **JavaScript Debugger** (встроено в VS Code/Cursor).
6. Для attach-режима: запустить `npm run start:debug` в терминале, затем конфигурацию **Attach** на порт `9229`.

## Частые проблемы

| Симптом                      | Решение                                                     |
| ---------------------------- | ----------------------------------------------------------- |
| `ts-node/register` not found | Исправить `cwd` на папку с `package.json` backend           |
| Breakpoints серые            | Запускать debug, не обычный `start`; проверить `sourceMaps` |
| Не подключается к БД         | `docker compose up -d`, проверить `DATABASE_URL`            |
| Порт занят                   | Сменить `PORT` в `.env`                                     |
