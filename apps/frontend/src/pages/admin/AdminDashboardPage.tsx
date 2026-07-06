import React from 'react';
import { Typography, Paper } from '@mui/material';

const AdminDashboardPage: React.FC = () => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h4" gutterBottom>
      Панель администратора
    </Typography>
    <Typography color="text.secondary">Заглушка раздела для роли ADMIN.</Typography>
  </Paper>
);

export default AdminDashboardPage;
