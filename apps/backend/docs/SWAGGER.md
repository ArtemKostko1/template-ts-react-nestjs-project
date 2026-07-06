# Swagger — документация и тест API

## URL

После `npm run start:dev`:

**http://localhost:3001/api/docs**

OpenAPI JSON: `http://localhost:3001/api/docs-json`

## Публичные методы (без токена)

- `GET /api/health` — проверка сервера
- `POST /api/auth/login` — вход, в ответе `accessToken` и `user.roleId`

## Авторизация в Swagger UI

1. Выполните **POST /api/auth/login** с телом:
   ```json
   {
     "email": "admin@storage.local",
     "password": "password123"
   }
   ```
2. Скопируйте из ответа поле **`accessToken`** (без кавычек внутри значения).
3. Нажмите кнопку **Authorize** (замок) вверху страницы.
4. В поле введите: `Bearer <ваш_accessToken>`
   или только токен — Swagger подставит схему `Bearer` автоматически, если настроен `access-token`.
5. Нажмите **Authorize** → **Close**.

Теперь защищённые эндпоинты (`profile`, `users`, `roles`) отправляют заголовок:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

Опция **persistAuthorization** сохраняет токен при обновлении страницы.

## Тестовые пользователи (из миграции БД)

| Email                 | Пароль      | role_id | Роль    |
| --------------------- | ----------- | ------- | ------- |
| admin@storage.local   | password123 | 1       | ADMIN   |
| manager@storage.local | password123 | 2       | MANAGER |
| user@storage.local    | password123 | 3       | USER    |

## Справочник ролей

**GET /api/roles** (нужен JWT) — список `{ id, code, name }` для выбора `roleId` при создании пользователя.

## Права по role_id

| Метод                   | Доступ                       |
| ----------------------- | ---------------------------- |
| GET/POST `/api/users`   | только `role_id = 1` (ADMIN) |
| GET `/ api/roles`       | любой авторизованный         |
| GET `/api/auth/profile` | любой авторизованный         |

## Пример: создать пользователя (ADMIN)

1. Authorize с токеном admin.
2. **POST /api/users**:
   ```json
   {
     "email": "new@storage.local",
     "password": "password123",
     "roleId": 3
   }
   ```

## Если 401 Unauthorized

- Токен истёк (`JWT_EXPIRES_IN`, по умолчанию 8h) — снова login.
- Не нажали Authorize.
- Вошли как USER и вызываете ADMIN-only метод.
