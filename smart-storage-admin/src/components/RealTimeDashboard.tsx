'use client';

import { useState, useEffect } from 'react';
import { adminSocketService, DriverLocationEvent, OrderStatusUpdateEvent, NewOrderEvent, UserConnectionEvent } from '@/lib/socket';
import { MapPin, Users, Package, Activity, Clock, Truck } from 'lucide-react';

interface LiveStats {
  connectedUsers: {
    customers: number;
    drivers: number;
    total: number;
  };
  recentOrders: NewOrderEvent[];
  recentStatusUpdates: OrderStatusUpdateEvent[];
  activeDrivers: Map<string, DriverLocationEvent>;
}

export default function RealTimeDashboard() {
  const [liveStats, setLiveStats] = useState<LiveStats>({
    connectedUsers: { customers: 0, drivers: 0, total: 0 },
    recentOrders: [],
    recentStatusUpdates: [],
    activeDrivers: new Map(),
  });
  
  const [connectionStatus, setConnectionStatus] = useState<string>('disconnected');

  useEffect(() => {
    initializeWebSocket();
    
    return () => {
      adminSocketService.removeAllListeners();
    };
  }, []);

  const initializeWebSocket = async () => {
    try {
      setConnectionStatus('connecting');
      await adminSocketService.connect('admin-1');
      setConnectionStatus('connected');
      
      setupEventListeners();
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error);
      setConnectionStatus('error');
    }
  };

  const setupEventListeners = () => {
    // User connection events
    adminSocketService.onUserConnected((data: UserConnectionEvent) => {
      console.log('👤 User connected:', data);
      setLiveStats(prev => ({
        ...prev,
        connectedUsers: {
          ...prev.connectedUsers,
          [data.userType + 's']: prev.connectedUsers[data.userType + 's' as keyof typeof prev.connectedUsers] + 1,
          total: prev.connectedUsers.total + 1,
        },
      }));
    });

    adminSocketService.onUserDisconnected((data: UserConnectionEvent) => {
      console.log('👤 User disconnected:', data);
      setLiveStats(prev => ({
        ...prev,
        connectedUsers: {
          ...prev.connectedUsers,
          [data.userType + 's']: Math.max(0, prev.connectedUsers[data.userType + 's' as keyof typeof prev.connectedUsers] - 1),
          total: Math.max(0, prev.connectedUsers.total - 1),
        },
      }));
    });

    // New order events
    adminSocketService.onNewOrderCreated((data: NewOrderEvent) => {
      console.log('📦 New order created:', data);
      setLiveStats(prev => ({
        ...prev,
        recentOrders: [data, ...prev.recentOrders.slice(0, 4)], // Keep only 5 most recent
      }));
    });

    // Order status updates
    adminSocketService.onOrderStatusUpdate((data: OrderStatusUpdateEvent) => {
      console.log('📝 Order status updated:', data);
      setLiveStats(prev => ({
        ...prev,
        recentStatusUpdates: [data, ...prev.recentStatusUpdates.slice(0, 4)], // Keep only 5 most recent
      }));
    });

    // Driver location updates
    adminSocketService.onDriverLocation((data: DriverLocationEvent) => {
      console.log('📍 Driver location:', data);
      setLiveStats(prev => {
        const newActiveDrivers = new Map(prev.activeDrivers);
        newActiveDrivers.set(data.driverId, data);
        return {
          ...prev,
          activeDrivers: newActiveDrivers,
        };
      });
    });
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-green-400';
      case 'connecting': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getConnectionStatusText = () => {
    switch (connectionStatus) {
      case 'connected': return 'Connected';
      case 'connecting': return 'Connecting...';
      case 'error': return 'Connection Error';
      default: return 'Disconnected';
    }
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Real-Time Dashboard</h2>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${
            connectionStatus === 'connected' ? 'bg-green-400' : 
            connectionStatus === 'connecting' ? 'bg-yellow-400 animate-pulse' : 
            'bg-red-400'
          }`}></div>
          <span className={`text-sm font-medium ${getConnectionStatusColor()}`}>
            {getConnectionStatusText()}
          </span>
        </div>
      </div>

      {/* Live Connection Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Connected</p>
              <p className="text-2xl font-bold text-gray-900">{liveStats.connectedUsers.total}</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Customers Online</p>
              <p className="text-2xl font-bold text-green-600">{liveStats.connectedUsers.customers}</p>
            </div>
            <Users className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Drivers Online</p>
              <p className="text-2xl font-bold text-purple-600">{liveStats.connectedUsers.drivers}</p>
            </div>
            <Truck className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Drivers</p>
              <p className="text-2xl font-bold text-orange-600">{liveStats.activeDrivers.size}</p>
            </div>
            <MapPin className="w-8 h-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Real-time Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Package className="w-5 h-5 mr-2 text-blue-600" />
              New Orders
            </h3>
          </div>
          <div className="p-6">
            {liveStats.recentOrders.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No recent orders</p>
            ) : (
              <div className="space-y-4">
                {liveStats.recentOrders.map((order, index) => (
                  <div key={`${order.id}-${index}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">#{order.barcode}</p>
                      <p className="text-sm text-gray-600">{order.items.join(', ')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-blue-600">{order.status}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Status Updates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-green-600" />
              Status Updates
            </h3>
          </div>
          <div className="p-6">
            {liveStats.recentStatusUpdates.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No recent updates</p>
            ) : (
              <div className="space-y-4">
                {liveStats.recentStatusUpdates.map((update, index) => (
                  <div key={`${update.orderId}-${index}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">#{update.barcode || update.orderId}</p>
                      <p className="text-sm text-gray-600">
                        {update.oldStatus && `${update.oldStatus} → `}{update.status}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        {new Date(update.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Active Drivers Map Placeholder */}
      {liveStats.activeDrivers.size > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-orange-600" />
              Live Driver Locations
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from(liveStats.activeDrivers.values()).map((driver, index) => (
                <div key={`${driver.driverId}-${index}`} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-gray-900">Driver {driver.driverId}</p>
                    <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      Live
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Lat: {driver.latitude.toFixed(4)}</p>
                    <p>Lng: {driver.longitude.toFixed(4)}</p>
                    {driver.orderId && <p>Order: #{driver.orderId}</p>}
                    <p className="text-xs mt-1">
                      Updated: {new Date(driver.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}