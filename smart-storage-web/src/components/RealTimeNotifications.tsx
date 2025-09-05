'use client';

import { useEffect, useState } from 'react';
import { socketService, OrderStatusUpdate, DriverAssignment } from '@/lib/socket';
import { CheckCircle, Truck, Package, AlertCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'status_update' | 'driver_assigned' | 'driver_location';
  title: string;
  message: string;
  timestamp: string;
  orderId?: string;
  isRead: boolean;
}

export default function RealTimeNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Listen for order status updates
    socketService.onOrderStatusUpdate((data: OrderStatusUpdate) => {
      const notification: Notification = {
        id: `status-${data.orderId}-${Date.now()}`,
        type: 'status_update',
        title: 'Order Status Updated',
        message: `Your order ${data.barcode || data.orderId} is now ${data.status.replace('_', ' ')}`,
        timestamp: data.timestamp,
        orderId: data.orderId,
        isRead: false,
      };
      
      addNotification(notification);
      showToast(notification);
    });

    // Listen for driver assignments
    socketService.onDriverAssigned((data: DriverAssignment) => {
      const notification: Notification = {
        id: `driver-${data.orderId}-${Date.now()}`,
        type: 'driver_assigned',
        title: 'Driver Assigned',
        message: `A driver has been assigned to your order`,
        timestamp: data.timestamp,
        orderId: data.orderId,
        isRead: false,
      };
      
      addNotification(notification);
      showToast(notification);
    });

    // Cleanup listeners on unmount
    return () => {
      socketService.removeListeners('order_status_update');
      socketService.removeListeners('driver_assigned');
    };
  }, []);

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev.slice(0, 9)]); // Keep only 10 most recent
  };

  const showToast = (notification: Notification) => {
    // Create temporary toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full';
    toast.style.maxWidth = '300px';
    
    const icon = getNotificationIcon(notification.type);
    toast.innerHTML = `
      <div class="flex items-start space-x-3">
        <div class="flex-shrink-0 mt-0.5">
          ${icon}
        </div>
        <div>
          <p class="font-semibold text-sm">${notification.title}</p>
          <p class="text-xs mt-1 opacity-90">${notification.message}</p>
        </div>
      </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
      toast.classList.add('translate-x-full');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 4000);
  };

  const getNotificationIcon = (type: string): string => {
    switch (type) {
      case 'status_update':
        return '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
      case 'driver_assigned':
        return '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
      default:
        return '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 013-6M9 12l2 2 4-4"></path></svg>';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const clearAll = () => {
    setNotifications([]);
    setIsVisible(false);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  if (notifications.length === 0) {
    return null;
  }

  return (
    <>
      {/* Notification Bell Button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="fixed top-4 right-4 z-40 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      >
        <div className="relative">
          <AlertCircle className="w-6 h-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </div>
      </button>

      {/* Notification Panel */}
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-start justify-end pt-16 pr-4">
          <div 
            className="fixed inset-0 bg-black bg-opacity-25" 
            onClick={() => setIsVisible(false)}
          />
          
          <div className="relative bg-white rounded-lg shadow-xl max-w-sm w-full max-h-96 overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Notifications</h3>
              <button
                onClick={clearAll}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Clear All
              </button>
            </div>
            
            <div className="overflow-y-auto max-h-80">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                    !notification.isRead ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {notification.type === 'status_update' && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                      {notification.type === 'driver_assigned' && (
                        <Truck className="w-5 h-5 text-blue-500" />
                      )}
                      {notification.type === 'driver_location' && (
                        <Package className="w-5 h-5 text-purple-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {notification.title}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                    {!notification.isRead && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}