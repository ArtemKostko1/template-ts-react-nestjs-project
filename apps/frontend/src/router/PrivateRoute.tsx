import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/store/hooks/auth/useAuth';

/**
 * Защищённый маршрут: неавторизованный пользователь перенаправляется на /login.
 */
const PrivateRoute: React.FC = () => {
  const isAuth = useAuth();
  const location = useLocation();

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
