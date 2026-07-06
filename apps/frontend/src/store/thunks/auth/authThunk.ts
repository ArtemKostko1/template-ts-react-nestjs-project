import { createAsyncThunk } from '@reduxjs/toolkit';
import AuthService from '@/api/AuthService';
import type { AuthResponse } from '@/types/auth';

export interface LoginCredentials {
  username: string;
  password: string;
}

export const loginThunk = createAsyncThunk<AuthResponse | undefined, LoginCredentials>(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await AuthService.login(credentials);
      return response.data;
    } catch {
      return rejectWithValue('Login failed');
    }
  },
);
