import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import jwtDecode from 'jwt-decode';
import { AuthUser, LoginPayload, RegisterPayload } from '../types/auth';
import { api } from '../utils/api-client';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = 'tsu-quiz-token';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode<{ email: string; sub: string; exp: number }>(token);
      if (decoded.exp * 1000 < Date.now()) {
        localStorage.removeItem(TOKEN_KEY);
        setLoading(false);
        return;
      }
      api.setToken(token);
      void api
        .get<{ user: AuthUser }>('/auth/me')
        .then((response) => {
          setUser(response.data.user);
        })
        .finally(() => setLoading(false));
    } catch (error) {
      console.error('Failed to decode token', error);
      localStorage.removeItem(TOKEN_KEY);
      setLoading(false);
    }
  }, []);

  const login = async (payload: LoginPayload) => {
    const response = await api.post<{ token: string; user: AuthUser }>('/auth/login', payload);
    localStorage.setItem(TOKEN_KEY, response.data.token);
    api.setToken(response.data.token);
    setUser(response.data.user);
  };

  const register = async (payload: RegisterPayload) => {
    const response = await api.post<{ token: string; user: AuthUser }>('/auth/register', payload);
    localStorage.setItem(TOKEN_KEY, response.data.token);
    api.setToken(response.data.token);
    setUser(response.data.user);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    api.setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      loading
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
