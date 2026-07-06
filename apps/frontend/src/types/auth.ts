/** ID ролей из таблицы roles (синхронизировано с storage-backend) */
export const ROLE_IDS = {
  ADMIN: 1,
  MANAGER: 2,
  USER: 3,
} as const;

export type RoleId = (typeof ROLE_IDS)[keyof typeof ROLE_IDS];

export interface Role {
  id: number;
  code: string;
  name: string;
}

export interface AuthUser {
  id: number;
  email: string;
  roleId: number;
  role?: Role;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export const hasRoleId = (roleId: number | undefined, allowed: RoleId[]): boolean =>
  roleId !== undefined && allowed.includes(roleId as RoleId);
