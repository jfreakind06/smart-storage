'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { Driver, DeliveryOrder, Route } from '@/lib/api';
import { driverSocketService } from '@/lib/socket';

interface DriverContextType {
  driver: Driver | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  currentRoute: Route | null;
  assignedOrders: DeliveryOrder[];
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateOrderStatus: (orderId: string, status: DeliveryOrder['status']) => Promise<void>;
  refreshOrders: () => Promise<void>;
}

const DriverContext = createContext<DriverContextType | undefined>(undefined);

export const useDriver = () => {
  const context = useContext(DriverContext);
  if (!context) {
    throw new Error('useDriver must be used within a DriverProvider');
  }
  return context;
};

interface DriverProviderProps {
  children: ReactNode;
}

export const DriverProvider: React.FC<DriverProviderProps> = ({ children }) => {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentRoute, setCurrentRoute] = useState<Route | null>(null);
  const [assignedOrders, setAssignedOrders] = useState<DeliveryOrder[]>([]);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = Cookies.get('driver_token');
      if (token) {
        const driverData = Cookies.get('driver_data');
        if (driverData) {
          const parsedDriver = JSON.parse(driverData);
          setDriver(parsedDriver);
          loadDriverData();
          
          // Initialize WebSocket connection
          await driverSocketService.connect(parsedDriver.id);
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      clearAuth();
    } finally {
      setIsLoading(false);
    }
  };

  const loadDriverData = async () => {
    try {
      // Mock assigned orders for demo with fixed dates
      const mockOrders: DeliveryOrder[] = [
        {
          id: '1',
          barcode: 'SS001234',
          customerId: 'user-1',
          customerName: 'Ahmad Al Rashid',
          customerPhone: '+971501234567',
          pickupAddress: 'Dubai Marina, Block 5, Apt 204',
          deliveryAddress: 'Smart Storage Warehouse, Al Quoz',
          items: ['Winter Clothes', 'Books'],
          status: 'assigned',
          priority: 'normal',
          scheduledAt: '2024-01-15T09:00:00.000Z',
        },
        {
          id: '2', 
          barcode: 'SS001235',
          customerId: 'user-2',
          customerName: 'Sara Mohammed',
          customerPhone: '+971507654321',
          pickupAddress: 'Business Bay, Office Tower 1',
          deliveryAddress: 'Smart Storage Warehouse, Al Quoz',
          items: ['Documents', 'Electronics'],
          status: 'picked_up',
          priority: 'urgent',
          scheduledAt: '2024-01-15T07:00:00.000Z',
        },
      ];
      
      setAssignedOrders(mockOrders);
    } catch (error) {
      console.error('Failed to load driver data:', error);
    }
  };

  const clearAuth = () => {
    Cookies.remove('driver_token');
    Cookies.remove('driver_data');
    setDriver(null);
    setCurrentRoute(null);
    setAssignedOrders([]);
  };

  const login = async (email: string, password: string) => {
    try {
      // Demo login for driver
      if (email === 'driver@smartstorage.ae') {
        const mockDriver: Driver = {
          id: 'driver-1',
          email,
          phone: '+971501111111',
          name: 'Ahmed Al Driver',
          role: 'driver',
          vehicle: 'Toyota Hiace - Plate: A12345',
          license: 'UAE-DRV-123456',
          createdAt: '2024-01-15T08:00:00.000Z',
        };
        
        const mockToken = 'driver-demo-token';
        
        Cookies.set('driver_token', mockToken, { expires: 7 });
        Cookies.set('driver_data', JSON.stringify(mockDriver), { expires: 7 });
        
        setDriver(mockDriver);
        loadDriverData();
        
        // Initialize WebSocket connection for driver
        await driverSocketService.connect(mockDriver.id);
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId: string, status: DeliveryOrder['status']) => {
    try {
      // Update local state immediately for demo
      setAssignedOrders(prev => 
        prev.map(order => 
          order.id === orderId 
            ? { ...order, status, completedAt: status === 'delivered' ? '2024-01-15T15:30:00.000Z' : undefined }
            : order
        )
      );
    } catch (error) {
      console.error('Failed to update order status:', error);
      throw error;
    }
  };

  const refreshOrders = async () => {
    await loadDriverData();
  };

  const logout = () => {
    driverSocketService.disconnect();
    clearAuth();
    window.location.href = '/login';
  };

  const value = {
    driver,
    isLoading,
    isAuthenticated: !!driver && driver.role === 'driver',
    currentRoute,
    assignedOrders,
    login,
    logout,
    updateOrderStatus,
    refreshOrders,
  };

  return (
    <DriverContext.Provider value={value}>
      {children}
    </DriverContext.Provider>
  );
};