import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import store from '@/store/store';
import { setAppDispatch } from '@/utils/axios/axios';

interface ReduxProviderProps {
  children: React.ReactNode;
}

const ReduxProvider: React.FC<ReduxProviderProps> = ({ children }) => {
  useEffect(() => {
    setAppDispatch(store.dispatch);
  }, []);

  return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;
