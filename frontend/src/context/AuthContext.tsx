'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/lib/api';

interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  loyaltyPoints: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (firstName: string, lastName: string, email: string, phoneNumber: string, password: string) => Promise<void>;
  logout: () => void;
  updateUserPoints: (points: number) => void;
  updateUserProfile: (firstName: string, lastName: string, phoneNumber: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });
      const { token, id, firstName, lastName, role, loyaltyPoints } = res.data;
      
      const loggedUser = { id, email, firstName, lastName, role, loyaltyPoints };
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      
      setUser(loggedUser);
      setToken(token);
      
      if (role === 'ROLE_ADMIN') {
        router.push('/admin/dashboard');
      } else {
        router.push('/client/dashboard');
      }
    } catch (err: any) {
      setLoading(false);
      throw new Error(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  const register = async (
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    password: string
  ) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/register', { firstName, lastName, email, phoneNumber, password });
      const { token, id, role, loyaltyPoints } = res.data;
      
      const loggedUser = { id, email, firstName, lastName, role, loyaltyPoints };
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      
      setUser(loggedUser);
      setToken(token);
      
      router.push('/client/dashboard');
    } catch (err: any) {
      setLoading(false);
      throw new Error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    router.push('/login');
  };

  const updateUserPoints = (points: number) => {
    if (user) {
      const updatedUser = { ...user, loyaltyPoints: user.loyaltyPoints + points };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  const updateUserProfile = (firstName: string, lastName: string, phoneNumber: string) => {
    if (user) {
      const updatedUser = { ...user, firstName, lastName };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUserPoints, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
