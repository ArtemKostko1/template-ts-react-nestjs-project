import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ReduxProvider from '@/providers/ReduxProvider';
import { AppThemeProvider } from '@/theme/ThemeProvider';
import MainLayout from '@/components/layout/MainLayout/MainLayout';
import AuthLayout from '@/components/layout/AuthLayout/AuthLayout';
import PrivateRoute from '@/router/PrivateRoute';
import PublicRoute from '@/router/PublicRoute';
import RoleBasedRoute from '@/router/RoleBasedRoute';
import { adminRoutes, managerRoutes, userRoutes } from '@/router/routes';
import { ROLE_IDS } from '@/types/auth';
import HomePage from '@/pages/home/HomePage';
import ProfilePage from '@/pages/profile/ProfilePage';
import ManagerDashboardPage from '@/pages/manager/ManagerDashboardPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import LoginPage from '@/pages/auth/LoginPage';

const pageComponents: Record<string, React.ReactElement> = {
  home: <HomePage />,
  profile: <ProfilePage />,
  managerDashboard: <ManagerDashboardPage />,
  adminDashboard: <AdminDashboardPage />,
  adminUsers: <AdminUsersPage />,
  login: <LoginPage />,
};

const App: React.FC = () => {
  return (
    <ReduxProvider>
      <AppThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicRoute />}>
              <Route element={<AuthLayout />}>
                <Route path="/login" element={pageComponents.login} />
              </Route>
            </Route>

            <Route element={<PrivateRoute />}>
              <Route element={<MainLayout />}>
                {userRoutes.map(({ path, pageKey }) => (
                  <Route key={path} path={path} element={pageComponents[pageKey]} />
                ))}

                {managerRoutes.map(({ path, pageKey, allowedRoleIds }) => (
                  <Route
                    key={path}
                    path={path}
                    element={
                      <RoleBasedRoute
                        allowedRoleIds={allowedRoleIds ?? [ROLE_IDS.MANAGER, ROLE_IDS.ADMIN]}
                      >
                        {pageComponents[pageKey]!}
                      </RoleBasedRoute>
                    }
                  />
                ))}

                {adminRoutes.map(({ path, pageKey, allowedRoleIds }) => (
                  <Route
                    key={path}
                    path={path}
                    element={
                      <RoleBasedRoute allowedRoleIds={allowedRoleIds ?? [ROLE_IDS.ADMIN]}>
                        {pageComponents[pageKey]!}
                      </RoleBasedRoute>
                    }
                  />
                ))}
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppThemeProvider>
    </ReduxProvider>
  );
};

export default App;
