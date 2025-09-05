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
  const token = Cookies.get('driver_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface Driver {
  id: string;
  email: string;
  phone: string;
  name: string;
  role: 'driver';
  vehicle?: string;
  license?: string;
  createdAt: string;
}

export interface DeliveryOrder {
  id: string;
  barcode: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress?: string;
  items: string[];
  status: 'assigned' | 'picked_up' | 'in_transit' | 'delivered';
  priority: 'normal' | 'urgent';
  scheduledAt: string;
  completedAt?: string;
  notes?: string;
}

export interface Route {
  id: string;
  driverId: string;
  orders: DeliveryOrder[];
  status: 'planned' | 'active' | 'completed';
  estimatedDuration: number;
  actualDuration?: number;
  distance: number;
}

export const driverAPI = {
  // Authentication
  login: async (credentials: {email: string; password: string}) => {
    const response = await api.post('/auth/driver-login', credentials);
    return response.data;
  },

  // Routes
  getTodaysRoute: async (): Promise<Route> => {
    const response = await api.get('/driver/route/today');
    return response.data;
  },

  startRoute: async (routeId: string): Promise<Route> => {
    const response = await api.patch(`/driver/route/${routeId}/start`);
    return response.data;
  },

  // Orders
  getAssignedOrders: async (): Promise<DeliveryOrder[]> => {
    const response = await api.get('/driver/orders');
    return response.data;
  },

  updateOrderStatus: async (orderId: string, status: DeliveryOrder['status']): Promise<DeliveryOrder> => {
    const response = await api.patch(`/driver/orders/${orderId}`, { status });
    return response.data;
  },

  // Scanning
  scanBarcode: async (barcode: string): Promise<DeliveryOrder> => {
    const response = await api.post('/driver/scan', { barcode });
    return response.data;
  },

  // Proof of Delivery
  submitProofOfDelivery: async (orderId: string, proof: {
    photo?: string;
    signature?: string;
    notes?: string;
    customerConfirmation: boolean;
  }): Promise<DeliveryOrder> => {
    const response = await api.post(`/driver/orders/${orderId}/proof`, proof);
    return response.data;
  },

  // Earnings
  getEarnings: async (period: 'week' | 'month'): Promise<{
    total: number;
    deliveries: number;
    bonus: number;
    breakdown: Array<{date: string; amount: number; deliveries: number}>;
  }> => {
    const response = await api.get(`/driver/earnings?period=${period}`);
    return response.data;
  },
};

export default api;