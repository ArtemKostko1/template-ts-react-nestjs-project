import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks/app';
import { hasRoleId } from '@/types/auth';
import type { RoleId } from '@/types/auth';

interface RoleBasedRouteProps {
  allowedRoleIds: RoleId[];
  children: React.ReactElement;
}

const RoleBasedRoute: React.FC<RoleBasedRouteProps> = ({ allowedRoleIds, children }) => {
  const roleId = useAppSelector((state) => state.auth.user.roleId);

  if (!hasRoleId(roleId, allowedRoleIds)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleBasedRoute;
