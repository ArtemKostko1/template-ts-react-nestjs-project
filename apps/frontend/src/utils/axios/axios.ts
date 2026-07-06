import axios from 'axios';
import { API_URL } from './apiRoutes';
import { logoutAction } from '@/store/slices/auth/authSlice';
import type { AppDispatch } from '@/store/store';

let appDispatch: AppDispatch | undefined;

export const setAppDispatch = (dispatch: AppDispatch) => {
  appDispatch = dispatch;
};

export const publicApi = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const authApi = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

authApi.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && appDispatch) {
      appDispatch(logoutAction());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);
