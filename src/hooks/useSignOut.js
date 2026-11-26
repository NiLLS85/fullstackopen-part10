import { useApolloClient } from '@apollo/client/react';

import useAuthStorage from './useAuthStorage';

const useSignOut = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();

  // Primero se borra el token y después se vacía la caché
  return async () => {
    await authStorage.removeAccessToken();
    apolloClient.resetStore();
  };
};

export default useSignOut;
