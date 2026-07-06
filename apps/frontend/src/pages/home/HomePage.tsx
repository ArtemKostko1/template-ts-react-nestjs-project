import React from 'react';
import { Typography, Paper } from '@mui/material';

const HomePage: React.FC = () => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h4" gutterBottom>
      Главная
    </Typography>
    <Typography color="text.secondary">
      Заглушка домашней страницы. Здесь будет основной функционал приложения.
    </Typography>
  </Paper>
);

export default HomePage;
