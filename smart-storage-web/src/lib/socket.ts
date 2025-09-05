import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private userId: string | null = null;
  private userType: 'customer' | 'driver' | 'admin' = 'customer';
  private connectionPromise: Promise<Socket> | null = null;

  async connect(userId: string, userType: 'customer' | 'driver' | 'admin' = 'customer'): Promise<Socket> {
    if (this.socket?.connected && this.userId === userId) {
      return this.socket;
    }

    // If there's already a connection attempt in progress, wait for it
    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    this.connectionPromise = new Promise((resolve, reject) => {
      this.disconnect();

      this.userId = userId;
      this.userType = userType;

      this.socket = io('http://localhost:3000/realtime', {
        query: {
          userId,
          userType,
        },
        transports: ['websocket', 'polling'],
        timeout: 5000,
      });

      this.socket.on('connect', () => {
        console.log('✅ WebSocket connected:', this.socket?.id);
        this.connectionPromise = null;
        resolve(this.socket!);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('❌ WebSocket disconnected:', reason);
        this.connectionPromise = null;
      });

      this.socket.on('connect_error', (error) => {
        console.error('❌ WebSocket connection error:', error);
        this.connectionPromise = null;
        reject(error);
      });

      // Handle pong responses for connection health
      this.socket.on('pong', (data) => {
        console.log('🏓 Received pong:', data);
      });

      // Auto-rejoin rooms after reconnection
      this.socket.on('connect', () => {
        if (this.userType === 'customer') {
          // Rejoin any active order rooms
          const activeOrders = this.getActiveOrderIds();
          activeOrders.forEach(orderId => {
            this.joinOrderRoom(orderId);
          });
        }
      });
    });

    return this.connectionPromise;
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.userId = null;
    this.connectionPromise = null;
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  // Room management
  joinOrderRoom(orderId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('join_order_room', { orderId });
      console.log(`📦 Joined order room: ${orderId}`);
    }
  }

  leaveOrderRoom(orderId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('leave_order_room', { orderId });
      console.log(`📤 Left order room: ${orderId}`);
    }
  }

  // Real-time event listeners
  onOrderStatusUpdate(callback: (data: any) => void): void {
    this.socket?.on('order_status_update', callback);
  }

  onDriverAssigned(callback: (data: any) => void): void {
    this.socket?.on('driver_assigned', callback);
  }

  onDriverLocation(callback: (data: any) => void): void {
    this.socket?.on('driver_location', callback);
  }

  onNewOrder(callback: (data: any) => void): void {
    this.socket?.on('new_order_available', callback);
  }

  onOrderAssigned(callback: (data: any) => void): void {
    this.socket?.on('order_assigned', callback);
  }

  // Driver-specific methods
  sendLocationUpdate(data: {
    driverId: string;
    latitude: number;
    longitude: number;
    orderId?: string;
  }): void {
    if (this.socket?.connected) {
      this.socket.emit('driver_location_update', {
        ...data,
        timestamp: new Date().toISOString(),
      });
    }
  }

  // Admin-specific listeners
  onUserConnected(callback: (data: any) => void): void {
    this.socket?.on('user_connected', callback);
  }

  onUserDisconnected(callback: (data: any) => void): void {
    this.socket?.on('user_disconnected', callback);
  }

  onNewOrderCreated(callback: (data: any) => void): void {
    this.socket?.on('new_order_created', callback);
  }

  // Utility methods
  ping(): void {
    if (this.socket?.connected) {
      this.socket.emit('ping');
    }
  }

  // Remove all listeners for an event
  removeListeners(event: string): void {
    this.socket?.removeAllListeners(event);
  }

  // Remove all listeners
  removeAllListeners(): void {
    this.socket?.removeAllListeners();
  }

  // Private helper to get active order IDs (implement based on your app state)
  private getActiveOrderIds(): string[] {
    // This should return active order IDs from your app state
    // For now, return empty array
    return [];
  }
}

// Export singleton instance
export const socketService = new SocketService();

// Export types for components
export interface OrderStatusUpdate {
  orderId: string;
  status: string;
  timestamp: string;
  barcode?: string;
  userId?: string;
  oldStatus?: string;
  updatedAt?: string;
}

export interface DriverLocation {
  driverId: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  orderId?: string;
}

export interface DriverAssignment {
  orderId: string;
  driverId: string;
  timestamp: string;
}