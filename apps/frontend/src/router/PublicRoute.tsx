import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/store/hooks/auth/useAuth';

/** Публичные маршруты (login): авторизованных перенаправляем в приложение */
const PublicRoute: React.FC = () => {
  const isAuth = useAuth();

  if (isAuth) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
