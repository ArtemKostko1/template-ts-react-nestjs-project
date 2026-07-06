import { useAppSelector } from '../app';

/** Проверка наличия JWT в sessionStorage и флага isAuth в store */
export const useAuth = (): boolean => {
  const isAuth = useAppSelector((state) => state.auth.isAuth);
  return isAuth && !!sessionStorage.getItem('token');
};
