'use client';

import { useState, useEffect } from 'react';
import { useDriver } from '@/contexts/DriverContext';
import { driverSocketService } from '@/lib/socket';
import DriverLayout from '@/components/Layout/DriverLayout';
import DriverNavigation from '@/components/Navigation/DriverNavigation';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Package,
  User,
  Phone,
  Play,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function RoutesPage() {
  const { assignedOrders } = useDriver();
  const [routeStarted, setRouteStarted] = useState(false);

  const routeStats = {
    totalStops: assignedOrders.length,
    estimatedTime: '2h 45m',
    distance: '34 km',
    completed: assignedOrders.filter(o => o.status === 'delivered').length,
  };

  useEffect(() => {
    // Stop location tracking when component unmounts or route ends
    return () => {
      driverSocketService.stopLocationTracking();
    };
  }, []);

  const handleStartRoute = () => {
    setRouteStarted(true);
    
    // Start real-time location tracking
    const currentOrder = assignedOrders.find(o => o.status === 'assigned' || o.status === 'picked_up');
    if (currentOrder) {
      driverSocketService.startLocationTracking(currentOrder.id);
      driverSocketService.joinOrderRoom(currentOrder.id);
    } else {
      driverSocketService.startLocationTracking();
    }
    
    console.log('🚛 Started route with real-time location tracking');
  };

  const getOrderStatusIcon = (status: string) => {
    switch (status) {
      case 'assigned': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'picked_up': return <Package className="w-4 h-4 text-blue-400" />;
      case 'in_transit': return <Navigation className="w-4 h-4 text-purple-400" />;
      case 'delivered': return <CheckCircle className="w-4 h-4 text-green-400" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned': return 'text-yellow-400 bg-yellow-900/30 border-yellow-600';
      case 'picked_up': return 'text-blue-400 bg-blue-900/30 border-blue-600';
      case 'in_transit': return 'text-purple-400 bg-purple-900/30 border-purple-600';
      case 'delivered': return 'text-green-400 bg-green-900/30 border-green-600';
      default: return 'text-gray-400 bg-gray-900/30 border-gray-600';
    }
  };

  return (
    <DriverLayout>
      <div className="p-6 pb-24 text-white">
        {/* Header */}
        <div className="pt-12 mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Today's Route</h1>
          <p className="text-gray-300">Optimized pickup and delivery schedule</p>
        </div>

        {/* Route Stats */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Route Overview</h2>
            {!routeStarted ? (
              <button
                onClick={handleStartRoute}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Route
              </button>
            ) : (
              <div className="flex items-center text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                Route Active
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{routeStats.totalStops}</div>
              <div className="text-sm text-gray-400">Total Stops</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{routeStats.completed}</div>
              <div className="text-sm text-gray-400">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{routeStats.distance}</div>
              <div className="text-sm text-gray-400">Distance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{routeStats.estimatedTime}</div>
              <div className="text-sm text-gray-400">Est. Time</div>
            </div>
          </div>

          {routeStarted && (
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">Progress</span>
                <span className="text-white font-medium">
                  {routeStats.completed}/{routeStats.totalStops} stops
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                  style={{width: `${(routeStats.completed / routeStats.totalStops) * 100}%`}}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Route Stops */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Route Stops</h2>
          
          {assignedOrders.map((order, index) => (
            <div key={order.id} className="bg-gray-800 rounded-xl p-4 border border-gray-700">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <span className="text-white font-semibold">#{order.barcode}</span>
                      {order.priority === 'urgent' && (
                        <span className="ml-2 px-2 py-1 text-xs bg-red-600 text-white rounded-full">
                          URGENT
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-gray-300 text-sm">
                      <User className="w-3 h-3 mr-1" />
                      {order.customerName}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  {getOrderStatusIcon(order.status)}
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full border mt-2 ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-start text-gray-300 text-sm">
                  <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{order.pickupAddress}</span>
                </div>
                <div className="text-gray-400 text-xs ml-6">
                  Items: {order.items.join(', ')}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center">
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigate
                </button>
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Customer
                </button>
              </div>
            </div>
          ))}

          {assignedOrders.length === 0 && (
            <div className="text-center py-12">
              <Navigation className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-400 mb-2">No orders assigned</h3>
              <p className="text-gray-500">Check back later for new deliveries</p>
            </div>
          )}
        </div>
      </div>

      <DriverNavigation />
    </DriverLayout>
  );
}