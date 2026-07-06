/** ID ролей из таблицы roles (см. prisma/migrations) */
export const ROLE_IDS = {
  ADMIN: 1,
  MASTER: 2,
  MAJOR: 3,
  USER: 4,
} as const;

export type RoleId = (typeof ROLE_IDS)[keyof typeof ROLE_IDS] | number;
