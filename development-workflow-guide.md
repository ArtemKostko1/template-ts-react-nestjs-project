# Инструкция по дальнейшей разработке
## template-ts-react-nestjs-project

---

## 1. Настройка защиты ветки `main` (сделать один раз)

На GitHub: **Settings → Branches → Add branch protection rule**

- Branch name pattern: `main`
- ✅ Require a pull request before merging
- ✅ Require status checks to pass before merging (после настройки CI)
- ✅ Require linear history (опционально, для чистой истории)

Правило игры: в `main` никто не пушит напрямую, только через Pull Request из короткоживущей feature-ветки.

---

## 2. Ежедневный workflow: ветки, коммиты, push

### Создание новой ветки под задачу

```powershell
git checkout main
git pull origin main
git checkout -b feature/add-departments-filter
```

Соглашение по именованию веток:

| Префикс | Когда использовать |
|---|---|
| `feature/...` | новый функционал |
| `fix/...` | исправление бага |
| `chore/...` | рутинные задачи (обновление зависимостей, конфигов) |
| `refactor/...` | рефакторинг без изменения поведения |

### Переключение между ветками

```powershell
git checkout main                              # переключиться на main
git checkout feature/add-departments-filter    # вернуться на свою ветку
git branch                                     # список веток, текущая помечена *
```

### Коммит изменений

```powershell
git add .
git status                  # проверить, что добавилось именно то, что нужно
git commit -m "feat(backend): add departments filter by region"
```

Формат сообщений — **Conventional Commits**:

```
<тип>(<область>): <описание>

feat(frontend): add user profile edit form
fix(backend): correct role validation in users.service
chore: update turborepo to 2.11
refactor(frontend): extract auth logic into separate hook
```

### Push ветки на GitHub

```powershell
git push -u origin feature/add-departments-filter
```

Флаг `-u` нужен только один раз для связывания локальной ветки с удалённой. Дальше — просто `git push`.

### Создание Pull Request

На GitHub появится предложение создать PR сразу после push, либо вручную:
**Pull requests → New pull request** → `base: main` ← `compare: feature/add-departments-filter`.

### Слияние после одобрения

На GitHub: **Squash and merge** — сохраняет линейную историю `main` (все коммиты фичи схлопываются в один).

### Обновление локального `main` и очистка

```powershell
git checkout main
git pull origin main
git branch -d feature/add-departments-filter
git push origin --delete feature/add-departments-filter   # если не удалилось автоматически
```

---

## 3. Разворачивание проекта на другом ПК

```powershell
git clone https://github.com/<ваш-аккаунт>/template-ts-react-nestjs-project.git
cd template-ts-react-nestjs-project

# Установить pnpm через corepack (встроен в Node.js 20+)
corepack enable
corepack prepare pnpm@9.0.0 --activate

# Установить все зависимости монорепо одной командой
pnpm install

# Создать .env файлы на основе примеров
copy apps\backend\.env.example apps\backend\.env
copy apps\frontend\.env.example apps\frontend\.env
# Заполнить реальными значениями (DATABASE_URL, JWT_SECRET, VITE_REACT_APP_API_URL и т.д.)

# Поднять БД (Docker) и применить миграции
pnpm --filter @template-ts-react-nestjs-project/backend run prisma:migrate

# Запустить весь стек
pnpm turbo run dev
```

---

## 4. Создание нового модуля/контроллера/сервиса в backend (NestJS)

Генерация через Nest CLI, **из папки backend**:

```powershell
cd apps/backend
pnpm exec nest generate module modules/orders
pnpm exec nest generate controller modules/orders
pnpm exec nest generate service modules/orders
cd ../..
```

Результат:
```
apps/backend/src/modules/orders/
├── orders.module.ts
├── orders.controller.ts
├── orders.controller.spec.ts
├── orders.service.ts
└── orders.service.spec.ts
```

Дальнейшие шаги (по аналогии с `departments`/`regions`):

1. Создайте `dto/` внутри модуля — DTO с `class-validator` декораторами и `@ApiProperty` для Swagger.
2. Подключите `PrismaService` в конструкторе сервиса (см. паттерн в `departments.service.ts`).
3. Зарегистрируйте модуль в `apps/backend/src/modules/_app/app.module.ts`:
   ```typescript
   import { OrdersModule } from '../orders/orders.module';
   // ...
   imports: [
     // ...существующие модули
     OrdersModule,
   ],
   ```
