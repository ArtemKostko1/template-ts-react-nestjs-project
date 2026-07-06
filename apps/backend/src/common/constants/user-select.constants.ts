import type { Prisma } from '@prisma/client';

/** Поля пользователя для ответов API (без passwordHash). */
export const userProfileFields = {
  id: true,
  username: true,
  fullName: true,
  phoneNumber: true,
  status: true,
  role: { select: { id: true, code: true, name: true } },
} as const satisfies Prisma.UserSelect;

export type UserProfilePayload = Prisma.UserGetPayload<{
  select: typeof userProfileFields;
}>;

/** Условие для исключения мягко удалённых пользователей. */
export const activeUserWhere: Prisma.UserWhereInput = { deletedAt: null };
