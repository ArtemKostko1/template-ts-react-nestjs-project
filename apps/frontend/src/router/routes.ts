import { ROLE_IDS } from '@/types/auth';
import type { RoleId } from '@/types/auth';

export interface AppRouteConfig {
  path: string;
  /** Ключ страницы-заглушки — реальный компонент подключается в App.tsx */
  pageKey: string;
  allowedRoleIds?: RoleId[];
}

/** Маршруты для всех авторизованных пользователей */
export const userRoutes: AppRouteConfig[] = [
  { path: '/', pageKey: 'home' },
  { path: '/profile', pageKey: 'profile' },
];

/** Маршруты для MANAGER (2) и ADMIN (1) */
export const managerRoutes: AppRouteConfig[] = [
  {
    path: '/manager',
    pageKey: 'managerDashboard',
    allowedRoleIds: [ROLE_IDS.MANAGER, ROLE_IDS.ADMIN],
  },
];

/** Маршруты только для ADMIN (1) */
export const adminRoutes: AppRouteConfig[] = [
  { path: '/admin', pageKey: 'adminDashboard', allowedRoleIds: [ROLE_IDS.ADMIN] },
  { path: '/admin/users', pageKey: 'adminUsers', allowedRoleIds: [ROLE_IDS.ADMIN] },
];

export const publicRoutes = [{ path: '/login', pageKey: 'login' }];
