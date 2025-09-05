import { io, Socket } from 'socket.io-client';

class AdminSocketService {
  private socket: Socket | null = null;
  private adminId: string | null = null;
  private connectionPromise: Promise<Socket> | null = null;

  async connect(adminId: string): Promise<Socket> {
    if (this.socket?.connected && this.adminId === adminId) {
      return this.socket;
    }

    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    this.connectionPromise = new Promise((resolve, reject) => {
      this.disconnect();

      this.adminId = adminId;

      this.socket = io('http://localhost:3000/realtime', {
        query: {
          userId: adminId,
          userType: 'admin',
        },
        transports: ['websocket', 'polling'],
        timeout: 5000,
      });

      this.socket.on('connect', () => {
        console.log('👨‍💼 Admin WebSocket connected:', this.socket?.id);
        this.connectionPromise = null;
        resolve(this.socket!);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('❌ Admin WebSocket disconnected:', reason);
        this.connectionPromise = null;
      });

      this.socket.on('connect_error', (error) => {
        console.error('❌ Admin WebSocket connection error:', error);
        this.connectionPromise = null;
        reject(error);
      });
    });

    return this.connectionPromise;
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.adminId = null;
    this.connectionPromise = null;
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  // Admin-specific event listeners
  onUserConnected(callback: (data: UserConnectionEvent) => void): void {
    this.socket?.on('user_connected', callback);
  }

  onUserDisconnected(callback: (data: UserConnectionEvent) => void): void {
    this.socket?.on('user_disconnected', callback);
  }

  onNewOrderCreated(callback: (data: NewOrderEvent) => void): void {
    this.socket?.on('new_order_created', callback);
  }

  onOrderStatusUpdate(callback: (data: OrderStatusUpdateEvent) => void): void {
    this.socket?.on('order_status_update', callback);
  }

  onDriverLocation(callback: (data: DriverLocationEvent) => void): void {
    this.socket?.on('driver_location', callback);
  }

  // Join/leave order rooms for monitoring
  joinOrderRoom(orderId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('join_order_room', { orderId });
      console.log(`👨‍💼 Admin joined order room: ${orderId}`);
    }
  }

  leaveOrderRoom(orderId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('leave_order_room', { orderId });
      console.log(`👨‍💼 Admin left order room: ${orderId}`);
    }
  }

  // Remove listeners
  removeListeners(event: string): void {
    this.socket?.removeAllListeners(event);
  }

  removeAllListeners(): void {
    this.socket?.removeAllListeners();
  }

  // Utility methods
  ping(): void {
    if (this.socket?.connected) {
      this.socket.emit('ping');
    }
  }

  getConnectionStatus(): {
    connected: boolean;
    socketId?: string;
    adminId?: string;
  } {
    return {
      connected: this.isConnected(),
      socketId: this.socket?.id,
      adminId: this.adminId || undefined,
    };
  }
}

// Export singleton instance
export const adminSocketService = new AdminSocketService();

// Export types
export interface UserConnectionEvent {
  userId: string;
  userType: 'customer' | 'driver' | 'admin';
  connectedAt?: Date;
  disconnectedAt?: Date;
}

export interface NewOrderEvent {
  id: string;
  barcode: string;
  userId: string;
  items: string[];
  status: string;
  createdAt: string;
}

export interface OrderStatusUpdateEvent {
  orderId: string;
  status: string;
  timestamp: string;
  barcode?: string;
  userId?: string;
  oldStatus?: string;
  updatedAt?: string;
}

export interface DriverLocationEvent {
  driverId: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  orderId?: string;
}