import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const [authError, setAuthError] = useState('');

  const refreshUser = useCallback(async () => {
    setStatus('loading');
    setAuthError('');
    try {
      const { data } = await api.get('/auth/me');
      setUser(data.user);
      api.defaults.headers.common['X-CSRF-Token'] = data.csrfToken;
      setStatus('authenticated');
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        delete api.defaults.headers.common['X-CSRF-Token'];
        setStatus('unauthenticated');
      } else {
        setAuthError('Unable to verify your session. Check that the server is available and try again.');
        setStatus('error');
      }
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (userId, password) => {
    const { data } = await api.post('/auth/login', { userId, password });
    setUser(data.user);
    api.defaults.headers.common['X-CSRF-Token'] = data.csrfToken;
    setAuthError('');
    setStatus('authenticated');
  }, []);

  const logout = useCallback(async () => {
    await api.post('/auth/logout');
    setUser(null);
    delete api.defaults.headers.common['X-CSRF-Token'];
    setStatus('unauthenticated');
  }, []);

  const value = useMemo(() => ({
    user,
    status,
    authError,
    login,
    logout,
    refreshUser,
  }), [user, status, authError, login, logout, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider.');
  return context;
}
