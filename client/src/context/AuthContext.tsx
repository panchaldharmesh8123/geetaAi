import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: { email: string; password: string }) => Promise<void>;
  register: (data: { email: string; password: string; name: string; preferredLanguage?: string; spiritualGoal?: string }) => Promise<void>;
  guestLogin: (preferredLanguage?: string, spiritualGoal?: string) => Promise<void>;
  forgotPassword: (data: { email: string; newPassword: string }) => Promise<string>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('geeta_ai_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadUser() {
      if (token) {
        try {
          const u = await api.getMe();
          setUser(u);
        } catch (err) {
          console.warn('Session expired or invalid, logging out', err);
          localStorage.removeItem('geeta_ai_token');
          setToken(null);
          setUser(null);
        }
      }
      setIsLoading(false);
    }
    loadUser();
  }, [token]);

  const login = async (data: { email: string; password: string }) => {
    const res = await api.login(data);
    localStorage.setItem('geeta_ai_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const register = async (data: { email: string; password: string; name: string; preferredLanguage?: string; spiritualGoal?: string }) => {
    const res = await api.register(data);
    localStorage.setItem('geeta_ai_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const guestLogin = async (preferredLanguage = 'en', spiritualGoal?: string) => {
    const res = await api.guestLogin(preferredLanguage, spiritualGoal);
    localStorage.setItem('geeta_ai_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const forgotPassword = async (data: { email: string; newPassword: string }) => {
    const res = await api.forgotPassword(data);
    return res.message;
  };

  const updateProfile = async (updates: Partial<User>) => {
    const updated = await api.updateProfile(updates);
    setUser(updated);
  };

  const logout = () => {
    localStorage.removeItem('geeta_ai_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        guestLogin,
        forgotPassword,
        updateProfile,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
