import React from 'react';
import { AppBar, Box, IconButton, Toolbar, Typography, Button } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks/app';
import { logoutAction } from '@/store/slices/auth/authSlice';
import { toggleSidebar } from '@/store/slices/ui/uiSlice';
import { useAppTheme } from '@/theme/ThemeProvider';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { mode, toggleTheme } = useAppTheme();

  const roleLabel = user.role?.name ?? user.role?.code ?? `role_id=${user.roleId}`;

  const handleLogout = () => {
    dispatch(logoutAction());
    navigate('/login');
  };

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <IconButton color="inherit" edge="start" onClick={() => dispatch(toggleSidebar())}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Storage
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2">
            {user.email} ({roleLabel})
          </Typography>
          <IconButton color="inherit" onClick={toggleTheme}>
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
          <Button color="inherit" onClick={handleLogout}>
            Выйти
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