4. Если нужна новая таблица/поле — отредактируйте `apps/backend/prisma/schema.prisma`, затем:
   ```powershell
   pnpm --filter @template-ts-react-nestjs-project/backend exec prisma migrate dev --name add_orders_table
   ```
5. Проверка:
   ```powershell
   pnpm --filter @template-ts-react-nestjs-project/backend run dev
   ```
   Откройте Swagger — `http://localhost:<PORT>/api/swagger`, новый контроллер должен появиться в списке.

---

## 5. Создание нового компонента и Redux-функционала во frontend

### Новая страница

```powershell
mkdir apps/frontend/src/pages/orders
```

Создайте `OrdersPage.tsx` по образцу существующих (`AdminUsersPage.tsx` — хороший пример структуры с MUI + Redux-хуками).

### Новый slice Redux Toolkit

```powershell
mkdir apps/frontend/src/store/slices/orders
mkdir apps/frontend/src/store/thunks/orders
```

`apps/frontend/src/store/slices/orders/ordersSlice.ts`:

```typescript
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Order {
  id: number;
  // ...поля согласно вашей модели
}

interface OrdersState {
  items: Order[];
  isLoading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  items: [],
  isLoading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.items = action.payload;
    },
  },
});

export const { setOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
```

### Подключите reducer в `apps/frontend/src/store/store.ts`

```typescript
import ordersReducer from './slices/orders/ordersSlice';
// ...
export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    orders: ordersReducer,
  },
});
```

### Thunk для API-запросов

По образцу `authThunk.ts`, используя `authApi` из `utils/axios/axios.ts`. Не забудьте добавить новый эндпоинт в `apiRoutes.ts`.

### Роутинг

Добавьте путь в `apps/frontend/src/router/routes.ts` и зарегистрируйте страницу в `pageComponents` внутри `App.tsx`.

### Проверка

```powershell
pnpm --filter @template-ts-react-nestjs-project/frontend run dev
```

---

## 6. Установка новых npm-пакетов в конкретный workspace

**В backend:**
```powershell
pnpm add <package-name> --filter @template-ts-react-nestjs-project/backend
pnpm add -D <package-name> --filter @template-ts-react-nestjs-project/backend
```

**Во frontend:**
```powershell
pnpm add <package-name> --filter @template-ts-react-nestjs-project/frontend
pnpm add -D <package-name> --filter @template-ts-react-nestjs-project/frontend
```

**В общий пакет** (например, будущий `packages/shared-types`):
```powershell
pnpm add <package-name> --filter @template-ts-react-nestjs-project/shared-types
```

**В корень монорепо** (только инструменты уровня всего репозитория):
```powershell
pnpm add -D -w <package-name>
```
Флаг `-w` (`--workspace-root`) обязателен — защита от случайной установки в корень по ошибке.

**После любой установки:**
```powershell
pnpm install
```
из корня — синхронизирует `pnpm-lock.yaml`. Не забудьте закоммитить обновлённый `pnpm-lock.yaml` вместе с изменением `package.json`.

---

## 7. Шпаргалка команд на каждый день

```powershell
# Новая задача
git checkout main
git pull
git checkout -b feature/my-task

# Запуск во время разработки
pnpm turbo run dev --filter=backend    # только backend
pnpm turbo run dev --filter=frontend   # только frontend
pnpm turbo run dev                     # всё сразу

# Перед коммитом
pnpm format
pnpm turbo run lint build

# Коммит и push
git add .
git commit -m "feat(...): ..."
git push -u origin feature/my-task

# После смены схемы БД
pnpm --filter @template-ts-react-nestjs-project/backend exec prisma migrate dev --name <migration_name>
```

---

## 8. Полезные команды диагностики монорепо

```powershell
pnpm ls -r --depth -1                          # список всех workspace-пакетов
pnpm turbo run build --dry-run                 # план сборки без выполнения
pnpm turbo run build --dry-run --filter=backend
pnpm --filter <package-name> exec <command>    # произвольная команда внутри workspace
```

---

## Что дальше (возможные следующие шаги расширения проекта)

- **CI на GitHub Actions** — автоматический `turbo run lint build test` на каждый Pull Request.
- **`apps/nginx`** — reverse-proxy конфиг + Dockerfile, для будущего HTTPS и единой точки входа.
- **`docker-compose.yml`** в корне — для локального поднятия MariaDB, backend, frontend, nginx одной командой.
- **`packages/shared-types`** — общие TypeScript-интерфейсы (DTO) между backend и frontend, чтобы не дублировать контракты API.
