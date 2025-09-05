'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { authAPI, User, LoginRequest, VerifyOTPRequest } from '@/lib/api';
import { socketService } from '@/lib/socket';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  sendOTP: (data: LoginRequest) => Promise<void>;
  verifyOTP: (data: VerifyOTPRequest) => Promise<void>;
  logout: () => void;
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = Cookies.get('auth_token');
      if (token) {
        const userData = Cookies.get('user_data');
        if (userData) {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
          // Initialize WebSocket connection
          await socketService.connect(parsedUser.id, 'customer');
        } else {
          const profile = await authAPI.getProfile();
          setUser(profile);
          Cookies.set('user_data', JSON.stringify(profile), { expires: 7 });
          // Initialize WebSocket connection
          await socketService.connect(profile.id, 'customer');
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      clearAuth();
    } finally {
      setIsLoading(false);
    }
  };

  const clearAuth = () => {
    Cookies.remove('auth_token');
    Cookies.remove('user_data');
    setUser(null);
  };

  const sendOTP = async (data: LoginRequest) => {
    try {
      await authAPI.sendOTP(data);
    } catch (error) {
      console.error('Send OTP failed:', error);
      throw error;
    }
  };

  const verifyOTP = async (data: VerifyOTPRequest) => {
    try {
      const response = await authAPI.verifyOTP(data);
      
      Cookies.set('auth_token', response.token, { expires: 7 });
      Cookies.set('user_data', JSON.stringify(response.user), { expires: 7 });
      
      setUser(response.user);
      
      // Initialize WebSocket connection after successful login
      await socketService.connect(response.user.id, 'customer');
    } catch (error) {
      console.error('Verify OTP failed:', error);
      throw error;
    }
  };

  const logout = () => {
    socketService.disconnect();
    clearAuth();
    window.location.href = '/login';
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    sendOTP,
    verifyOTP,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};