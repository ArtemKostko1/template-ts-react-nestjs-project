import { publicApi, authApi } from '@/utils/axios/axios';
import { AUTH } from '@/utils/axios/apiRoutes';
import type { LoginCredentials } from '@/store/thunks/auth/authThunk';

class AuthService {
  static login(credentials: LoginCredentials) {
    return publicApi.post(AUTH.LOGIN, credentials);
  }

  static getProfile() {
    return authApi.get(AUTH.PROFILE);
  }
}

export default AuthService;
