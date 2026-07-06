import React from 'react';
import { Typography, Paper } from '@mui/material';

const ManagerDashboardPage: React.FC = () => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h4" gutterBottom>
      Панель менеджера
    </Typography>
    <Typography color="text.secondary">Заглушка раздела для роли MANAGER.</Typography>
  </Paper>
);

export default ManagerDashboardPage;
