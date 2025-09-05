import { io, Socket } from 'socket.io-client';

class DriverSocketService {
  private socket: Socket | null = null;
  private driverId: string | null = null;
  private connectionPromise: Promise<Socket> | null = null;
  private locationInterval: NodeJS.Timeout | null = null;

  async connect(driverId: string): Promise<Socket> {
    if (this.socket?.connected && this.driverId === driverId) {
      return this.socket;
    }

    if (this.connectionPromise) {
      return this.connectionPromise;
    }

    this.connectionPromise = new Promise((resolve, reject) => {
      this.disconnect();

      this.driverId = driverId;

      this.socket = io('http://localhost:3000/realtime', {
        query: {
          userId: driverId,
          userType: 'driver',
        },
        transports: ['websocket', 'polling'],
        timeout: 5000,
      });

      this.socket.on('connect', () => {
        console.log('🚛 Driver WebSocket connected:', this.socket?.id);
        this.connectionPromise = null;
        resolve(this.socket!);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('❌ Driver WebSocket disconnected:', reason);
        this.stopLocationTracking();
        this.connectionPromise = null;
      });

      this.socket.on('connect_error', (error) => {
        console.error('❌ Driver WebSocket connection error:', error);
        this.connectionPromise = null;
        reject(error);
      });
    });

    return this.connectionPromise;
  }

  disconnect(): void {
    this.stopLocationTracking();
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.driverId = null;
    this.connectionPromise = null;
  }

  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }

  // Location tracking
  startLocationTracking(orderId?: string): void {
    if (this.locationInterval) {
      this.stopLocationTracking();
    }

    this.locationInterval = setInterval(() => {
      this.sendLocationUpdate(orderId);
    }, 30000); // Send location every 30 seconds

    // Send initial location
    this.sendLocationUpdate(orderId);
  }

  stopLocationTracking(): void {
    if (this.locationInterval) {
      clearInterval(this.locationInterval);
      this.locationInterval = null;
    }
  }

  private sendLocationUpdate(orderId?: string): void {
    if (!this.socket?.connected || !this.driverId) return;

    // Get current location (mock for now)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.socket?.emit('driver_location_update', {
            driverId: this.driverId,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: new Date().toISOString(),
            orderId,
          });
        },
        (error) => {
          // Send mock location if geolocation fails
          console.warn('Geolocation failed, sending mock location:', error);
          this.sendMockLocation(orderId);
        },
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    } else {
      this.sendMockLocation(orderId);
    }
  }

  private sendMockLocation(orderId?: string): void {
    // Mock Dubai coordinates with slight variations
    const baseLat = 25.2048;
    const baseLng = 55.2708;
    const variation = 0.01;
    
    const mockLat = baseLat + (Math.random() - 0.5) * variation;
    const mockLng = baseLng + (Math.random() - 0.5) * variation;

    this.socket?.emit('driver_location_update', {
      driverId: this.driverId,
      latitude: mockLat,
      longitude: mockLng,
      timestamp: new Date().toISOString(),
      orderId,
    });
  }

  // Order room management
  joinOrderRoom(orderId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('join_order_room', { orderId });
      console.log(`🚛 Driver joined order room: ${orderId}`);
    }
  }

  leaveOrderRoom(orderId: string): void {
    if (this.socket?.connected) {
      this.socket.emit('leave_order_room', { orderId });
      console.log(`🚛 Driver left order room: ${orderId}`);
    }
  }

  // Event listeners
  onOrderAssigned(callback: (data: any) => void): void {
    this.socket?.on('order_assigned', callback);
  }

  onNewOrderAvailable(callback: (data: any) => void): void {
    this.socket?.on('new_order_available', callback);
  }

  onOrderStatusUpdate(callback: (data: any) => void): void {
    this.socket?.on('order_status_update', callback);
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
}

// Export singleton instance
export const driverSocketService = new DriverSocketService();

// Export types
export interface OrderAssignment {
  orderId: string;
  timestamp: string;
}

export interface NewOrderAvailable {
  id: string;
  barcode: string;
  customerName: string;
  pickupAddress: string;
  items: string[];
  priority: 'normal' | 'urgent';
  scheduledAt: string;
}

export interface DriverLocationUpdate {
  driverId: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  orderId?: string;
}