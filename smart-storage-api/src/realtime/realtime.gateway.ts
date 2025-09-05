import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

interface ClientInfo {
  userId: string;
  userType: 'customer' | 'driver' | 'admin';
  connectedAt: Date;
}

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003'],
    credentials: true,
  },
  namespace: '/realtime',
})
export class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(RealtimeGateway.name);
  private clients = new Map<string, ClientInfo>();

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    
    // Extract user info from query parameters or JWT
    const userId = client.handshake.query.userId as string;
    const userType = client.handshake.query.userType as 'customer' | 'driver' | 'admin';
    
    if (userId && userType) {
      this.clients.set(client.id, {
        userId,
        userType,
        connectedAt: new Date(),
      });
      
      // Join user to their personal room
      client.join(`user:${userId}`);
      
      // Join user to their role-based room
      client.join(`role:${userType}`);
      
      this.logger.log(`User ${userId} (${userType}) joined rooms`);
      
      // Notify about connection
      this.server.to(`role:admin`).emit('user_connected', {
        userId,
        userType,
        connectedAt: new Date(),
      });
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    
    const clientInfo = this.clients.get(client.id);
    if (clientInfo) {
      this.server.to(`role:admin`).emit('user_disconnected', {
        userId: clientInfo.userId,
        userType: clientInfo.userType,
        disconnectedAt: new Date(),
      });
      
      this.clients.delete(client.id);
    }
  }

  @SubscribeMessage('join_order_room')
  handleJoinOrderRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { orderId: string },
  ) {
    client.join(`order:${data.orderId}`);
    this.logger.log(`Client ${client.id} joined order room: ${data.orderId}`);
    
    client.emit('joined_order_room', { orderId: data.orderId });
  }

  @SubscribeMessage('leave_order_room')
  handleLeaveOrderRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { orderId: string },
  ) {
    client.leave(`order:${data.orderId}`);
    this.logger.log(`Client ${client.id} left order room: ${data.orderId}`);
  }

  @SubscribeMessage('driver_location_update')
  handleDriverLocationUpdate(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { 
      driverId: string; 
      latitude: number; 
      longitude: number; 
      timestamp: string;
      orderId?: string;
    },
  ) {
    // Broadcast to admin dashboard
    this.server.to('role:admin').emit('driver_location', data);
    
    // If driver is handling a specific order, notify customer
    if (data.orderId) {
      this.server.to(`order:${data.orderId}`).emit('driver_location', data);
    }
    
    this.logger.log(`Location update from driver ${data.driverId}`);
  }

  @SubscribeMessage('ping')
  handlePing(@ConnectedSocket() client: Socket) {
    client.emit('pong', { timestamp: new Date().toISOString() });
  }

  // Public methods for emitting events from other services
  emitOrderStatusUpdate(orderId: string, status: string, details?: any) {
    this.server.to(`order:${orderId}`).emit('order_status_update', {
      orderId,
      status,
      timestamp: new Date().toISOString(),
      ...details,
    });
    
    // Also notify all admins
    this.server.to('role:admin').emit('order_status_update', {
      orderId,
      status,
      timestamp: new Date().toISOString(),
      ...details,
    });
    
    this.logger.log(`Order status update: ${orderId} -> ${status}`);
  }

  emitNewOrderNotification(order: any) {
    // Notify all drivers about new orders
    this.server.to('role:driver').emit('new_order_available', order);
    
    // Notify admins
    this.server.to('role:admin').emit('new_order_created', order);
    
    this.logger.log(`New order notification: ${order.id}`);
  }

  emitDriverAssignment(orderId: string, driverId: string, customerIds: string[]) {
    // Notify the assigned driver
    this.server.to(`user:${driverId}`).emit('order_assigned', {
      orderId,
      timestamp: new Date().toISOString(),
    });
    
    // Notify customers
    customerIds.forEach(customerId => {
      this.server.to(`user:${customerId}`).emit('driver_assigned', {
        orderId,
        driverId,
        timestamp: new Date().toISOString(),
      });
    });
    
    this.logger.log(`Driver assignment: Order ${orderId} -> Driver ${driverId}`);
  }

  getConnectedClients(): { total: number; byType: Record<string, number> } {
    const byType = { customer: 0, driver: 0, admin: 0 };
    
    this.clients.forEach(client => {
      byType[client.userType]++;
    });
    
    return {
      total: this.clients.size,
      byType,
    };
  }
}