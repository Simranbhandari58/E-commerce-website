import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('kk_token');
    localStorage.removeItem('kk_user');
  }, []);

  // Initialize auth from localStorage (no live network call in standalone mode)
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('kk_token');
      const savedUser = localStorage.getItem('kk_user');

      if (savedToken && savedUser) {
        try {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
          const response = await authApi.getMe();
          if (response?.data?.user) {
            setUser(response.data.user);
            localStorage.setItem('kk_user', JSON.stringify(response.data.user));
          }
        } catch {
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [logout]);

  const login = useCallback(async (email, password) => {
    const response = await authApi.login(email, password);
    const { token: newToken, user: newUser } = response.data;

    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('kk_token', newToken);
    localStorage.setItem('kk_user', JSON.stringify(newUser));

    return response.data;
  }, []);

  const register = useCallback(async (userData) => {
    const response = await authApi.register(userData);
    const { token: newToken, user: newUser } = response.data;

    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('kk_token', newToken);
    localStorage.setItem('kk_user', JSON.stringify(newUser));

    return response.data;
  }, []);

  const updateUser = useCallback((userData) => {
    setUser(prev => {
      const updatedUser = { ...(prev || {}), ...userData };
      localStorage.setItem('kk_user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
