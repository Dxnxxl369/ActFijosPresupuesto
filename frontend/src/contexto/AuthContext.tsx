// src/contexto/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';
import { iniciarSesion, cerrarSesion } from '../servicios/authServicio';

interface AuthContextType {
  token: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  useEffect(() => {
    const tokenGuardado = localStorage.getItem('token');
    if (tokenGuardado) setToken(tokenGuardado);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const data = await iniciarSesion({ username, password });
      if (data.token) {
        setToken(data.token);
        return true;
      }
      return false;
    } catch (error) {
      logout();
      return false;
    }
  };

  const logout = (): void => {
    cerrarSesion();
    setToken(null);
  };

  const valor: AuthContextType = { token, login, logout };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
};