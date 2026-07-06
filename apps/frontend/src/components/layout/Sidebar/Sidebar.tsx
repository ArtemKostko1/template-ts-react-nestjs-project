import React from 'react';
import { Drawer, List, ListItemButton, ListItemText, Toolbar } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks/app';
import { hasRoleId, ROLE_IDS } from '@/types/auth';
import { adminRoutes, managerRoutes, userRoutes } from '@/router/routes';

const DRAWER_WIDTH = 240;

interface NavItem {
  path: string;
  label: string;
}

const Sidebar: React.FC = () => {
  const open = useAppSelector((state) => state.ui.sidebarOpen);
  const roleId = useAppSelector((state) => state.auth.user.roleId);
  const location = useLocation();

  const navItems: NavItem[] = [
    ...userRoutes.map((r) => ({ path: r.path, label: r.pageKey })),
    ...(hasRoleId(roleId, [ROLE_IDS.MANAGER, ROLE_IDS.ADMIN])
      ? managerRoutes.map((r) => ({ path: r.path, label: r.pageKey }))
      : []),
    ...(hasRoleId(roleId, [ROLE_IDS.ADMIN])
      ? adminRoutes.map((r) => ({ path: r.path, label: r.pageKey }))
      : []),
  ];

  return (
    <Drawer
      variant="persistent"
      open={open}
      sx={{
        width: open ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
