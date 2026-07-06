import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from '@/types/auth';
import { loginThunk } from '@/store/thunks/auth/authThunk';

interface AuthState {
  user: Partial<AuthUser>;
  isAuth: boolean;
  isLoading: boolean;
}

const getInitialUser = (): Partial<AuthUser> => {
  const id = sessionStorage.getItem('id');
  const email = sessionStorage.getItem('email');
  const roleId = sessionStorage.getItem('roleId');
  const roleCode = sessionStorage.getItem('roleCode');
  const roleName = sessionStorage.getItem('roleName');

  if (id && email && roleId) {
    const user: Partial<AuthUser> = {
      id: Number(id),
      email,
      roleId: Number(roleId),
    };
    if (roleCode) {
      user.role = {
        id: Number(roleId),
        code: roleCode,
        name: roleName ?? roleCode,
      };
    }
    return user;
  }
  return {};
};

const initialState: AuthState = {
  user: getInitialUser(),
  isAuth: !!sessionStorage.getItem('token'),
  isLoading: false,
};

const persistSession = (token: string, user: AuthUser) => {
  sessionStorage.setItem('token', token);
  sessionStorage.setItem('id', String(user.id));
  sessionStorage.setItem('email', user.email);
  sessionStorage.setItem('roleId', String(user.roleId));
  if (user.role) {
    sessionStorage.setItem('roleCode', user.role.code);
    sessionStorage.setItem('roleName', user.role.name);
  }
};

const clearSession = () => {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('id');
  sessionStorage.removeItem('email');
  sessionStorage.removeItem('roleId');
  sessionStorage.removeItem('roleCode');
  sessionStorage.removeItem('roleName');
  sessionStorage.removeItem('role');
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logoutAction(state) {
      state.user = {};
      state.isAuth = false;
      clearSession();
    },
    setUserFromStorage(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.isAuth = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user;
          state.isAuth = true;
          persistSession(action.payload.accessToken, action.payload.user);
        }
        state.isLoading = false;
      })
      .addCase(loginThunk.rejected, (state) => {
        state.isAuth = false;
        state.isLoading = false;
      });
  },
});

export const { logoutAction, setUserFromStorage } = authSlice.actions;
export default authSlice.reducer;
