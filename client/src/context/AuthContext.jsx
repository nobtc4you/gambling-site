import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi, setAccessToken, clearAccessToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Try to restore session on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Try to refresh token and get user
        await authApi.refreshToken();
        const response = await authApi.getCurrentUser();
        setUser(response.data.user);
      } catch (err) {
        // No valid session, user needs to login
        clearAccessToken();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const register = useCallback(async (data) => {
    setError(null);
    try {
      const response = await authApi.register(data);
      setUser(response.data.user);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      setError(message);
      throw err;
    }
  }, []);

  const login = useCallback(async (data) => {
    setError(null);
    try {
      const response = await authApi.login(data);
      setUser(response.data.user);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch (err) {
      // Logout even if API call fails
    } finally {
      setUser(null);
      clearAccessToken();
    }
  }, []);

  const requestPasswordReset = useCallback(async (email) => {
    setError(null);
    try {
      const response = await authApi.requestPasswordReset(email);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Password reset request failed';
      setError(message);
      throw err;
    }
  }, []);

  const resetPassword = useCallback(async (data) => {
    setError(null);
    try {
      const response = await authApi.resetPassword(data);
      return response;
    } catch (err) {
      const message = err.response?.data?.message || 'Password reset failed';
      setError(message);
      throw err;
    }
  }, []);

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    requestPasswordReset,
    resetPassword,
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
