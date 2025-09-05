import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NODE_ENV === 'development'
  ? 'http://localhost:3000/api'
  : 'https://api.smartstorageuae.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = Cookies.get('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('admin_token');
      Cookies.remove('admin_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  role: 'customer' | 'admin' | 'driver';
  createdAt: string;
  updatedAt: string;
}

export interface Box {
  id: string;
  barcode: string;
  userId: string;
  items: string[];
  status: 'pending' | 'stored' | 'in_transit' | 'delivered';
  createdAt: string;
  updatedAt: string;
  user?: User;
}

export interface AdminStats {
  totalUsers: number;
  totalBoxes: number;
  activeOrders: number;
  revenue: number;
}

export const adminAPI = {
  // Authentication
  login: async (credentials: {email: string; password: string}) => {
    const response = await api.post('/auth/admin-login', credentials);
    return response.data;
  },

  // Dashboard Stats
  getStats: async (): Promise<AdminStats> => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // User Management
  getAllUsers: async (): Promise<User[]> => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    const response = await api.patch(`/admin/users/${id}`, data);
    return response.data;
  },

  // Box Management
  getAllBoxes: async (): Promise<Box[]> => {
    const response = await api.get('/admin/boxes');
    return response.data;
  },

  updateBoxStatus: async (id: string, status: Box['status']): Promise<Box> => {
    const response = await api.patch(`/admin/boxes/${id}`, { status });
    return response.data;
  },

  assignDriver: async (boxId: string, driverId: string): Promise<Box> => {
    const response = await api.patch(`/admin/boxes/${boxId}/assign`, { driverId });
    return response.data;
  },
};

export default api;