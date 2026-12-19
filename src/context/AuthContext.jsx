import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { login as apiLogin, register as apiRegister, getMe as apiGetMe } from "../api/auth.js";
import { setAuthToken } from "../api/client.js";

const AUTH_STORAGE_KEY = "kesar_auth_v1";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load auth state from localStorage on init
  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const { token: storedToken, user: storedUser } = JSON.parse(stored);
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(storedUser);
          setAuthToken(storedToken);
          // Verify token is still valid
          verifyToken(storedToken);
        }
      }
    } catch (e) {
      console.warn("Failed to parse stored auth:", e);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyToken = async (storedToken) => {
    try {
      const data = await apiGetMe(storedToken);
      if (data.success && data.user) {
        setUser(data.user);
        setToken(storedToken);
      } else {
        logout();
      }
    } catch (e) {
      logout();
    }
  };

  const persistAuth = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    setAuthToken(newToken);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token: newToken, user: newUser }));
  }, []);

  const clearAuth = useCallback(() => {
    setToken(null);
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const data = await apiLogin(email, password);
      if (data.success && data.token && data.user) {
        persistAuth(data.token, data.user);
        return { success: true };
      }
      return { success: false, error: data.error || "Login failed" };
    } catch (e) {
      const errMsg = e.message || "Login failed. Please try again.";
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  const register = async (userData) => {
    setError(null);
    try {
      const data = await apiRegister(userData);
      if (data.success && data.token && data.user) {
        persistAuth(data.token, data.user);
        return { success: true };
      }
      return { success: false, error: data.error || "Registration failed" };
    } catch (e) {
      const errMsg = e.message || "Registration failed. Please try again.";
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  const logout = () => {
    clearAuth();
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    error,
    login,
    register,
    logout,
    clearError: () => setError(null)
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}