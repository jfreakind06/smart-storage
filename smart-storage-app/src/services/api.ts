import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://api.smartstorageuae.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('user_data');
    }
    return Promise.reject(error);
  }
);

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: string;
  createdAt: string;
}

export interface Box {
  id: string;
  barcode: string;
  userId: string;
  status: 'pending' | 'stored' | 'in_transit' | 'delivered';
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  phoneNumber?: string;
  email?: string;
}

export interface VerifyOTPRequest {
  phoneNumber?: string;
  email?: string;
  otp: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authAPI = {
  sendOTP: async (data: LoginRequest): Promise<{message: string}> => {
    const response = await api.post('/auth/send-otp', data);
    return response.data;
  },

  verifyOTP: async (data: VerifyOTPRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/verify-otp', data);
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

export const boxAPI = {
  getBoxes: async (): Promise<Box[]> => {
    const response = await api.get('/boxes');
    return response.data;
  },

  createBox: async (data: {items: string[]}): Promise<Box> => {
    const response = await api.post('/boxes', data);
    return response.data;
  },

  getBox: async (id: string): Promise<Box> => {
    const response = await api.get(`/boxes/${id}`);
    return response.data;
  },

  updateBoxStatus: async (id: string, status: Box['status']): Promise<Box> => {
    const response = await api.patch(`/boxes/${id}`, {status});
    return response.data;
  },
};

export default api;