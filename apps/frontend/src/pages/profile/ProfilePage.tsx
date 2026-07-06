import React from 'react';
import { Typography, Paper } from '@mui/material';
import { useAppSelector } from '@/store/hooks/app';

const ProfilePage: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Профиль
      </Typography>
      <Typography>Email: {user.email}</Typography>
      {user.role && (
        <>
          <Typography>ID роли: {user.role.id}</Typography>
          <Typography>Код роли: {user.role.code}</Typography>
          <Typography>Название: {user.role.name}</Typography>
        </>
      )}
    </Paper>
  );
};

export default ProfilePage;
