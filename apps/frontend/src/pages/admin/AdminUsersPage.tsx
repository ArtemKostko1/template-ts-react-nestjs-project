import React from 'react';
import { Typography, Paper } from '@mui/material';

const AdminUsersPage: React.FC = () => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h4" gutterBottom>
      Пользователи
    </Typography>
    <Typography color="text.secondary">Заглушка управления пользователями.</Typography>
  </Paper>
);

export default AdminUsersPage;
