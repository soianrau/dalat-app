import { useCallback, useMemo, useRef } from 'react';
import { apiRequest } from '../services/api';
import { useAuth } from './useAuth';

export function useApi() {
  const { token, logout } = useAuth();
  const tokenRef = useRef(token);
  tokenRef.current = token;

  const request = useCallback(
    async (method, path, body) => {
      try {
        return await apiRequest({ method, path, body, token: tokenRef.current });
      } catch (error) {
        if (error.status === 401) {
          logout();
        }
        throw error;
      }
    },
    [logout]
  );

  return useMemo(
    () => ({
      get: (path) => request('GET', path),
      post: (path, body) => request('POST', path, body),
      put: (path, body) => request('PUT', path, body),
      del: (path) => request('DELETE', path)
    }),
    [request]
  );
}