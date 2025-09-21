'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  zipCode?: string;
  password?: string; // Only for demo purposes, in a real app, never store passwords in localStorage
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  register: (userData: Omit<User, 'id'> & { password: string }, rememberMe?: boolean) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Clear error message
  const clearError = useCallback(() => setError(null), []);

  // Load user from storage on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        setIsLoading(true);
        const userJson = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userJson) {
          const userData = JSON.parse(userJson);
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error('Failed to load user:', err);
        setError('Failed to load user session');
      } finally {
        setIsLoading(false);
      }
    };

    // Initialize demo user
    const initDemoUser = () => {
      try {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const demoUser = users.find((u: User) => u.email === 'demo@example.com');
        
        if (!demoUser) {
          const newDemoUser: User = {
            id: 1,
            firstName: 'Demo',
            lastName: 'User',
            email: 'demo@example.com',
            password: 'password', // In a real app, never store plain text passwords
            phone: '+1 234 567 8900',
            address: '123 Demo St',
            city: 'Demo City',
            zipCode: '12345'
          };
          
          localStorage.setItem('users', JSON.stringify([...users, newDemoUser]));
        }
      } catch (err) {
        console.error('Failed to initialize demo user:', err);
      }
    };

    initDemoUser();
    loadUser();
  }, []);

  const login = useCallback(async (email: string, password: string, rememberMe = false): Promise<boolean> => {
    try {
      setIsLoading(true);
      clearError();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userData = users.find((u: User) => u.email === email && u.password === password);
      
      if (!userData) {
        setError('Invalid email or password');
        return false;
      }
      
      // Remove password before storing user data
      // Using _ prefix to indicate intentionally unused variable
      const { password: _, ...userWithoutPassword } = userData;
      
      // Store user data in appropriate storage
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem('user', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      return true;
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred during login');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [clearError]);

  const register = useCallback(async (userData: Omit<User, 'id'> & { password: string }, rememberMe = false): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Check if user already exists
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const existingUser = users.find((u: User) => u.email === userData.email);
      
      if (existingUser) {
        setError('Email already registered');
        return false;
      }
      
      // Add new user
      const newUser = {
        ...userData,
        id: Date.now(),
      };
      
      localStorage.setItem('users', JSON.stringify([...users, newUser]));
      
      // Auto-login after registration
      return await login(userData.email, userData.password!, rememberMe);
    } catch (err) {
      console.error('Registration error:', err);
      setError('Failed to register user');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [login, setError, setIsLoading]);

  const logout = useCallback(() => {
    // Clear from both storage types
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const updateProfile = useCallback(async (userData: Partial<User>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      setIsLoading(true);
      clearError();
      
      // Update user data
      const updatedUser = { ...user, ...userData };
      
      // Update in users list
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const updatedUsers = users.map((u: User) => 
        u.id === user.id ? { ...u, ...userData } : u
      );
      
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      
      // Update current session
      const storage = localStorage.getItem('user') ? localStorage : sessionStorage;
      storage.setItem('user', JSON.stringify(updatedUser));
      
      setUser(updatedUser);
      return true;
    } catch (err) {
      console.error('Update profile error:', err);
      setError('Failed to update profile');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [user, clearError]);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
